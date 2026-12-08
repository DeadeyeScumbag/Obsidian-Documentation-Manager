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

- [ ] Has a focused responsibility; related form or validation behavior lives elsewhere where appropriate.
- [ ] Uses native text input behavior where appropriate.
- [ ] Defines whether text is controlled with `value` or initialized with `defaultValue`.
- [ ] Documents `onChangeText`, focus and blur, and submit behavior where exposed.
- [ ] Checks keyboard type, multiline behavior, length limits, and secure entry when relevant.
- [ ] Verifies cursor, selection, and composed text are not disrupted by formatting or validation.

## 2. API and types

---

- [ ] Controlled and uncontrolled usage is clearly defined.

## 3. Behavior and states

---

Document expected behavior for every relevant state:

- [ ] Empty and placeholder
- [ ] Text entered
- [ ] Focused and blurred
- [ ] Disabled and read-only
- [ ] Selected text and cursor behavior
- [ ] Valid, invalid, and helper-text states
- [ ] Multiline input, if supported
- [ ] Secure text entry, if supported
- [ ] Clear and submit actions
- [ ] Repeated or rapid input
- [ ] Platform-specific keyboard and autofill behavior

## 4. Implementation

---

- [ ] Keeps the displayed value in sync with the source of truth.
- [ ] Handles text changes without unnecessary transformations or cursor jumps.
- [ ] Separates rendering, validation, and data access where useful.
- [ ] Cleans up subscriptions, timers, listeners, and async validation safely.
- [ ] Handles stale async validation results and unmounts safely.
- [ ] Handles keyboard behavior, safe areas, and system insets when relevant.
- [ ] Uses native length limits where possible and verifies paste, autofill, composition, and secure-entry keyboard combinations.

## 5. Accessibility

---

- [ ] Input exposes an appropriate accessibility role.
- [ ] Has a clear, localized label; placeholder text is not the only label.
- [ ] Hints explain non-obvious behavior when useful.
- [ ] Disabled, read-only, invalid, and required states are communicated where relevant.
- [ ] Validation errors are associated with the input and announced appropriately.
- [ ] Touch targets for surrounding controls are comfortably usable.
- [ ] Color is not the only way error or state is communicated.

## 6. Visual design and theming

---

- [ ] Has clear focused, disabled, read-only, and error visuals.

## 7. Performance

---

- [ ] Avoids expensive work during render or on every keystroke.
- [ ] Debounces async validation or lookup when appropriate.
- [ ] Keeps typing and cursor movement responsive.

## 8. Error handling and resilience

---

- [ ] Handles missing, malformed, or delayed values.
- [ ] Provides useful feedback for recoverable validation errors.
- [ ] Handles network or validation failures without losing entered text.
- [ ] Logs useful diagnostic information without leaking sensitive input.

## 9. Testing

---

### Unit / component tests

---

- [ ] Renders the expected label, placeholder, and default state.
- [ ] Tests value and callback behavior; cursor, composition, autofill, and keyboard submission are checked on devices.
- [ ] Covers controlled and uncontrolled usage as applicable.
- [ ] Covers disabled, read-only, loading, error, and edge states.
- [ ] Covers validation and stale async results, if applicable.

### Platform / integration checks

---

- [ ] Checked keyboard type, return key, autofill, and native integrations where relevant.
- [ ] Checked focus, keyboard dismissal, and scrolling.
- [ ] Checked large text settings and supported locales.

## 10. Documentation and examples

---

- [ ] Shows important variants and states, including validation errors.
- [ ] Notes keyboard, autofill, and secure-entry behavior where relevant.

## 11. Code review checklist

---

- [ ] Accessibility, keyboard, and platform behavior have been considered.

## 12. Definition of done

---

- [ ] Keyboard and platform integration checks are complete.
