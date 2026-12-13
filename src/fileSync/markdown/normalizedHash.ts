import { hashContent } from "../../hashContent";

export function hashNormalizedMarkdown(value: string): string {
  return hashContent(value.replace(/\r\n/g, "\n"));
}
