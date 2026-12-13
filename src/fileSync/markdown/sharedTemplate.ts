import { getLineEnding } from "../../lineEnding";
import type { PropsTable } from "../../types";
import { parseMarkedSections, parseTemplateSections } from "./templateSections";
import { hasUsageExample } from "./usageExample";

const EXAMPLE_PLACEHOLDER = `## Example

---

[Add a representative usage example.]`;

const TEXT_INPUT_EXAMPLE = `## Example

---

\`\`\`tsx
<TextInput accessibilityLabel="Name" value={name} onChangeText={setName} />
\`\`\``;

/**
 *
 * @param body
 * @param title
 * @returns
 * @environment Needs review. Observed imports: `./templateSections`.
 */
export function sharedSections(body: string, title: string) {
  const sections = parseTemplateSections(body);
  return sections.filter(
    (section) =>
      section.path.length === 1 &&
      section.path[0].level === 2 &&
      section.path[0].title === title,
  );
}

function removeSharedContracts(body: string): string {
  const sections = parseTemplateSections(body);
  const ranges = sections.flatMap((section, index) => {
    if (
      section.path.length !== 1 ||
      section.path[0].level !== 2 ||
      section.path[0].title !== "Behavior contract"
    )
      return [];
    const next = sections
      .slice(index + 1)
      .find((item) => item.path.length === 1);
    return [{ start: section.start, end: next?.start ?? body.length }];
  });
  if (!ranges.length) return body;

  const preservedMarkers = parseMarkedSections(body).flatMap((section) => {
    const openingRange = ranges.findIndex(
      ({ start, end }) => section.start >= start && section.start < end,
    );
    const closingRange = ranges.findIndex(
      ({ start, end }) =>
        section.contentEnd >= start && section.contentEnd < end,
    );
    if (openingRange === closingRange) return [];
    return [
      ...(openingRange < 0
        ? []
        : [{ start: section.start, end: section.contentStart }]),
      ...(closingRange < 0
        ? []
        : [{ start: section.contentEnd, end: section.end }]),
    ];
  });
  let result = body;
  const lineEnding = getLineEnding(body);
  for (const range of ranges.reverse()) {
    const markers = preservedMarkers
      .filter(
        (marker) => marker.start >= range.start && marker.start < range.end,
      )
      .sort((a, b) => a.start - b.start)
      .map((marker) => body.slice(marker.start, marker.end))
      .join(lineEnding);
    result =
      result.slice(0, range.start) +
      (markers ? `${markers}${lineEnding}` : "") +
      result.slice(range.end);
  }
  return result;
}

/**
 *
 * @param template
 * @param tables
 * @param existingBody
 * @param hidden
 * @returns
 * @environment Needs review. Observed imports: `./templateSections`, `./usageExample`.
 */
export function prepareSharedTemplate(
  template: string,
  tables: PropsTable[],
  existingBody?: string,
  hidden = "",
): { template: string; body: string | undefined } {
  template = removeSharedContracts(template);
  if (existingBody !== undefined)
    existingBody = removeSharedContracts(existingBody);
  const exampleSections =
    existingBody === undefined ? [] : sharedSections(existingBody, "Example");
  const normalize = (content: string) => content.replace(/\r\n/g, "\n").trim();
  const hasChildren = (body: string, start: number, title: string) =>
    parseTemplateSections(body).some(
      (section) =>
        section.path.length > 1 &&
        section.path[0].title === title &&
        section.start > start,
    );
  const remove = (body: string, section: { start: number; end: number }) =>
    body.slice(0, section.start) + body.slice(section.end);
  const placeholders = [EXAMPLE_PLACEHOLDER, TEXT_INPUT_EXAMPLE];
  let effectiveTemplate = template;
  const candidates = sharedSections(template, "Example").sort(
    (a, b) => b.start - a.start,
  );
  for (const section of candidates) {
    if (
      !section.ambiguous &&
      placeholders.includes(normalize(section.content)) &&
      !hasChildren(template, section.start, section.path[0].title)
    )
      effectiveTemplate = remove(effectiveTemplate, section);
  }
  const example = exampleSections[0];
  const canRemoveExample =
    !hidden &&
    tables.length > 0 &&
    tables.every((table) => hasUsageExample(table.example)) &&
    existingBody !== undefined &&
    exampleSections.length === 1 &&
    !example.ambiguous &&
    normalize(example.content) === EXAMPLE_PLACEHOLDER &&
    !hasChildren(existingBody, example.start, "Example") &&
    sharedSections(effectiveTemplate, "Example").length === 0;
  let body = existingBody;
  if (body !== undefined && canRemoveExample) body = remove(body, example);
  return {
    template: effectiveTemplate,
    body,
  };
}
