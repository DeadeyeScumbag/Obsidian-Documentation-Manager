import { getFuncSections } from "./blocks/propTables";
import { bugMarkerPositions, renderJsDocBug } from "./jsDocBugs";
import { hashNormalizedMD as hash } from "./normalizedHash";
import { getLineEnding } from "../../lineEnding";

export interface FunctionBugEntry {
  description: string;
  sourceLink?: string;
}

const opening = "<!-- odm:function-bugs:";
const closing = "<!-- /odm:function-bugs -->";
const footerPattern =
  /\r?\n(?=(?:[ \t]*\r?\n)+[ \t]*---[ \t]*\r?\n(?:[ \t]*\r?\n)*[ \t]*<br[ \t]*\/?>[ \t]*\r?\n(?:[ \t]*\r?\n)*[ \t]*<br[ \t]*\/?>)/i;
const emptyFooterPattern =
  /^(?:[ \t]*\r?\n)*[ \t]*---[ \t]*\r?\n(?:[ \t]*\r?\n)*[ \t]*<br[ \t]*\/?>[ \t]*\r?\n(?:[ \t]*\r?\n)*[ \t]*<br[ \t]*\/?>/i;

/**
 * Removes verified generated bug blocks before resolving function collisions.
 * @param header The Markdown header.
 * @returns The header without generated function bug entries.
 * @environment Needs review. Observed imports: `./jsDocBugs`, `./blocks/propTables`.
 */
export function stripFuncBugBlocks(header: string): string {
  const { starts, ends } = bugMarkerPositions(header, "function");
  if (starts.length !== ends.length)
    throw new Error(
      "Invalid function bug markers. Restore or remove both markers before syncing.",
    );
  for (let i = starts.length - 1; i >= 0; i--) {
    const start = starts[i];
    const end = ends[i] + closing.length;
    const match =
      /^<!-- odm:function-bugs:([a-f0-9]{64}) -->\r?\n([\s\S]*?)\r?\n<!-- \/odm:function-bugs -->$/.exec(
        header.slice(start, end),
      );
    if (!match || hash(match[2]) !== match[1])
      throw new Error(
        "Generated function bugs were edited. Move manual notes outside their markers or restore the generated entries before syncing.",
      );
    header = header.slice(0, start).replace(/\r?\n$/, "") + header.slice(end);
  }
  for (const section of getFuncSections(header).reverse()) {
    if (/^### Bugs[ \t]*\r?$/m.test(section.content)) continue;
    const footer = footerPattern.exec(section.content);
    if (!footer) continue;
    const position = section.start + footer.index + footer[0].length;
    const lineEnding = footer[0];
    header = `${header.slice(0, position)}### Bugs${lineEnding}${header.slice(position)}`;
  }
  return header;
}

/**
 * Adds source and called-function bugs to their function sections.
 * @param header The Markdown header without generated function bug blocks.
 * @param bugs Bugs keyed by documented function name.
 * @returns The header with generated function bug blocks.
 * @environment Needs review. Observed imports: `./blocks/propTables`, `./jsDocBugs`.
 */
export function updateFuncBugSections(
  header: string,
  bugs: ReadonlyMap<string, readonly FunctionBugEntry[]>,
): string {
  const sections = getFuncSections(header);
  for (const section of sections.reverse()) {
    const entries = bugs.get(section.name) ?? [];
    const headings = [...section.content.matchAll(/^### Bugs[ \t]*\r?$/gm)];
    if (!entries.length) {
      if (headings.length === 1) {
        const heading = headings[0];
        const remainder = section.content.slice(
          heading.index + heading[0].length,
        );
        if (emptyFooterPattern.test(remainder)) {
          const end = section.start + heading.index + heading[0].length;
          header =
            header.slice(0, section.start + heading.index) +
            header.slice(end).replace(/^\r?\n/, "");
        }
      }
      continue;
    }
    let headingEnd = headings.length === 1
      ? headings[0].index + headings[0][0].length
      : undefined;
    if (!headings.length) {
      const footer = footerPattern.exec(section.content);
      if (footer) {
        const position = section.start + footer.index + footer[0].length;
        header = `${header.slice(0, position)}### Bugs${footer[0]}${header.slice(position)}`;
        headingEnd = footer.index + footer[0].length + "### Bugs".length;
      }
    }
    if (headingEnd === undefined)
      throw new Error(
        `Cannot update bugs for ${section.name}: expected one Bugs heading.`,
      );
    const lineEnding = getLineEnding(section.content);
    const rendered = entries
      .map(
        (bug) =>
          `${renderJsDocBug(bug.description)}${bug.sourceLink ? ` - ${bug.sourceLink}` : ""}`,
      )
      .join("\n");
    const block =
      `${opening}${hash(rendered)} -->\n${rendered}\n${closing}`.replace(
        /\n/g,
        lineEnding,
      );
    const position = section.start + headingEnd;
    header = `${header.slice(0, position)}${lineEnding}${block}${header.slice(position)}`;
  }
  return header;
}
