import type { Stats } from "node:fs";
import { fsStat } from "../fileSystem";

type WriteEvent = "add" | "change";

interface PendingWrite {
  event: WriteEvent;
  lastChange: number;
  threshold: number;
  interval: number;
  version: number;
  size?: number;
  timer?: ReturnType<typeof setTimeout>;
}

export class WriteStability {
  private readonly pending = new Map<string, PendingWrite>();

  constructor(
    private readonly onStable: (
      event: WriteEvent,
      path: string,
      stats: Stats,
    ) => void,
    private readonly onError: (error: unknown) => void,
  ) {}

  /**
   * Queues a file event until its writes have settled.
   * @param event The initial add or change event.
   * @param path The file path to monitor.
   * @param threshold The required stable duration in milliseconds.
   * @param interval The polling interval in milliseconds.
   * @environment node
   */
  queue(
    event: WriteEvent,
    path: string,
    threshold: number,
    interval: number,
  ): void {
    const existing = this.pending.get(path);
    if (existing) {
      existing.lastChange = Date.now();
      existing.version++;
      if (!existing.timer) this.schedule(path, existing);
      return;
    }
    const pending: PendingWrite = {
      event,
      lastChange: Date.now(),
      threshold,
      interval,
      version: 0,
    };
    this.pending.set(path, pending);
    this.schedule(path, pending);
  }

  /**
   * Cancels a pending file event.
   * @param path The file path to cancel.
   * @returns Whether the cancelled event was an add event.
   * @environment node
   */
  cancel(path: string): boolean {
    const pending = this.pending.get(path);
    if (!pending) return false;
    if (pending.timer) clearTimeout(pending.timer);
    this.pending.delete(path);
    return pending.event === "add";
  }

  /**
   * Cancels all pending file events.
   * @environment node
   */
  clear(): void {
    for (const path of this.pending.keys()) this.cancel(path);
  }

  /**
   * Schedules the next stability check for a pending file.
   * @param path The file path to check.
   * @param pending The pending write state.
   */
  private schedule(path: string, pending: PendingWrite): void {
    pending.timer = setTimeout(() => {
      void this.inspect(path, pending).catch((error: unknown) => {
        if (this.pending.get(path) !== pending) return;
        this.pending.delete(path);
        this.onError(error);
      });
    }, pending.interval);
  }

  /**
   * Checks a pending file and emits its event once the write is stable.
   * @param path The file path to inspect.
   * @param pending The pending write state.
   * @returns A promise that resolves after the check.
   */
  private async inspect(path: string, pending: PendingWrite): Promise<void> {
    const version = pending.version;
    const stats = await fsStat(path);
    if (this.pending.get(path) !== pending) return;
    if (!stats) {
      pending.timer = undefined;
      if (pending.version !== version) this.schedule(path, pending);
      return;
    }
    if (pending.size !== undefined && pending.size !== stats.size)
      pending.lastChange = Date.now();
    pending.size = stats.size;
    if (Date.now() - pending.lastChange >= pending.threshold) {
      this.pending.delete(path);
      try {
        this.onStable(pending.event, path, stats);
      } catch (error) {
        this.onError(error);
      }
    } else {
      this.schedule(path, pending);
    }
  }
}
