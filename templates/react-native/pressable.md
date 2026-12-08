## Interaction contract

---

- **Primary action:** [What happens when the pressable is activated]
- **Secondary action:** [What happens, if applicable]
- **Press behavior:** [How press, long-press, and repeated activation are handled]
- **Disabled behavior:** [What happens when the pressable is disabled]
- **Failure behavior:** [What the user sees and can do if the action fails]
- **State ownership:** [Internal, controlled by parent, or both]

# To Do

---

## 1. Overview

---

- [ ] Defines `onPressIn`, `onPressOut`, `onPress`, and `onLongPress` behavior where exposed.
- [ ] Documents disabled behavior, `hitSlop`, and press retention settings when customized.
- [ ] Verifies pressed feedback, cancelled gestures, and long-press behavior without assuming a fixed callback sequence.
- [ ] Gives the interactive element an appropriate role, label, and disabled state.

## 2. API and types

---

- [ ] Press and long-press callback types and event payloads are defined.
- [ ] Accessibility and test-related props are documented.

## 3. Behavior and states

---

Document expected behavior for every relevant state:

- [ ] Long press, if supported
- [ ] Long or missing label/content

## 4. Implementation

---

- [ ] Uses appropriate React Native pressable primitives.
- [ ] Keeps `hitSlop` within parent bounds and verifies sibling overlap and gesture cancellation.
- [ ] Ensures the pressable’s hit area meets the app’s touch-target requirements.

## 5. Accessibility

---

- [ ] Supports expected activation by assistive technologies and keyboard input where applicable.
- [ ] Decorative content inside the control is hidden from assistive technology when appropriate.

## 6. Visual design and theming

---

- [ ] Has clear pressed, focused, disabled, loading, and error visuals where applicable.

## 7. Performance

---

- [ ] Avoids creating avoidable inline objects or callbacks in hot paths when profiling justifies it.
- [ ] Handles collections of pressables with stable keys and appropriate list virtualization.

## 8. Testing

---

### Unit / component tests

---

- [ ] Tests press and long-press interactions and their outcomes.
- [ ] Tests disabled behavior; loading is a wrapper responsibility, not a native `Pressable` state.

## 9. Documentation

---

- [ ] Documents interaction and disabled behavior.

