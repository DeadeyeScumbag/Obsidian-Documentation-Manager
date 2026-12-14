import { hashContent as hash } from "../../hashContent";
import { getLineEnding } from "../../lineEnding";
import { mergeTemplateSections } from "./templateBody";
import {
  createTemplateBaseline,
  parseMarkedSections,
  parseTemplateSections,
  type TemplateBaseline,
  type TemplateSection,
} from "./templateSections";

export interface TemplateConflict {
  key: string;
  path: TemplateSection["path"];
  existing: string | undefined;
  template: string | undefined;
  reason: "changed" | "removed" | "unknown" | "ambiguous";
}

export interface ConflictSelection {
  keepExisting: ReadonlySet<string>;
  edits: ReadonlyMap<string, string>;
}

export type ConflictResolution = ReadonlySet<string> | ConflictSelection;

/**
 * Normalizes a conflict resolution into a consistent structure.
 * @param selection The conflict resolution to normalize.
 * @returns The normalized conflict selection.
 * @environment
 */
export function normalizeConflictResolution(
  selection: ConflictResolution,
): ConflictSelection {
  return "keepExisting" in selection
    ? selection
    : { keepExisting: selection, edits: new Map() };
}

export interface AddedTemplateSection {
  path: TemplateSection["path"];
  content: string;
}

interface SectionNode {
  section: TemplateSection;
  children: SectionNode[];
  key: string;
}

interface MergeNode {
  existing?: SectionNode;
  template?: SectionNode;
  keepExisting: boolean;
  children: MergeNode[];
}

/**
 * Serializes a heading path for use as a section key.
 * @param path The section heading path.
 * @returns The serialized key.
 */
function sectionKey(path: TemplateSection["path"]): string {
  return JSON.stringify(path);
}

function nodeKey(node: SectionNode): string {
  return (node.key ??= sectionKey(node.section.path));
}

function isTodoSection(path: TemplateSection["path"]): boolean {
  return path.some((heading) => /^to\s*do$/i.test(heading.title));
}

function hasChecklistTasks(content: string): boolean {
  return /^\s*[-*+]\s+\[([ x])\](?:\s|$)/im.test(content);
}

function removePreviouslyRecordedTodoTasks(
  content: string,
  todoTasks: readonly string[],
): string {
  if (!todoTasks.length) return content;
  const remaining = new Map<string, number>();
  for (const task of todoTasks) {
    remaining.set(task, (remaining.get(task) ?? 0) + 1);
  }
  const result: string[] = [];
  let position = 0;
  while (position < content.length) {
    let lineEnd = position;
    while (
      lineEnd < content.length &&
      content[lineEnd] !== "\r" &&
      content[lineEnd] !== "\n"
    )
      lineEnd++;
    const line = content.slice(position, lineEnd);
    let removeLine = false;
    if (!/^\s*[-*+]\s+\[([ x])\](?:\s|$)/i.test(line)) {
      result.push(line);
    } else {
      const normalized = line.trim().replace(/\[([ x])\]/i, "[ ]");
      const count = remaining.get(normalized) ?? 0;
      if (count) {
        remaining.set(normalized, count - 1);
        removeLine = true;
      } else result.push(line);
    }
    position = lineEnd;
    if (position < content.length) {
      const lineEnding =
        content[position] === "\r" && content[position + 1] === "\n"
          ? "\r\n"
          : content[position];
      if (!removeLine) result.push(lineEnding);
      position += lineEnding.length;
    }
  }
  if (position < content.length) result.push(content.slice(position));
  return result.join("");
}

/**
 * Builds a hierarchy of template sections from Markdown headings.
 * @param body The Markdown body.
 * @returns The root section node.
 */
function sectionTree(
  body: string,
  parsedSections?: TemplateSection[],
): SectionNode {
  const sections = parsedSections ?? parseTemplateSections(body);
  const root: SectionNode = {
    section: sections[0],
    children: [],
    key: sectionKey([]),
  };
  const nodes = new Map<string, SectionNode>([[root.key, root]]);
  for (const section of sections.slice(1)) {
    const node: SectionNode = {
      section,
      children: [],
      key: sectionKey(section.path),
    };
    const parentKey = sectionKey(section.path.slice(0, -1));
    const parent = nodes.get(parentKey);
    if (!parent) throw new Error("Invalid template section hierarchy.");
    parent.children.push(node);
    nodes.set(sectionKey(section.path), node);
  }
  return root;
}

/**
 * Merges a changed template into an existing body using the previous baseline.
 * @param existingBody The current document body.
 * @param template The new template body.
 * @param componentType The component kind for the new baseline.
 * @param baseline The previously applied template baseline, if available.
 * @param chooseSectionsToKeep Resolves conflicting and newly added sections.
 * @returns The merged body and new baseline, or undefined if the update is cancelled.
 * @environment
 */
export async function mergeTemplateBody(
  existingBody: string,
  template: string,
  componentType: string,
  baseline: TemplateBaseline | undefined,
  chooseSectionsToKeep: (
    conflicts: TemplateConflict[],
    additions: AddedTemplateSection[],
  ) => Promise<ConflictResolution | undefined>,
): Promise<{ body: string; baseline: TemplateBaseline } | undefined> {
  parseMarkedSections(existingBody);
  parseMarkedSections(template);
  const previous = new Map<string, TemplateBaseline["sections"][number]>();
  for (const section of baseline?.sections ?? []) {
    const key = sectionKey(section.path);
    if (previous.has(key))
      throw new Error("Duplicate section in template baseline.");
    previous.set(key, section);
  }
  const hashCache = new Map<string, string>();
  const cachedHash = (content: string): string => {
    const cached = hashCache.get(content);
    if (cached !== undefined) return cached;
    const hashed = hash(content);
    hashCache.set(content, hashed);
    return hashed;
  };

  const conflicts: TemplateConflict[] = [];
  const additions: AddedTemplateSection[] = [];
  const plan = (existing?: SectionNode, next?: SectionNode): MergeNode => {
    const section = existing?.section ?? next?.section;
    if (!section) throw new Error("Missing template section.");
    const key = existing
      ? nodeKey(existing)
      : next
        ? nodeKey(next)
        : sectionKey(section.path);
    const old = previous.get(key);
    const existingContent = existing?.section.content;
    const unsanitizedTemplateContent = next?.section.content;
    const emptyTodo =
      unsanitizedTemplateContent !== undefined &&
      existingContent !== undefined &&
      isTodoSection(section.path) &&
      !hasChecklistTasks(existingContent);
    const templateContent =
      emptyTodo && unsanitizedTemplateContent !== undefined
        ? removePreviouslyRecordedTodoTasks(
            unsanitizedTemplateContent,
            old?.todoTasks ?? [],
          )
        : unsanitizedTemplateContent;
    const templateNode =
      next &&
      templateContent !== undefined &&
      templateContent !== unsanitizedTemplateContent
        ? {
            ...next,
            section: { ...next.section, content: templateContent },
          }
        : next;
    const ambiguous = !!(
      old?.ambiguous ||
      existing?.section.ambiguous ||
      next?.section.ambiguous
    );
    let keepExisting = false;
    let reason: TemplateConflict["reason"] | undefined;

    if (existingContent === templateContent) {
      keepExisting = true;
    } else if (
      existingContent !== undefined &&
      templateContent !== undefined &&
      emptyTodo &&
      hasChecklistTasks(templateContent)
    ) {
      keepExisting = false;
    } else if (
      existingContent !== undefined &&
      templateContent !== undefined &&
      emptyTodo
    ) {
      keepExisting = true;
    } else if (templateContent === undefined) {
      if (old || !baseline) reason = "removed";
      else keepExisting = true;
    } else if (!old) {
      if (existingContent !== undefined)
        reason = ambiguous ? "ambiguous" : "unknown";
    } else if (ambiguous) {
      reason = "ambiguous";
    } else if (
      existingContent !== undefined &&
      cachedHash(existingContent) === old.hash
    ) {
      keepExisting = false;
    } else if (cachedHash(templateContent) === old.hash) {
      keepExisting = true;
    } else {
      reason = "changed";
    }

    if (reason) {
      conflicts.push({
        key,
        path: section.path,
        existing: existingContent,
        template: templateContent,
        reason,
      });
    } else if (!existing && next && !keepExisting) {
      additions.push({
        path: next.section.path,
        content: next.section.content,
      });
    }

    const existingChildren = existing?.children ?? [];
    const templateChildren = next?.children ?? [];
    const templateKeys = new Set(
      templateChildren.map((child) => nodeKey(child)),
    );
    const existingByKey = new Map(
      existingChildren.map((child) => [nodeKey(child), child]),
    );
    const before = new Map<string, SectionNode[]>();
    const trailing: SectionNode[] = [];
    let nextKey: string | undefined;
    for (let i = existingChildren.length - 1; i >= 0; i--) {
      const child = existingChildren[i];
      const childKey = nodeKey(child);
      if (templateKeys.has(childKey)) {
        nextKey = childKey;
      } else if (nextKey) {
        const group = before.get(nextKey) ?? [];
        group.unshift(child);
        before.set(nextKey, group);
      } else {
        trailing.unshift(child);
      }
    }

    const children: MergeNode[] = [];
    for (const child of templateChildren) {
      const childKey = nodeKey(child);
      for (const extra of before.get(childKey) ?? [])
        children.push(plan(extra));
      children.push(plan(existingByKey.get(childKey), child));
    }
    for (const extra of trailing) children.push(plan(extra));
    return { existing, template: templateNode, keepExisting, children };
  };

  const templateSections = parseTemplateSections(template);
  const root = plan(
    sectionTree(existingBody),
    sectionTree(template, templateSections),
  );
  const resolution = conflicts.length
    ? await chooseSectionsToKeep(conflicts, additions)
    : new Set<string>();
  if (!resolution) return undefined;
  const choices = normalizeConflictResolution(resolution);
  const conflictKeys = new Set(conflicts.map((conflict) => conflict.key));
  for (const key of [...choices.keepExisting, ...choices.edits.keys()]) {
    if (!conflictKeys.has(key))
      throw new Error("Invalid template conflict selection.");
  }

  const parts: Array<{ content: string; edited: boolean }> = [];
  const append = (node: MergeNode): void => {
    const section = node.existing?.section ?? node.template?.section;
    if (!section) throw new Error("Missing template section.");
    const key = node.existing
      ? nodeKey(node.existing)
      : node.template
        ? nodeKey(node.template)
        : sectionKey(section.path);
    const keepExisting = conflictKeys.has(key)
      ? choices.keepExisting.has(key)
      : node.keepExisting;
    const selected = keepExisting ? node.existing : node.template;
    if (choices.edits.has(key)) {
      if (!selected)
        throw new Error("Cannot edit a section that is not present.");
      parts.push({ content: choices.edits.get(key)!, edited: true });
    } else if (selected)
      parts.push({ content: selected.section.content, edited: false });
    for (const child of node.children) append(child);
  };
  append(root);

  const lineEnding = getLineEnding(template);
  const bodyParts: string[] = [];
  let bodyLength = 0;
  let lastCharacter: string | undefined;
  const editedRanges: Array<{ start: number; end: number }> = [];
  for (const part of parts) {
    if (
      bodyLength > 0 &&
      part.content &&
      lastCharacter !== "\n" &&
      lastCharacter !== "\r"
    ) {
      bodyParts.push(lineEnding);
      bodyLength += lineEnding.length;
      lastCharacter = lineEnding.at(-1);
    }
    const start = bodyLength;
    bodyParts.push(part.content);
    bodyLength = start + part.content.length;
    lastCharacter = part.content ? part.content.at(-1) : lastCharacter;
    if (part.edited) editedRanges.push({ start, end: bodyLength });
  }
  const body = bodyParts.join("");
  parseMarkedSections(body);
  const mergedBody = mergeTemplateSections(existingBody, body, editedRanges);
  parseMarkedSections(mergedBody);
  return {
    body: mergedBody,
    baseline: createTemplateBaseline(componentType, template, templateSections),
  };
}
