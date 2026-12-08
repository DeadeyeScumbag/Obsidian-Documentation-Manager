## Interaction contract

---

- **Primary action:** [What happens when the switch is toggled]
- **On / off behavior:** [What each state means and how changes are applied]
- **Disabled behavior:** [What happens when the switch is disabled]
- **Failure behavior:** [What the user sees and can do if applying a change fails]
- **State ownership:** [Internal, controlled by parent, or both]

# To Do

---

## 1. Overview

---

- [ ] Passes the current boolean `value` and updates it in response to `onValueChange`.
- [ ] Defines disabled behavior and any pending or failed update behavior provided by the wrapper.
- [ ] Checks `trackColor`, `thumbColor`, and other exposed styling on supported platforms.
- [ ] Provides an accessible label that describes the setting rather than merely repeating on or off.

## 2. API and types

---

- [ ] Change callback types and event payloads are defined.
- [ ] Defines which component owns the controlled switch value.

## 3. Behavior and states

---

Document expected behavior for every relevant state:

- [ ] Default off
- [ ] On
- [ ] Loading or busy, if applicable
- [ ] Change pending
- [ ] Change failure or rollback behavior
- [ ] Repeated or rapid toggling

## 4. Implementation

---

- [ ] Uses appropriate React Native switch primitives.
- [ ] Updates controlled state through the documented callback contract.
- [ ] Handles rapid toggles and stale asynchronous results safely.
- [ ] Ensures the switch’s touch target meets the app’s requirements.

## 5. Accessibility

---

- [ ] Exposes an appropriate switch accessibility role.
- [ ] Has a clear, localized label that explains what setting is controlled.
- [ ] Announces checked and disabled state where relevant.

## 6. Visual design and theming

---

- [ ] Handles long labels, localization, and right-to-left layouts.
- [ ] Has clear on, off, focused, disabled, and loading visuals where applicable.
- [ ] Provides sufficient contrast and does not rely on color alone to indicate state.

## 7. Error handling and resilience

---

- [ ] Handles missing, malformed, or delayed setting data.
- [ ] Provides useful feedback for recoverable update errors.
- [ ] Prevents conflicting or duplicate updates where needed.
- [ ] The owner defines optimistic updates and rollback; the native switch does not persist the setting.

## 8. Testing

---

### Unit / component tests

---

- [ ] Renders the expected label and default state.
- [ ] Tests toggling on and off and the resulting callback values.
- [ ] Covers disabled, loading, error, and edge states where applicable.
- [ ] Tests that `onValueChange` requests a change and the displayed value follows the owner's boolean prop.
- [ ] Tests rapid toggling and update failure behavior where relevant.

### Platform / integration checks

---

- [ ] Checked touch-target size and toggle interaction.

## 9. Documentation

---

- [ ] Documents the meaning of on and off states.
- [ ] Documents controlled and uncontrolled usage, if both are supported.
- [ ] Documents update, loading, and failure behavior.

## 10. Definition of done

---

- [ ] Requirements and state-transition edge cases are documented.
