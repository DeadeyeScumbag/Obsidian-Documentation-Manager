<!-- odm:include:react-native-animation -->
## Interaction contract

---

- **Primary action:** [Describe what starts or affects the text animation, if applicable.]
- **Secondary action:** [Describe any secondary interaction, if applicable.]
- **Dismissal / cancellation:** [Describe how the animation or interaction is stopped, interrupted, or cancelled, if applicable.]
- **Failure behavior:** [Describe what the user sees and can do if the animation cannot run.]
- **State ownership:** [Describe whether text, animated values, and animation state are internal, controlled by the parent, or both.]

# To Do

---

## 1. Overview

---

- [ ] Fits the app’s design system and established text and animation patterns.
- [ ] Identifies which text styles or transforms are animated and verifies driver compatibility.
- [ ] Keeps text readable during transitions and supports font scaling and truncation where needed.
- [ ] Ensures the accessible text remains meaningful throughout the animation.
- [ ] Provides a reduced-motion alternative and handles interrupted animations.

## 2. API and types

---

- [ ] Text values, animated styles, callbacks, and event payloads are defined.

## 3. Behavior and states

---

Document expected behavior for every relevant state:

- [ ] Empty or missing text
- [ ] Long or truncated content

## 4. Implementation

---

- [ ] Uses the chosen library's animated Text and checks support for font, color, opacity, and transform properties individually.
- [ ] Keeps text and animation state local unless it must be shared or controlled.
- [ ] Handles text layout, safe areas, keyboard behavior, and system insets when relevant.

## 5. Accessibility

---

- [ ] Text has clear, localized content and labels where needed.
- [ ] Animation does not obscure, rapidly change, or delay access to important text.
- [ ] Touch targets are comfortably usable when the text is interactive.

## 6. Performance

---

- [ ] Animations remain responsive and text remains legible throughout.

## 7. Error handling and resilience

---

- [ ] Interrupted or reduced-motion transitions still expose the complete, readable text.

## 8. Testing

---

### Unit / component tests

---

- [ ] Renders the expected text content and default state.

### Platform / integration checks

---

- [ ] Checked text layout on at least one small and one large screen size.

## 9. Documentation and examples

---

- [ ] Documents props, defaults, callbacks, text behavior, and animation-state behavior.
- [ ] Notes accessibility, font scaling, and reduced-motion expectations for consumers.

## 10. Code review checklist

---

- [ ] Accessibility, text layout, animation, and platform behavior have been considered.

## 11. Definition of done

---

- [ ] Requirements, text behavior, animation behavior, and edge cases are documented.
