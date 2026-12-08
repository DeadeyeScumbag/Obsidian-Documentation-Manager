## Layout and content

---

- **Purpose:** [What this view displays or contains]
- **Children:** [Accepted child content or composition rules]
- **Layout behavior:** [Sizing, alignment, scrolling, or positioning behavior]
- **Safe areas and insets:** [How the view handles system bars and insets]
- **Keyboard behavior:** [How the view responds to the keyboard, if applicable]

## Interaction contract

---

- **Primary action:** [What happens, if applicable]
- **Secondary action:** [What happens, if applicable]
- **Dismissal / cancellation:** [What happens, if applicable]
- **Failure behavior:** [What the user sees and can do]
- **State ownership:** [Internal, controlled by parent, or both]

# To Do

---

## 1. Overview

---

- [ ] Defines the container's children, layout, sizing, and overflow or clipping behavior.
- [ ] Documents touch or pointer handling only if the container actually participates in interaction.
- [ ] Keeps child accessibility semantics intact unless the container intentionally groups or hides them.
- [ ] Checks layout across screen sizes, text scaling, and right-to-left layouts where relevant.

## 2. API and types

---

- [ ] Child content and supported composition are documented.

## 3. Behavior and states

---

Document expected behavior for every relevant state:

- [ ] Empty children
- [ ] Wrapper-owned loading or error content, only if provided
- [ ] Long, missing, or overflowing content
- [ ] Pointer-event passthrough or interception, only if configured
- [ ] Scrolling and nested scrolling, if applicable
- [ ] Keyboard visible / dismissed, if applicable

## 4. Implementation

---

- [ ] Uses appropriate scrollable primitives for content size and behavior.

## 5. Visual design and theming

---

- [ ] Has clear pressed, focused, disabled, loading, and error visuals where relevant.

## 6. Error handling and resilience

---

- [ ] Layout wrappers do not take ownership of child actions or submission state.

## 7. Testing

---

### Unit / component tests

---

- [ ] Tests user-visible interactions and outcomes.

### Platform / integration checks

---

- [ ] Checked keyboard, navigation, safe areas, and native integrations where relevant.

## 8. Documentation

---

- [ ] Documents the view’s purpose and intended composition.
- [ ] Notes layout, scrolling, keyboard, and safe-area behavior where relevant.

