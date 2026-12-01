import path from "node:path";
import YAML from "yaml";
import type {
  Bug,
  DocProps,
  FileName,
  IntRange,
  MDSrcLink,
  PropDefinition,
  PropsTable,
  Table,
  TableCell,
  TableRow,
} from "./watcher.types";
import {
  CELL_STYLE_CENTER,
  CELL_STYLE_LEFT,
  mdCheckboxString,
  PROPS_TABLE_HEADER,
  SOURCE_FILE_EXTENSIONS,
} from "./constants";

function createLeftCell(id: string, value: string): TableCell {
  return { id, value, style: CELL_STYLE_LEFT };
}

function createCenteredCell(id: string, value: string): TableCell {
  return { id, value, style: CELL_STYLE_CENTER };
}

function mdIDTag(id: string, value: string): string {
  return `\n<!-- id:${id} -->\n${value}\n<!-- /id:${id} -->`;
}

function mdCode(content: string, newLine = false): string {
  return `${newLine ? "\n" : ""}<code>${content}</code>`;
}

function mdHtmlLink(content: string, href: string): string {
  return `<a href="${href}">${content}</a>`;
}

function mdCheckbox(label: string): string {
  return `${mdCheckboxString} ${label}`;
}

function mdHeading(content: string, level: IntRange<1, 6>): string {
  return `\n${"#".repeat(level)} ${content}\n---`;
}

function mdTableCell(
  rowID: string,
  cell: TableCell,
  isHeader: boolean,
): string {
  const cellID = `${rowID}.${cell.id}`;
  const tag = isHeader ? "th" : "td";
  const style = cell.style ? ` style="${cell.style}"` : "";

  return mdIDTag(cellID, `<${tag}${style}>${cell.value}</${tag}>`);
}

function mdTableRow(tableID: string, row: TableRow): string {
  const rowID = `${tableID}.${row.id}`;
  const cells = row.content
    .map((cell) => mdTableCell(rowID, cell, row.header ?? false))
    .join("");

  return mdIDTag(rowID, `<tr>${cells}\n</tr>`);
}

function mdTable(table: Table): string {
  return mdIDTag(
    table.id,
    `<table>${table.content.map((row) => mdTableRow(table.id, row)).join("")}\n</table>`,
  );
}

function mdYAMLHeader(props: DocProps): string {
  return `---\n${YAML.stringify(props)}---${mdHeading("Documentation", 1)}`;
}

function mdDescription(description: string): string {
  return `${mdHeading("Description", 2)}${mdIDTag("description", description)}`;
}

function mdPropsTable(
  tableDef: Table,
  intersection: string | undefined,
  returnType: string,
): string {
  const extendSection = mdIDTag(
    "extends",
    intersection ? `### Extends: ${intersection}` : "",
  );
  const tableSection =
    tableDef.content.length > 1 ? mdTable(tableDef) : mdIDTag("propsTable", "");
  const returnSection = mdIDTag("returns", `### Returns: ${returnType}`);

  return `${mdHeading("Props", 2)}${extendSection}${tableSection}\n${returnSection}\n`;
}

function renderPropsSection(props: PropsTable): string {
  return mdPropsTable(
    {
      ...props.table,
      content: [PROPS_TABLE_HEADER, ...props.table.content],
    },
    props.extends,
    props.returns,
  );
}

function mdNotes(notes: string): string {
  return `${mdHeading("Notes", 2)}${mdIDTag("notes", notes)}`;
}

function mdBug(bug: Bug): string {
  const label = `${mdHtmlLink(bug.title, bug.link)} - ${bug.description}`;
  return mdIDTag(`bug.${bug.id}`, mdCheckbox(label));
}

function mdBugs(bugList?: Bug[]): string {
  const heading = mdHeading("Bugs", 2);

  return bugList
    ? `${heading}${bugList.map(mdBug).join("")}`
    : `${heading}${mdIDTag("bugs", "")}`;
}

function isSrcFileName(fileName: string): fileName is FileName {
  return SOURCE_FILE_EXTENSIONS.entries().some(([, extension]) =>
    fileName.endsWith(extension),
  );
}

export function mdSrcLink(filePath: string): MDSrcLink {
  const fileName = path.basename(filePath);

  if (!isSrcFileName(fileName)) {
    throw new Error(
      `Expected a ${SOURCE_FILE_EXTENSIONS.keys()} file: ${fileName}`,
    );
  }

  return `[${fileName}](vscode:${filePath})`;
}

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

export function mdLink(content: string, targetPath: string): string {
  return `[${content}](${targetPath})`;
}

export function propToTableRow(prop: PropDefinition): TableRow {
  return {
    id: prop.propName,
    content: [
      createLeftCell("name", mdCode(prop.propName)),
      createCenteredCell("type", mdCode(prop.propType)),
      createCenteredCell("req", mdCode(String(prop.required))),
      createCenteredCell("default", mdCode(prop.default)),
      createLeftCell("desciption", prop.description),
    ],
  };
}
