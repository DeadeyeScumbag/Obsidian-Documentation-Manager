## Form contract

---

- **Fields and ownership:** [Values, defaults, controlled fields, and validation]
- **Submission:** [Client handler, HTTP endpoint, or server action]
- **Success and failure:** [Navigation, feedback, retained values, and retry]
- **Reset:** [Cancellation, unsaved edits, and reset rules]

# To Do

---

## 1. Semantics and validation

---

- [ ] Uses a semantic form with associated labels and appropriate input types.
- [ ] Field names, autocomplete, required constraints, and initial values are intentional.
- [ ] Errors and help text are associated with fields; invalid state is announced.
- [ ] Client validation improves feedback but trusted server validation remains authoritative.
- [ ] Sensitive values are not exposed in URLs, logs, or persistent browser state.

## 2. Submission behavior

---

- [ ] Enter submits as intended and non-submit controls use the correct button type.
- [ ] Pending state prevents unintended duplicate submissions without stranding the form.
- [ ] Server/field errors preserve appropriate user input and expose recovery.
- [ ] Stale async validation cannot replace feedback for a newer value.
- [ ] File uploads handle accepted formats, size limits, and server-side validation if supported.
- [ ] Reset, account changes, and successful submission clear the intended values only.
- [ ] Keyboard focus reaches errors and success feedback without unexpected jumps.

## 3. Verification

---

- [ ] Tests cover input, validation, payloads, duplicate submission, and failure recovery.
- [ ] Browser checks cover autofill, keyboard-only use, and responsive layouts.
- [ ] Submission examples and required backend setup are documented.
