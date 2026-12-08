## Interaction contract

---

- **Primary action:** [What happens when the user confirms or activates the modal’s primary action]
- **Secondary action:** [What happens when the user activates a secondary action, if applicable]
- **Dismissal / cancellation:** [How the modal is dismissed, including close button, backdrop tap, and system back behavior]
- **Failure behavior:** [What the user sees and can do if an action fails]
- **State ownership:** [Internal, controlled by parent, or both; document how visibility and modal content are managed]

# To Do

---

## 1. Overview

---

- [ ] Defines when the modal opens, closes, and blocks interaction with underlying content.
- [ ] Documents controlled `visible` state and how the parent responds to close requests.
- [ ] Handles Android hardware back through `onRequestClose`; does not rely on `BackHandler` while the modal is open.
- [ ] Documents iOS presentation and swipe-dismissal behavior when used.
- [ ] Checks focus, underlying content accessibility, and focus restoration on dismissal.

## 2. API and types

---

- [ ] Callback types and event payloads are defined for opening, closing, confirmation, and cancellation where applicable.
- [ ] Visibility, dismissal, and action props have clearly defined behavior.

## 3. Behavior and states

---

Document expected behavior for every relevant state:

- [ ] Closed
- [ ] Opening
- [ ] Open
- [ ] Closing
- [ ] Empty modal content, if permitted
- [ ] Repeated open or close requests
- [ ] Backdrop interaction
- [ ] System back button behavior

## 4. Implementation

---

- [ ] Uses appropriate React Native primitives, such as `Modal`, where suitable.
- [ ] Prevents unintended interaction with content behind the modal.
- [ ] Defines behavior for hardware and system back actions on supported platforms.
- [ ] Handles repeated open/close and navigation transitions; stacking is checked only if supported.

## 5. Accessibility

---

- [ ] Screen-reader focus moves into the modal when it opens and returns appropriately when it closes.
- [ ] Screen readers do not navigate to obscured content behind the modal.
- [ ] Modal title and content are announced in a logical order.

## 6. Visual design and theming

---

- [ ] Has clear pressed, focused, disabled, loading, and error visuals.
- [ ] Backdrop, elevation, and modal transitions follow the design system.
- [ ] Modal content remains visible and usable with the keyboard open.

## 7. Performance

---

- [ ] Opening and closing transitions remain responsive.
- [ ] Avoids mounting expensive modal content when it is not needed.

## 8. Error handling and resilience

---

- [ ] Defines sensible behavior when dismissal or an action is interrupted.

## 9. Testing

---

### Unit / component tests

---

- [ ] Tests visibility and close requests; confirm, cancel, and backdrop interactions are checked only if implemented.
- [ ] Covers disabled, loading, error, and edge states.
- [ ] Covers accessibility labels, roles, focus, and state.

### Platform / integration checks

---

- [ ] Checked system back behavior and modal dismissal on both platforms.

## 10. Documentation and examples

---

- [ ] Documents props, defaults, callbacks, and visibility state behavior.
- [ ] Documents dismissal behavior, including backdrop and system back handling.

## 11. Code review checklist

---

- [ ] Accessibility, focus management, and platform behavior have been considered.

