import { DOC_STATUSES, PLATFORMS } from "../constants";
import { DocProps } from "../watcher.types";

export function normalizePlatform(
  value: string | undefined,
): DocProps["Platforms"] | undefined {
  const normalized = value?.trim().toLowerCase();
  if (!normalized) return undefined;

  for (const platform of PLATFORMS) {
    if (platform.toLowerCase() === normalized) {
      return platform;
    }
  }

  return undefined;
}

export function normalizeDocStatus(
  value: string | undefined,
): DocProps["Status"] | undefined {
  const normalized = value?.trim().toLowerCase();
  if (!normalized) return undefined;

  for (const status of DOC_STATUSES) {
    if (status.toLowerCase() === normalized) {
      return status;
    }
  }

  return undefined;
}

export function normalizeExtension(value: string): string {
  const trimmed = value.trim().toLowerCase();
  if (!trimmed) return "";
  return trimmed.startsWith(".") ? trimmed : `.${trimmed}`;
}

export function normalizeTypeText(text: string): string {
  return text.replace(/\s*\|\s*/g, " | ").trim();
}
