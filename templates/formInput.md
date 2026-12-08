## Interaction contract

---

- **Input:** [How users enter or change form values]
- **Validation:** [When validation runs and how errors are presented]
- **Submission:** [What happens when the form is submitted, including success behavior]
- **Cancellation / reset:** [How users cancel, reset, or discard changes, if applicable]
- **Failure behavior:** [What users see and can do if validation or submission fails]
- **State ownership:** [Whether values, validation, and submission state are internal, controlled by a parent, or both]
- **Wrapper behavior:** [How the surrounding `View` affects layout, styling, accessibility, and child composition]

---

# To Do

---

## 1. Overview

---

- [ ] Solves a clearly defined user or product need.
- [ ] Has a focused responsibility; unrelated behavior lives elsewhere.
- [ ] Fits the app’s design system and established component patterns.
- [ ] Uses native platform behavior where appropriate.
- [ ] Avoids unnecessary dependencies and abstractions.
- [ ] Documents the form’s purpose, fields, and expected user flow.
- [ ] Defines the role of the wrapping `View` and avoids duplicating form responsibilities there.
- [ ] Identifies each field's value, label, validation rules, and initial value.
- [ ] Defines when validation runs and how field and submission errors reach the user.
- [ ] Defines submit, reset, and duplicate-submission behavior when those actions are supported.
- [ ] Preserves focus order and keeps fields usable when the keyboard is open.

## 2. API and types

---

- [ ] Props are named consistently and describe intent.
- [ ] Required, optional, and mutually exclusive props are clear.
- [ ] Defaults are intentional and documented.
- [ ] Value, change-handler, validation, and submission types are defined.
- [ ] Public types are exported where consumers need them.
- [ ] Types reject invalid combinations where practical.
- [ ] No unnecessary `any`; external data is validated at the boundary.
- [ ] Avoids exposing internal implementation details as public props.
- [ ] Documents controlled and uncontrolled field behavior.
- [ ] Defines the shape of form values, validation errors, and submission payloads.
- [ ] Documents how the form exposes its fields and actions to parent components.
- [ ] Documents which layout, accessibility, and test props are applied to the wrapper `View`.

## 3. Behavior and states

---

Document expected behavior for every relevant state:

- [ ] Initial
- [ ] Pristine / untouched
- [ ] Editing
- [ ] Focused
- [ ] Valid
- [ ] Invalid
- [ ] Submitting
- [ ] Submission succeeded
- [ ] Submission failed
- [ ] Disabled
- [ ] Read-only
- [ ] Empty or optional fields
- [ ] Long, missing, or malformed content
- [ ] Repeated submission
- [ ] Reset or cancellation
- [ ] Platform-specific differences

## 4. Implementation

---

- [ ] Uses appropriate React Native primitives for the form and its fields.
- [ ] Uses the wrapping `View` for layout and grouping, not as a substitute for form behavior.
- [ ] Separates rendering, form state, validation, and data submission where useful.
- [ ] Keeps state local unless it must be shared or controlled.
- [ ] Defines how values are initialized, updated, reset, and synchronized with parent state.
- [ ] Uses stable keys for rendered field collections.
- [ ] Cleans up subscriptions, timers, listeners, and async work.
- [ ] Handles stale async validation and submission results safely.
- [ ] Avoids mutating props, state, or shared data.
- [ ] Prevents duplicate submissions where needed.
- [ ] Uses memoization only when profiling or component behavior justifies it.
- [ ] Avoids platform-specific code unless needed; isolates it clearly when used.
- [ ] Handles safe areas, keyboard behavior, and system insets where relevant.
- [ ] Keeps focus and keyboard navigation predictable across fields.
- [ ] Preserves child layout and avoids unintended effects from wrapper styles.
- [ ] Defines behavior when the form’s fields or initial values change.

## 5. Accessibility

---

- [ ] Fields expose appropriate accessibility roles and labels.
- [ ] Labels, hints, and error messages are clear and localized.
- [ ] Required, invalid, disabled, selected, or busy states are announced where relevant.
- [ ] Error messages are associated with the relevant fields.
- [ ] Touch targets are comfortably usable.
- [ ] Screen-reader focus and reading order follow the visual form flow.
- [ ] Submission feedback and form-level errors are announced appropriately.
- [ ] Color is not the only way meaning or validation state is communicated.
- [ ] Text supports system font scaling without clipping or overlap.
- [ ] The wrapper does not obscure or disrupt accessibility semantics.
- [ ] Tested manually with VoiceOver on iOS and TalkBack on Android.

## 6. Visual design and theming

---

- [ ] Uses design tokens for color, spacing, typography, radius, and elevation.
- [ ] Supports light/dark themes and other app themes where required.
- [ ] Handles long text, localization, and right-to-left layouts.
- [ ] Avoids hard-coded dimensions unless they are part of the design spec.
- [ ] Has clear focused, disabled, read-only, invalid, submitting, and success visuals.
- [ ] Behaves correctly on small screens and with larger text settings.
- [ ] Uses platform-specific visual differences intentionally.
- [ ] Wrapper spacing and layout remain consistent across form states.
- [ ] Validation messages and action buttons do not cause confusing layout shifts.

## 7. Performance

---

- [ ] Avoids expensive work during render.
- [ ] Avoids unnecessary state updates and re-renders.
- [ ] Handles large or dynamic field collections appropriately.
- [ ] Avoids creating avoidable inline objects or callbacks in hot paths.
- [ ] Debounces or schedules expensive validation when appropriate.
- [ ] Keeps typing and focus changes responsive.
- [ ] Performance was checked in a release build on representative devices.
- [ ] Any optimization is based on evidence, not assumption.

## 8. Error handling and resilience

---

- [ ] Handles missing, malformed, or delayed initial values.
- [ ] Provides useful, field-specific feedback for validation failures.
- [ ] Provides useful feedback for recoverable submission failures.
- [ ] Preserves user-entered values when submission fails, where appropriate.
- [ ] Prevents duplicate submissions or conflicting async validation where needed.
- [ ] Handles unavailable network access or permissions where relevant.
- [ ] Logs useful diagnostic information without leaking sensitive form data.
- [ ] Does not silently swallow errors that need to be handled.
- [ ] Defines how unexpected errors are reported and whether submission can be retried.

## 9. Testing

---

### Unit / component tests

---

- [ ] Renders the expected fields, labels, and initial values.
- [ ] Tests user input and value updates.
- [ ] Tests validation rules and visible error feedback.
- [ ] Tests submission payload and success behavior.
- [ ] Covers disabled, read-only, submitting, failure, and edge states.
- [ ] Tests reset, cancellation, and repeated submission behavior where applicable.
- [ ] Covers accessibility labels, roles, and state.
- [ ] Tests layout-relevant behavior of the wrapping `View` where appropriate.
- [ ] Uses user-facing queries where possible.
- [ ] Avoids testing internal state or implementation details.
- [ ] Mocks external dependencies at a clear boundary.

### Platform / integration checks

---

- [ ] Verified on iOS.
- [ ] Verified on Android.
- [ ] Checked keyboard, focus order, and native input behavior.
- [ ] Checked navigation and keyboard dismissal where relevant.
- [ ] Checked screen-reader behavior on both platforms.
- [ ] Checked at least one small and one large screen size.
- [ ] Checked larger text settings, localization, and right-to-left layout where supported.
- [ ] Checked release-build behavior where performance matters.

## 10. Documentation and examples

---

- [ ] Includes a concise usage example.
- [ ] Documents required setup, dependencies, and platform limitations.
- [ ] Documents props, defaults, field values, validation, callbacks, and state behavior.
- [ ] Shows important variants and states.
- [ ] Notes accessibility expectations for consumers.
- [ ] Explains how the form is wrapped and styled with a `View`.
- [ ] Documents keyboard, focus, and submission behavior.
- [ ] Includes migration notes if the API changes.

## 11. Code review checklist

---

- [ ] API is understandable and appropriately small.
- [ ] Naming and file organization follow project conventions.
- [ ] No dead code, debug logging, or unrelated changes.
- [ ] No avoidable duplication or overengineering.
- [ ] Tests cover important behavior, not just implementation.
- [ ] Accessibility, validation, and platform behavior have been considered.
- [ ] Form state, async work, and error handling have been reviewed.
- [ ] Wrapper layout does not interfere with field behavior or accessibility.
- [ ] Type checking, linting, and relevant tests pass.

## 12. Definition of done

---

- [ ] Requirements, fields, validation rules, and edge cases are documented.
- [ ] Implementation is complete and reviewed.
- [ ] Tests pass on the project’s supported platforms.
- [ ] Accessibility checks are complete.
- [ ] Documentation and examples are current.
- [ ] Performance is acceptable for the intended use.
- [ ] Changes are compatible with the project’s release process.
