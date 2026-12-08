## Interaction contract

---

- **Primary action:** [What happens when the button is activated]
- **Secondary action:** [What happens, if applicable]
- **Disabled behavior:** [What happens when the button is disabled]
- **Loading behavior:** [What the user sees and whether activation is prevented]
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
- [ ] Identifies whether this wraps React Native `Button` or a custom `Pressable` button.
- [ ] Documents the title, `onPress`, disabled behavior, and any wrapper-provided variants.
- [ ] Does not assume native `Button` supports arbitrary children, loading state, icons, or custom styling.
- [ ] Verifies title presentation and color behavior on each supported platform.

## 2. API and types

---

- [ ] Props are named consistently and describe intent.
- [ ] Required, optional, and mutually exclusive props are clear.
- [ ] Defaults are intentional and documented.
- [ ] Press callback types and event payloads are defined.
- [ ] Public types are exported where consumers need them.
- [ ] Types reject invalid combinations where practical.
- [ ] No unnecessary `any`; external data is validated at the boundary.
- [ ] Avoids exposing internal implementation details as public props.
- [ ] Documents supported variants, sizes, and icon props.

## 3. Behavior and states

---

Document expected behavior for every relevant state:

- [ ] Default
- [ ] Pressed
- [ ] Focused
- [ ] Disabled
- [ ] Loading or busy
- [ ] Selected or active, if applicable
- [ ] Error or failed action
- [ ] Long or missing label
- [ ] Repeated or rapid activation
- [ ] Platform-specific differences

## 4. Implementation

---

- [ ] Uses appropriate React Native button or pressable primitives.
- [ ] Separates rendering, business logic, and data access where useful.
- [ ] Keeps state local unless it must be shared or controlled.
- [ ] Prevents duplicate actions or submissions where needed.
- [ ] Cleans up subscriptions, timers, listeners, and async work.
- [ ] Handles stale async results and unmounts safely.
- [ ] Avoids mutating props, state, or shared data.
- [ ] Uses memoization only when profiling or component behavior justifies it.
- [ ] Avoids platform-specific code unless needed; isolates it clearly when used.
- [ ] Handles safe areas, keyboard behavior, and system insets when relevant.
- [ ] Ensures the button’s touch target meets the app’s requirements.

## 5. Accessibility

---

- [ ] Exposes the button accessibility role.
- [ ] Has a clear, localized accessibility label.
- [ ] Provides a hint when the outcome is not obvious.
- [ ] Announces disabled, selected, expanded, checked, or busy state where relevant.
- [ ] Has a comfortably usable touch target.
- [ ] Supports activation by assistive technologies and keyboard input where applicable.
- [ ] Screen-reader focus and reading order make sense.
- [ ] Decorative icons are hidden from assistive technology when appropriate.
- [ ] Color is not the only way meaning or state is communicated.
- [ ] Tested manually with VoiceOver on iOS and TalkBack on Android.

## 6. Visual design and theming

---

- [ ] Uses design tokens for color, spacing, typography, radius, and elevation.
- [ ] Supports light/dark themes and other app themes where required.
- [ ] Handles long text, localization, and right-to-left layouts.
- [ ] Avoids hard-coded dimensions unless they are part of the design spec.
- [ ] Has clear pressed, focused, disabled, loading, and error visuals where supported.
- [ ] Behaves correctly on small screens and with larger text settings.
- [ ] Uses platform-specific visual differences intentionally.
- [ ] Provides visible focus feedback for keyboard and switch navigation where applicable.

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

- [ ] Renders expected label, variant, and default state.
- [ ] Tests press interactions and user-visible outcomes.
- [ ] Covers disabled and any supported loading, error, and edge states.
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
- [ ] Documents supported variants, sizes, and icon behavior.
- [ ] Documents disabled and any supported loading or failure behavior.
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

- [ ] Requirements and interaction edge cases are documented.
- [ ] Implementation is complete and reviewed.
- [ ] Tests pass on the project’s supported platforms.
- [ ] Accessibility checks are complete.
- [ ] Documentation is current.
- [ ] Performance is acceptable for the intended use.
- [ ] Changes are compatible with the project’s release process.
