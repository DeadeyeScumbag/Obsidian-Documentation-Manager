import os from "node:os";
import { DEFAULT_DOC_PROPS, getWatcherConfig } from "@Config";
import { getDefaultPlatformForPath } from "@FileParsing";

export function srcHeaderTagBlock(
  tags: Map<string, string>,
  commentStart = "/*",
  commentEnd = "*/",
): string {
  const lines = [...tags].map(([key, value]) => ` * @${key}: ${value}`);
  return [commentStart, ...lines, " ", commentEnd].join("\n");
}

export function prependSourceTagBlock(
  sourceText: string,
  targetPath: string,
): string {
  const config = getWatcherConfig();
  const tags = new Map(Object.entries(config.defaultSourceTags));

  tags.delete("Doc Path");
  tags.delete("Completion");
  tags.set("Author", os.userInfo().username);
  tags.set("Status", DEFAULT_DOC_PROPS.Status);
  tags.set("Platform", getDefaultPlatformForPath(targetPath));
  tags.set("Last Reviewed", new Date().toISOString().slice(0, 10));

  return `${srcHeaderTagBlock(
    tags,
    config.blockCommentStart,
    config.blockCommentEnd,
  )}\n${sourceText}`;
}
