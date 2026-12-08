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

- [ ] Identifies whether this wraps React Native `Button` or a custom `Pressable` button.
- [ ] Documents the title, `onPress`, disabled behavior, and any wrapper-provided variants.
- [ ] Does not assume native `Button` supports arbitrary children, loading state, icons, or custom styling.
- [ ] Verifies title presentation and color behavior on each supported platform.

## 2. API and types

---

- [ ] Press callback types and event payloads are defined.
- [ ] Documents variants, sizes, and icons only when implemented by the wrapper.

## 3. Implementation

---

- [ ] Uses appropriate React Native button or pressable primitives.
- [ ] Does not swallow consumer press handlers or accessibility props when forwarding to the native control.
- [ ] Ensures the button’s touch target meets the app’s requirements.

## 4. Accessibility

---

- [ ] Exposes the button accessibility role.
- [ ] Decorative icons are hidden from assistive technology when appropriate.

## 5. Visual design and theming

---

- [ ] Has clear pressed, focused, disabled, loading, and error visuals where supported.

## 6. Testing

---

### Unit / component tests

---

- [ ] Renders expected label, variant, and default state.
- [ ] Tests press interactions and user-visible outcomes.
- [ ] Covers disabled and any supported loading, error, and edge states.

## 7. Documentation

---

- [ ] Documents supported variants, sizes, and icon behavior.
- [ ] Documents disabled and any supported loading or failure behavior.

