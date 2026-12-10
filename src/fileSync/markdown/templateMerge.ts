import { createHash } from "node:crypto";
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
 *
 * @param selection
 * @returns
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

/**
 * Hashes template section content.
 * @param content The section content.
 * @returns The hexadecimal SHA-256 hash.
 */
function hash(content: string): string {
  return createHash("sha256").update(content).digest("hex");
}

/**
 * Builds a hierarchy of template sections from Markdown headings.
 * @param body The Markdown body.
 * @returns The root section node.
 */
function sectionTree(body: string): SectionNode {
  const sections = parseTemplateSections(body);
  const root: SectionNode = { section: sections[0], children: [] };
  const nodes = new Map<string, SectionNode>([[sectionKey([]), root]]);
  for (const section of sections.slice(1)) {
    const node: SectionNode = { section, children: [] };
    const parent = nodes.get(sectionKey(section.path.slice(0, -1)));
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
 * @environment Needs review. Observed imports: `./templateSections`, `./templateBody`.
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

  const conflicts: TemplateConflict[] = [];
  const additions: AddedTemplateSection[] = [];
  const plan = (existing?: SectionNode, next?: SectionNode): MergeNode => {
    const section = existing?.section ?? next?.section;
    if (!section) throw new Error("Missing template section.");
    const key = sectionKey(section.path);
    const old = previous.get(key);
    const existingContent = existing?.section.content;
    const templateContent = next?.section.content;
    const ambiguous = !!(
      old?.ambiguous ||
      existing?.section.ambiguous ||
      next?.section.ambiguous
    );
    let keepExisting = false;
    let reason: TemplateConflict["reason"] | undefined;

    if (existingContent === templateContent) {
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
      hash(existingContent) === old.hash
    ) {
      keepExisting = false;
    } else if (hash(templateContent) === old.hash) {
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
      templateChildren.map((child) => sectionKey(child.section.path)),
    );
    const existingByKey = new Map(
      existingChildren.map((child) => [sectionKey(child.section.path), child]),
    );
    const before = new Map<string, SectionNode[]>();
    const trailing: SectionNode[] = [];
    let nextKey: string | undefined;
    for (let index = existingChildren.length - 1; index >= 0; index--) {
      const child = existingChildren[index];
      const childKey = sectionKey(child.section.path);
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
      const childKey = sectionKey(child.section.path);
      for (const extra of before.get(childKey) ?? [])
        children.push(plan(extra));
      children.push(plan(existingByKey.get(childKey), child));
    }
    for (const extra of trailing) children.push(plan(extra));
    return { existing, template: next, keepExisting, children };
  };

  const root = plan(sectionTree(existingBody), sectionTree(template));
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
    const key = sectionKey(section.path);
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

  const lineEnding = template.includes("\r\n") ? "\r\n" : "\n";
  let body = "";
  const editedRanges: Array<{ start: number; end: number }> = [];
  for (const part of parts) {
    if (body && part.content && !/[\r\n]$/.test(body)) body += lineEnding;
    const start = body.length;
    body += part.content;
    if (part.edited) editedRanges.push({ start, end: body.length });
  }
  parseMarkedSections(body);
  const mergedBody = mergeTemplateSections(existingBody, body, editedRanges);
  parseMarkedSections(mergedBody);
  return {
    body: mergedBody,
    baseline: createTemplateBaseline(componentType, template),
  };
}
