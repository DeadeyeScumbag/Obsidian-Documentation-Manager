import { PROPS_TABLE_HEADER } from "../../../config";
import {
  FunctionMetaData,
  PropDefinition,
  PropsTable,
  Table,
  TableRow,
} from "../../../types";
import {
  mdCode,
  mdHeading,
  mdIDMarker,
  createCenteredCell,
  createLeftCell,
  mdTable,
} from "..";
import { extractIdBlock } from "./idBlocks";

/**
 * Finds generated function sections while masking editable blocks.
 * @param markdown The Markdown content.
 * @returns Function names and section contents.
 */
function getFunctionSections(
  markdown: string,
): Array<{ name: string; content: string }> {
  const structure = markdown.replace(
    /<!-- id:(functionDescription|example|functionNotes) -->[\s\S]*?<!-- \/id:\1 -->/g,
    (block) => block.replace(/[^\r\n]/g, " "),
  );
  const headings = [
    ...structure.matchAll(
      /^# ([^\r\n]+)\r?\n---\r?\n(?:### Description\r?\n---\r?\n)?[ \t\r\n]*## Props\r?\n---\r?$|^## Props: ([^\r\n]+)\r?\n---\r?$/gm,
    ),
  ];
  return headings.map((heading, index) => {
    const start = heading.index;
    const endOfHeading = start + heading[0].length;
    const endHeading = /^## (?:Notes|Bugs)\r?\n---\r?$/gm;
    endHeading.lastIndex = endOfHeading;
    const end = Math.min(
      headings[index + 1]?.index ?? markdown.length,
      endHeading.exec(structure)?.index ?? markdown.length,
    );
    return {
      name: heading[1] ?? heading[2],
      content: markdown.slice(start, end),
    };
  });
}

/**
 * Preserves excluded function sections and restores sections that become active again.
 * @param markdown The existing document header.
 * @param propTables The currently selected function tables.
 * @returns The cleaned header, sections available for merging, and hidden-section metadata.
 */
export function prepareFunctionSections(
  markdown: string,
  propTables: PropsTable[],
): {
  header: string;
  sections: string;
  hidden: string;
} {
  const marker = /\n<!-- odm:excluded-functions:([^>]*) -->/g;
  const matches = [...markdown.matchAll(marker)];
  if (matches.length > 1)
    throw new Error("Duplicate excluded-function metadata.");
  const retained = new Map<string, string>();
  if (matches.length) {
    const encoded = matches[0][1];
    if (!/^[A-Za-z0-9_-]+$/.test(encoded))
      throw new Error("Invalid excluded-function metadata.");
    const parsed: unknown = JSON.parse(
      Buffer.from(encoded, "base64url").toString("utf8"),
    );
    if (
      !Array.isArray(parsed) ||
      !parsed.every(
        (entry: unknown) =>
          Array.isArray(entry) &&
          entry.length === 2 &&
          typeof entry[0] === "string" &&
          typeof entry[1] === "string",
      )
    )
      throw new Error("Invalid excluded-function metadata.");
    for (const [name, content] of parsed) retained.set(name, content);
  }

  const header = markdown.replace(marker, "");
  const sections = getFunctionSections(header);
  const active = new Set(propTables.map((table) => table.name));
  const present = new Set(sections.map((section) => section.name));
  const restored = [...retained].filter(
    ([name]) => active.has(name) && !present.has(name),
  );
  for (const { name, content } of sections) {
    if (!active.has(name)) retained.set(name, content);
  }
  for (const name of active) retained.delete(name);

  return {
    header,
    sections: [header, ...restored.map(([, content]) => content)].join("\n"),
    hidden: retained.size
      ? `\n<!-- odm:excluded-functions:${Buffer.from(JSON.stringify([...retained])).toString("base64url")} -->`
      : "",
  };
}

/**
 * Preserves existing examples and fills empty generated property descriptions.
 * @param propTables The generated function tables.
 * @param existingDescriptions Existing descriptions keyed by function and property.
 * @param existingMarkdown The existing Markdown containing function examples.
 * @returns The merged function tables.
 */
export function mergePropDescriptions(
  propTables: PropsTable[],
  existingDescriptions: Map<string, Map<string, string>>,
  existingMarkdown = "",
): PropsTable[] {
  const examples = new Map<string, string>();
  for (const section of getFunctionSections(existingMarkdown)) {
    const example = extractIdBlock(section.content, "example");
    if (example !== undefined) examples.set(section.name, example);
  }

  return propTables.map((propTable) => ({
    ...propTable,
    example: examples.get(propTable.name) ?? propTable.example,
    table: {
      ...propTable.table,
      content: propTable.table.content.map((row) => {
        const preserved = existingDescriptions.get(propTable.name)?.get(row.id);
        if (!preserved) return row;

        return {
          ...row,
          content: row.content.map((cell) =>
            cell.id === "desciption" && !cell.value.trim()
              ? { ...cell, value: preserved }
              : cell,
          ),
        };
      }),
    },
  }));
}

/**
 * Extracts nonempty property descriptions from marked function tables.
 * @param markdown The existing Markdown content.
 * @returns Descriptions keyed by function and property name.
 */
export function extractExistingPropDescriptions(
  markdown: string,
): Map<string, Map<string, string>> {
  const descriptions = new Map<string, Map<string, string>>();
  const pattern =
    /<!-- id:propsTable\.([^.\s]+)\.desciption -->\r?\n<td[^>]*>([\s\S]*?)<\/td>\r?\n<!-- \/id:propsTable\.\1\.desciption -->/g;

  for (const section of getFunctionSections(markdown)) {
    const tableStart = section.content.indexOf("<!-- id:propsTable -->");
    if (tableStart === -1) continue;
    const tableEnd = section.content.indexOf(
      "<!-- /id:propsTable -->",
      tableStart,
    );
    if (tableEnd === -1) continue;

    const properties = new Map<string, string>();
    for (const match of section.content
      .slice(tableStart, tableEnd)
      .matchAll(pattern)) {
      const [, propName, description] = match;
      if (description.trim()) properties.set(propName, description);
    }
    if (properties.size) descriptions.set(section.name, properties);
  }

  return descriptions;
}

/**
 * Converts a property definition into a documentation table row.
 * @param prop The property definition.
 * @returns The formatted table row.
 */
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

/**
 * Converts function metadata into a property table and section content.
 * @param meta The function metadata.
 * @returns The documentation table definition.
 */
export function metaToPropTable(meta: FunctionMetaData): PropsTable {
  const rows = meta.arguments.flatMap((arg): TableRow[] =>
    "properties" in arg
      ? arg.properties.map(propToTableRow)
      : [
          propToTableRow({
            propName: arg.name,
            propType: arg.type,
            required: arg.required,
            default: arg.default,
            description: arg.description,
          }),
        ],
  );
  const singleArg = meta.arguments.length === 1 ? meta.arguments[0] : undefined;

  return {
    name: meta.name,
    table: { id: "propsTable", content: rows },
    extends:
      singleArg && "extends" in singleArg ? singleArg.extends : undefined,
    returns: meta.return,
    description: meta.description,
    example:
      meta.example === undefined
        ? undefined
        : `### Usage example\n\n\`\`\`ts\n${meta.example}\n\`\`\``,
    notes: meta.notes,
  };
}

/**
 * Renders a function's properties, inherited types, return type, and example.
 * @param tableDef The property table to render.
 * @param intersection The optional inherited type text.
 * @param returnType The function return type.
 * @param example The optional Markdown usage example.
 * @returns The marked Markdown properties section.
 */
export function mdPropsTable(
  tableDef: Table,
  intersection: string | undefined,
  returnType: string,
  example?: string,
): string {
  const extendSection = mdIDMarker(
    "extends",
    intersection ? `### Extends: ${intersection}` : "",
  );
  const tableSection =
    tableDef.content.length > 1
      ? mdTable(tableDef)
      : mdIDMarker("propsTable", "");
  const escapedReturnType = returnType
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
  const returnSection = mdIDMarker(
    "returns",
    `### Returns: ${escapedReturnType}`,
  );
  const exampleSection =
    example === undefined ? "" : mdIDMarker("example", example);

  return `${mdHeading("Props", 2)}${extendSection}${tableSection}\n${returnSection}${exampleSection}\n`;
}

/**
 * Renders a complete function documentation section.
 * @param props The function's table, description, example, and notes.
 * @returns The marked Markdown function section.
 */
export function renderPropsSection(props: PropsTable): string {
  const descriptionSection = mdIDMarker(
    "functionDescription",
    props.description ?? "",
  );
  const propsSection = mdPropsTable(
    {
      ...props.table,
      content: [
        { ...PROPS_TABLE_HEADER, header: true },
        ...props.table.content,
      ],
    },
    props.extends,
    props.returns,
    props.example,
  );
  const notes = props.notes?.map((note) => `- ${note}`).join("\n") ?? "";
  const notesSection = notes
    ? mdIDMarker("functionNotes", `${mdHeading("Notes", 2)}\n${notes}`)
    : "";
  return (
    mdHeading(props.name, 1) + descriptionSection + propsSection + notesSection
  );
}
