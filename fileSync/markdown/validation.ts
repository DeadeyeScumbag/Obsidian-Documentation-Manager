import { getExt, getRelPath } from "@Paths";
import { templateRoot } from "@Config";
import { isAbsolute } from "node:path";

export function isTemplateFile(filePath: string): boolean {
  const relative = getRelPath(templateRoot, filePath);
  return (
    getExt(filePath).toLowerCase() === ".md" &&
    relative !== "" &&
    !relative.startsWith("..") &&
    !isAbsolute(relative)
  );
}
