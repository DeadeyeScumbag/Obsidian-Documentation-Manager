## Layout contract

---

- **Route scope:** [App Router segment, or Pages Router layout convention]
- **Composition:** [Children, parallel slots, providers, and persistent UI]
- **Lifetime:** [What persists across navigation and what resets]
- **Rendering:** [Server/client split, data ownership, and metadata]

# To Do

---

## 1. Composition and lifetime

---

- [ ] Layout follows the selected router's conventions; App Router root markup includes `html` and `body`.
- [ ] Required children and named slots are typed and rendered in the intended order.
- [ ] Persistent layouts do not assume they rerender with fresh search parameters on every navigation.
- [ ] Reset-on-navigation behavior uses the appropriate boundary rather than accidental remounts.
- [ ] Client providers wrap only the subtree that needs their state.
- [ ] Browser-only hooks are isolated from Server Components.

## 2. Data and access

---

- [ ] Shared data follows explicit cache, request, and user isolation rules.
- [ ] Layout-level access checks do not replace authorization in pages, actions, or endpoints.
- [ ] Nested loading/error/not-found boundaries have the intended scope.
- [ ] Global navigation, landmarks, skip links, and focus order remain accessible.
- [ ] Persistent chrome and responsive content remain usable with zoom and long text.

## 3. Verification

---

- [ ] Tests cover children, slots, providers, and relevant loading/failure states.
- [ ] Running-app checks cover nested navigation, state persistence/reset, hydration, and direct entry.
- [ ] Router-specific setup and ownership are documented.
