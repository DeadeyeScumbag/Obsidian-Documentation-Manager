import { getExt, getRelPath } from "../paths";
import { templateRoot } from "../../config";
import { isAbsolute } from "node:path";

/**
 * Checks whether a Markdown file is inside the template root.
 * @param filePath The file path to check.
 * @returns Whether the path is a template file.
 * @environment Needs review. Observed imports: `../paths`, `../../config`, `node:path`.
 */
export function isTemplateFile(filePath: string): boolean {
  const relative = getRelPath(templateRoot, filePath);
  return (
    getExt(filePath).toLowerCase() === ".md" &&
    relative !== "" &&
    !relative.startsWith("..") &&
    !isAbsolute(relative)
  );
}
