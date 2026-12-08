<!-- odm:include:react-native-list -->
<!-- odm:include:react-native-animation -->
## Interaction contract

---

- **Primary action:** [Describe how the user interacts with the list and what starts or affects the animation.]
- **Secondary action:** [Describe any secondary interaction, if applicable.]
- **Dismissal / cancellation:** [Describe how list interactions or animations are stopped, interrupted, or cancelled, if applicable.]
- **Failure behavior:** [Describe what the user sees and can do if data loading, rendering, or animation fails.]
- **State ownership:** [Describe whether list data, scroll position, selection, and animation state are internal, controlled by the parent, or both.]

# To Do

---

## 1. Overview

---

- [ ] Fits the app’s design system and established list and animation patterns.
- [ ] Defines how scroll events drive animated values and preserves any consumer scroll handler.
- [ ] Checks that the chosen animation driver supports the animated properties and event mapping.
- [ ] Checks animation continuity and row state when virtualization unmounts off-screen items.

## 2. API and types

---

- [ ] Item types, keys, callbacks, animated values, and event payloads are defined.

## 3. Behavior and states

---

Document expected behavior for every relevant state:

- [ ] Data updates and item insertion, removal, or reordering

## 4. Implementation

---

- [ ] Uses the project's animated FlatList implementation; React Native Animated and Reanimated APIs are not mixed accidentally.

## 5. Error handling and resilience

---

- [ ] Interrupted animations report completion accurately and do not reset virtualized row state unexpectedly.

