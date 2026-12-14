/**
 * Displays unique, nonempty authors as chips.
 * @param param1 The author display properties.
 * @param param1.authors One or more author names.
 * @returns The author list or an empty-state message.
 * @environment node
 */
export function AuthorChips({ authors }: { authors: string | string[] }) {
  const users = [
    ...new Set(
      (Array.isArray(authors) ? authors : [authors])
        .map((author) => author.trim())
        .filter(Boolean),
    ),
  ];

  return (
    <div className="property-field authors-field">
      <span>Authors</span>
      <div className="author-chips" role="list" aria-label="Authors">
        {users.length ? (
          users.map((user) => (
            <span className="author-chip" role="listitem" key={user}>
              {user}
            </span>
          ))
        ) : (
          <span className="muted">No authors listed.</span>
        )}
      </div>
    </div>
  );
}
