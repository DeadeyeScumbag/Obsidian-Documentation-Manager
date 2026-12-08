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

- [ ] Solves a clearly defined user or product need.
- [ ] Has a focused responsibility; unrelated behavior lives elsewhere.
- [ ] Fits the app’s design system and established image and animation patterns.
- [ ] Uses native platform behavior where appropriate.
- [ ] Avoids unnecessary dependencies and abstractions.
- [ ] Documents the image source, dimensions, resize behavior, and load or error handling independently of the animation.
- [ ] Defines the animated properties, trigger, duration, and behavior when the source changes.
- [ ] Uses a driver compatible with each animated property and stops or replaces animations when needed.
- [ ] Provides a reduced-motion alternative without hiding meaningful image content.

## 2. API and types

---

- [ ] Props are named consistently and describe intent.
- [ ] Required, optional, and mutually exclusive props are clear.
- [ ] Defaults are intentional and documented.
- [ ] Image sources, animated values, callbacks, and event payloads are defined.
- [ ] Public types are exported where consumers need them.
- [ ] Types reject invalid combinations where practical.
- [ ] No unnecessary `any`; external data is validated at the boundary.
- [ ] Avoids exposing internal implementation details as public props.

## 3. Behavior and states

---

Document expected behavior for every relevant state:

- [ ] Default
- [ ] Loading
- [ ] Loaded
- [ ] Animated / transitioning
- [ ] Pressed / focused, if interactive
- [ ] Disabled, if applicable
- [ ] Selected / active, if applicable
- [ ] Empty or missing image source
- [ ] Error / failed image load
- [ ] Long or unusually sized content
- [ ] Repeated, interrupted, or cancelled animation
- [ ] Platform-specific differences

## 4. Implementation

---

- [ ] Uses `Animated.Image` and compatible animated values and styles.
- [ ] Separates rendering, animation logic, business logic, and data access where useful.
- [ ] Keeps image and animation state local unless it must be shared or controlled.
- [ ] Uses stable keys for rendered collections.
- [ ] Cleans up subscriptions, timers, listeners, and async work.
- [ ] Handles interrupted animations, stale async results, and unmounts safely.
- [ ] Avoids mutating props, state, or shared animation values unexpectedly.
- [ ] Uses memoization only when profiling or component behavior justifies it.
- [ ] Avoids platform-specific code unless needed; isolates it clearly when used.
- [ ] Handles image sizing, aspect ratio, safe areas, keyboard behavior, and system insets when relevant.

## 5. Accessibility

---

- [ ] Interactive elements expose an appropriate accessibility role.
- [ ] Images have clear, localized accessibility labels when they convey meaning.
- [ ] Decorative images are hidden from assistive technology.
- [ ] Hints explain non-obvious outcomes when useful.
- [ ] Disabled, selected, expanded, checked, or busy state is announced where relevant.
- [ ] Animation does not obscure important content or controls.
- [ ] Touch targets are comfortably usable when the image is interactive.
- [ ] Screen-reader focus and reading order make sense during loading and animation.
- [ ] Color is not the only way meaning or state is communicated.
- [ ] Text associated with the image supports system font scaling without clipping or overlap.
- [ ] Reduced-motion preferences are handled where applicable.
- [ ] Tested manually with VoiceOver on iOS and TalkBack on Android.

## 6. Visual design and theming

---

- [ ] Uses design tokens for color, spacing, radius, and elevation.
- [ ] Supports light/dark themes and other app themes where required.
- [ ] Handles localization and right-to-left layouts where relevant.
- [ ] Avoids hard-coded dimensions unless they are part of the design spec.
- [ ] Documents and handles image resizing and content-fit behavior.
- [ ] Has clear loading, loaded, animated, pressed, focused, disabled, and error visuals where relevant.
- [ ] Behaves correctly on small screens and with larger text settings.
- [ ] Uses platform-specific visual differences intentionally.
- [ ] Animation timing and transitions follow the app’s motion guidelines.

## 7. Performance

---

- [ ] Avoids expensive work during render.
- [ ] Avoids unnecessary state updates and re-renders during animations.
- [ ] Handles large image collections with an appropriate virtualized list.
- [ ] Avoids creating avoidable inline objects or callbacks in hot paths.
- [ ] Uses the native driver where supported and appropriate.
- [ ] Animations remain responsive.
- [ ] Images are appropriately sized, cached, and loaded for their display dimensions.
- [ ] Handles image loading without unnecessary layout shifts or repeated requests.
- [ ] Performance was checked in a release build on representative devices.
- [ ] Any optimization is based on evidence, not assumption.

## 8. Error handling and resilience

---

- [ ] Handles missing, malformed, or delayed image sources.
- [ ] Provides useful feedback or a fallback for image-loading errors.
- [ ] Prevents duplicate submissions or actions where needed.
- [ ] Has sensible behavior when permissions or network access are unavailable.
- [ ] Logs useful diagnostic information without leaking sensitive data.
- [ ] Does not silently swallow errors that need to be handled.
- [ ] Has a defined fallback for animations that fail or are interrupted.

## 9. Testing

---

### Unit / component tests

---

- [ ] Renders the expected image content and default state.
- [ ] Tests loading, success, and failure behavior.
- [ ] Tests user-visible interactions and animation outcomes.
- [ ] Covers disabled, error, and edge states where relevant.
- [ ] Covers animation callbacks and relevant payloads.
- [ ] Covers accessibility labels, roles, and state.
- [ ] Uses user-facing queries where possible.
- [ ] Avoids testing internal state or implementation details.
- [ ] Mocks image loading and external dependencies at a clear boundary.

### Platform / integration checks

---

- [ ] Verified on iOS.
- [ ] Verified on Android.
- [ ] Checked keyboard, navigation, and native integrations where relevant.
- [ ] Checked screen-reader behavior on both platforms.
- [ ] Checked reduced-motion behavior where applicable.
- [ ] Checked image rendering and scaling on at least one small and one large screen size.
- [ ] Checked release-build behavior where performance matters.

## 10. Documentation and examples

---

- [ ] Includes a concise usage example.
- [ ] Documents required setup, dependencies, image-source requirements, and platform limitations.
- [ ] Documents props, defaults, callbacks, loading behavior, and animation-state behavior.
- [ ] Shows important variants, image-fit options, and animation states.
- [ ] Notes accessibility and reduced-motion expectations for consumers.
- [ ] Includes migration notes if the API changes.

## 11. Code review checklist

---

- [ ] API is understandable and appropriately small.
- [ ] Naming and file organization follow project conventions.
- [ ] No dead code, debug logging, or unrelated changes.
- [ ] No avoidable duplication or overengineering.
- [ ] Tests cover important behavior, not just implementation.
- [ ] Accessibility, image loading, animation, and platform behavior have been considered.
- [ ] Type checking, linting, and relevant tests pass.

## 12. Definition of done

---

- [ ] Requirements, image behavior, animation behavior, and edge cases are documented.
- [ ] Implementation is complete and reviewed.
- [ ] Tests pass on the project’s supported platforms.
- [ ] Accessibility checks are complete.
- [ ] Documentation and examples are current.
- [ ] Performance is acceptable for the intended use.
- [ ] Changes are compatible with the project’s release process.
