export const DEFAULT_DASHBOARD_CACHE_REFRESH_SECONDS = 30;
export const DEFAULT_DASHBOARD_MARKDOWN_CACHE_MIB = 256;
const BYTES_PER_MIB = 1024 * 1024;

/**
 * Converts a dashboard cache refresh interval from seconds to milliseconds.
 * @param value The dashboard cache refresh interval in seconds.
 * @returns The dashboard cache refresh interval in milliseconds.
 * @environment Node.js
 */
export function getDashboardCacheRefreshMs(value: unknown): number {
  if (
    typeof value !== "number" ||
    !Number.isSafeInteger(value) ||
    value < 1 ||
    !Number.isSafeInteger(value * 1000)
  ) {
    throw new Error(
      "Dashboard cache refresh interval must be a positive whole number of seconds within the supported range.",
    );
  }

  return value * 1000;
}

/**
 * Converts a dashboard Markdown cache limit from MiB to bytes.
 * @param value The dashboard Markdown cache limit in MiB.
 * @returns The dashboard Markdown cache limit in bytes.
 * @environment Node.js
 */
export function getDashboardMarkdownCacheBytes(value: unknown): number {
  if (
    typeof value !== "number" ||
    !Number.isSafeInteger(value) ||
    value < 0 ||
    !Number.isSafeInteger(value * BYTES_PER_MIB)
  ) {
    throw new Error(
      "Dashboard Markdown cache limit must be a non-negative whole number of MiB within the supported range.",
    );
  }
  return value * BYTES_PER_MIB;
}
