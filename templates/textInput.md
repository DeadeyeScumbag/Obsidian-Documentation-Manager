## Interaction contract

---

- **Editing:** [How text changes are handled; controlled, uncontrolled, or both]
- **Submission:** [What happens on the keyboard’s submit action]
- **Focus / blur:** [What happens when focus changes]
- **Clear action:** [Whether text can be cleared and how]
- **Validation:** [When validation runs and how errors are shown]
- **Disabled / read-only:** [How editing is prevented and state is communicated]
- **State ownership:** [Internal, controlled by parent, or both]

## Example

---

```tsx
<TextInput accessibilityLabel="Name" value={name} onChangeText={setName} />
```

# To Do

---

## 1. Overview

---

- [ ] Solves a clearly defined user or product need.
- [ ] Has a focused responsibility; related form or validation behavior lives elsewhere where appropriate.
- [ ] Fits the app’s design system and established component patterns.
- [ ] Uses native text input behavior where appropriate.
- [ ] Avoids unnecessary dependencies and abstractions.
- [ ] Defines whether text is controlled with `value` or initialized with `defaultValue`.
- [ ] Documents `onChangeText`, focus and blur, and submit behavior where exposed.
- [ ] Checks keyboard type, multiline behavior, length limits, and secure entry when relevant.
- [ ] Verifies cursor, selection, and composed text are not disrupted by formatting or validation.

## 2. API and types

---

- [ ] Props are named consistently and describe intent.
- [ ] Controlled and uncontrolled usage is clearly defined.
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

- [ ] Empty and placeholder
- [ ] Text entered
- [ ] Focused and blurred
- [ ] Disabled and read-only
- [ ] Loading, if applicable
- [ ] Selected text and cursor behavior
- [ ] Valid, invalid, and helper-text states
- [ ] Long or missing content
- [ ] Multiline input, if supported
- [ ] Secure text entry, if supported
- [ ] Clear and submit actions
- [ ] Repeated or rapid input
- [ ] Platform-specific keyboard and autofill behavior

## 4. Implementation

---

- [ ] Uses appropriate React Native primitives.
- [ ] Keeps the displayed value in sync with the source of truth.
- [ ] Handles text changes without unnecessary transformations or cursor jumps.
- [ ] Separates rendering, validation, and data access where useful.
- [ ] Keeps state local unless it must be shared or controlled.
- [ ] Cleans up subscriptions, timers, listeners, and async validation safely.
- [ ] Handles stale async validation results and unmounts safely.
- [ ] Avoids mutating props, state, or shared data.
- [ ] Uses memoization only when profiling or component behavior justifies it.
- [ ] Avoids platform-specific code unless needed; isolates it clearly when used.
- [ ] Handles keyboard behavior, safe areas, and system insets when relevant.
- [ ] Handles `maxLength`, autocorrection, capitalization, and keyboard options intentionally.

## 5. Accessibility

---

- [ ] Input exposes an appropriate accessibility role.
- [ ] Has a clear, localized label; placeholder text is not the only label.
- [ ] Hints explain non-obvious behavior when useful.
- [ ] Disabled, read-only, invalid, and required states are communicated where relevant.
- [ ] Validation errors are associated with the input and announced appropriately.
- [ ] Touch targets for surrounding controls are comfortably usable.
- [ ] Screen-reader focus and reading order make sense.
- [ ] Decorative content is hidden from assistive technology.
- [ ] Color is not the only way error or state is communicated.
- [ ] Text supports system font scaling without clipping or overlap.
- [ ] Tested manually with VoiceOver on iOS and TalkBack on Android.

## 6. Visual design and theming

---

- [ ] Uses design tokens for color, spacing, typography, radius, and elevation.
- [ ] Supports light/dark themes and other app themes where required.
- [ ] Handles long text, localization, and right-to-left layouts.
- [ ] Avoids hard-coded dimensions unless they are part of the design spec.
- [ ] Has clear focused, disabled, read-only, and error visuals.
- [ ] Behaves correctly on small screens and with larger text settings.
- [ ] Uses platform-specific visual differences intentionally.

## 7. Performance

---

- [ ] Avoids expensive work during render or on every keystroke.
- [ ] Avoids unnecessary state updates and re-renders.
- [ ] Debounces async validation or lookup when appropriate.
- [ ] Keeps typing and cursor movement responsive.
- [ ] Performance was checked in a release build on representative devices.
- [ ] Any optimization is based on evidence, not assumption.

## 8. Error handling and resilience

---

- [ ] Handles missing, malformed, or delayed values.
- [ ] Provides useful feedback for recoverable validation errors.
- [ ] Prevents duplicate submissions where needed.
- [ ] Handles network or validation failures without losing entered text.
- [ ] Logs useful diagnostic information without leaking sensitive input.
- [ ] Does not silently swallow errors that need to be handled.

## 9. Testing

---

### Unit / component tests

---

- [ ] Renders the expected label, placeholder, and default state.
- [ ] Tests typing, clearing, submission, focus, and blur behavior.
- [ ] Covers controlled and uncontrolled usage as applicable.
- [ ] Covers disabled, read-only, loading, error, and edge states.
- [ ] Covers callback invocation and relevant payloads.
- [ ] Covers validation and stale async results, if applicable.
- [ ] Covers accessibility labels, roles, and state.
- [ ] Uses user-facing queries where possible.
- [ ] Avoids testing internal state or implementation details.
- [ ] Mocks external dependencies at a clear boundary.

### Platform / integration checks

---

- [ ] Verified on iOS.
- [ ] Verified on Android.
- [ ] Checked keyboard type, return key, autofill, and native integrations where relevant.
- [ ] Checked focus, keyboard dismissal, and scrolling.
- [ ] Checked screen-reader behavior on both platforms.
- [ ] Checked at least one small and one large screen size.
- [ ] Checked large text settings and supported locales.
- [ ] Checked release-build behavior where performance matters.

## 10. Documentation and examples

---

- [ ] Includes a concise usage example.
- [ ] Documents required setup, dependencies, and platform limitations.
- [ ] Documents props, defaults, callbacks, and state behavior.
- [ ] Shows important variants and states, including validation errors.
- [ ] Notes keyboard, autofill, and secure-entry behavior where relevant.
- [ ] Notes accessibility expectations for consumers.
- [ ] Includes migration notes if the API changes.

## 11. Code review checklist

---

- [ ] API is understandable and appropriately small.
- [ ] Naming and file organization follow project conventions.
- [ ] No dead code, debug logging, or unrelated changes.
- [ ] No avoidable duplication or overengineering.
- [ ] Tests cover important behavior, not just implementation.
- [ ] Accessibility, keyboard, and platform behavior have been considered.
- [ ] Type checking, linting, and relevant tests pass.

## 12. Definition of done

---

- [ ] Requirements and edge cases are documented.
- [ ] Implementation is complete and reviewed.
- [ ] Tests pass on the project’s supported platforms.
- [ ] Accessibility checks are complete.
- [ ] Keyboard and platform integration checks are complete.
- [ ] Documentation and examples are current.
- [ ] Performance is acceptable for the intended use.
- [ ] Changes are compatible with the project’s release process.
