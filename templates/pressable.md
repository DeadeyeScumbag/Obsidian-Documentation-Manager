## Interaction contract

---

- **Primary action:** [What happens when the pressable is activated]
- **Secondary action:** [What happens, if applicable]
- **Press behavior:** [How press, long-press, and repeated activation are handled]
- **Disabled behavior:** [What happens when the pressable is disabled]
- **Failure behavior:** [What the user sees and can do if the action fails]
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
- [ ] Defines `onPressIn`, `onPressOut`, `onPress`, and `onLongPress` behavior where exposed.
- [ ] Documents disabled behavior, `hitSlop`, and press retention settings when customized.
- [ ] Verifies pressed feedback, cancelled gestures, and long-press behavior without assuming a fixed callback sequence.
- [ ] Gives the interactive element an appropriate role, label, and disabled state.

## 2. API and types

---

- [ ] Props are named consistently and describe intent.
- [ ] Required, optional, and mutually exclusive props are clear.
- [ ] Defaults are intentional and documented.
- [ ] Press and long-press callback types and event payloads are defined.
- [ ] Public types are exported where consumers need them.
- [ ] Types reject invalid combinations where practical.
- [ ] No unnecessary `any`; external data is validated at the boundary.
- [ ] Avoids exposing internal implementation details as public props.
- [ ] Accessibility and test-related props are documented.

## 3. Behavior and states

---

Document expected behavior for every relevant state:

- [ ] Default
- [ ] Pressed
- [ ] Focused
- [ ] Disabled
- [ ] Loading or busy
- [ ] Selected or active, if applicable
- [ ] Long press, if supported
- [ ] Repeated or rapid activation
- [ ] Error or failed action
- [ ] Long or missing label/content
- [ ] Platform-specific differences

## 4. Implementation

---

- [ ] Uses appropriate React Native pressable primitives.
- [ ] Separates rendering, business logic, and data access where useful.
- [ ] Keeps state local unless it must be shared or controlled.
- [ ] Prevents duplicate actions or submissions where needed.
- [ ] Cleans up subscriptions, timers, listeners, and async work.
- [ ] Handles stale async results and unmounts safely.
- [ ] Avoids mutating props, state, or shared data.
- [ ] Uses memoization only when profiling or component behavior justifies it.
- [ ] Avoids platform-specific code unless needed; isolates it clearly when used.
- [ ] Handles safe areas, keyboard behavior, and system insets when relevant.
- [ ] Ensures the pressable’s hit area meets the app’s touch-target requirements.

## 5. Accessibility

---

- [ ] Exposes an appropriate accessibility role.
- [ ] Has a clear, localized accessibility label.
- [ ] Provides a hint when the outcome is not obvious.
- [ ] Announces disabled, selected, expanded, checked, or busy state where relevant.
- [ ] Has a comfortably usable touch target.
- [ ] Supports expected activation by assistive technologies and keyboard input where applicable.
- [ ] Screen-reader focus and reading order make sense.
- [ ] Decorative content inside the control is hidden from assistive technology when appropriate.
- [ ] Color is not the only way meaning or state is communicated.
- [ ] Tested manually with VoiceOver on iOS and TalkBack on Android.

## 6. Visual design and theming

---

- [ ] Uses design tokens for color, spacing, typography, radius, and elevation.
- [ ] Supports light/dark themes and other app themes where required.
- [ ] Handles long text, localization, and right-to-left layouts.
- [ ] Avoids hard-coded dimensions unless they are part of the design spec.
- [ ] Has clear pressed, focused, disabled, loading, and error visuals where applicable.
- [ ] Behaves correctly on small screens and with larger text settings.
- [ ] Uses platform-specific visual differences intentionally.
- [ ] Provides visible focus feedback for keyboard and switch navigation where applicable.

## 7. Performance

---

- [ ] Avoids expensive work during render.
- [ ] Avoids unnecessary state updates and re-renders.
- [ ] Avoids creating avoidable inline objects or callbacks in hot paths when profiling justifies it.
- [ ] Animations use an appropriate animation approach and remain responsive.
- [ ] Handles collections of pressables with stable keys and appropriate list virtualization.
- [ ] Performance was checked in a release build on representative devices.
- [ ] Any optimization is based on evidence, not assumption.

## 8. Error handling and resilience

---

- [ ] Handles missing, malformed, or delayed data.
- [ ] Provides useful feedback for recoverable action errors.
- [ ] Prevents duplicate submissions or actions where needed.
- [ ] Has sensible behavior when permissions or network access are unavailable.
- [ ] Logs useful diagnostic information without leaking sensitive data.
- [ ] Does not silently swallow errors that need to be handled.

## 9. Testing

---

### Unit / component tests

---

- [ ] Renders the expected content and default state.
- [ ] Tests press and long-press interactions and their outcomes.
- [ ] Tests disabled and loading behavior.
- [ ] Covers callback invocation and relevant payloads.
- [ ] Tests repeated activation and duplicate-action prevention where relevant.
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
- [ ] Checked touch-target size and interaction feedback.
- [ ] Checked at least one small and one large screen size.
- [ ] Checked release-build behavior where performance matters.

## 10. Documentation

---

- [ ] Documents props, defaults, callbacks, and state behavior.
- [ ] Documents interaction and disabled behavior.
- [ ] Documents required setup, dependencies, and platform limitations.
- [ ] Notes accessibility expectations for consumers.
- [ ] Shows important variants and states.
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

- [ ] Requirements and interaction edge cases are documented.
- [ ] Implementation is complete and reviewed.
- [ ] Tests pass on the project’s supported platforms.
- [ ] Accessibility checks are complete.
- [ ] Documentation is current.
- [ ] Performance is acceptable for the intended use.
- [ ] Changes are compatible with the project’s release process.
