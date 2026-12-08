## Hook contract

---

- **Purpose and callers:** [React state or lifecycle behavior provided]
- **Inputs and returned values:** [Defaults, identity guarantees, and required providers]
- **Effects:** [Subscriptions, requests, cleanup, and cancellation]
- **Runtime:** [React DOM, React Native, or shared; client-only dependencies]

# To Do

---

## 1. API and lifecycle

---

- [ ] Hook follows the Rules of Hooks and exposes a focused typed contract.
- [ ] Effects declare their dependencies and do not rely on stale closures.
- [ ] Setup and cleanup tolerate Strict Mode's development setup/cleanup cycle.
- [ ] Input changes and unmounts release subscriptions and invalidate stale async results.
- [ ] Returned callbacks or objects have stable identity only where the contract requires it.
- [ ] Derived values are not unnecessarily duplicated into state.

## 2. State and failures

---

- [ ] Initial, pending, success, empty, and error states are defined when relevant.
- [ ] Concurrent work and cancellation cannot let an old result overwrite a newer one.
- [ ] Required context is validated with an actionable error if absent.
- [ ] Server rendering does not access browser or native-only APIs during render.
- [ ] Errors are exposed to consumers instead of hidden behind success-shaped defaults.

## 3. Testing and documentation

---

- [ ] Isolated tests cover returned behavior, rerenders with new inputs, and unmount cleanup.
- [ ] Effectful hooks are checked under Strict Mode where supported.
- [ ] Timers, storage, and network dependencies are controlled in tests.
- [ ] Examples document required providers and caller responsibilities.
