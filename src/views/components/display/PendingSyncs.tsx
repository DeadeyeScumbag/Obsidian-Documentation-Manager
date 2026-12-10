/**
 * Displays the number of pending syncs and the file currently being processed.
 * @param param1 The pending sync properties.
 * @param param1.files The queued file paths.
 * @param param1.currentFile The file currently being synchronized, if any.
 * @returns The pending sync status.
 * @environment
 */
export function PendingSyncs({
  files,
  currentFile,
}: {
  files: string[];
  currentFile?: string;
}) {
  const count = files.length + (currentFile ? 1 : 0);

  return (
    <section
      className="pending-syncs"
      aria-label="Pending syncs"
      aria-live="polite"
      aria-relevant="all"
    >
      <header className="pending-syncs-heading">
        <span>Pending syncs ({count})</span>
        {currentFile && (
          <span className="pending-syncs-file" title={currentFile}>
            <bdi dir="ltr">{currentFile}</bdi>
          </span>
        )}
      </header>
    </section>
  );
}
