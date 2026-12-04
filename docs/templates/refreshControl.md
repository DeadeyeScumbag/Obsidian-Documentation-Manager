## Interaction contract

---

- **Trigger:** [How the user initiates a refresh through the wrapped scrollable content]
- **Refresh action:** [How the wrapper invokes or delegates the refresh operation]
- **Completion:** [How the wrapper reflects completion and stops showing the refreshing state]
- **Failure behavior:** [How refresh errors are surfaced and how the wrapper resets its state]
- **State ownership:** [Whether refreshing state and refresh logic are controlled by the parent, managed by the wrapper, or both]
- **Child content:** [How children are rendered and which scrollable component or components the wrapper supports]

# To Do

---

## 1. Overview

---

- [ ] Solves a clearly defined user or product need.
- [ ] Has a focused responsibility; unrelated behavior lives elsewhere.
- [ ] Fits the app’s design system and established component patterns.
- [ ] Uses native platform behavior where appropriate.
- [ ] Avoids unnecessary dependencies and abstractions.
- [ ] Clearly documents which scrollable child components the wrapper supports.
- [ ] Defines how the wrapper passes refresh behavior and state to its child.

## 2. API and types

---

- [ ] Props are named consistently and describe intent.
- [ ] Required, optional, and mutually exclusive props are clear.
- [ ] Defaults are intentional and documented.
- [ ] Refresh callback types and event payloads are defined.
- [ ] Child and children types are appropriate for the supported composition pattern.
- [ ] Public types are exported where consumers need them.
- [ ] Types reject invalid combinations where practical.
- [ ] No unnecessary `any`; external data is validated at the boundary.
- [ ] Avoids exposing internal implementation details as public props.
- [ ] Documents whether the refresh callback may return a promise.
- [ ] Documents how refreshing state is controlled and propagated.
- [ ] Documents which props are forwarded to the underlying scrollable component.

## 3. Behavior and states

---

Document expected behavior for every relevant state:

- [ ] Idle
- [ ] Pull gesture in progress
- [ ] Refresh threshold reached
- [ ] Refreshing
- [ ] Refresh completed
- [ ] Refresh failed
- [ ] Disabled
- [ ] Empty content
- [ ] Long or missing content
- [ ] Repeated refresh requests
- [ ] Refresh canceled before activation
- [ ] Missing or unsupported child component
- [ ] Platform-specific differences

## 4. Implementation

---

- [ ] Uses appropriate React Native primitives and the project-standard scrollable component.
- [ ] Attaches the refresh control to the actual scrollable child.
- [ ] Defines whether the wrapper renders the scrollable container or decorates a supplied child.
- [ ] Separates rendering, refresh logic, and data access where useful.
- [ ] Keeps state local unless it must be shared or controlled.
- [ ] Preserves child props, refs, keys, and event handlers when wrapping or cloning children.
- [ ] Uses stable keys for rendered collections.
- [ ] Cleans up subscriptions, timers, listeners, and async work.
- [ ] Handles stale async results and unmounts safely.
- [ ] Avoids mutating props, state, or shared data.
- [ ] Prevents duplicate refresh operations where needed.
- [ ] Uses memoization only when profiling or component behavior justifies it.
- [ ] Avoids platform-specific code unless needed; isolates it clearly when used.
- [ ] Handles safe areas, content insets, and scroll offsets where relevant.
- [ ] Ensures the refreshing indicator stops on both success and failure.
- [ ] Handles refresh requests consistently when content is not scrollable or is shorter than the viewport.
- [ ] Avoids nesting scrollable containers in ways that interfere with gestures.

## 5. Accessibility

---

- [ ] The wrapped scrollable view exposes an appropriate accessibility role and label.
- [ ] Refresh status is communicated to assistive technology where supported.
- [ ] Controls and actions have clear, localized labels.
- [ ] Busy or refreshing state is announced where relevant.
- [ ] Screen-reader users have an accessible way to initiate refresh if the gesture is unavailable.
- [ ] Color is not the only way status is communicated.
- [ ] Screen-reader focus and reading order remain sensible during refresh.
- [ ] Tested manually with VoiceOver on iOS and TalkBack on Android.

## 6. Visual design and theming

---

- [ ] Uses design tokens for colors and other configurable visual properties where applicable.
- [ ] Supports light/dark themes and other app themes where required.
- [ ] Indicator color and background remain legible in supported themes.
- [ ] Handles content insets and indicator positioning correctly.
- [ ] Behaves correctly on small screens and with larger text settings.
- [ ] Uses platform-specific visual differences intentionally.
- [ ] Refreshing, idle, and disabled states are visually clear.
- [ ] The wrapper does not unintentionally alter the child’s layout or appearance.

## 7. Performance

---

- [ ] Avoids expensive work during render.
- [ ] Avoids unnecessary state updates and re-renders.
- [ ] Handles large collections with an appropriate virtualized list.
- [ ] Avoids creating avoidable inline objects or callbacks in hot paths.
- [ ] Refresh operations remain responsive and avoid blocking the UI thread.
- [ ] Avoids unnecessary network or data requests.
- [ ] Avoids unnecessary child cloning or remounting.
- [ ] Performance was checked in a release build on representative devices.
- [ ] Any optimization is based on evidence, not assumption.

## 8. Error handling and resilience

---

- [ ] Handles missing, malformed, or delayed data.
- [ ] Provides useful feedback for recoverable refresh failures.
- [ ] Keeps the refreshing state accurate after success, failure, or cancellation.
- [ ] Prevents duplicate submissions or refresh operations where needed.
- [ ] Handles unsupported child types or missing scrollable refs predictably.
- [ ] Has sensible behavior when permissions or network access are unavailable.
- [ ] Logs useful diagnostic information without leaking sensitive data.
- [ ] Does not silently swallow errors that need to be handled.
- [ ] Preserves existing content when a refresh fails, where appropriate.

## 9. Testing

---

### Unit / component tests

---

- [ ] Renders children in the expected scrollable container.
- [ ] Tests the pull-to-refresh interaction and callback invocation.
- [ ] Tests that refresh props and state reach the underlying scrollable component.
- [ ] Tests transition into and out of the refreshing state.
- [ ] Covers disabled, loading, error, empty, and edge states.
- [ ] Covers callback invocation count and relevant payloads.
- [ ] Tests supported child types and behavior for unsupported composition.
- [ ] Covers accessibility labels, roles, and busy state.
- [ ] Tests that refreshing ends after success and failure.
- [ ] Uses user-facing queries where possible.
- [ ] Avoids testing internal state or implementation details.
- [ ] Mocks external dependencies at a clear boundary.

### Platform / integration checks

---

- [ ] Verified on iOS.
- [ ] Verified on Android.
- [ ] Checked behavior with each supported scrollable child.
- [ ] Checked nested scrolling and gesture interaction where relevant.
- [ ] Checked screen-reader behavior on both platforms.
- [ ] Checked content insets and indicator positioning.
- [ ] Checked at least one small and one large screen size.
- [ ] Checked release-build behavior where performance matters.

## 10. Documentation and examples

---

- [ ] Includes a concise usage example.
- [ ] Documents required setup, dependencies, and platform limitations.
- [ ] Documents props, defaults, callbacks, and refreshing state behavior.
- [ ] Shows supported child composition patterns and important states.
- [ ] Notes accessibility expectations for consumers.
- [ ] Explains how refresh behavior is connected to the wrapped scrollable content.
- [ ] Documents child prop forwarding and ref behavior where relevant.
- [ ] Includes migration notes if the API changes.

## 11. Code review checklist

---

- [ ] API is understandable and appropriately small.
- [ ] Naming and file organization follow project conventions.
- [ ] No dead code, debug logging, or unrelated changes.
- [ ] No avoidable duplication or overengineering.
- [ ] Tests cover important behavior, not just implementation.
- [ ] Accessibility and platform behavior have been considered.
- [ ] Child composition, prop forwarding, and refresh state handling have been reviewed.
- [ ] Type checking, linting, and relevant tests pass.

## 12. Definition of done

---

- [ ] Requirements and edge cases are documented.
- [ ] Implementation is complete and reviewed.
- [ ] Tests pass on the project’s supported platforms.
- [ ] Accessibility checks are complete.
- [ ] Documentation and examples are current.
- [ ] Performance is acceptable for the intended use.
- [ ] Changes are compatible with the project’s release process.
