import path from "node:path";
import { projectRoot, SOURCE_FILE_EXTENSIONS } from "@Config";
import { SupportedExtension } from "@Types";
import { isOutsideRoot } from "@Paths";

export function toRelPath(targetPath: string): string {
  return normalizePath(projectRoot, targetPath);
}

export function normalizePath(root: string, target: string): string {
  const rootPath = path.resolve(root);
  const targetPath = path.isAbsolute(target)
    ? path.resolve(target)
    : path.resolve(rootPath, target);
  const relativePath = path.relative(rootPath, targetPath);

  if (isOutsideRoot(relativePath)) {
    throw new Error("Watcher path must stay inside root");
  }

  return relativePath;
}

export function normalizeExtension(value: string): string {
  const trimmed = value.trim().toLowerCase();
  if (!trimmed) return "";
  return trimmed.startsWith(".") ? trimmed : `.${trimmed}`;
}

export function toPosixPath(filePath: string): string {
  return filePath.split(path.sep).join("/");
}

export function repExt(filePath: string, newExt: string): string {
  const currentExt = path.extname(filePath);
  if (!currentExt) return filePath;

  const formattedExt = newExt.startsWith(".") ? newExt : `.${newExt}`;
  return `${filePath.slice(0, -currentExt.length)}${formattedExt}`;
}

export function extractExt(filePath: string): SupportedExtension {
  const ext = getExt(filePath);
  if (SOURCE_FILE_EXTENSIONS.has(ext)) return ext as SupportedExtension;

  throw new Error(`Unsupported file extension: ${ext || "(none)"}`);
}

export function getBaseName(filePath: string, suffix?: string): string {
  return path.basename(filePath, suffix);
}

export function getRelPath(root: string, filePath: string): string {
  return path.relative(root, filePath);
}

export function getDirName(target: string): string {
  return path.dirname(target);
}

export function getExt(fileName: string): string {
  return path.extname(fileName);
}

export function getAbsPath(...targets: string[]): string {
  return path.resolve(...targets);
}

export function joinPath(...targets: string[]): string {
  return path.join(...targets);
}
