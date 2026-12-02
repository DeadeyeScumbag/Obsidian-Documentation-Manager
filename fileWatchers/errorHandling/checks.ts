import { MISSING_PATH_CODES } from "../constants";

export function isMissingFileError(error: unknown): boolean {
  const code = (error as NodeJS.ErrnoException)?.code;
  return code === "ENOENT" || code === "ENOTDIR";
}

export const errorCode = (error: unknown) =>
  (error as NodeJS.ErrnoException).code;

export const isMissingPathError = (error: unknown) =>
  MISSING_PATH_CODES.has(errorCode(error) ?? "");
