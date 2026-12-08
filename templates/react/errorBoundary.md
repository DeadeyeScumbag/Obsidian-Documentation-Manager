## Error boundary contract

---

- **Scope:** [Subtree covered and errors handled]
- **Fallback and recovery:** [Message, retry, and reset behavior]

# To Do

---

## Behavior and verification

---

- [ ] Fallback identifies the failure without exposing sensitive diagnostics.
- [ ] Recovery resets the cause as well as boundary state where applicable.
- [ ] Event handlers, asynchronous callbacks, server rendering, and errors in the boundary itself have separate handling.
- [ ] Tests cover fallback, reporting, and recovery.
