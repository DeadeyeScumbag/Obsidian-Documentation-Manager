import { afterEach, beforeEach, expect, it, vi } from "vitest";
import type { Disposable, Memento } from "vscode";

const mocks = vi.hoisted(() => ({
  root: "/workspace",
  session: vi.fn(),
  warning: vi.fn(),
  information: vi.fn(),
}));
vi.mock("../src/config", () => ({ get projectRoot() { return mocks.root; } }));
vi.mock("vscode", () => ({
  authentication: { getSession: mocks.session },
  window: { showWarningMessage: mocks.warning, showInformationMessage: mocks.information },
}));

import {
  getGitHubBugIssueState, getGitHubBugIssueUrl, initializeGitHubBugIssues,
  isGitHubBugVisible, refreshGitHubBugIssues, trackGitHubBugIssues,
  recordOpenGitHubBugIssues,
} from "../src/fileSync/markdown/githubBugIssues";

const url = "https://github.com/acme/app/issues/12";
const values = new Map<string, unknown>();
const changed = vi.fn();
const request = vi.fn<typeof fetch>();
const storage: Memento = {
  keys: () => [...values.keys()],
  get: vi.fn((key: string) => values.get(key)),
  update: vi.fn(async (key: string, value: unknown) => { values.set(key, value); }),
};
let service: Disposable;

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date("2026-12-12T00:00:00Z"));
  mocks.root = "/workspace";
  values.clear();
  changed.mockReset().mockResolvedValue(undefined);
  mocks.session.mockReset().mockResolvedValue(undefined);
  mocks.warning.mockReset();
  mocks.information.mockReset();
  request.mockReset().mockImplementation(async () => new Response(JSON.stringify({ state: "open" })));
  vi.mocked(storage.update).mockClear();
  vi.stubGlobal("fetch", request);
  vi.spyOn(console, "error").mockImplementation(() => {});
  service = initializeGitHubBugIssues(storage, changed);
});

afterEach(() => {
  service.dispose();
  vi.useRealTimers();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

it("deduplicates linked issues and performs automatic public lookups outside sync", async () => {
  trackGitHubBugIssues("src/a.ts", [url, `Again ${url}`, "Local bug"]);
  trackGitHubBugIssues("src/b.ts", [url]);
  expect(request).not.toHaveBeenCalled();
  expect(isGitHubBugVisible(url)).toBe(true);
  await vi.waitFor(() => expect(changed).toHaveBeenCalledWith("/workspace", ["src/a.ts", "src/b.ts"]));
  expect(request).toHaveBeenCalledTimes(1);
  expect(request.mock.calls[0][0]).toBe("https://api.github.com/repos/acme/app/issues/12");
  expect(request.mock.calls[0][1]?.headers).not.toHaveProperty("Authorization");
  expect(mocks.session).toHaveBeenCalledWith("github", ["read:user"], { silent: true });
  expect(getGitHubBugIssueState(url)).toBe("open");
  const saves = vi.mocked(storage.update).mock.calls.length;
  trackGitHubBugIssues("src/a.ts", [url]);
  await vi.advanceTimersByTimeAsync(10);
  expect(request).toHaveBeenCalledTimes(1);
  expect(storage.update).toHaveBeenCalledTimes(saves);
});

it("hides confirmed closed issues and restores reopened issues after explicit refresh", async () => {
  trackGitHubBugIssues("src/a.ts", [url]);
  mocks.session.mockResolvedValue({ accessToken: "test-token" });
  request.mockResolvedValueOnce(new Response(JSON.stringify({ state: "closed" })));
  await refreshGitHubBugIssues();
  expect(isGitHubBugVisible(url)).toBe(false);
  expect(isGitHubBugVisible("Unlinked bug")).toBe(true);
  expect(mocks.session).toHaveBeenCalledWith("github", ["repo"], { createIfNone: true });
  expect(request.mock.calls[0][1]?.headers).toHaveProperty("Authorization", "Bearer test-token");
  expect(JSON.stringify([...values])).not.toContain("test-token");
  await refreshGitHubBugIssues();
  expect(isGitHubBugVisible(url)).toBe(true);
  expect(changed).toHaveBeenCalledTimes(2);
});

it("persists issue status and source associations for refresh after a restart", async () => {
  trackGitHubBugIssues("src/a.ts", [url]);
  request.mockResolvedValueOnce(new Response(JSON.stringify({ state: "closed" })));
  await refreshGitHubBugIssues();
  service.dispose();
  service = initializeGitHubBugIssues(storage, changed);
  expect(isGitHubBugVisible(url)).toBe(false);
  changed.mockClear();
  await refreshGitHubBugIssues();
  expect(changed).toHaveBeenCalledWith("/workspace", ["src/a.ts"]);
});

it.each([
  new Response("Denied", { status: 404 }),
  new Response("Limited", { status: 403, headers: { "x-ratelimit-remaining": "0" } }),
  new Response(JSON.stringify({ state: "closed", pull_request: {} })),
  new Response(JSON.stringify({ state: "invalid" })),
])("keeps unverified bugs visible and reports failed or invalid responses", async (response) => {
  trackGitHubBugIssues("src/a.ts", [url]);
  request.mockResolvedValueOnce(response);
  await refreshGitHubBugIssues();
  expect(isGitHubBugVisible(url)).toBe(true);
  expect(changed).not.toHaveBeenCalled();
  expect(mocks.warning).toHaveBeenCalledWith(expect.stringContaining("Failed to refresh GitHub bugs"));
});

it("retains previously confirmed status on network failures without repeatedly retrying during sync", async () => {
  trackGitHubBugIssues("src/a.ts", [url]);
  request.mockResolvedValueOnce(new Response(JSON.stringify({ state: "closed" })));
  await refreshGitHubBugIssues();
  request.mockRejectedValue(new Error("Offline"));
  await refreshGitHubBugIssues();
  expect(isGitHubBugVisible(url)).toBe(false);
  trackGitHubBugIssues("src/a.ts", [url]);
  await vi.advanceTimersByTimeAsync(10);
  expect(request).toHaveBeenCalledTimes(2);
  expect(mocks.warning).toHaveBeenCalledWith(expect.stringContaining("Offline"));
});

it("does not share issue status or refresh sources across workspaces", async () => {
  trackGitHubBugIssues("src/a.ts", [url]);
  request.mockResolvedValueOnce(new Response(JSON.stringify({ state: "closed" })));
  await refreshGitHubBugIssues();
  mocks.root = "/other";
  expect(isGitHubBugVisible(url)).toBe(true);
  await refreshGitHubBugIssues();
  expect(request).toHaveBeenCalledTimes(1);
});

it("refreshes each workspace when discoveries happen before the background timer runs", async () => {
  request.mockResolvedValueOnce(new Response(JSON.stringify({ state: "closed" })));
  trackGitHubBugIssues("src/a.ts", [url]);
  mocks.root = "/other";
  trackGitHubBugIssues("src/b.ts", [url]);
  await vi.waitFor(() => expect(changed).toHaveBeenCalledTimes(2));
  expect(changed).toHaveBeenCalledWith("/workspace", ["src/a.ts"]);
  expect(changed).toHaveBeenCalledWith("/other", ["src/b.ts"]);
  expect(isGitHubBugVisible(url)).toBe(true);
  mocks.root = "/workspace";
  expect(isGitHubBugVisible(url)).toBe(false);
});

it("retries pending document updates when returning to their workspace", async () => {
  trackGitHubBugIssues("src/a.ts", [url]);
  changed.mockResolvedValueOnce(false);
  await refreshGitHubBugIssues();
  trackGitHubBugIssues("src/a.ts", [url]);
  await vi.waitFor(() => expect(changed).toHaveBeenCalledTimes(2));
});

it("does not persist an in-flight response after disposal", async () => {
  let resolve: ((response: Response) => void) | undefined;
  request.mockImplementation(() => new Promise<Response>((done) => { resolve = done; }));
  trackGitHubBugIssues("src/a.ts", [url]);
  const refreshing = refreshGitHubBugIssues();
  await vi.waitFor(() => expect(request).toHaveBeenCalled());
  service.dispose();
  resolve?.(new Response(JSON.stringify({ state: "closed" })));
  await refreshing;
  expect(storage.update).not.toHaveBeenCalled();
});

it("retries notifying affected documents if scheduling their refresh failed", async () => {
  trackGitHubBugIssues("src/a.ts", [url]);
  changed.mockRejectedValueOnce(new Error("Queue failed"));
  await refreshGitHubBugIssues();
  service.dispose();
  service = initializeGitHubBugIssues(storage, changed);
  await refreshGitHubBugIssues();
  expect(changed).toHaveBeenCalledTimes(2);
  expect(mocks.warning).toHaveBeenCalledWith(expect.stringContaining("Queue failed"));
});

it("stops the request batch when GitHub rate limits further lookups", async () => {
  trackGitHubBugIssues("src/a.ts", [url, "https://github.com/acme/app/issues/13"]);
  request.mockResolvedValue(new Response("Limited", { status: 429 }));
  await refreshGitHubBugIssues();
  expect(request).toHaveBeenCalledTimes(1);
  expect(mocks.warning).toHaveBeenCalledWith(expect.stringContaining("rate limit"));
});

it("reports authentication failures without hiding bugs", async () => {
  trackGitHubBugIssues("src/a.ts", [url]);
  mocks.session.mockRejectedValue(new Error("Sign-in failed"));
  await refreshGitHubBugIssues();
  expect(request).not.toHaveBeenCalled();
  expect(isGitHubBugVisible(url)).toBe(true);
  expect(mocks.warning).toHaveBeenCalledWith(expect.stringContaining("Sign-in failed"));
});

it("does not request issues removed from source after synchronization", async () => {
  trackGitHubBugIssues("src/a.ts", [url]);
  await refreshGitHubBugIssues();
  trackGitHubBugIssues("src/a.ts", []);
  await refreshGitHubBugIssues();
  expect(request).toHaveBeenCalledTimes(1);
});

it("persists reopened repository issues and differently cased links before background refresh", async () => {
  const linked = "https://github.com/Acme/App/issues/12";
  trackGitHubBugIssues("src/a.ts", [linked]);
  request.mockResolvedValueOnce(new Response(JSON.stringify({ state: "closed" })));
  await refreshGitHubBugIssues();
  expect(isGitHubBugVisible(linked)).toBe(false);
  await recordOpenGitHubBugIssues("/workspace", [url]);
  service.dispose();
  service = initializeGitHubBugIssues(storage, changed);
  expect(getGitHubBugIssueState(linked)).toBe("open");
  expect(getGitHubBugIssueState(url)).toBe("open");
  trackGitHubBugIssues("src/a.ts", [linked]);
  await vi.waitFor(() => expect(changed).toHaveBeenCalledTimes(2));
  expect(request).toHaveBeenCalledTimes(1);
});

it.each([
  "https://github.com/acme/app/issues/0", "https://github.com/acme/app/issues/12evil",
  "https://github.com/acme/../issues/12", "https://other.example/acme/app/issues/12",
])("does not resolve malformed or unsupported issue URLs: %s", (description) => {
  expect(getGitHubBugIssueUrl(description)).toBeUndefined();
});
