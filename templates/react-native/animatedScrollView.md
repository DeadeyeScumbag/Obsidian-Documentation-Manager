<!-- odm:include:react-native-animation -->
## Interaction contract

---

- **Primary action:** [Describe how the user scrolls or interacts with the content, and what starts or affects the animation.]
- **Secondary action:** [Describe any secondary interaction, if applicable.]
- **Dismissal / cancellation:** [Describe how scrolling or an animation is stopped, interrupted, or cancelled, if applicable.]
- **Failure behavior:** [Describe what the user sees and can do if scrolling or an animation cannot proceed.]
- **State ownership:** [Describe whether scroll position and animation state are internal, controlled by the parent, or both.]

# To Do

---

## 1. Overview

---

- [ ] Fits the app’s design system and established scrolling and animation patterns.
- [ ] Defines the scroll offset and animated properties used by the animation.
- [ ] Preserves consumer scroll callbacks when mapping events to animated values.
- [ ] Verifies driver support for the event and properties and configures `scrollEventThrottle` when needed.
- [ ] Uses a virtualized list instead when the content is too large for eager rendering.

## 2. API and types

---

- [ ] Scroll events, animated values, callbacks, and event payloads are defined.

## 3. Behavior and states

---

Document expected behavior for every relevant state:

- [ ] Repeated, interrupted, or cancelled scrolling and animation

## 4. Implementation

---

- [ ] Uses the chosen library's animated ScrollView and matching event/value APIs.
- [ ] Keeps scroll and animation state local unless it must be shared or controlled.

## 5. Accessibility

---

- [ ] Scrollable content and controls have clear, localized accessibility labels.
- [ ] Screen-reader focus and reading order make sense while scrolling and animating.

## 6. Visual design and theming

---

- [ ] Has clear scrolling, animated, pressed, focused, disabled, loading, and error visuals where relevant.

## 7. Performance

---

- [ ] Uses an appropriate virtualized list instead when content size or behavior requires it.
- [ ] Scrolling and animations remain responsive.
- [ ] Images and other large resources in the scroll content are sized and loaded appropriately.

## 8. Error handling and resilience

---

- [ ] Interruption and offset changes settle without snapping content or blocking native scrolling.

## 9. Testing

---

### Unit / component tests

---

- [ ] Tests user-visible scrolling and interaction outcomes.
- [ ] Covers scroll and animation callbacks and relevant payloads.

### Platform / integration checks

---

- [ ] Checked content insets, nested scrolling, and keyboard interactions where relevant.

## 10. Documentation and examples

---

- [ ] Documents props, defaults, callbacks, scroll behavior, and animation-state behavior.

## 11. Code review checklist

---

- [ ] Accessibility, scrolling, animation, and platform behavior have been considered.

## 12. Definition of done

---

- [ ] Requirements, scrolling behavior, animation behavior, and edge cases are documented.
