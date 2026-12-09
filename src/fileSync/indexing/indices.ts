import {
  BidirectionalIndex,
  FileMap,
  TimerMap,
  TimerReturn,
} from "../../types";

export const renamedDirTimers = new Map<string, TimerReturn>();
export const deleteTimers: TimerMap = new Map();
export const knownHashes: FileMap = new Map();
export const knownFiles: FileMap = new Map();
export const fileIdIndex: BidirectionalIndex = {
  forward: knownFiles,
  reverse: new Map(),
};

export const fileHashIndex: BidirectionalIndex = {
  forward: knownHashes,
  reverse: new Map(),
};
