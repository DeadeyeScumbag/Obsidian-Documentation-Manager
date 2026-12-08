## Interaction contract

---

- **Activity:** [Which operation the indicator represents]
- **Visibility:** [When animation starts and stops and whether the indicator remains visible]
- **Failure behavior:** [How failure is communicated and what the user can do]
- **State ownership:** [Internal, controlled by parent, or both]

# To Do

---

## 1. Overview

---

- [ ] Communicates a clearly defined in-progress state.
- [ ] Appears only while the represented activity is in progress.
- [ ] Fits the app’s design system and established component patterns.
- [ ] Uses native platform behavior where appropriate.
- [ ] Avoids unnecessary dependencies and abstractions.
- [ ] Documents how `animating`, `size`, and `color` are configured when exposed.
- [ ] Accounts for `hidesWhenStopped` on iOS without assuming the same behavior on Android.
- [ ] Keeps the indicator's visibility in sync with the operation, including failure and cancellation.

## 2. API and types

---

- [ ] Props are named consistently and describe intent.
- [ ] Required, optional, and mutually exclusive props are clear.
- [ ] Defaults are intentional and documented.
- [ ] Callback types and event payloads are defined.
- [ ] Public types are exported where consumers need them.
- [ ] Types reject invalid combinations where practical.
- [ ] No unnecessary `any`; external data is validated at the boundary.
- [ ] Avoids exposing internal implementation details as public props.

## 3. Behavior and states

---

Document expected behavior for every relevant state:

- [ ] Default / animating
- [ ] Stopped / hidden
- [ ] Loading / busy context
- [ ] Error and recovery
- [ ] Long or missing accessibility label
- [ ] Repeated start / stop
- [ ] Activity completion or cancellation
- [ ] Platform-specific differences

## 4. Implementation

---

- [ ] Uses appropriate React Native primitives.
- [ ] Separates rendering, business logic, and data access where useful.
- [ ] Keeps state local unless it must be shared or controlled.
- [ ] Cleans up subscriptions, timers, listeners, and async work.
- [ ] Handles stale async results and unmounts safely.
- [ ] Avoids mutating props, state, or shared data.
- [ ] Uses memoization only when profiling or component behavior justifies it.
- [ ] Avoids platform-specific code unless needed; isolates it clearly when used.
- [ ] Handles safe areas, keyboard behavior, and system insets when relevant.
- [ ] Avoids blocking the JavaScript thread during animation.

## 5. Accessibility

---

- [ ] Interactive elements, if any, expose an appropriate accessibility role.
- [ ] The indicator or its surrounding status has a clear, localized accessible label.
- [ ] Busy state is announced where relevant.
- [ ] Hints explain non-obvious outcomes when useful.
- [ ] Avoids repeated or disruptive screen-reader announcements during animation.
- [ ] Screen-reader focus and reading order make sense.
- [ ] Decorative indicators are hidden from assistive technology when equivalent status is announced elsewhere.
- [ ] Color is not the only way status is communicated.
- [ ] Text supports system font scaling without clipping or overlap.
- [ ] Tested manually with VoiceOver on iOS and TalkBack on Android.

## 6. Visual design and theming

---

- [ ] Uses design tokens for color, spacing, typography, radius, and elevation.
- [ ] Supports light/dark themes and other app themes where required.
- [ ] Handles localization and right-to-left layouts for accompanying content.
- [ ] Avoids hard-coded dimensions unless they are part of the design spec.
- [ ] Has clear visibility against its background.
- [ ] Behaves correctly on small screens and with larger text settings.
- [ ] Uses platform-specific visual differences intentionally.
- [ ] Communicates indeterminate progress without implying a specific completion percentage.

## 7. Performance

---

- [ ] Avoids expensive work during render.
- [ ] Avoids unnecessary state updates and re-renders.
- [ ] Animations use an appropriate approach and remain responsive.
- [ ] Stops or suspends animation when hidden or no longer needed, where appropriate.
- [ ] Performance was checked in a release build on representative devices.
- [ ] Any optimization is based on evidence, not assumption.

## 8. Error handling and resilience

---

- [ ] Handles missing, delayed, or interrupted activity state.
- [ ] Provides useful feedback when an operation fails.
- [ ] Prevents duplicate submissions or actions where needed.
- [ ] Has sensible behavior when permissions or network access are unavailable.
- [ ] Logs useful diagnostic information without leaking sensitive data.
- [ ] Does not silently swallow errors that need to be handled.

## 9. Testing

---

### Unit / component tests

---

- [ ] Renders the expected content and default state.
- [ ] Tests animating and stopped states.
- [ ] Tests state changes and visibility behavior.
- [ ] Covers callback invocation and relevant payloads, if applicable.
- [ ] Covers accessibility labels, roles, and busy state.
- [ ] Covers platform-specific behavior.
- [ ] Uses user-facing queries where possible.
- [ ] Avoids testing internal animation state or implementation details.
- [ ] Mocks external dependencies at a clear boundary.

### Platform / integration checks

---

- [ ] Verified on iOS.
- [ ] Verified on Android.
- [ ] Checked keyboard, navigation, and native integrations where relevant.
- [ ] Checked screen-reader behavior on both platforms.
- [ ] Checked at least one small and one large screen size.
- [ ] Checked reduced-motion behavior where applicable.
- [ ] Checked release-build behavior where performance matters.

## 10. Documentation and examples

---

- [ ] Documents props, defaults, callbacks, and state behavior.
- [ ] Documents platform differences and limitations.
- [ ] Explains how consumers control the indicator’s visibility.
- [ ] Describes how completion, cancellation, and failure are communicated.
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
