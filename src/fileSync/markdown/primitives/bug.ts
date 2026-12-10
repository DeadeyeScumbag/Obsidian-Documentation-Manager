import { Bug } from "../../../types";
import { mdIDMarker, mdCheckbox, mdHtmlLink } from "..";

/**
 * Formats a bug as a marked checkbox with a linked title.
 * @param bug The bug to render.
 * @returns The marked Markdown bug entry.
 * @environment Needs review. Observed imports: `..`.
 */
export function mdBug(bug: Bug): string {
  const label = `${mdHtmlLink(bug.title, bug.link)} - ${bug.description}`;
  return mdIDMarker(`bug.${bug.id}`, mdCheckbox(label));
}
