import { Bug } from "@Types";
import { mdBug, mdHeading, mdIDMarker } from "@Markdown";

export function mdDescription(description: string): string {
  return `${mdHeading("Description", 2)}${mdIDMarker("description", description)}`;
}

export function mdNotes(notes: string): string {
  return `${mdHeading("Notes", 2)}${mdIDMarker("notes", notes)}`;
}

export function mdBugs(bugList?: Bug[]): string {
  const heading = mdHeading("Bugs", 2);

  return bugList
    ? `${heading}${bugList.map(mdBug).join("")}`
    : `${heading}${mdIDMarker("bugs", "")}`;
}
