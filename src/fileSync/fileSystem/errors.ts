export class FileKeptChangingError extends Error {
  constructor(filePath: string) {
    super(`File kept changing while being read: ${filePath}`);
    this.name = "FileKeptChangingError";
  }
}

export class SourceChangedError extends FileKeptChangingError {
  constructor(filePath: string) {
    super(filePath);
    this.message = `The source changed during sync: ${filePath}`;
    this.name = "SourceChangedError";
  }
}
