import { CELL_STYLE_CENTER, CELL_STYLE_LEFT } from "@Config";
import { Table, TableCell, TableRow } from "@Types";
import { mdIDMarker } from "@Markdown";

export function createLeftCell(id: string, value: string): TableCell {
  return { id, value, style: CELL_STYLE_LEFT };
}

export function createCenteredCell(id: string, value: string): TableCell {
  return { id, value, style: CELL_STYLE_CENTER };
}

function mdTableCell(
  rowID: string,
  cell: TableCell,
  isHeader: boolean,
): string {
  const cellID = `${rowID}.${cell.id}`;
  const tag = isHeader ? "th" : "td";
  const style = cell.style ? ` style="${cell.style}"` : "";

  return mdIDMarker(cellID, `<${tag}${style}>${cell.value}</${tag}>`);
}

function mdTableRow(tableID: string, row: TableRow): string {
  const rowID = `${tableID}.${row.id}`;
  const cells = row.content
    .map((cell) => mdTableCell(rowID, cell, row.header ?? false))
    .join("");

  return mdIDMarker(rowID, `<tr>${cells}\n</tr>`);
}

export function mdTable(table: Table): string {
  return mdIDMarker(
    table.id,
    `<table>${table.content.map((row) => mdTableRow(table.id, row)).join("")}\n</table>`,
  );
}
