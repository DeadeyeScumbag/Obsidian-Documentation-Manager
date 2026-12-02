import fs from "fs/promises";

export async function getRealPath(path: string): Promise<string> {
  return await fs.realpath(path);
}
