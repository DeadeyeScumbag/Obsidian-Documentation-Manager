import fs from "node:fs/promises";
import path from "node:path";
import * as vscode from "vscode";
import { docRoot, projectRoot, templateRoot } from "../config";
import { getErrorMessage } from "../errorMessage";
import { updateFile } from "../fileSync/fileSystem";
import { markInternalWrite } from "../fileSync/scheduling";
import {
  DocumentationChangedError,
  guardDocumentation,
} from "../fileSync/markdown/documentGuard";
import {
  findVaultRoot,
  markdownFiles,
} from "../fileSync/markdown/obsidianLinkUpdates";
import {
  linkTargetsDocument,
  matchingTargets,
  obsidianAliases,
  obsidianLinks,
  obsidianTargets,
  replaceObsidianLinks,
  type ObsidianLink,
  type ObsidianTarget,
} from "../fileSync/markdown/obsidianLinks";
import {
  markdownEvents,
  maskObsidianComments,
} from "../fileSync/markdown/templateSections";

const REPAIR_MIGRATION_REVISION = 1;
const SUGGESTION_SIMILARITY = 0.6;

interface Note {
  path: string;
  content: string;
  targets: ObsidianTarget[];
  aliases: string[];
  vaultRoot: string | undefined;
}

interface BrokenLink {
  source: Note;
  target: Note;
  link: ObsidianLink;
}

export interface LinkRepairResult {
  files: number;
  links: number;
  unresolved: number;
}

/**
 * Formats a heading or block target as an anchor.
 * @param target The target to format.
 * @returns The anchor text.
 */
function targetAnchor(target: ObsidianTarget): string {
  return target.kind === "block"
    ? `^${target.parts[0]}`
    : target.parts.join("#");
}

/**
 * Scores the similarity between a broken anchor and a candidate target.
 * @param anchor The broken link anchor.
 * @param target The candidate replacement target.
 * @returns The normalized similarity score.
 */
function similarity(anchor: string, target: ObsidianTarget): number {
  if (anchor.startsWith("^") !== (target.kind === "block")) return 0;
  const normalize = (text: string) => [
    ...text.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ""),
  ];
  const first = normalize(anchor.split("#").at(-1)?.replace(/^\^/, "") ?? "");
  const second = normalize(target.parts.at(-1) ?? "");
  if (first.length < 2 || second.length < 2) return 0;
  const pairs = new Map<string, number>();
  for (let index = 1; index < first.length; index++) {
    const pair = first[index - 1] + first[index];
    pairs.set(pair, (pairs.get(pair) ?? 0) + 1);
  }
  let shared = 0;
  for (let index = 1; index < second.length; index++) {
    const pair = second[index - 1] + second[index];
    const count = pairs.get(pair) ?? 0;
    if (count) {
      shared++;
      pairs.set(pair, count - 1);
    }
  }
  return (2 * shared) / (first.length + second.length - 2);
}

/**
 * Finds Markdown heading character ranges outside Obsidian comments.
 * @param markdown The Markdown content.
 * @returns The heading start and end offsets.
 */
function headingRanges(markdown: string): Array<readonly [number, number]> {
  return markdownEvents(maskObsidianComments(markdown, true))
    .filter(
      ([event, token]) =>
        event === "enter" &&
        (token.type === "atxHeading" || token.type === "setextHeading"),
    )
    .map(([, token]) => [token.start.offset, token.end.offset] as const);
}

/**
 * Repairs existing Obsidian links in the project's markdown files.
 * This will attempt to resolve broken links by checking against known notes and their aliases.
 * @returns A promise that resolves with the result of the link repair operation, including the number of files processed, links repaired, and unresolved links.
 */
export async function repairExistingObsidianLinks(): Promise<
  LinkRepairResult | undefined
> {
  const root = docRoot;
  const workspace = projectRoot;
  const templates = templateRoot;
  const files = await markdownFiles(root, templates);
  const roots = new Map<string, Promise<string | undefined>>();
  const notes: Note[] = [];
  for (const file of files) {
    const content = await fs.readFile(file, "utf8");
    const directory = path.dirname(file);
    let vault = roots.get(directory);
    if (!vault) {
      vault = findVaultRoot(file);
      roots.set(directory, vault);
    }
    notes.push({
      path: file,
      content,
      targets: obsidianTargets(content),
      aliases: obsidianAliases(content),
      vaultRoot: await vault,
    });
  }

  const byDestination = new Map<string, Set<Note>>();
  const addDestination = (name: string, note: Note) => {
    const key = name.replace(/\.md$/i, "").toLowerCase();
    const matches = byDestination.get(key) ?? new Set<Note>();
    matches.add(note);
    byDestination.set(key, matches);
  };
  for (const note of notes) {
    const parts = note.path
      .replace(/\.md$/i, "")
      .split(path.sep)
      .filter(Boolean);
    for (let index = 0; index < parts.length; index++)
      addDestination(parts.slice(index).join("/"), note);
    for (const alias of note.aliases) addDestination(alias, note);
  }
  const byPath = new Map(notes.map((note) => [note.path, note]));
  const broken = new Map<string, BrokenLink[]>();
  const unresolved = new Set<string>();

  for (const source of notes) {
    const open = vscode.workspace.textDocuments.find(
      (document) =>
        document.uri.scheme === "file" && document.uri.fsPath === source.path,
    );
    const inputs = open?.isDirty
      ? [source.content, open.getText()]
      : [source.content];
    for (const input of inputs) {
      const headings = headingRanges(input);
      for (const link of obsidianLinks(input)) {
        const key = link.destination
          .replace(/\.md$/i, "")
          .replace(/^\/+/, "")
          .toLowerCase();
        let candidates = link.destination
          ? [...(byDestination.get(key) ?? [])]
          : [source];
        if (
          !link.wiki &&
          (link.destination.startsWith("./") ||
            link.destination.startsWith("../"))
        ) {
          const resolved = path.resolve(
            path.dirname(source.path),
            link.destination.replace(/\.md$/i, "") + ".md",
          );
          const note = byPath.get(resolved);
          candidates = note ? [note] : [];
        }
        const matches = candidates
          .map((note) => ({
            note,
            kind: linkTargetsDocument(
              link,
              source.path,
              note.path,
              note.vaultRoot,
              note.aliases,
            ),
          }))
          .filter((match) => match.kind !== "no");
        const exact = matches.filter((match) => match.kind === "yes");
        if (exact.length !== 1) {
          if (
            matches.some(
              ({ note }) => !matchingTargets(link.anchor, note.targets).length,
            )
          ) {
            unresolved.add(
              `${source.path}: ${link.destination}#${link.anchor}`,
            );
          }
          continue;
        }
        const target = exact[0].note;
        const targetDocument = vscode.workspace.textDocuments.find(
          (document) =>
            document.uri.scheme === "file" &&
            document.uri.fsPath === target.path,
        );
        const existing = matchingTargets(link.anchor, target.targets);
        if (
          targetDocument?.isDirty &&
          existing.length &&
          matchingTargets(
            link.anchor,
            obsidianTargets(targetDocument.getText()),
          ).length
        )
          continue;
        if (targetDocument?.isDirty) {
          throw new DocumentationChangedError(
            `Save or review the linked Markdown document before repairing links: ${target.path}`,
          );
        }
        if (existing.length) continue;
        if (
          link.frontmatter ||
          headings.some(
            ([start, end]) => link.start >= start && link.end <= end,
          )
        ) {
          unresolved.add(`${source.path}: ${link.destination}#${link.anchor}`);
          continue;
        }
        if (open?.isDirty) {
          throw new DocumentationChangedError(
            `Save or review the linked Markdown document before repairing links: ${source.path}`,
          );
        }
        const groupKey = JSON.stringify([target.path, link.anchor]);
        const group = broken.get(groupKey) ?? [];
        group.push({ source, target, link });
        broken.set(groupKey, group);
      }
    }
  }

  const changes = new Map<
    Note,
    Array<{ link: ObsidianLink; target: ObsidianTarget }>
  >();
  const targets = new Set<Note>();
  let repairedLinks = 0;
  for (const group of broken.values()) {
    const { target, link } = group[0];
    const candidates = target.targets
      .filter(
        (candidate) =>
          matchingTargets(targetAnchor(candidate), target.targets).length === 1,
      )
      .map((candidate) => ({
        candidate,
        score: similarity(link.anchor, candidate),
      }))
      .sort((a, b) => b.score - a.score);
    const selection = await vscode.window.showQuickPick(
      [
        { label: "Leave links unchanged", target: undefined },
        ...candidates.map(({ candidate, score }) => ({
          label: targetAnchor(candidate),
          description:
            score >= SUGGESTION_SIMILARITY ? "Suggested match" : undefined,
          target: candidate,
        })),
      ],
      {
        title: `Repair broken link: ${link.destination}#${link.anchor}`,
        placeHolder: `Choose a target in ${target.path} for ${group.length} link(s), or cancel.`,
        ignoreFocusOut: true,
      },
    );
    if (!selection) return undefined;
    if (!selection.target) {
      for (const item of group)
        unresolved.add(
          `${item.source.path}: ${item.link.destination}#${item.link.anchor}`,
        );
      continue;
    }
    targets.add(target);
    for (const item of group) {
      const replacements = changes.get(item.source) ?? [];
      replacements.push({ link: item.link, target: selection.target });
      changes.set(item.source, replacements);
      repairedLinks++;
    }
  }

  const protectedNotes = new Set([...targets, ...changes.keys()]);
  const guards = new Map(
    [...protectedNotes].map((note) => [
      note,
      guardDocumentation(note.path, note.content),
    ]),
  );
  const written = new Map<Note, string>();
  const verify = async () => {
    if (
      root !== docRoot ||
      workspace !== projectRoot ||
      templates !== templateRoot
    ) {
      throw new DocumentationChangedError(
        "The documentation workspace changed during link repair.",
      );
    }
    for (const note of protectedNotes) {
      const updated = written.get(note);
      if (updated === undefined) {
        await guards.get(note)!();
      } else {
        if (
          (await fs.readFile(note.path, "utf8")) !== updated ||
          vscode.workspace.textDocuments.some(
            (document) =>
              document.uri.scheme === "file" &&
              document.uri.fsPath === note.path &&
              document.isDirty,
          )
        ) {
          throw new DocumentationChangedError(
            `A repaired Markdown document changed: ${note.path}`,
          );
        }
      }
    }
  };
  const pending = [...changes].map(([note, replacements]) => ({
    note,
    content: replaceObsidianLinks(note.content, replacements),
  }));
  try {
    for (const change of pending) {
      await verify();
      markInternalWrite(change.note.path);
      await updateFile(
        root,
        path.relative(root, change.note.path),
        ".md",
        change.content,
        verify,
      );
      written.set(change.note, change.content);
    }
  } catch (error) {
    const remaining = pending.slice(written.size).map(({ note }) => note.path);
    throw new Error(
      `Link repair failed. Updated: ${[...written.keys()].map((note) => note.path).join(", ") || "none"}. ` +
        `Still to update: ${remaining.join(", ")}. ${getErrorMessage(error)}`,
      { cause: error },
    );
  }
  if (unresolved.size) {
    void vscode.window.showWarningMessage(
      `Links may need manual updates:\n${[...unresolved].join("\n")}`,
    );
  }
  return {
    files: written.size,
    links: repairedLinks,
    unresolved: unresolved.size,
  };
}

/**
 * Migrates existing Obsidian links for the given workspace.
 * This will attempt to repair any broken links in the markdown files within the documentation root.
 * @param storage The VS Code memento storage to track migration progress.
 * @param workspace The root path of the workspace to analyze.
 * @returns A promise that resolves when the migration is complete.
 */
export async function migrateExistingObsidianLinks(
  storage: vscode.Memento,
  workspace: string,
): Promise<void> {
  const root = docRoot;
  const key = `obsidianLinkRepair:${JSON.stringify([workspace, root])}`;
  if (storage.get<number>(key) === REPAIR_MIGRATION_REVISION) return;
  const result = await repairExistingObsidianLinks();
  if (!result) return;
  if (workspace !== projectRoot || root !== docRoot) {
    throw new DocumentationChangedError(
      "The documentation workspace changed during link repair.",
    );
  }
  await storage.update(key, REPAIR_MIGRATION_REVISION);
}
