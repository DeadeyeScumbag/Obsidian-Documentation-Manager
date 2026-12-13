import path from "node:path";
import { readFile } from "../fileSystem";
import { TEMPLATE_FRAGMENTS_DIRECTORY } from "../templateFiles";
import { getLineEnding } from "../../lineEnding";

/**
 * Reads a component template and combines it with included framework and universal fragments.
 * @param templatePath The component template path.
 * @param root The template root containing shared fragments.
 * @param frameworks The framework fragment names to include.
 * @returns The composed template Markdown.
 * @environment Needs review. Observed imports: `../fileSystem`, `node:path`, `../templateFiles`.
 */
export async function readComposedTemplate(
  templatePath: string,
  root: string,
  frameworks: string[] = [],
): Promise<string> {
  let component = await readFile(templatePath, "utf8");
  const includes: string[] = [];
  while (component.startsWith("<!-- odm:include:")) {
    const match =
      /^<!-- odm:include:([A-Za-z0-9_-]+) -->[ \t]*(?:\r\n|\r|\n|$)/.exec(
        component,
      );
    if (!match)
      throw new Error(`Invalid template include in "${templatePath}".`);
    if (
      includes.includes(match[1]) ||
      frameworks.includes(match[1]) ||
      match[1] === "universal"
    ) {
      throw new Error(
        `Duplicate template include "${match[1]}" in "${templatePath}".`,
      );
    }
    includes.push(match[1]);
    component = component.slice(match[0].length);
  }
  const fragments = [...includes, ...frameworks, "universal"];
  const shared = await Promise.all(
    fragments.map((name) =>
      readFile(
        path.join(root, TEMPLATE_FRAGMENTS_DIRECTORY, `${name}.md`),
        "utf8",
      ),
    ),
  );
  if (shared.some((content) => /^<!-- odm:include:/m.test(content))) {
    throw new Error(
      "Shared template fragments cannot include other fragments.",
    );
  }
  const contents = [component, ...shared];
  const ending = getLineEnding(contents[0]);
  return (
    contents
      .map((content) =>
        content.replace(/(?:\r\n|\r|\n)+$/g, "").replace(/\r\n|\r|\n/g, ending),
      )
      .filter((content) => content.trim().length > 0)
      .join(ending + ending) + ending
  );
}
