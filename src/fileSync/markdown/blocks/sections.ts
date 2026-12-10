import { Bug } from "../../../types";
import { mdBug, mdHeading, mdIDMarker } from "..";

/**
 * Renders a bugs section with entries or an empty ID block.
 * @param bugList The optional list of bugs.
 * @returns The Markdown bugs section.
 * @environment Needs review. Observed imports: `..`.
 */
export function mdBugs(bugList?: Bug[]): string {
  const heading = mdHeading("Bugs", 2);

  return bugList
    ? `${heading}${bugList.map(mdBug).join("")}`
    : `${heading}${mdIDMarker("bugs", "")}`;
}
