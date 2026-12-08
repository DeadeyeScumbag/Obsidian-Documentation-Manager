## Interaction contract

---

- **Primary action:** [What happens when the switch is toggled]
- **On / off behavior:** [What each state means and how changes are applied]
- **Disabled behavior:** [What happens when the switch is disabled]
- **Failure behavior:** [What the user sees and can do if applying a change fails]
- **State ownership:** [Internal, controlled by parent, or both]

# To Do

---

## 1. Overview

---

- [ ] Solves a clearly defined user or product need.
- [ ] Has a focused responsibility; unrelated behavior lives elsewhere.
- [ ] Fits the app’s design system and established component patterns.
- [ ] Uses native platform behavior where appropriate.
- [ ] Avoids unnecessary dependencies and abstractions.
- [ ] Passes the current boolean `value` and updates it in response to `onValueChange`.
- [ ] Defines disabled behavior and any pending or failed update behavior provided by the wrapper.
- [ ] Checks `trackColor`, `thumbColor`, and other exposed styling on supported platforms.
- [ ] Provides an accessible label that describes the setting rather than merely repeating on or off.

## 2. API and types

---

- [ ] Props are named consistently and describe intent.
- [ ] Required, optional, and mutually exclusive props are clear.
- [ ] Defaults are intentional and documented.
- [ ] Change callback types and event payloads are defined.
- [ ] Public types are exported where consumers need them.
- [ ] Types reject invalid combinations where practical.
- [ ] No unnecessary `any`; external data is validated at the boundary.
- [ ] Avoids exposing internal implementation details as public props.
- [ ] Defines which component owns the controlled switch value.

## 3. Behavior and states

---

Document expected behavior for every relevant state:

- [ ] Default off
- [ ] On
- [ ] Pressed / focused
- [ ] Disabled
- [ ] Loading or busy, if applicable
- [ ] Change pending
- [ ] Change failure or rollback behavior
- [ ] Long or missing label
- [ ] Repeated or rapid toggling
- [ ] Platform-specific differences

## 4. Implementation

---

- [ ] Uses appropriate React Native switch primitives.
- [ ] Separates rendering, business logic, and data access where useful.
- [ ] Keeps state local unless it must be shared or controlled.
- [ ] Updates controlled state through the documented callback contract.
- [ ] Handles rapid toggles and stale asynchronous results safely.
- [ ] Cleans up subscriptions, timers, listeners, and async work.
- [ ] Avoids mutating props, state, or shared data.
- [ ] Uses memoization only when profiling or component behavior justifies it.
- [ ] Avoids platform-specific code unless needed; isolates it clearly when used.
- [ ] Handles safe areas, keyboard behavior, and system insets when relevant.
- [ ] Ensures the switch’s touch target meets the app’s requirements.

## 5. Accessibility

---

- [ ] Exposes an appropriate switch accessibility role.
- [ ] Has a clear, localized label that explains what setting is controlled.
- [ ] Provides a hint when the outcome is not obvious.
- [ ] Announces checked and disabled state where relevant.
- [ ] Has a comfortably usable touch target.
- [ ] Supports activation by assistive technologies and keyboard input where applicable.
- [ ] Screen-reader focus and reading order make sense.
- [ ] Color is not the only way meaning or state is communicated.
- [ ] Tested manually with VoiceOver on iOS and TalkBack on Android.

## 6. Visual design and theming

---

- [ ] Uses design tokens for color, spacing, typography, radius, and elevation.
- [ ] Supports light/dark themes and other app themes where required.
- [ ] Handles long labels, localization, and right-to-left layouts.
- [ ] Avoids hard-coded dimensions unless they are part of the design spec.
- [ ] Has clear on, off, focused, disabled, and loading visuals where applicable.
- [ ] Behaves correctly on small screens and with larger text settings.
- [ ] Uses platform-specific visual differences intentionally.
- [ ] Provides sufficient contrast and does not rely on color alone to indicate state.

## 7. Performance

---

- [ ] Avoids expensive work during render.
- [ ] Avoids unnecessary state updates and re-renders.
- [ ] Avoids creating avoidable inline objects or callbacks in hot paths.
- [ ] Animations use an appropriate animation approach and remain responsive.
- [ ] Performance was checked in a release build on representative devices.
- [ ] Any optimization is based on evidence, not assumption.

## 8. Error handling and resilience

---

- [ ] Handles missing, malformed, or delayed setting data.
- [ ] Provides useful feedback for recoverable update errors.
- [ ] Prevents conflicting or duplicate updates where needed.
- [ ] Defines whether a failed update reverts the switch or preserves the user’s selection.
- [ ] Has sensible behavior when permissions or network access are unavailable.
- [ ] Logs useful diagnostic information without leaking sensitive data.
- [ ] Does not silently swallow errors that need to be handled.

## 9. Testing

---

### Unit / component tests

---

- [ ] Renders the expected label and default state.
- [ ] Tests toggling on and off and the resulting callback values.
- [ ] Covers disabled, loading, error, and edge states where applicable.
- [ ] Tests controlled and uncontrolled behavior where supported.
- [ ] Tests rapid toggling and update failure behavior where relevant.
- [ ] Covers accessibility labels, roles, and state.
- [ ] Uses user-facing queries where possible.
- [ ] Avoids testing internal state or implementation details.
- [ ] Mocks external dependencies at a clear boundary.

### Platform / integration checks

---

- [ ] Verified on iOS.
- [ ] Verified on Android.
- [ ] Checked keyboard, navigation, and native integrations where relevant.
- [ ] Checked screen-reader behavior on both platforms.
- [ ] Checked touch-target size and toggle interaction.
- [ ] Checked at least one small and one large screen size.
- [ ] Checked release-build behavior where performance matters.

## 10. Documentation

---

- [ ] Documents props, defaults, callbacks, and state behavior.
- [ ] Documents the meaning of on and off states.
- [ ] Documents controlled and uncontrolled usage, if both are supported.
- [ ] Documents update, loading, and failure behavior.
- [ ] Documents required setup, dependencies, and platform limitations.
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

- [ ] Requirements and state-transition edge cases are documented.
- [ ] Implementation is complete and reviewed.
- [ ] Tests pass on the project’s supported platforms.
- [ ] Accessibility checks are complete.
- [ ] Documentation is current.
- [ ] Performance is acceptable for the intended use.
- [ ] Changes are compatible with the project’s release process.
