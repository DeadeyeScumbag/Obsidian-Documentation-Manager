export const VAULT_READ_BATCH_SIZE = 8;

/**
 * Maps vault files in bounded batches, preserving order and waiting for failed batches to settle.
 * @param files The files to process.
 * @param read The operation to run for each file.
 * @returns The results in file order.
 * @environment node
 */
export async function mapVaultFiles<T, U>(
  files: Iterable<T>,
  read: (file: T) => Promise<U>,
): Promise<U[]> {
  const results: U[] = [];
  const iterator = files[Symbol.iterator]();
  while (true) {
    const batchItems: T[] = [];
    for (let count = 0; count < VAULT_READ_BATCH_SIZE; count++) {
      const next = iterator.next();
      if (next.done) break;
      batchItems.push(next.value);
    }
    if (!batchItems.length) break;
    const batch = await Promise.allSettled(
      batchItems.map((file) => Promise.resolve().then(() => read(file))),
    );
    const failure = batch.find((result) => result.status === "rejected");
    if (failure?.status === "rejected") throw failure.reason;
    for (const result of batch) {
      if (result.status === "fulfilled") results.push(result.value);
    }
  }
  return results;
}
