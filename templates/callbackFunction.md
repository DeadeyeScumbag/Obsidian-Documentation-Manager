## Callback contract

---

- **Invocation:** [When and how often the callback is called]
- **Arguments:** [Meaning, shape, and ordering of arguments]
- **Return value:** [Expected return value, if any; document whether it is synchronous or asynchronous]
- **Failure behavior:** [How thrown errors or rejected promises are handled]
- **Execution context:** [Which component, service, or event invokes the callback]
- **State ownership:** [Whether the callback reads or updates internal state, parent-owned state, or both]
- **Ordering / timing:** [Whether invocation is immediate, deferred, debounced, or ordered relative to other events]

# To Do

---

## 1. Overview

---

- [ ] Serves a clearly defined user or product need.
- [ ] Has a focused responsibility; unrelated behavior lives elsewhere.
- [ ] Follows established naming and callback patterns in the project.
- [ ] Uses the appropriate function shape for the intended use.
- [ ] Avoids unnecessary dependencies and abstractions.
- [ ] Clearly documents the event or condition that triggers the callback.
- [ ] Specifies the caller, invocation timing, argument values, and whether the caller uses the return value.
- [ ] Defines whether returned promises are awaited and who handles thrown errors or rejections.
- [ ] Describes optional, repeated, or concurrent invocation only when supported by the caller.

## 2. API and types

---

- [ ] Callback name describes the event or action it represents.
- [ ] Parameters are named consistently and describe their intent.
- [ ] Required and optional parameters are clear.
- [ ] Parameter and return types are explicit and exported where consumers need them.
- [ ] Types reject invalid argument combinations where practical.
- [ ] No unnecessary `any`; external data is validated at the boundary.
- [ ] Uses `void` for callbacks that are not expected to return a value.
- [ ] Documents whether the callback may return a promise.
- [ ] Documents whether the callback may be omitted and what happens when it is absent.
- [ ] Avoids exposing internal implementation details in the callback signature.

## 3. Behavior and states

---

Document expected behavior for every relevant state:

- [ ] Normal invocation
- [ ] Callback absent or optional
- [ ] Repeated invocation
- [ ] Rapid or concurrent invocation
- [ ] Disabled or unavailable action
- [ ] Loading or pending async work
- [ ] Empty, missing, or malformed event data
- [ ] Success and completion
- [ ] Error, thrown exception, or rejected promise
- [ ] Cancellation or interruption
- [ ] Stale or outdated callback results
- [ ] Platform-specific differences, if applicable

## 4. Implementation

---

- [ ] Keeps the callback focused on one event or responsibility.
- [ ] Separates callback invocation from unrelated rendering or data-access logic where useful.
- [ ] Avoids mutating arguments or shared data unexpectedly.
- [ ] Defines whether arguments are snapshots, references, or event objects.
- [ ] Cleans up subscriptions, timers, listeners, and async work associated with invocation.
- [ ] Handles stale async results and unmounts safely where relevant.
- [ ] Prevents duplicate invocation where required.
- [ ] Avoids swallowing errors that need to be handled.
- [ ] Uses memoization only when profiling or component behavior justifies it.
- [ ] Documents any debounce, throttle, retry, or ordering behavior.
- [ ] Makes callback execution safe to repeat when repeated calls are possible.

## 5. Accessibility

---

- [ ] If triggered by an interaction, the triggering control has an appropriate accessibility role.
- [ ] The triggering control has a clear, localized label.
- [ ] Hints explain non-obvious outcomes when useful.
- [ ] Disabled, selected, expanded, checked, or busy state is announced where relevant.
- [ ] Callback outcomes are communicated accessibly when they change the UI.
- [ ] Screen-reader focus and reading order remain sensible after invocation.
- [ ] Tested manually with VoiceOver on iOS and TalkBack on Android where relevant.

## 6. Performance and reliability

---

- [ ] Avoids unnecessary work during callback execution.
- [ ] Avoids unnecessary state updates and re-renders.
- [ ] Handles expensive work asynchronously where appropriate.
- [ ] Uses debounce, throttle, or batching only when needed and documents the behavior.
- [ ] Avoids blocking user interactions with long-running synchronous work.
- [ ] Performance was checked in a release build where callback work is performance-sensitive.
- [ ] Any optimization is based on evidence, not assumption.

## 7. Error handling and resilience

---

- [ ] Defines who is responsible for catching synchronous errors.
- [ ] Defines how rejected promises are handled.
- [ ] Provides useful feedback for recoverable failures where relevant.
- [ ] Keeps the interface in a sensible state after failure.
- [ ] Handles duplicate submissions or actions where needed.
- [ ] Logs useful diagnostic information without leaking sensitive data.
- [ ] Does not silently swallow errors that need to be handled.
- [ ] Defines whether failures are propagated, reported, or converted into a result.

## 8. Testing

---

### Unit / component tests

---

- [ ] Tests that the callback is invoked under the documented conditions.
- [ ] Tests argument values and ordering.
- [ ] Tests invocation count, including repeated interactions where relevant.
- [ ] Tests behavior when the callback is absent.
- [ ] Tests synchronous returns, promises, and failures where applicable.
- [ ] Tests cancellation, debouncing, or concurrency behavior where relevant.
- [ ] Uses user-facing queries where possible for interaction-triggered callbacks.
- [ ] Avoids testing internal state or implementation details.
- [ ] Mocks external dependencies at a clear boundary.

### Integration checks

---

- [ ] Verified the callback is wired to the intended event or action.
- [ ] Checked async completion and failure behavior.
- [ ] Checked cleanup on cancellation, navigation, or unmount where relevant.
- [ ] Checked platform-specific invocation behavior where applicable.
- [ ] Type checking, linting, and relevant tests pass.

## 9. Documentation and examples

---

- [ ] Includes a concise usage example.
- [ ] Documents the signature, parameters, return value, and error behavior.
- [ ] Documents when and how often the callback runs.
- [ ] Shows important usage patterns and edge cases.
- [ ] Notes whether consumers should handle async work or errors.
- [ ] Includes migration notes if the signature or behavior changes.

## 10. Code review checklist

---

- [ ] API is understandable and appropriately small.
- [ ] Naming and file organization follow project conventions.
- [ ] No dead code, debug logging, or unrelated changes.
- [ ] No avoidable duplication or overengineering.
- [ ] Tests cover important behavior, not just implementation.
- [ ] Error handling and async behavior have been considered.
- [ ] Type checking, linting, and relevant tests pass.

## 11. Definition of done

---

- [ ] Callback requirements, arguments, and edge cases are documented.
- [ ] Implementation is complete and reviewed.
- [ ] Tests cover expected invocation and failure behavior.
- [ ] Documentation and examples are current.
- [ ] Performance is acceptable for the intended use.
- [ ] Changes are compatible with the project’s release process.
