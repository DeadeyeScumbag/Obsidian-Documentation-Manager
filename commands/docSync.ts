import { fsStat } from "@FileSystem";
import { projectRoot, srcRoots } from "@Config";
import { getRelPath } from "@Paths";
import { knownHashes } from "@Indexing";
import { initialize, queueFileEvent } from "@Scheduling";
import { collectWatchedFiles } from "@FileWatchers";

export async function syncAllDocumentation(): Promise<number> {
  await initialize();
  knownHashes.clear();

  let count = 0;
  for (const root of srcRoots) {
    const files = await collectWatchedFiles(root);

    for (const absolutePath of files) {
      const stats = await fsStat(absolutePath);
      if (!stats) continue;

      queueFileEvent(getRelPath(projectRoot, absolutePath), stats, false);
      count++;
    }
  }

  return count;
}
