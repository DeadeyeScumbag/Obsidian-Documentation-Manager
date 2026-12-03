import { PROPS_TABLE_HEADER } from "@Config";
import {
  FunctionMetaData,
  PropDefinition,
  PropsTable,
  Table,
  TableRow,
} from "@Types";
import {
  mdCode,
  mdHeading,
  mdIDMarker,
  createCenteredCell,
  createLeftCell,
  mdTable,
} from "@Markdown";

export function mergePropDescriptions(
  propTables: PropsTable[],
  existingDescriptions: Map<string, string>,
): PropsTable[] {
  if (!existingDescriptions.size) return propTables;

  return propTables.map((propTable) => ({
    ...propTable,
    table: {
      ...propTable.table,
      content: propTable.table.content.map((row) => {
        const preserved = existingDescriptions.get(row.id);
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

export function extractExistingPropDescriptions(
  markdown: string,
): Map<string, string> {
  const descriptions = new Map<string, string>();
  const pattern =
    /<!-- id:propsTable\.([^.\s]+)\.desciption -->\r?\n<td[^>]*>([\s\S]*?)<\/td>\r?\n<!-- \/id:propsTable\.\1\.desciption -->/g;

  for (const match of markdown.matchAll(pattern)) {
    const [, propName, description] = match;
    if (description.trim()) {
      descriptions.set(propName, description);
    }
  }

  return descriptions;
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
    table: { id: "propsTable", content: rows },
    extends:
      singleArg && "extends" in singleArg ? singleArg.extends : undefined,
    returns: meta.return,
  };
}

export function mdPropsTable(
  tableDef: Table,
  intersection: string | undefined,
  returnType: string,
): string {
  const extendSection = mdIDMarker(
    "extends",
    intersection ? `### Extends: ${intersection}` : "",
  );
  const tableSection =
    tableDef.content.length > 1
      ? mdTable(tableDef)
      : mdIDMarker("propsTable", "");
  const returnSection = mdIDMarker("returns", `### Returns: ${returnType}`);

  return `${mdHeading("Props", 2)}${extendSection}${tableSection}\n${returnSection}\n`;
}

export function renderPropsSection(props: PropsTable): string {
  return mdPropsTable(
    {
      ...props.table,
      content: [PROPS_TABLE_HEADER, ...props.table.content],
    },
    props.extends,
    props.returns,
  );
}
