import type { ProjectHealthReport } from "../fileSync/markdown/documentationHealth";
import type { ProjectHealthCache } from "./documentationHealth";

export class ProjectHealthController {
  loading = false;
  pending = false;
  private timer: ReturnType<typeof setTimeout> | undefined;
  private abortController: AbortController | undefined;

  constructor(private readonly cache: ProjectHealthCache) {}

  get vaultRoot(): string | undefined {
    return this.cache.vaultRoot;
  }

  /**
   * Determines whether the project health needs to be reconciled based on the current time and interval.
   * @param now The current timestamp in milliseconds.
   * @param intervalMs The interval in milliseconds to determine if reconciliation is needed.
   * @returns Whether the project health needs to be reconciled.
   * @environment Needs review. Observed imports: `../fileSync/paths`.
   */
  needsReconciliation(now: number, intervalMs: number): boolean {
    return this.cache.needsReconciliation(now, intervalMs);
  }

  /**
   * Invalidates the cached source for the specified target.
   * @param target The target to invalidate.
   * @returns void
   * @environment Needs review. Observed imports: `../fileSync/paths`.
   */
  invalidateSource(target: string): void {
    this.cache.invalidateSource(target);
  }

  /**
   * Invalidates the cached links for the specified target.
   * @param target The target to invalidate.
   * @environment Needs review. Observed imports: `../fileSync/paths`.
   */
  invalidateLinks(target: string): void {
    this.cache.invalidateLinks(target);
  }

  /**
   * Clears the entire project health cache.
   * @environment Needs review. Observed imports: `../fileSync/paths`.
   */
  clear(): void {
    this.cache.clear();
  }

  /**
   * Schedules a project health audit.
   * @param _revision The revision number for the audit.
   * @param hasActiveFileEvents A function that returns whether there are active file events.
   * @param onReport A callback invoked with the audit report.
   * @param onError A callback invoked if an error occurs during the audit.
   * @param _revision
   * @param hasActiveFileEvents
   * @param onReport
   * @param onError
   * @environment Needs review. Observed imports: `../fileSync/paths`.
   */
  schedule(
    _revision: number,
    hasActiveFileEvents: () => boolean,
    onReport: (report: ProjectHealthReport) => void,
    onError: (error: unknown) => void,
  ): void {
    this.loading = true;
    this.pending = true;
    this.abort();
    this.cancelTimer();
    if (hasActiveFileEvents()) return;
    this.timer = setTimeout(() => {
      this.timer = undefined;
      if (hasActiveFileEvents()) return;
      this.pending = false;
      const controller = new AbortController();
      this.abortController = controller;
      void this.cache.audit(controller.signal).then(
        (report) => {
          if (this.abortController === controller)
            this.abortController = undefined;
          this.loading = false;
          onReport(report);
        },
        (error: unknown) => {
          if (this.abortController === controller)
            this.abortController = undefined;
          this.loading = false;
          onError(error);
        },
      );
    }, 150);
  }

  /**
   * Cancels the scheduled project health audit timer, if any.
   * @environment Needs review. Observed imports: `../fileSync/paths`.
   */
  cancelTimer(): void {
    if (this.timer) clearTimeout(this.timer);
    this.timer = undefined;
  }

  /**
   * Aborts the ongoing project health audit, if any.
   * @environment Needs review. Observed imports: `../fileSync/paths`.
   */
  abort(): void {
    this.abortController?.abort();
  }

  /**
   * Disposes the project health controller, cancelling any pending audits and timers.
   * @environment Needs review. Observed imports: `../fileSync/paths`.
   */
  dispose(): void {
    this.pending = false;
    this.loading = false;
    this.cancelTimer();
    this.abort();
  }
}
