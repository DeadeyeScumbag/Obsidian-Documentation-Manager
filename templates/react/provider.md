## Provider contract

---

- **Provided value:** [State, actions, and public context type]
- **Scope and placement:** [Which subtree owns the instance; required parent providers]
- **Initialization and reset:** [Initial values, persistence, account changes, and teardown]
- **Missing provider:** [Consumer behavior outside the provider]

# To Do

---

## 1. Ownership and API

---

- [ ] Context has a focused responsibility and a typed value.
- [ ] Consumers receive an explicit missing-provider error unless a meaningful default exists.
- [ ] Provider order, nested overrides, and instance isolation are documented.
- [ ] State updates are immutable and actions use current state.
- [ ] User-specific state is not shared across server requests or accounts.

## 2. Lifecycle and performance

---

- [ ] Subscriptions and pending work are cleaned up on unmount or scope changes.
- [ ] Persisted data is validated and initialization does not overwrite newer edits.
- [ ] Memoization or context splitting is justified by observed consumer updates.
- [ ] Initial client and server output agree when rendered on the server.
- [ ] Errors and loading state reach consumers without masking initialization failures.

## 3. Testing and documentation

---

- [ ] Tests cover consumers, state transitions, missing providers, and nested scope behavior.
- [ ] Tests verify account/reset boundaries and cleanup if implemented.
- [ ] Usage shows provider placement and the supported consumer API.
- [ ] Relevant type checks and tests pass.
