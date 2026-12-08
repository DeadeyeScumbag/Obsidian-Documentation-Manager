## Interaction contract

---

- **Trigger:** [How the user initiates a refresh in the scrollable content]
- **Refresh action:** [What `onRefresh` starts and who performs the operation]
- **Completion:** [Who updates `refreshing` when the operation completes]
- **Failure behavior:** [How errors are surfaced and refreshing state is reset]
- **State ownership:** [Who owns refresh state and any wrapper-specific behavior]
- **Scrollable content:** [Which scrollable components use the control and how it is attached]

# To Do

---

## 1. Overview

---

- [ ] Solves a clearly defined user or product need.
- [ ] Has a focused responsibility; unrelated behavior lives elsewhere.
- [ ] Fits the app’s design system and established component patterns.
- [ ] Uses native platform behavior where appropriate.
- [ ] Avoids unnecessary dependencies and abstractions.
- [ ] Documents which scrollable components use the control.
- [ ] Attaches `RefreshControl` through a supported scrollable component's `refreshControl` prop.
- [ ] Sets the controlled `refreshing` value when `onRefresh` runs and clears it after success or failure.
- [ ] Documents any wrapper-specific child composition rather than assuming `RefreshControl` wraps children itself.
- [ ] Checks platform-specific gesture behavior and available styling props.

## 2. API and types

---

- [ ] Props are named consistently and describe intent.
- [ ] Required, optional, and mutually exclusive props are clear.
- [ ] Defaults are intentional and documented.
- [ ] Refresh callback types and event payloads are defined.
- [ ] Any wrapper's child types are appropriate for its supported composition pattern.
- [ ] Public types are exported where consumers need them.
- [ ] Types reject invalid combinations where practical.
- [ ] No unnecessary `any`; external data is validated at the boundary.
- [ ] Avoids exposing internal implementation details as public props.
- [ ] Documents whether the refresh callback may return a promise.
- [ ] Documents how refreshing state is controlled and propagated.
- [ ] Documents props forwarded by a wrapper to the underlying scrollable component, if applicable.

## 3. Behavior and states

---

Document expected behavior for every relevant state:

- [ ] Idle
- [ ] Pull gesture in progress
- [ ] Refresh threshold reached
- [ ] Refreshing
- [ ] Refresh completed
- [ ] Refresh failed
- [ ] Disabled, if supported
- [ ] Empty content
- [ ] Long or missing content
- [ ] Repeated refresh requests
- [ ] Refresh canceled before activation
- [ ] Unsupported scrollable composition, if applicable
- [ ] Platform-specific differences

## 4. Implementation

---

- [ ] Uses appropriate React Native primitives and the project-standard scrollable component.
- [ ] Attaches the refresh control to the scrollable container.
- [ ] Defines wrapper composition if a wrapper is provided.
- [ ] Separates rendering, refresh logic, and data access where useful.
- [ ] Keeps state local unless it must be shared or controlled.
- [ ] Preserves child props, refs, keys, and event handlers if wrapping or cloning children.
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

- [ ] The scrollable content exposes an appropriate accessibility role and label where needed.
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
- [ ] Refreshing and idle states are visually clear.
- [ ] Any wrapper does not unintentionally alter the scrollable content's layout or appearance.

## 7. Performance

---

- [ ] Avoids expensive work during render.
- [ ] Avoids unnecessary state updates and re-renders.
- [ ] Handles large collections with an appropriate virtualized list.
- [ ] Avoids creating avoidable inline objects or callbacks in hot paths.
- [ ] Refresh operations remain responsive and avoid blocking the UI thread.
- [ ] Avoids unnecessary network or data requests.
- [ ] Avoids unnecessary child cloning or remounting when using a wrapper.
- [ ] Performance was checked in a release build on representative devices.
- [ ] Any optimization is based on evidence, not assumption.

## 8. Error handling and resilience

---

- [ ] Handles missing, malformed, or delayed data.
- [ ] Provides useful feedback for recoverable refresh failures.
- [ ] Keeps the refreshing state accurate after success, failure, or cancellation.
- [ ] Prevents duplicate submissions or refresh operations where needed.
- [ ] Handles unsupported composition or missing scrollable refs predictably where applicable.
- [ ] Has sensible behavior when permissions or network access are unavailable.
- [ ] Logs useful diagnostic information without leaking sensitive data.
- [ ] Does not silently swallow errors that need to be handled.
- [ ] Preserves existing content when a refresh fails, where appropriate.

## 9. Testing

---

### Unit / component tests

---

- [ ] Attaches the control to the expected scrollable container.
- [ ] Tests the pull-to-refresh interaction and callback invocation.
- [ ] Tests that refresh state and callbacks are connected to the control.
- [ ] Tests transition into and out of the refreshing state.
- [ ] Covers refreshing, error, empty, and supported disabled states.
- [ ] Covers callback invocation count and relevant payloads.
- [ ] Tests supported composition and behavior for unsupported composition where applicable.
- [ ] Covers accessibility labels, roles, and busy state.
- [ ] Tests that refreshing ends after success and failure.
- [ ] Uses user-facing queries where possible.
- [ ] Avoids testing internal state or implementation details.
- [ ] Mocks external dependencies at a clear boundary.

### Platform / integration checks

---

- [ ] Verified on iOS.
- [ ] Verified on Android.
- [ ] Checked behavior with each supported scrollable component.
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
- [ ] Shows supported scrollable composition patterns and important states.
- [ ] Notes accessibility expectations for consumers.
- [ ] Explains how refresh behavior is connected to the scrollable content.
- [ ] Documents wrapper prop forwarding and ref behavior where relevant.
- [ ] Includes migration notes if the API changes.

## 11. Code review checklist

---

- [ ] API is understandable and appropriately small.
- [ ] Naming and file organization follow project conventions.
- [ ] No dead code, debug logging, or unrelated changes.
- [ ] No avoidable duplication or overengineering.
- [ ] Tests cover important behavior, not just implementation.
- [ ] Accessibility and platform behavior have been considered.
- [ ] Scrollable composition and refresh state handling have been reviewed.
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
