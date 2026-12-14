/**
 * Converts an unknown error into a message.
 * @param error The error or value to describe.
 * @returns The error message or string representation.
 * @environment vscode
 */
export function getErrorMessage(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}
