<!-- odm:include:react-native-animation -->
## Interaction contract

---

- **Primary action:** [Describe what starts or affects the image animation, if applicable.]
- **Secondary action:** [Describe any secondary interaction, if applicable.]
- **Dismissal / cancellation:** [Describe how the animation or interaction is cancelled, if applicable.]
- **Failure behavior:** [Describe what the user sees and can do if the image fails to load or the animation cannot run.]
- **State ownership:** [Describe whether image and animation state are internal, controlled by the parent, or both.]

# To Do

---

## 1. Overview

---

- [ ] Fits the app’s design system and established image and animation patterns.
- [ ] Documents the image source, dimensions, resize behavior, and load or error handling independently of the animation.
- [ ] Defines the animated properties, trigger, duration, and behavior when the source changes.
- [ ] Uses a driver compatible with each animated property and stops or replaces animations when needed.
- [ ] Provides a reduced-motion alternative without hiding meaningful image content.

## 2. API and types

---

- [ ] Image sources, animated values, callbacks, and event payloads are defined.

## 3. Behavior and states

---

Document expected behavior for every relevant state:

- [ ] Empty or missing image source
- [ ] Error / failed image load
- [ ] Long or unusually sized content

## 4. Implementation

---

- [ ] Uses the chosen library's animated Image; load/error state is independent of animation completion.
- [ ] Keeps image and animation state local unless it must be shared or controlled.
- [ ] Source replacement does not allow an earlier load or animation callback to overwrite the new image state.
- [ ] Handles image sizing, aspect ratio, safe areas, keyboard behavior, and system insets when relevant.

## 5. Accessibility

---

- [ ] Images have clear, localized accessibility labels when they convey meaning.
- [ ] Touch targets are comfortably usable when the image is interactive.
- [ ] Screen-reader focus and reading order make sense during loading and animation.
- [ ] Text associated with the image supports system font scaling without clipping or overlap.

## 6. Visual design and theming

---

- [ ] Uses design tokens for color, spacing, radius, and elevation.
- [ ] Handles localization and right-to-left layouts where relevant.
- [ ] Documents and handles image resizing and content-fit behavior.
- [ ] Has clear loading, loaded, animated, pressed, focused, disabled, and error visuals where relevant.

## 7. Performance

---

- [ ] Handles large image collections with an appropriate virtualized list.
- [ ] Images are appropriately sized, cached, and loaded for their display dimensions.
- [ ] Handles image loading without unnecessary layout shifts or repeated requests.

## 8. Error handling and resilience

---

- [ ] Handles missing, malformed, or delayed image sources.
- [ ] Provides useful feedback or a fallback for image-loading errors.
- [ ] Has a defined fallback for animations that fail or are interrupted.

## 9. Testing

---

### Unit / component tests

---

- [ ] Renders the expected image content and default state.
- [ ] Tests loading, success, and failure behavior.
- [ ] Covers disabled, error, and edge states where relevant.
- [ ] Mocks image loading and external dependencies at a clear boundary.

### Platform / integration checks

---

- [ ] Checked image rendering and scaling on at least one small and one large screen size.

## 10. Documentation and examples

---

- [ ] Documents required setup, dependencies, image-source requirements, and platform limitations.
- [ ] Documents props, defaults, callbacks, loading behavior, and animation-state behavior.
- [ ] Shows important variants, image-fit options, and animation states.

## 11. Code review checklist

---

- [ ] Accessibility, image loading, animation, and platform behavior have been considered.

## 12. Definition of done

---

- [ ] Requirements, image behavior, animation behavior, and edge cases are documented.
