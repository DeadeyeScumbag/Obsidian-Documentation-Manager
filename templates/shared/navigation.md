## Navigation contract

---

- **Routes:** [Names, typed parameters, nesting, and entry routes]
- **Access:** [Authenticated and unauthenticated destinations]
- **History:** [Back, replace, reset, modal, and deep-link behavior]
- **Environment:** [Native navigator or web router and supported platforms]

# To Do

---

## 1. Routing

---

- [ ] Routes and parameters use the project's typed routing conventions.
- [ ] External URLs and parameters are validated; redirects cannot target arbitrary untrusted destinations.
- [ ] Unknown routes, expired sessions, and unauthorized access have explicit outcomes.
- [ ] Nested routes and deep links resolve to the intended destination.
- [ ] Push, replace, and reset preserve expected back/history behavior.
- [ ] Navigation state and caches are cleared appropriately on account changes.

## 2. Lifecycle and user experience

---

- [ ] Listeners use current state and are removed when their scope ends.
- [ ] Repeated activation does not create unintended duplicate routes.
- [ ] Unsaved changes, pending actions, and interrupted transitions are handled.
- [ ] Destination titles, focus restoration, and selected navigation state are accessible.
- [ ] Native back gestures and web browser history are checked only for supported targets.

## 3. Verification

---

- [ ] Tests cover parameter handling, guarded routes, nesting, and navigation actions.
- [ ] Integration checks cover direct entry, back/forward, refresh or restoration, and sign-out.
- [ ] Route examples and setup match the selected router.
