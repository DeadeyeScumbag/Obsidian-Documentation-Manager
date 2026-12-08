## Route boundary contract

---

- **File convention:** [App Router loading, error, global-error, not-found, or template boundary]
- **Scope:** [Which route segment and descendants are covered]
- **Recovery:** [Retry/reset, navigation, or replacement content]
- **Lifetime:** [Suspense fallback, error recovery, or navigation remount]

# To Do

---

## 1. Convention and scope

---

- [ ] File name, exports, props, and client/server requirements match the installed Next.js version.
- [ ] Error and global-error boundaries use the required client boundary.
- [ ] Global-error renders its own root markup where required by the framework.
- [ ] Boundary placement covers the intended segment; errors in the same segment's layout are handled above it.
- [ ] Not-found content does not expose protected resource details.
- [ ] Template remount behavior is intentional and is not confused with layout persistence.

## 2. Feedback and recovery

---

- [ ] Loading feedback is accessible and avoids unnecessary layout shift.
- [ ] Error output hides stack traces and secrets while preserving useful diagnostics.
- [ ] Retry/reset behavior offers a genuine recovery path without an infinite loop.
- [ ] Recovery controls support keyboard navigation and meaningful focus.
- [ ] Streaming and nested boundaries preserve useful surrounding content.

## 3. Verification

---

- [ ] Tests cover the boundary's rendered feedback and actions.
- [ ] Running-app checks verify actual thrown errors, suspension, missing routes, and recovery.
- [ ] Router version, scope, and limitations are documented.
