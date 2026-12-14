import { getFuncSections } from "./blocks/propTables";
import { normalizeConflictResolution } from "./templateMerge";
import type { ConflictResolution, TemplateConflict } from "./templateMerge";
import { hashNormalizedMD as hash } from "./normalizedHash";
import { decodeMetadata, encodeMetadata } from "./encodedMetadata";
import { isRecord } from "../../isRecord";

interface BaselineEntry {
  generated: string | null;
  selected: string | null;
  confirmed: boolean;
}

type GeneratedBaseline = Record<string, BaselineEntry>;

interface Block {
  id: string;
  content: string;
  start: number;
  contentStart: number;
  contentEnd: number;
  end: number;
  raw: string;
  legacyHash?: string;
}

const baselinePattern = /\n<!-- odm:generated-baseline:([^>\r\n]*) -->/g;
const blockPattern =
  /<!-- id:(functionDescription|extends|propsTable|returns|example|functionNotes|function-(?:returnDetails|sideEffects|failureBehavior|environment)) -->\r?\n([\s\S]*?)\r?\n<!-- \/id:\1 -->/g;
const labels: Record<string, string> = {
  functionDescription: "Description",
  extends: "Arguments heading",
  propsTable: "Property table",
  returns: "Return type",
  example: "Usage example",
  functionNotes: "Function notes",
  "function-returnDetails": "Return details",
  "function-sideEffects": "Side effects",
  "function-failureBehavior": "Failure behavior",
  "function-environment": "Environment",
};

function withoutFormatting(value: string): string {
  return value.replace(/[ \t\r\n]+/g, " ").trim();
}

function blocks(section: string): Block[] {
  const found: Block[] = [];
  const seen = new Set<string>();
  for (const match of section.matchAll(blockPattern)) {
    const id = match[1];
    if (seen.has(id))
      throw new Error(`Duplicate generated section marker: ${id}`);
    seen.add(id);
    const contentStart = match.index + match[0].indexOf("\n") + 1;
    let start = match.index;
    const prefix = section.slice(0, start);
    const heading =
      id === "extends"
        ? /\n## (?:Arguments|Properties)[ \t]*\r?\n(?:[ \t]*\r?\n)*---[ \t]*\r?\n[ \t\r\n]*$/.exec(
            prefix,
          )
        : /^function-(?:sideEffects|failureBehavior|environment)$/.test(id)
          ? /\n### [^\r\n]+\r?\n[ \t\r\n]*$/.exec(prefix)
          : undefined;
    if (heading) start -= heading[0].length;
    let end = match.index + match[0].length;
    const suffix =
      /^\r?\n<!-- odm:(?:description-hash|example-hash|function-detail-hash:[^:>]+):([a-f0-9]{64}) -->/.exec(
        section.slice(end),
      );
    if (suffix) end += suffix[0].length;
    found.push({
      id,
      content: match[2],
      start,
      contentStart,
      contentEnd: contentStart + match[2].length,
      end,
      raw: section.slice(start, end),
      legacyHash: suffix?.[1],
    });
  }
  const result: Block[] = [];
  let end = 0;
  let previous = "start";
  for (const block of found) {
    result.push({
      id: `layout:${previous}`,
      content: section.slice(end, block.start),
      start: end,
      contentStart: end,
      contentEnd: block.start,
      end: block.start,
      raw: section.slice(end, block.start),
    });
    result.push(block);
    end = block.end;
    previous = block.id;
  }
  result.push({
    id: `layout:${previous}`,
    content: section.slice(end),
    start: end,
    contentStart: end,
    contentEnd: section.length,
    end: section.length,
    raw: section.slice(end),
  });
  return result;
}

function key(name: string, id: string): string {
  return JSON.stringify([name, id]);
}

/**
 * Reads the generated baseline from the header comment.
 * @param header The Markdown header containing the generated baseline comment.
 * @returns An object containing the cleaned header and the parsed generated baseline.
 * @environment Needs review. Observed runtime references: `Buffer`.
 */
export function readGeneratedBaseline(header: string): {
  header: string;
  baseline: GeneratedBaseline;
} {
  baselinePattern.lastIndex = 0;
  const match = baselinePattern.exec(header);
  if (!match) return { header, baseline: {} };
  if (baselinePattern.exec(header))
    throw new Error("Duplicate generated-section baseline.");
  const parsed = decodeMetadata(
    match[1],
    "Invalid generated-section baseline.",
  );
  if (!isRecord(parsed)) throw new Error("Invalid generated-section baseline.");
  for (const [, entry] of Object.entries(parsed)) {
    if (
      !entry ||
      typeof entry !== "object" ||
      !("generated" in entry) ||
      !("selected" in entry) ||
      !("confirmed" in entry) ||
      !(
        entry.generated === null ||
        (typeof entry.generated === "string" &&
          /^[a-f0-9]{64}$/.test(entry.generated))
      ) ||
      !(
        entry.selected === null ||
        (typeof entry.selected === "string" &&
          /^[a-f0-9]{64}$/.test(entry.selected))
      ) ||
      typeof entry.confirmed !== "boolean"
    )
      throw new Error("Invalid generated-section baseline.");
  }
  return {
    header:
      header.slice(0, match.index) +
      header.slice(match.index + match[0].length),
    baseline: parsed as GeneratedBaseline,
  };
}

/**
 * Adds a generated baseline comment to the Markdown header.
 * @param header The Markdown header to which the generated baseline should be added.
 * @param baseline The generated baseline to add.
 * @returns The Markdown header with the added generated baseline comment.
 * @environment
 */
export function addGeneratedBaseline(
  header: string,
  baseline?: GeneratedBaseline,
): string {
  const entries =
    baseline ??
    Object.fromEntries(
      getFuncSections(header).flatMap(({ name, content }) =>
        blocks(content).map((block) => [
          key(name, block.id),
          {
            generated: hash(block.content),
            selected: hash(block.content),
            confirmed: true,
          },
        ]),
      ),
    );
  return `${header}\n<!-- odm:generated-baseline:${encodeMetadata(entries)} -->`;
}

/**
 * Merges generated sections in the Markdown content based on the existing content, the newly generated content, and the baseline.
 * @param existing The existing Markdown content.
 * @param generated The newly generated Markdown content.
 * @param baseline The generated baseline to use for conflict detection.
 * @param prompt Whether to prompt the user for conflict resolution.
 * @param choose A function to choose the resolution for conflicts.
 * @returns The merged Markdown header and updated baseline, or undefined if the merge could not be completed.
 * @environment
 */
export async function mergeGeneratedSections(
  existing: string,
  generated: string,
  baseline: GeneratedBaseline,
  prompt: boolean,
  choose: (
    conflicts: TemplateConflict[],
  ) => Promise<ConflictResolution | undefined>,
): Promise<{ header: string; baseline: GeneratedBaseline } | undefined> {
  const oldSections = getFuncSections(existing);
  const newSections = getFuncSections(generated);
  const previous = new Map(
    oldSections.map((section) => [section.name, section]),
  );
  const newNames = new Set(newSections.map((section) => section.name));
  if (
    previous.size !== oldSections.length ||
    newNames.size !== newSections.length
  )
    throw new Error(
      "Cannot resolve generated sections with duplicate function names.",
    );

  let hasChangedHeading: boolean | undefined;
  const conflicts: TemplateConflict[] = [];
  const missingFuncs: Array<{
    name: string;
    start: number;
    end: number;
    content: string;
    conflict: boolean;
  }> = [];
  const plans: Array<{
    name: string;
    sectionStart: number;
    old: Block[];
    next: Block[];
    id: string;
    oldBlock?: Block;
    newBlock?: Block;
    keep: boolean;
    conflict: boolean;
  }> = [];
  for (const section of newSections) {
    if (
      !previous.has(section.name) &&
      baseline[key(section.name, "layout:start")]
    ) {
      hasChangedHeading ??= oldSections.some((old) => !newNames.has(old.name));
      if (hasChangedHeading)
        throw new Error(
          "A generated function heading changed. Restore it before synchronizing.",
        );
      const prior = baseline[key(section.name, "function")];
      const conflict = !(
        prior?.selected === null &&
        prior.generated === hash(section.content) &&
        prior.confirmed
      );
      if (conflict) {
        conflicts.push({
          key: key(section.name, "function"),
          path: [{ level: 1, title: section.name, occurrence: 1 }],
          existing: undefined,
          template: section.content,
          reason: "changed",
        });
      }
      missingFuncs.push({
        name: section.name,
        start: section.start,
        end: section.end,
        content: section.content,
        conflict,
      });
      continue;
    }
    const oldSection = previous.get(section.name);
    const old = oldSection ? blocks(oldSection.content) : [];
    const next = blocks(section.content);
    const oldById = new Map(old.map((block) => [block.id, block]));
    const nextById = new Map(next.map((block) => [block.id, block]));
    for (const id of new Set([...oldById.keys(), ...nextById.keys()])) {
      const oldBlock = oldById.get(id);
      const newBlock = nextById.get(id);
      const current = oldBlock ? hash(oldBlock.content) : null;
      const incoming = newBlock ? hash(newBlock.content) : null;
      const prior = baseline[key(section.name, id)];
      let keep = false;
      let conflict = false;
      if (current === incoming) {
        keep = false;
      } else if (
        oldBlock &&
        newBlock &&
        withoutFormatting(oldBlock.content) ===
          withoutFormatting(newBlock.content)
      ) {
        keep =
          oldBlock.content.split(/\r?\n/).length >=
          newBlock.content.split(/\r?\n/).length;
      } else if (
        id.startsWith("layout:") &&
        !oldBlock?.content.trim() &&
        !newBlock?.content.trim()
      ) {
        keep = false;
      } else if (!prior && !oldBlock) {
        keep = false;
      } else if (
        prior &&
        current === prior.generated &&
        prior.selected === prior.generated
      ) {
        keep = false;
      } else if (
        prior &&
        current === prior.selected &&
        incoming === prior.generated &&
        prior.confirmed
      ) {
        keep = true;
      } else if (!prior && oldBlock?.legacyHash === current) {
        keep = false;
      } else if (id === "function-sideEffects") {
        keep = true;
      } else {
        conflict = true;
        keep = true;
        conflicts.push({
          key: key(section.name, id),
          path: [
            { level: 1, title: section.name, occurrence: 1 },
            {
              level: 2,
              title:
                labels[id] ??
                (id === "layout:start"
                  ? "Function heading"
                  : `Layout after ${labels[id.slice(7)]}`),
              occurrence: 1,
            },
          ],
          existing: oldBlock?.content,
          template: newBlock?.content,
          reason: "changed",
        });
      }
      plans.push({
        name: section.name,
        sectionStart: section.start,
        old,
        next,
        id,
        oldBlock,
        newBlock,
        keep,
        conflict,
      });
    }
  }
  const resolution =
    prompt && conflicts.length
      ? await choose(conflicts)
      : new Set(conflicts.map((item) => item.key));
  if (!resolution) return undefined;
  const selected = normalizeConflictResolution(resolution);
  const conflictKeys = new Set(conflicts.map((conflict) => conflict.key));
  for (const item of [...selected.keepExisting, ...selected.edits.keys()]) {
    if (!conflictKeys.has(item))
      throw new Error("Invalid generated-section conflict selection.");
  }

  const updated = { ...baseline };
  const edits: Array<{
    start: number;
    end: number;
    text: string;
    order: number;
  }> = [];
  for (const missing of missingFuncs) {
    const funcKey = key(missing.name, "function");
    const keepMissing = !missing.conflict || selected.keepExisting.has(funcKey);
    const edited = selected.edits.get(funcKey);
    if (keepMissing && edited !== undefined)
      throw new Error("Cannot edit a section that is not present.");
    const generatedHash = hash(missing.content);
    updated[funcKey] = {
      generated: generatedHash,
      selected: keepMissing ? null : hash(edited ?? missing.content),
      confirmed: !missing.conflict || prompt,
    };
    if (keepMissing) {
      edits.push({
        start: missing.start,
        end: missing.end,
        text: "",
        order: 0,
      });
    } else {
      const selectedBlocks = new Map(
        blocks(edited ?? missing.content).map((block) => [block.id, block]),
      );
      for (const block of blocks(missing.content)) {
        const generatedHash = hash(block.content);
        updated[key(missing.name, block.id)] = {
          generated: generatedHash,
          selected: selectedBlocks.has(block.id)
            ? hash(selectedBlocks.get(block.id)!.content)
            : null,
          confirmed: true,
        };
      }
      if (edited !== undefined)
        edits.push({
          start: missing.start,
          end: missing.end,
          text: edited,
          order: 0,
        });
    }
  }
  for (const plan of plans) {
    const planKey = key(plan.name, plan.id);
    const keep = plan.conflict ? selected.keepExisting.has(planKey) : plan.keep;
    const oldBlock = plan.oldBlock;
    const newBlock = plan.newBlock;
    const chosen = keep ? oldBlock : newBlock;
    if (chosen && oldBlock && newBlock) {
      const oldPrefix = oldBlock.raw.slice(
        0,
        oldBlock.contentStart - oldBlock.start,
      );
      const newPrefix = newBlock.raw.slice(
        0,
        newBlock.contentStart - newBlock.start,
      );
      if (
        withoutFormatting(oldPrefix) === withoutFormatting(newPrefix) &&
        oldPrefix.split(/\r?\n/).length > newPrefix.split(/\r?\n/).length
      ) {
        edits.push({
          start: plan.sectionStart + newBlock.start,
          end: plan.sectionStart + newBlock.contentStart,
          text: oldPrefix,
          order: 0,
        });
      }
    }
    const edited = selected.edits.get(planKey);
    if (edited !== undefined && !chosen)
      throw new Error("Cannot edit a section that is not present.");
    const content = edited ?? chosen?.content;
    updated[planKey] = {
      generated: newBlock ? hash(newBlock.content) : null,
      selected: content === undefined ? null : hash(content),
      confirmed: !plan.conflict || prompt,
    };
    if (chosen && newBlock && (keep || edited !== undefined)) {
      edits.push({
        start: plan.sectionStart + newBlock.contentStart,
        end: plan.sectionStart + newBlock.contentEnd,
        text: content!,
        order: 0,
      });
    } else if (!chosen && newBlock) {
      edits.push({
        start: plan.sectionStart + newBlock.start,
        end: plan.sectionStart + newBlock.end,
        text: "",
        order: 0,
      });
    } else if (chosen && !newBlock) {
      const i = plan.old.indexOf(chosen);
      let following: Block | undefined;
      for (
        let position = i + 1;
        position < plan.old.length && !following;
        position++
      )
        following = plan.next.find((item) => item.id === plan.old[position].id);
      let preceding: Block | undefined;
      for (let position = i - 1; position >= 0 && !preceding; position--)
        preceding = plan.next.find((item) => item.id === plan.old[position].id);
      const offset = following?.start ?? preceding?.end ?? 0;
      const raw =
        chosen.raw.slice(0, chosen.contentStart - chosen.start) +
        content +
        chosen.raw.slice(chosen.contentEnd - chosen.start);
      edits.push({
        start: plan.sectionStart + offset,
        end: plan.sectionStart + offset,
        text: `${raw}\n`,
        order: i,
      });
    }
  }
  let header = generated;
  for (const edit of edits.sort(
    (a, b) => b.start - a.start || b.order - a.order,
  ))
    header = header.slice(0, edit.start) + edit.text + header.slice(edit.end);
  const finalSections = new Map(
    getFuncSections(header).map((section) => [section.name, section.content]),
  );
  for (const plan of plans) {
    const edited = selected.edits.get(key(plan.name, plan.id));
    if (edited === undefined) continue;
    const section = finalSections.get(plan.name);
    if (
      !section ||
      blocks(section).find((block) => block.id === plan.id)?.content !== edited
    )
      throw new Error(
        "The edited content changes generated section markers or function headings.",
      );
  }
  for (const missing of missingFuncs) {
    const edited = selected.edits.get(key(missing.name, "function"));
    if (edited !== undefined) {
      const generatedIds = blocks(missing.content).map((block) => block.id);
      const editedIds = blocks(edited).map((block) => block.id);
      if (
        finalSections.get(missing.name) !== edited ||
        generatedIds.length !== editedIds.length ||
        generatedIds.some((id, i) => id !== editedIds[i])
      )
        throw new Error(
          "The edited content changes generated section markers or function headings.",
        );
    }
  }
  return { header, baseline: updated };
}
