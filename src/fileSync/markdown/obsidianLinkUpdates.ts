import fs from "node:fs/promises";
import path from "node:path";
import * as vscode from "vscode";
import { docRoot, projectRoot, templateRoot } from "../../config";
import { getErrorMessage } from "../../errorMessage";
import { isMissingPathError } from "../errorHandling/checks";
import { updateFile } from "../fileSystem";
import { markInternalWrite } from "../scheduling";
import { DocChangedError, guardDoc } from "./documentGuard";
import {
  linkTargetsDoc,
  matchingTargets,
  obsidianAliases,
  obsidianLinks,
  obsidianTargets,
  replaceObsidianLinks,
  type ObsidianLink,
  type ObsidianTarget,
} from "./obsidianLinks";

interface AffectedLink {
  file: string;
  link: ObsidianLink;
}

interface PendingWrite {
  path: string;
  content: string;
  verify: () => Promise<void>;
}

const parsedLinks = new Map<
  string,
  { content: string; links: ObsidianLink[] }
>();
let parsedLinksRoot: string | undefined;

function mayReferenceDoc(
  content: string,
  docPath: string,
  aliases: readonly string[],
): boolean {
  const names = [path.basename(docPath).replace(/\.md$/i, ""), ...aliases]
    .map((name) => name.toLowerCase());
  const lower = content.toLowerCase();
  if (names.some((name) => lower.includes(name))) return true;
  if (!/%[0-9a-f]{2}/i.test(content)) return false;
  let invalidEncoding = false;
  const decoded = content.replace(/(?:%[0-9a-f]{2})+/gi, (encoded) => {
    try {
      return decodeURIComponent(encoded);
    } catch (error) {
      if (!(error instanceof URIError)) throw error;
      invalidEncoding = true;
      return encoded;
    }
  });
  const lowered = decoded.toLowerCase();
  return invalidEncoding || names.some((name) => lowered.includes(name));
}

export interface ObsidianLinkUpdate {
  markdown: string;
  verify: () => Promise<void>;
  writeLinks: () => Promise<void>;
}

/**
 * Searches upward from a document for an Obsidian vault.
 * @param documentPath The document path.
 * @returns The vault root, or undefined if none is found.
 * @environment Needs review. Observed imports: `node:path`, `node:fs/promises`, `../errorHandling/checks`.
 */
export async function findVaultRoot(
  documentPath: string,
): Promise<string | undefined> {
  let directory = path.dirname(documentPath);
  while (true) {
    try {
      if ((await fs.stat(path.join(directory, ".obsidian"))).isDirectory())
        return directory;
    } catch (error) {
      if (!isMissingPathError(error)) throw error;
    }
    const parent = path.dirname(directory);
    if (parent === directory) return undefined;
    directory = parent;
  }
}

/**
 * Collects Markdown files under a documentation root.
 * @param root The documentation root to scan.
 * @param templates The template directory to exclude from the scan.
 * @returns The sorted Markdown file paths.
 * @environment Needs review. Observed imports: `node:fs/promises`, `node:path`.
 */
export async function markdownFiles(
  root: string,
  templates: string,
): Promise<string[]> {
  const files: string[] = [];
  const visit = async (directory: string): Promise<void> => {
    for (const entry of await fs.readdir(directory, { withFileTypes: true })) {
      const absolute = path.join(directory, entry.name);
      if (entry.name === "dist" || absolute === templates) continue;
      if (entry.isSymbolicLink())
        throw new Error(`Cannot safely scan symbolic path: ${absolute}`);
      if (entry.isDirectory()) {
        await visit(absolute);
      } else if (entry.isFile() && entry.name.endsWith(".md")) {
        files.push(absolute);
      }
    }
  };
  await visit(root);
  return files.sort();
}

/**
 * Formats a heading or block target for a replacement picker.
 * @param target The link target.
 * @returns The target label.
 */
function targetLabel(target: ObsidianTarget): string {
  return target.kind === "block"
    ? `^${target.parts[0]}`
    : target.parts.join(" # ");
}

/**
 * Prepares link updates for targets removed from a changed document.
 * @param documentPath The changed document path.
 * @param original The original document content.
 * @param updated The proposed document content.
 * @param options Options controlling replacement prompts.
 * @param options.promptForReplacements Whether to prompt for replacement targets.
 * @returns The updated document and guarded link-write callbacks, or undefined if cancelled.
 * @environment Needs review. Observed imports: `../../config`, `./obsidianLinks`, `node:fs/promises`, `vscode`, `./documentGuard`, `../scheduling`, `../fileSystem`, `node:path`, `../../errorMessage`.
 */
export async function prepareObsidianLinkUpdates(
  documentPath: string,
  original: string,
  updated: string,
  options: { promptForReplacements?: boolean } = {},
): Promise<ObsidianLinkUpdate | undefined> {
  const root = docRoot;
  const workspace = projectRoot;
  const templates = templateRoot;
  const oldTargets = obsidianTargets(original);
  const newTargets = obsidianTargets(updated);
  const changed = oldTargets.some(
    (target) =>
      !matchingTargets(
        target.kind === "block"
          ? `^${target.parts[0]}`
          : target.parts.join("#"),
        newTargets,
      ).length,
  );
  if (!changed)
    return {
      markdown: updated,
      verify: async () => {},
      writeLinks: async () => {},
    };

  const aliases = obsidianAliases(original);
  const vaultRoot = await findVaultRoot(documentPath);
  const files = await markdownFiles(root, templates);
  if (!files.includes(documentPath)) files.push(documentPath);
  if (parsedLinksRoot !== root) {
    parsedLinks.clear();
    parsedLinksRoot = root;
  }
  const currentFiles = new Set(files);
  for (const file of parsedLinks.keys()) {
    if (!currentFiles.has(file)) parsedLinks.delete(file);
  }
  const originals = new Map<string, string>();
  const affected = new Map<string, AffectedLink[]>();
  const ambiguous = new Set<string>();

  for (const file of files) {
    const content =
      file === documentPath ? updated : await fs.readFile(file, "utf8");
    const open = vscode.workspace.textDocuments.find(
      (doc) =>
        doc.uri.scheme === "file" && doc.uri.fsPath === file,
    );
    const inputs =
      open?.isDirty && file !== documentPath
        ? [content, open.getText()]
        : [content];
    for (const [index, input] of inputs.entries()) {
      const cached =
        index === 0 && file !== documentPath
          ? parsedLinks.get(file)
          : undefined;
      if (
        file !== documentPath &&
        cached?.content !== input &&
        !mayReferenceDoc(input, documentPath, aliases)
      )
        continue;
      const inputLinks =
        cached?.content === input ? cached.links : obsidianLinks(input);
      if (index === 0 && file !== documentPath && cached?.content !== input) {
        parsedLinks.set(file, { content: input, links: inputLinks });
      }
      const generatedBugBlocks = [
        ...input.matchAll(
          /<!-- odm:function-bugs:[a-f0-9]{64} -->[\s\S]*?<!-- \/odm:function-bugs -->/g,
        ),
      ];
      // Links and generated blocks are ordered by their source offsets.
      let blockIndex = 0;
      for (const link of inputLinks) {
        while (
          blockIndex < generatedBugBlocks.length &&
          generatedBugBlocks[blockIndex].index + generatedBugBlocks[blockIndex][0].length < link.start
        )
          blockIndex++;
        const block = generatedBugBlocks[blockIndex];
        if (
          block &&
          link.start >= block.index &&
          link.end <= block.index + block[0].length
        )
          continue;
        const destination = linkTargetsDoc(
          link,
          file,
          documentPath,
          vaultRoot,
          aliases,
        );
        if (destination === "no") continue;
        if (matchingTargets(link.anchor, newTargets).length) continue;
        const oldMatches = matchingTargets(link.anchor, oldTargets);
        if (!oldMatches.length) {
          ambiguous.add(`${file}: ${link.destination}#${link.anchor}`);
          continue;
        }
        if (
          destination === "ambiguous" ||
          oldMatches.length !== 1 ||
          link.frontmatter ||
          options.promptForReplacements === false
        ) {
          ambiguous.add(`${file}: ${link.destination}#${link.anchor}`);
          continue;
        }
        if (open?.isDirty && file !== documentPath) {
          throw new DocChangedError(
            `Save or review the linked Markdown document before syncing: ${file}`,
          );
        }
        const key = `${oldMatches[0].kind}:${oldMatches[0].parts.join("#")}`;
        const group = affected.get(key) ?? [];
        group.push({ file, link });
        affected.set(key, group);
        originals.set(file, content);
      }
    }
  }

  const replacements = new Map<
    string,
    Array<{ link: ObsidianLink; target: ObsidianTarget }>
  >();
  const unresolved = new Set(ambiguous);
  let candidates: ObsidianTarget[] | undefined;
  for (const links of affected.values()) {
    candidates ??= newTargets.filter(
      (target) =>
        matchingTargets(
          target.kind === "block"
            ? `^${target.parts[0]}`
            : target.parts.join("#"),
          newTargets,
        ).length === 1,
    );
    const selection = await vscode.window.showQuickPick(
      [
        { label: "Leave links unchanged", target: undefined },
        ...candidates.map((target) => ({ label: targetLabel(target), target })),
      ],
      {
        title: `Replace removed link target: ${links[0].link.anchor}`,
        placeHolder: `Choose a replacement for ${links.length} affected link(s), or cancel sync.`,
        ignoreFocusOut: true,
      },
    );
    if (!selection) return undefined;
    if (!selection.target) {
      for (const { file, link } of links)
        unresolved.add(`${file}: ${link.destination}#${link.anchor}`);
      continue;
    }
    for (const { file, link } of links) {
      const group = replacements.get(file) ?? [];
      group.push({ link, target: selection.target });
      replacements.set(file, group);
    }
  }

  let markdown = updated;
  const writes: PendingWrite[] = [];
  for (const [file, links] of replacements) {
    const content = originals.get(file);
    if (content === undefined)
      throw new Error(`Missing linked Markdown snapshot: ${file}`);
    const replacement = replaceObsidianLinks(content, links);
    if (file === documentPath) {
      markdown = replacement;
    } else {
      writes.push({
        path: file,
        content: replacement,
        verify: guardDoc(file, content),
      });
    }
  }

  const verifyFrom = async (start: number) => {
    if (
      root !== docRoot ||
      workspace !== projectRoot ||
      templates !== templateRoot
    ) {
      throw new DocChangedError(
        "The documentation workspace changed during link updates.",
      );
    }
    for (const write of writes.slice(start)) await write.verify();
  };
  const verifyTarget = async () => {
    if ((await fs.readFile(documentPath, "utf8")) !== markdown) {
      throw new DocChangedError(
        `The link target changed during sync: ${documentPath}`,
      );
    }
    if (
      vscode.workspace.textDocuments.some(
        (document) =>
          document.uri.scheme === "file" &&
          document.uri.fsPath === documentPath &&
          document.isDirty,
      )
    ) {
      throw new DocChangedError(
        `The link target has unsaved changes: ${documentPath}`,
      );
    }
  };
  return {
    markdown,
    verify: () => verifyFrom(0),
    writeLinks: async () => {
      const written: string[] = [];
      try {
        for (const write of writes) {
          await verifyFrom(written.length);
          await verifyTarget();
          markInternalWrite(write.path);
          await updateFile(
            root,
            path.relative(root, write.path),
            ".md",
            write.content,
            async () => {
              await verifyFrom(written.length);
              await verifyTarget();
            },
          );
          written.push(write.path);
        }
      } catch (error) {
        const remaining = writes
          .slice(written.length)
          .map((write) => write.path);
        throw new Error(
          `Link update failed after saving ${documentPath}. Updated: ${written.join(", ") || "none"}. ` +
            `Still to update: ${remaining.join(", ")}. ${getErrorMessage(error)}`,
          { cause: error },
        );
      }
      if (unresolved.size) {
        void vscode.window.showWarningMessage(
          `Links may need manual updates:\n${[...unresolved].join("\n")}`,
        );
      }
    },
  };
}
