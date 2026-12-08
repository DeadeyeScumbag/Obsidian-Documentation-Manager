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

- [ ] Documents which scrollable components use the control.
- [ ] Attaches `RefreshControl` through a supported scrollable component's `refreshControl` prop.
- [ ] The owner sets `refreshing` promptly and clears it on success, failure, or cancellation.
- [ ] Documents any wrapper-specific child composition rather than assuming `RefreshControl` wraps children itself.
- [ ] Checks platform-specific gesture behavior and available styling props.

## 2. API and types

---

- [ ] `onRefresh` is an action callback, not an assumed gesture-event payload; async ownership is explicit.
- [ ] Any wrapper's child types are appropriate for its supported composition pattern.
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
- [ ] Repeated refresh requests
- [ ] Refresh canceled before activation
- [ ] Unsupported scrollable composition, if applicable

## 4. Implementation

---

- [ ] Uses appropriate React Native primitives and the project-standard scrollable component.
- [ ] Attaches the refresh control to the scrollable container.
- [ ] Defines wrapper composition if a wrapper is provided.
- [ ] Separates rendering, refresh logic, and data access where useful.
- [ ] Preserves child props, refs, keys, and event handlers if wrapping or cloning children.
- [ ] Prevents duplicate refresh operations where needed.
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
- [ ] Screen-reader focus and reading order remain sensible during refresh.

## 6. Visual design and theming

---

- [ ] Uses design tokens for colors and other configurable visual properties where applicable.
- [ ] Indicator color and background remain legible in supported themes.
- [ ] Handles content insets and indicator positioning correctly.
- [ ] Refreshing and idle states are visually clear.
- [ ] Any wrapper does not unintentionally alter the scrollable content's layout or appearance.

## 7. Performance

---

- [ ] Refresh operations remain responsive and avoid blocking the UI thread.
- [ ] Avoids unnecessary network or data requests.
- [ ] Avoids unnecessary child cloning or remounting when using a wrapper.

## 8. Error handling and resilience

---

- [ ] Provides useful feedback for recoverable refresh failures.
- [ ] Keeps the refreshing state accurate after success, failure, or cancellation.
- [ ] Prevents duplicate submissions or refresh operations where needed.
- [ ] Handles unsupported composition or missing scrollable refs predictably where applicable.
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
- [ ] Tests that refreshing ends after success and failure.

### Platform / integration checks

---

- [ ] Checked behavior with each supported scrollable component.
- [ ] Checked nested scrolling and gesture interaction where relevant.
- [ ] Checked content insets and indicator positioning.

## 10. Documentation and examples

---

- [ ] Documents props, defaults, callbacks, and refreshing state behavior.
- [ ] Shows supported scrollable composition patterns and important states.
- [ ] Explains how refresh behavior is connected to the scrollable content.
- [ ] Documents wrapper prop forwarding and ref behavior where relevant.

## 11. Code review checklist

---

- [ ] Scrollable composition and refresh state handling have been reviewed.

