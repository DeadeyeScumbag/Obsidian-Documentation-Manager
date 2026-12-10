import { CELL_STYLE_CENTER, CELL_STYLE_LEFT } from "../../../config";
import { Table, TableCell, TableRow } from "../../../types";
import { mdIDMarker } from "..";

/**
 * Creates a table cell using the configured left-aligned style.
 * @param id The cell identifier.
 * @param value The cell content.
 * @returns The table cell.
 * @environment Needs review. Observed imports: `../../../config`.
 */
export function createLeftCell(id: string, value: string): TableCell {
  return { id, value, style: CELL_STYLE_LEFT };
}

/**
 * Creates a table cell using the configured centered style.
 * @param id The cell identifier.
 * @param value The cell content.
 * @returns The table cell.
 * @environment Needs review. Observed imports: `../../../config`.
 */
export function createCenteredCell(id: string, value: string): TableCell {
  return { id, value, style: CELL_STYLE_CENTER };
}

/**
 * Renders a marked HTML table cell with its configured style.
 * @param rowID The parent row identifier.
 * @param cell The cell to render.
 * @param isHeader Whether to render a header cell.
 * @returns The marked HTML cell.
 */
function mdTableCell(
  rowID: string,
  cell: TableCell,
  isHeader: boolean,
): string {
  const cellID = `${rowID}.${cell.id}`;
  const tag = isHeader ? "th" : "td";
  const style = cell.style
    ? ` style="${cell.style.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll("\r", "&#13;").replaceAll("\n", "&#10;")}"`
    : "";

  return mdIDMarker(cellID, `<${tag}${style}>${cell.value}</${tag}>`);
}

/**
 * Renders a marked HTML table row.
 * @param tableID The parent table identifier.
 * @param row The row to render.
 * @returns The marked HTML row.
 */
function mdTableRow(tableID: string, row: TableRow): string {
  const rowID = `${tableID}.${row.id}`;
  const cells = row.content
    .map((cell) => mdTableCell(rowID, cell, row.header ?? false))
    .join("");

  return mdIDMarker(rowID, `<tr>${cells}\n</tr>`);
}

/**
 * Renders a table as marked HTML rows and cells.
 * @param table The table to render.
 * @returns The marked HTML table.
 * @environment Needs review. Observed imports: `..`.
 */
export function mdTable(table: Table): string {
  return mdIDMarker(
    table.id,
    `<table>${table.content.map((row) => mdTableRow(table.id, row)).join("")}\n</table>`,
  );
}
