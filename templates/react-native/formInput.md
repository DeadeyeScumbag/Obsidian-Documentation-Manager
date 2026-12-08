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

- [ ] Documents the form’s purpose, fields, and expected user flow.
- [ ] Identifies whether this is one form field or a composed form; submission belongs to the form owner.
- [ ] Identifies each field's value, label, validation rules, and initial value.
- [ ] Defines when validation runs and how field and submission errors reach the user.
- [ ] A field forwards value, touched, and error state; a composed form defines submit and reset behavior.
- [ ] Preserves focus order and keeps fields usable when the keyboard is open.

## 2. API and types

---

- [ ] Value, change-handler, validation, and submission types are defined.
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
- [ ] Valid
- [ ] Invalid
- [ ] Submitting
- [ ] Submission succeeded
- [ ] Submission failed
- [ ] Read-only
- [ ] Empty or optional fields
- [ ] Long, missing, or malformed content
- [ ] Repeated submission
- [ ] Reset or cancellation

## 4. Implementation

---

- [ ] Uses appropriate React Native primitives for the form and its fields.
- [ ] Uses the wrapping `View` for layout and grouping, not as a substitute for form behavior.
- [ ] Separates rendering, form state, validation, and data submission where useful.
- [ ] Defines how values are initialized, updated, reset, and synchronized with parent state.
- [ ] Uses stable keys for rendered field collections.
- [ ] Handles stale async validation and submission results safely.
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
- [ ] Screen-reader focus and reading order follow the visual form flow.
- [ ] Submission feedback and form-level errors are announced appropriately.
- [ ] Color is not the only way meaning or validation state is communicated.
- [ ] The wrapper does not obscure or disrupt accessibility semantics.

## 6. Visual design and theming

---

- [ ] Has clear focused, disabled, read-only, invalid, submitting, and success visuals.
- [ ] Wrapper spacing and layout remain consistent across form states.
- [ ] Validation messages and action buttons do not cause confusing layout shifts.

## 7. Performance

---

- [ ] Handles large or dynamic field collections appropriately.
- [ ] Debounces or schedules expensive validation when appropriate.
- [ ] Keeps typing and focus changes responsive.

## 8. Error handling and resilience

---

- [ ] Handles missing, malformed, or delayed initial values.
- [ ] Provides useful, field-specific feedback for validation failures.
- [ ] Provides useful feedback for recoverable submission failures.
- [ ] Preserves user-entered values when submission fails, where appropriate.
- [ ] Prevents duplicate submissions or conflicting async validation where needed.
- [ ] Handles unavailable network access or permissions where relevant.
- [ ] Logs useful diagnostic information without leaking sensitive form data.
- [ ] Defines how unexpected errors are reported and whether submission can be retried.

## 9. Testing

---

### Unit / component tests

---

- [ ] Renders the expected fields, labels, and initial values.
- [ ] Tests user input and value updates.
- [ ] Tests validation rules and visible error feedback.
- [ ] Tests field value and validation integration; tests submission payload only if this owns submission.
- [ ] Covers disabled, read-only, submitting, failure, and edge states.
- [ ] Tests reset, cancellation, and repeated submission behavior where applicable.
- [ ] Tests layout-relevant behavior of the wrapping `View` where appropriate.

### Platform / integration checks

---

- [ ] Checked keyboard, focus order, and native input behavior.
- [ ] Checked navigation and keyboard dismissal where relevant.
- [ ] Checked larger text settings, localization, and right-to-left layout where supported.

## 10. Documentation and examples

---

- [ ] Documents props, defaults, field values, validation, callbacks, and state behavior.
- [ ] Explains how the form is wrapped and styled with a `View`.
- [ ] Documents keyboard, focus, and submission behavior.

## 11. Code review checklist

---

- [ ] Accessibility, validation, and platform behavior have been considered.
- [ ] Form state, async work, and error handling have been reviewed.
- [ ] Wrapper layout does not interfere with field behavior or accessibility.

## 12. Definition of done

---

- [ ] Requirements, fields, validation rules, and edge cases are documented.
