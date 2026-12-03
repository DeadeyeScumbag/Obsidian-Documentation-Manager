import { Bug } from "@Types";
import { mdIDMarker, mdCheckbox, mdHtmlLink } from "@Markdown";

export function mdBug(bug: Bug): string {
  const label = `${mdHtmlLink(bug.title, bug.link)} - ${bug.description}`;
  return mdIDMarker(`bug.${bug.id}`, mdCheckbox(label));
}
