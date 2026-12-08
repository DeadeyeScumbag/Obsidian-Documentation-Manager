## Interaction contract

---

- **Primary action:** [What happens when the primary action is selected]
- **Secondary action:** [What happens when other actions are selected, if applicable]
- **Dismissal / cancellation:** [How the alert can be dismissed, including Back, outside tap, or Escape behavior where supported]
- **Failure behavior:** [What the user sees if an action fails and what they can do next]
- **State ownership:** [Internal, controlled by parent, or both]

# To Do

---

## 1. Overview

---

- [ ] Communicates a clearly defined message or decision to the user.
- [ ] Has a focused responsibility; unrelated behavior lives elsewhere.
- [ ] Fits the app’s design system and established component patterns.
- [ ] Uses native platform behavior where appropriate.
- [ ] Avoids unnecessary dependencies and abstractions.
- [ ] Identifies whether this uses the native `Alert` API or a custom alert component.
- [ ] Documents action order and platform-specific button limits and styles for native alerts.
- [ ] Documents Android `cancelable` and `onDismiss` behavior when using a dismissible native alert.
- [ ] Does not assume native alerts support arbitrary JSX, controlled visibility, or loading actions.

## 2. API and types

---

- [ ] Parameters or props are named consistently and describe intent.
- [ ] Required, optional, and mutually exclusive props are clear.
- [ ] Defaults are intentional and documented.
- [ ] Action types define labels, roles, and callbacks.
- [ ] Public types are exported where consumers need them.
- [ ] Types reject invalid combinations where practical.
- [ ] No unnecessary `any`; external data is validated at the boundary.
- [ ] Avoids exposing internal implementation details in the public API.

## 3. Behavior and states

---

Document expected behavior for every relevant state:

- [ ] Default / visible
- [ ] Hidden
- [ ] Pressed / focused
- [ ] Disabled actions, if supported by a custom alert
- [ ] Loading action, if supported
- [ ] Error during action handling
- [ ] Long, empty, or missing title and message
- [ ] Long or numerous actions
- [ ] Repeated interaction
- [ ] Dismissal and cancellation
- [ ] Platform-specific differences

## 4. Implementation

---

- [ ] Uses appropriate React Native primitives.
- [ ] Separates rendering, business logic, and data access where useful.
- [ ] Keeps state local unless it must be shared or controlled.
- [ ] Uses stable keys for actions rendered by a custom alert.
- [ ] Cleans up subscriptions, timers, listeners, and async work.
- [ ] Handles stale async results and unmounts safely.
- [ ] Avoids mutating props, state, or shared data.
- [ ] Uses memoization only when profiling or component behavior justifies it.
- [ ] Avoids platform-specific code unless needed; isolates it clearly when used.
- [ ] Handles safe areas, keyboard behavior, and system insets when relevant.
- [ ] Prevents accidental interaction with content behind a modal alert.

## 5. Accessibility

---

- [ ] Custom alerts expose an appropriate alert or dialog accessibility role.
- [ ] Provides clear, localized labels for the title, message, and actions.
- [ ] Announces the alert when it appears.
- [ ] Communicates disabled, selected, expanded, checked, or busy state where relevant.
- [ ] Moves screen-reader focus to the alert when shown and restores it appropriately when dismissed.
- [ ] Keeps screen-reader focus and reading order logical.
- [ ] Supports keyboard navigation and activation where applicable.
- [ ] Touch targets are comfortably usable.
- [ ] Color is not the only way meaning or action importance is communicated.
- [ ] Text supports system font scaling without clipping or overlap.
- [ ] Tested manually with VoiceOver on iOS and TalkBack on Android.

## 6. Visual design and theming

---

- [ ] Uses design tokens for color, spacing, typography, radius, and elevation.
- [ ] Supports light/dark themes and other app themes where required.
- [ ] Handles long text, localization, and right-to-left layouts.
- [ ] Avoids hard-coded dimensions unless they are part of the design spec.
- [ ] Custom alert states have clear visuals where supported.
- [ ] Behaves correctly on small screens and with larger text settings.
- [ ] Uses platform-specific visual differences intentionally.
- [ ] Maintains readable contrast and clear action hierarchy.

## 7. Performance

---

- [ ] Avoids expensive work during render.
- [ ] Avoids unnecessary state updates and re-renders.
- [ ] Keeps action counts within the supported platform limits.
- [ ] Avoids creating avoidable inline objects or callbacks in hot paths.
- [ ] Animations use an appropriate approach and remain responsive.
- [ ] Performance was checked in a release build on representative devices.
- [ ] Any optimization is based on evidence, not assumption.

## 8. Error handling and resilience

---

- [ ] Handles missing, malformed, or delayed content.
- [ ] Provides useful feedback for recoverable action errors.
- [ ] Prevents duplicate action submissions where needed.
- [ ] Has sensible behavior when permissions or network access are unavailable.
- [ ] Logs useful diagnostic information without leaking sensitive data.
- [ ] Does not silently swallow errors that need to be handled.

## 9. Testing

---

### Unit / component tests

---

- [ ] Renders the expected title, message, and actions.
- [ ] Tests presentation and dismissal, including visibility state for custom alerts.
- [ ] Tests action callbacks and relevant payloads.
- [ ] Tests dismissal and cancellation behavior.
- [ ] Covers supported action states and error cases.
- [ ] Covers accessibility labels, roles, and state.
- [ ] Uses user-facing queries where possible.
- [ ] Avoids testing internal state or implementation details.
- [ ] Mocks external dependencies at a clear boundary.

### Platform / integration checks

---

- [ ] Verified on iOS.
- [ ] Verified on Android.
- [ ] Checked keyboard, navigation, and native integrations where relevant.
- [ ] Checked Back and outside-tap behavior where applicable.
- [ ] Checked screen-reader behavior on both platforms.
- [ ] Checked at least one small and one large screen size.
- [ ] Checked release-build behavior where performance matters.

## 10. Documentation and examples

---

- [ ] Documents required setup, dependencies, and platform limitations.
- [ ] Documents parameters or props, defaults, callbacks, and state behavior.
- [ ] Describes action roles and dismissal behavior.
- [ ] Shows important variants and states.
- [ ] Notes accessibility expectations for consumers.
- [ ] Includes migration notes if the API changes.

## 11. Code review checklist

---

- [ ] API is understandable and appropriately small.
- [ ] Naming and file organization follow project conventions.
- [ ] No dead code, debug logging, or unrelated changes.
- [ ] No avoidable duplication or overengineering.
- [ ] Tests cover important behavior, not just implementation.
- [ ] Accessibility and platform behavior have been considered.
- [ ] Type checking, linting, and relevant tests pass.

## 12. Definition of done

---

- [ ] Requirements and edge cases are documented.
- [ ] Implementation is complete and reviewed.
- [ ] Tests pass on the project’s supported platforms.
- [ ] Accessibility checks are complete.
- [ ] Documentation is current.
- [ ] Performance is acceptable for the intended use.
- [ ] Changes are compatible with the project’s release process.
