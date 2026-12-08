<!-- odm:include:react-native-animation -->
## Interaction contract

---

- **Primary action:** [Describe what starts or affects the animation, if applicable.]
- **Secondary action:** [Describe any secondary interaction, if applicable.]
- **Dismissal / cancellation:** [Describe how the animation or interaction is cancelled, if applicable.]
- **Failure behavior:** [Describe what happens if the animation cannot run or is interrupted.]
- **State ownership:** [Describe whether animation values and state are internal, controlled by the parent, or both.]

# To Do

---

## 1. Overview

---

- [ ] Fits the app’s design system and established animation patterns.
- [ ] Identifies the animated styles or transforms, their trigger, and their final state.
- [ ] Verifies that the selected driver supports the animated properties.
- [ ] Handles interruption, unmount, and reduced-motion preferences without hiding essential content.
- [ ] Checks layout, clipping, touch handling, and accessibility of children during the transition.

## 2. API and types

---

- [ ] Animated values, callbacks, and event payloads are defined.

## 3. Behavior and states

---

Document expected behavior for every relevant state:

- [ ] Empty, if applicable

## 4. Implementation

---

- [ ] Uses the chosen library's animated View; React Native Animated and Reanimated values/drivers are distinguished.
- [ ] Keeps animation state local unless it must be shared or controlled.

## 5. Error handling and resilience

---

- [ ] Handles missing, malformed, or delayed data used by the view or animation.
- [ ] Opacity-only hiding does not leave invisible controls focusable or touchable when they should be unavailable.

## 6. Documentation and examples

---

- [ ] Documents props, defaults, callbacks, and animation-state behavior.
- [ ] Shows important variants and animation states.

## 7. Code review checklist

---

- [ ] Accessibility, animation, and platform behavior have been considered.

## 8. Definition of done

---

- [ ] Requirements and animation behavior are documented.
