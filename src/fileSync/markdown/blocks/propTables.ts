import { hashNormalizedMarkdown as detailHash } from "../normalizedHash";
import { decodeMetadata, encodeMetadata } from "../encodedMetadata";
import { isStringPair } from "../../../isStringPair";
import { PROPS_TABLE_HEADER } from "../../../config";
import {
  FunctionMetaData,
  FunctionDetails,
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
import {
  FUNCTION_DETAIL_KEYS,
  FUNCTION_DETAIL_LABELS,
  functionDetailId,
} from "../functionDetails";

function renderFunctionDetail(
  key: keyof FunctionDetails,
  value: string,
  baseline: string,
  heading = true,
): string {
  const id = functionDetailId(key);
  return `${heading ? `\n### ${FUNCTION_DETAIL_LABELS[key]}\n` : ""}${mdIDMarker(id, value)}\n<!-- odm:function-detail-hash:${id}:${detailHash(baseline)} -->\n`;
}

/**
 * Finds generated function sections while masking editable blocks.
 * @param markdown The Markdown content.
 * @returns Function names and section contents.
 * @environment
 */
export function getFunctionSections(
  markdown: string,
): Array<{ name: string; content: string; start: number; end: number }> {
  const structure = markdown.replace(
    /<!-- id:(functionDescription|example|functionNotes|function-(?:returnDetails|sideEffects|failureBehavior|environment)) -->[\s\S]*?<!-- \/id:\1 -->/g,
    (block) => block.replace(/[^\r\n]/g, " "),
  );
  const headings = [
    ...structure.matchAll(
      /^# ([^\r\n]+)\r?\n(?:[ \t]*\r?\n)*---[ \t]*\r?\n[ \t\r\n]*(?:## (?:Properties|Arguments)[ \t]*\r?\n(?:[ \t]*\r?\n)*---[ \t]*\r?)?/gm,
    ),
  ];
  if (!headings.length) return [];
  const endHeading =
    /^## (?:Notes|Bugs)[ \t]*\r?\n(?:[ \t]*\r?\n)*---[ \t]*\r?$/gm;
  let nextEnd = endHeading.exec(structure);
  return headings.map((heading, index) => {
    const start = heading.index;
    const endOfHeading = start + heading[0].length;
    while (nextEnd && nextEnd.index < endOfHeading)
      nextEnd = endHeading.exec(structure);
    const end = Math.min(
      headings[index + 1]?.index ?? markdown.length,
      nextEnd?.index ?? markdown.length,
    );
    return {
      name: heading[1].replace(/[ \t]+$/, ""),
      content: markdown.slice(start, end),
      start,
      end,
    };
  });
}

/**
 * Indexes function sections, marking duplicate names as ambiguous.
 * @param markdown The Markdown content.
 * @returns Sections keyed by name, or undefined for duplicate names.
 * @environment
 */
export function getUniqueFunctionSections(
  markdown: string,
): Map<string, ReturnType<typeof getFunctionSections>[number] | undefined> {
  const sections = new Map<
    string,
    ReturnType<typeof getFunctionSections>[number] | undefined
  >();
  for (const section of getFunctionSections(markdown))
    sections.set(
      section.name,
      sections.has(section.name) ? undefined : section,
    );
  return sections;
}

/**
 * Preserves excluded function sections and restores sections that become active again.
 * @param markdown The existing document header.
 * @param propTables The currently selected function tables.
 * @returns The cleaned header, sections available for merging, and hidden-section metadata.
 * @environment Needs review. Observed runtime references: `Buffer`.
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
    const parsed = decodeMetadata(
      matches[0][1],
      "Invalid excluded-function metadata.",
    );
    if (!Array.isArray(parsed) || !parsed.every(isStringPair))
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
      ? `\n<!-- odm:excluded-functions:${encodeMetadata([...retained])} -->`
      : "",
  };
}

/**
 * Preserves existing examples and fills empty generated property descriptions.
 * @param propTables The generated function tables.
 * @param existingDescriptions Existing descriptions keyed by function and property.
 * @param existingMarkdown The existing Markdown containing function examples.
 * @returns The merged function tables.
 * @environment Needs review. Observed imports: `./idBlocks`, `../functionDetails`.
 */
export function mergePropDescriptions(
  propTables: PropsTable[],
  existingDescriptions: Map<string, Map<string, string>>,
  existingMarkdown = "",
): PropsTable[] {
  const examples = new Map<string, string>();
  const sections = new Map<string, string>();
  for (const section of getFunctionSections(existingMarkdown)) {
    const example = extractIdBlock(section.content, "example");
    if (example !== undefined) examples.set(section.name, example);
    sections.set(section.name, section.content);
  }

  return propTables.map((propTable) => {
    const section = sections.get(propTable.name);
    const previousDescription =
      section && extractIdBlock(section, "functionDescription");
    const descriptionHash = section
      ? /<!-- \/id:functionDescription -->\r?\n<!-- odm:description-hash:([a-f0-9]{64}) -->/.exec(
          section,
        )?.[1]
      : undefined;
    const preserveDescription =
      previousDescription !== undefined &&
      (!descriptionHash || detailHash(previousDescription) !== descriptionHash);
    const details = propTable.details && { ...propTable.details };
    const previousExample = examples.get(propTable.name);
    const exampleHash = section
      ? /<!-- \/id:example -->\r?\n<!-- odm:example-hash:([a-f0-9]{64}) -->/.exec(
          section,
        )?.[1]
      : undefined;
    const preserveExample =
      previousExample !== undefined &&
      (!exampleHash || detailHash(previousExample) !== exampleHash);
    if (section && details) {
      for (const key of FUNCTION_DETAIL_KEYS) {
        const id = functionDetailId(key);
        const previous = extractIdBlock(section, id);
        const baseline = new RegExp(
          `<!-- odm:function-detail-hash:${id}:([a-f0-9]{64}) -->`,
        ).exec(section)?.[1];
        if (
          previous !== undefined &&
          (!baseline || detailHash(previous) !== baseline)
        )
          details[key] = previous;
      }
    }
    return {
      ...propTable,
      description: preserveDescription
        ? previousDescription
        : propTable.description,
      descriptionBaseline: propTable.description ?? "",
      details,
      detailsBaseline: propTable.details,
      example: preserveExample ? previousExample : propTable.example,
      exampleBaseline: propTable.example,
      table: {
        ...propTable.table,
        content: propTable.table.content.map((row) => {
          const preserved = existingDescriptions
            .get(propTable.name)
            ?.get(row.id);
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
    };
  });
}

/**
 * Extracts nonempty property descriptions from marked function tables.
 * @param markdown The existing Markdown content.
 * @returns Descriptions keyed by function and property name.
 * @environment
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
 * @environment Needs review. Observed imports: `..`.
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
 * @environment Needs review. Observed imports: `../../../types`.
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
  const generatedExample =
    meta.exampleMarkdown ??
    (meta.example === undefined
      ? undefined
      : `### Usage example\n\n\`\`\`ts\n${meta.example}\n\`\`\``);

  return {
    name: meta.name,
    table: { id: "propsTable", content: rows },
    hasArguments: meta.arguments.length > 0,
    argumentsHeading:
      meta.arguments.length === 0
        ? undefined
        : meta.arguments.some((arg) => "properties" in arg)
          ? "Properties"
          : "Arguments",
    extends:
      singleArg && "extends" in singleArg ? singleArg.extends : undefined,
    returns: meta.return,
    description: meta.description,
    descriptionBaseline: meta.description ?? "",
    example: generatedExample,
    exampleBaseline: generatedExample,
    notes: meta.notes,
    details: meta.details,
  };
}

/**
 * Renders a function's properties, inherited types, return type, and example.
 * @param tableDef The property table to render.
 * @param intersection The optional inherited type text.
 * @param returnType The function return type.
 * @param example The optional Markdown usage example.
 * @param exampleBaseline The generated example used to identify edits.
 * @returns The marked Markdown properties section.
 * @param hasArguments Indicates if the function has arguments.
 * @param argumentsHeading The heading to use for the arguments section, either "Properties" or "Arguments".
 * @param returnDetails The optional return description.
 * @param returnDetailsBaseline The generated return description used to identify edits.
 * @environment Needs review. Observed imports: `..`.
 */
export function mdPropsTable(
  tableDef: Table,
  intersection: string | undefined,
  returnType: string,
  example?: string,
  exampleBaseline?: string,
  hasArguments?: boolean,
  argumentsHeading?: "Properties" | "Arguments",
  returnDetails?: string,
  returnDetailsBaseline?: string,
): string {
  const includeArguments = hasArguments ?? tableDef.content.length > 1;
  const argumentHeading =
    argumentsHeading ??
    (tableDef.content.length > 1 ? "Properties" : undefined);
  const argumentSection = includeArguments
    ? `${mdHeading(argumentHeading ?? "Arguments", 2)}${mdIDMarker(
        "extends",
        intersection ? `### Extends: ${intersection}` : "",
      )}${
        tableDef.content.length > 1
          ? mdTable(tableDef)
          : mdIDMarker("propsTable", "")
      }`
    : "";
  const escapedReturnType = returnType
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
  const returnSection =
    mdIDMarker("returns", `### Returns: ${escapedReturnType}`) +
    (returnDetails === undefined
      ? ""
      : renderFunctionDetail(
          "returnDetails",
          returnDetails,
          returnDetailsBaseline ?? returnDetails,
          false,
        ));
  const exampleSection =
    example === undefined
      ? ""
      : `${mdIDMarker("example", example)}${
          exampleBaseline === undefined
            ? ""
            : `\n<!-- odm:example-hash:${detailHash(exampleBaseline)} -->`
        }`;

  return `${argumentSection}\n${returnSection}${exampleSection}\n`;
}

/**
 * Renders a complete function documentation section.
 * @param props The function's table, description, example, and notes.
 * @returns The marked Markdown function section.
 * @environment Needs review. Observed imports: `..`, `../../../config`, `../functionDetails`.
 */
export function renderPropsSection(props: PropsTable): string {
  const descriptionSection =
    mdIDMarker("functionDescription", props.description ?? "") +
    (props.descriptionBaseline === undefined
      ? ""
      : `\n<!-- odm:description-hash:${detailHash(props.descriptionBaseline)} -->`);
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
    props.exampleBaseline,
    props.hasArguments,
    props.argumentsHeading,
    props.details?.returnDetails,
    props.detailsBaseline?.returnDetails,
  );
  const notes = props.notes?.map((note) => `- ${note}`).join("\n") ?? "";
  const notesSection = notes
    ? mdIDMarker("functionNotes", `${mdHeading("Notes", 2)}\n${notes}`)
    : "";
  const details = props.details;
  const detailSections = details
    ? FUNCTION_DETAIL_KEYS.filter((key) => key !== "returnDetails")
        .map((key) =>
          renderFunctionDetail(
            key,
            details[key],
            props.detailsBaseline?.[key] ?? details[key],
          ),
        )
        .join("")
    : "";
  return (
    mdHeading(props.name, 1) +
    descriptionSection +
    propsSection +
    detailSections +
    notesSection +
    "\n### Bugs\n" +
    "\n\n---\n<br>\n<br>\n"
  );
}
