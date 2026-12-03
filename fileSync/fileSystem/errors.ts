export class FileKeptChangingError extends Error {
  constructor(filePath: string) {
    super(`File kept changing while being read: ${filePath}`);
    this.name = "FileKeptChangingError";
  }
}
