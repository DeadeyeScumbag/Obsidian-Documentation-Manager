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
- [ ] Identifies whether this uses the native `Alert` API or a custom alert component.
- [ ] Documents action order and platform-specific button limits and styles for native alerts.
- [ ] Documents Android `cancelable` and `onDismiss` behavior when using a dismissible native alert.
- [ ] Does not assume native alerts support arbitrary JSX, controlled visibility, or loading actions.

## 2. API and types

---

- [ ] Parameters or props are named consistently and describe intent.
- [ ] Action types define labels, roles, and callbacks.
- [ ] Avoids exposing internal implementation details in the public API.

## 3. Behavior and states

---

Document expected behavior for every relevant state:

- [ ] Default / visible
- [ ] Hidden
- [ ] Disabled actions, if supported by a custom alert
- [ ] Loading action, if supported
- [ ] Error during action handling
- [ ] Long, empty, or missing title and message
- [ ] Long or numerous actions
- [ ] Repeated interaction
- [ ] Dismissal and cancellation

## 4. Implementation

---

- [ ] Calls native `Alert.alert` as an effect or action, never during render; custom dialogs are identified separately.
- [ ] Uses stable keys for actions rendered by a custom alert.
- [ ] Prevents accidental interaction with content behind a modal alert.

## 5. Accessibility

---

- [ ] Custom alerts expose an appropriate alert or dialog accessibility role.
- [ ] Provides clear, localized labels for the title, message, and actions.
- [ ] Announces the alert when it appears.
- [ ] Communicates disabled, selected, expanded, checked, or busy state where relevant.
- [ ] Verifies native focus behavior; custom alerts move focus inside and restore it on dismissal.
- [ ] Keeps screen-reader focus and reading order logical.
- [ ] Supports keyboard navigation and activation where applicable.
- [ ] Color is not the only way meaning or action importance is communicated.

## 6. Visual design and theming

---

- [ ] Custom alert states have clear visuals where supported.
- [ ] Maintains readable contrast and clear action hierarchy.

## 7. Performance

---

- [ ] Keeps action counts within the supported platform limits.

## 8. Error handling and resilience

---

- [ ] Prevents duplicate action submissions where needed.

## 9. Testing

---

### Unit / component tests

---

- [ ] Renders the expected title, message, and actions.
- [ ] Tests native API arguments at the boundary or rendered visibility for custom alerts.
- [ ] Tests action callbacks and relevant payloads.
- [ ] Tests dismissal and cancellation behavior.
- [ ] Covers supported action states and error cases.

### Platform / integration checks

---

- [ ] Checked Back and outside-tap behavior where applicable.

## 10. Documentation and examples

---

- [ ] Documents parameters or props, defaults, callbacks, and state behavior.
- [ ] Describes action roles and dismissal behavior.

