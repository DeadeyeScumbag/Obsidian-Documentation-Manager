import { Bug, DocProps, PropsTable } from "../../../types";
import type { ParsedYamlHeader, SourceYamlProps } from "./yamlHeader";
import { mdYAMLHeader, renderPropsSection, mdBugs } from "..";

/**
 * Renders the documentation header with properties, notes, and bugs
 * @param docProps The generated document properties.
 * @param props The property tables to render.
 * @param notes The notes content or template placeholder.
 * @param bugList The optional bugs to render.
 * @param existingYaml The existing YAML document to update, if any.
 * @param lineEnding The line ending to use when updating YAML.
 * @returns The rendered Markdown header.
 * @bug The optional bugs to render.
 * @environment Needs review. Observed imports: `..`.
 */
export function mdHeader(
  docProps: DocProps | SourceYamlProps,
  props: PropsTable | PropsTable[],
  notes = "{{notes}}",
  bugList?: Bug[],
  existingYaml?: ParsedYamlHeader,
  lineEnding: "\n" | "\r\n" = "\n",
): string {
  const propTables = (Array.isArray(props) ? props : [props])
    .map(renderPropsSection)
    .join("\n");

  return [
    mdYAMLHeader(docProps, existingYaml, lineEnding),
    propTables,
    notes ? `\n${notes}` : "",
    mdBugs(bugList),
  ].join("");
}
