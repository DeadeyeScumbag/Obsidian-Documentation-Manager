import { Bug, DocProps, PropsTable } from "@Types";
import {
  mdYAMLHeader,
  renderPropsSection,
  mdBugs,
  mdDescription,
  mdNotes,
} from "@Markdown";

export function mdHeader(
  docProps: DocProps,
  props: PropsTable | PropsTable[],
  description = "{{description}}",
  notes = "{{notes}}",
  bugList?: Bug[],
): string {
  const propTables = (Array.isArray(props) ? props : [props])
    .map(renderPropsSection)
    .join("\n");

  return [
    mdYAMLHeader(docProps),
    mdDescription(description),
    propTables,
    mdNotes(notes),
    mdBugs(bugList),
  ].join("");
}
