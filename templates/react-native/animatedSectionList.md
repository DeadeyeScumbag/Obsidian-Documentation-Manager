<!-- odm:include:react-native-list -->
<!-- odm:include:react-native-animation -->
## Interaction contract

---

- **Primary action:** [Describe how the user interacts with the sectioned list and what starts or affects the animation.]
- **Secondary action:** [Describe any secondary interaction, if applicable.]
- **Dismissal / cancellation:** [Describe how list interactions or animations are stopped, interrupted, or cancelled, if applicable.]
- **Failure behavior:** [Describe what the user sees and can do if data loading, rendering, or animation fails.]
- **State ownership:** [Describe whether section data, scroll position, selection, and animation state are internal, controlled by the parent, or both.]

# To Do

---

## 1. Overview

---

- [ ] Fits the app’s design system and established section-list and animation patterns.
- [ ] Defines section data, item and section keys, and header or footer rendering.
- [ ] Updates `extraData` when rendered items or headers depend on state outside `sections`.
- [ ] Preserves scroll callbacks while mapping scroll events to animated values.
- [ ] Checks driver compatibility and animation behavior as virtualized rows mount and unmount.

## 2. API and types

---

- [ ] Section and item types, keys, callbacks, animated values, and event payloads are defined.

## 3. Behavior and states

---

Document expected behavior for every relevant state:

- [ ] Empty sections or data
- [ ] Long or missing section titles and item content
- [ ] Section and item updates, insertion, removal, or reordering

## 4. Implementation

---

- [ ] Uses an animated SectionList supported by the chosen library, or `createAnimatedComponent(SectionList)`; no built-in export is assumed.
- [ ] Keeps section-list and animation state local unless it must be shared or controlled.
- [ ] Uses stable, unique keys for sections and items.
- [ ] Defines appropriate section-header, item, and list configuration.

## 5. Accessibility

---

- [ ] Section headers, items, and controls have clear, localized accessibility labels.
- [ ] Screen-reader focus and reading order make sense across sections as items render, update, and move.

## 6. Visual design and theming

---

- [ ] Has clear section-header, scrolling, animated, pressed, focused, disabled, loading, empty, and error visuals where relevant.

## 7. Performance

---

- [ ] Uses section-list virtualization appropriately and configures it for expected data and item sizes.
- [ ] Scrolling and animations remain responsive with representative section and item counts.

## 8. Error handling and resilience

---

- [ ] Animation interruption preserves section/item identity and scroll-to-location recovery.

## 9. Testing

---

### Unit / component tests

---

- [ ] Renders the expected sections, headers, items, and default state.
- [ ] Tests user-visible scrolling and section and item interactions.
- [ ] Covers section and item updates, keys, callbacks, and relevant payloads.

### Platform / integration checks

---

- [ ] Checked section headers, scrolling, and item layout on at least one small and one large screen size.
- [ ] Checked release-build behavior with representative section and item counts where performance matters.

## 10. Documentation and examples

---

- [ ] Documents section and item types, props, defaults, callbacks, keys, and state behavior.
- [ ] Shows important section-list configurations, variants, and animation states.

## 11. Code review checklist

---

- [ ] Accessibility, section-list performance, animation, and platform behavior have been considered.

## 12. Definition of done

---

- [ ] Requirements, section-list behavior, animation behavior, and edge cases are documented.
