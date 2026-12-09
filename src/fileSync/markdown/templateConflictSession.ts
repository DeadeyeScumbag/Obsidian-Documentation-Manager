import { AsyncLocalStorage } from "node:async_hooks";

export const templateConflictSession = new AsyncLocalStorage<{ skipAll: boolean }>();
