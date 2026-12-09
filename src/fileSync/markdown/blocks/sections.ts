import { Bug } from "../../../types";
import { mdBug, mdHeading, mdIDMarker } from "..";

/**
 * Renders a description section with an editable ID block.
 * @param description The section content.
 * @returns The Markdown description section.
 */
export function mdDescription(description: string): string {
  return `${mdHeading("Description", 2)}${mdIDMarker("description", description)}`;
}

/**
 * Renders a notes section with an editable ID block.
 * @param notes The section content.
 * @returns The Markdown notes section.
 */
export function mdNotes(notes: string): string {
  return `${mdHeading("Notes", 2)}${mdIDMarker("notes", notes)}`;
}

/**
 * Renders a bugs section with entries or an empty ID block.
 * @param bugList The optional list of bugs.
 * @returns The Markdown bugs section.
 */
export function mdBugs(bugList?: Bug[]): string {
  const heading = mdHeading("Bugs", 2);

  return bugList
    ? `${heading}${bugList.map(mdBug).join("")}`
    : `${heading}${mdIDMarker("bugs", "")}`;
}
