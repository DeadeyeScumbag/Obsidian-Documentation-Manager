import { IntRange } from "@Types";

export function mdHeading(content: string, level: IntRange<1, 6>): string {
  return `\n${"#".repeat(level)} ${content}\n---`;
}
