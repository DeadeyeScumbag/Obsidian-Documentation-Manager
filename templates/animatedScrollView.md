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

- [ ] Solves a clearly defined user or product need.
- [ ] Has a focused responsibility; unrelated behavior lives elsewhere.
- [ ] Fits the app’s design system and established scrolling and animation patterns.
- [ ] Uses native platform behavior where appropriate.
- [ ] Avoids unnecessary dependencies and abstractions.
- [ ] Defines the scroll offset and animated properties used by the animation.
- [ ] Preserves consumer scroll callbacks when mapping events to animated values.
- [ ] Verifies driver support for the event and properties and configures `scrollEventThrottle` when needed.
- [ ] Uses a virtualized list instead when the content is too large for eager rendering.

## 2. API and types

---

- [ ] Props are named consistently and describe intent.
- [ ] Required, optional, and mutually exclusive props are clear.
- [ ] Defaults are intentional and documented.
- [ ] Scroll events, animated values, callbacks, and event payloads are defined.
- [ ] Public types are exported where consumers need them.
- [ ] Types reject invalid combinations where practical.
- [ ] No unnecessary `any`; external data is validated at the boundary.
- [ ] Avoids exposing internal implementation details as public props.

## 3. Behavior and states

---

Document expected behavior for every relevant state:

- [ ] Default
- [ ] Scrolling
- [ ] Animated / transitioning
- [ ] Pressed / focused, if interactive
- [ ] Disabled, if applicable
- [ ] Loading, if applicable
- [ ] Selected / active, if applicable
- [ ] Empty content
- [ ] Error, if applicable
- [ ] Long or missing content
- [ ] Repeated, interrupted, or cancelled scrolling and animation
- [ ] Platform-specific differences

## 4. Implementation

---

- [ ] Uses `Animated.ScrollView` and compatible animated values and styles.
- [ ] Separates rendering, animation logic, business logic, and data access where useful.
- [ ] Keeps scroll and animation state local unless it must be shared or controlled.
- [ ] Uses stable keys for rendered collections.
- [ ] Cleans up subscriptions, timers, listeners, and async work.
- [ ] Handles interrupted animations, stale async results, and unmounts safely.
- [ ] Avoids mutating props, state, or shared animation values unexpectedly.
- [ ] Uses memoization only when profiling or component behavior justifies it.
- [ ] Avoids platform-specific code unless needed; isolates it clearly when used.
- [ ] Handles safe areas, keyboard behavior, content insets, and system insets when relevant.

## 5. Accessibility

---

- [ ] Interactive elements expose an appropriate accessibility role.
- [ ] Scrollable content and controls have clear, localized accessibility labels.
- [ ] Hints explain non-obvious outcomes when useful.
- [ ] Disabled, selected, expanded, checked, or busy state is announced where relevant.
- [ ] Animation does not obscure important content or controls.
- [ ] Touch targets are comfortably usable.
- [ ] Screen-reader focus and reading order make sense while scrolling and animating.
- [ ] Decorative content is hidden from assistive technology.
- [ ] Color is not the only way meaning or state is communicated.
- [ ] Text supports system font scaling without clipping or overlap.
- [ ] Reduced-motion preferences are handled where applicable.
- [ ] Tested manually with VoiceOver on iOS and TalkBack on Android.

## 6. Visual design and theming

---

- [ ] Uses design tokens for color, spacing, typography, radius, and elevation.
- [ ] Supports light/dark themes and other app themes where required.
- [ ] Handles long text, localization, and right-to-left layouts.
- [ ] Avoids hard-coded dimensions unless they are part of the design spec.
- [ ] Has clear scrolling, animated, pressed, focused, disabled, loading, and error visuals where relevant.
- [ ] Behaves correctly on small screens and with larger text settings.
- [ ] Uses platform-specific visual differences intentionally.
- [ ] Animation timing and transitions follow the app’s motion guidelines.

## 7. Performance

---

- [ ] Avoids expensive work during render.
- [ ] Avoids unnecessary state updates and re-renders while scrolling or animating.
- [ ] Uses an appropriate virtualized list instead when content size or behavior requires it.
- [ ] Avoids creating avoidable inline objects or callbacks in hot paths.
- [ ] Uses the native driver where supported and appropriate.
- [ ] Scrolling and animations remain responsive.
- [ ] Images and other large resources in the scroll content are sized and loaded appropriately.
- [ ] Performance was checked in a release build on representative devices.
- [ ] Any optimization is based on evidence, not assumption.

## 8. Error handling and resilience

---

- [ ] Handles missing, malformed, or delayed content.
- [ ] Provides useful feedback for recoverable errors.
- [ ] Prevents duplicate submissions or actions where needed.
- [ ] Has sensible behavior when permissions or network access are unavailable.
- [ ] Logs useful diagnostic information without leaking sensitive data.
- [ ] Does not silently swallow errors that need to be handled.
- [ ] Has a defined fallback for animations that fail or are interrupted.

## 9. Testing

---

### Unit / component tests

---

- [ ] Renders the expected content and default state.
- [ ] Tests user-visible scrolling and interaction outcomes.
- [ ] Covers disabled, loading, error, and edge states where relevant.
- [ ] Covers scroll and animation callbacks and relevant payloads.
- [ ] Covers accessibility labels, roles, and state.
- [ ] Uses user-facing queries where possible.
- [ ] Avoids testing internal state or implementation details.
- [ ] Mocks external dependencies at a clear boundary.

### Platform / integration checks

---

- [ ] Verified on iOS.
- [ ] Verified on Android.
- [ ] Checked keyboard, navigation, and native integrations where relevant.
- [ ] Checked screen-reader behavior on both platforms.
- [ ] Checked reduced-motion behavior where applicable.
- [ ] Checked at least one small and one large screen size.
- [ ] Checked content insets, nested scrolling, and keyboard interactions where relevant.
- [ ] Checked release-build behavior where performance matters.

## 10. Documentation and examples

---

- [ ] Includes a concise usage example.
- [ ] Documents required setup, dependencies, and platform limitations.
- [ ] Documents props, defaults, callbacks, scroll behavior, and animation-state behavior.
- [ ] Shows important variants and states.
- [ ] Notes accessibility and reduced-motion expectations for consumers.
- [ ] Includes migration notes if the API changes.

## 11. Code review checklist

---

- [ ] API is understandable and appropriately small.
- [ ] Naming and file organization follow project conventions.
- [ ] No dead code, debug logging, or unrelated changes.
- [ ] No avoidable duplication or overengineering.
- [ ] Tests cover important behavior, not just implementation.
- [ ] Accessibility, scrolling, animation, and platform behavior have been considered.
- [ ] Type checking, linting, and relevant tests pass.

## 12. Definition of done

---

- [ ] Requirements, scrolling behavior, animation behavior, and edge cases are documented.
- [ ] Implementation is complete and reviewed.
- [ ] Tests pass on the project’s supported platforms.
- [ ] Accessibility checks are complete.
- [ ] Documentation and examples are current.
- [ ] Performance is acceptable for the intended use.
- [ ] Changes are compatible with the project’s release process.
