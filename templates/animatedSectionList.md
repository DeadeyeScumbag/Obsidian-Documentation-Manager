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

- [ ] Solves a clearly defined user or product need.
- [ ] Has a focused responsibility; unrelated behavior lives elsewhere.
- [ ] Fits the app’s design system and established section-list and animation patterns.
- [ ] Uses native platform behavior where appropriate.
- [ ] Avoids unnecessary dependencies and abstractions.
- [ ] Defines section data, item and section keys, and header or footer rendering.
- [ ] Updates `extraData` when rendered items or headers depend on state outside `sections`.
- [ ] Preserves scroll callbacks while mapping scroll events to animated values.
- [ ] Checks driver compatibility and animation behavior as virtualized rows mount and unmount.

## 2. API and types

---

- [ ] Props are named consistently and describe intent.
- [ ] Required, optional, and mutually exclusive props are clear.
- [ ] Defaults are intentional and documented.
- [ ] Section and item types, keys, callbacks, animated values, and event payloads are defined.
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
- [ ] Loading
- [ ] Selected / active, if applicable
- [ ] Empty sections or data
- [ ] Error / failed data loading
- [ ] Long or missing section titles and item content
- [ ] Repeated, interrupted, or cancelled interactions and animations
- [ ] Section and item updates, insertion, removal, or reordering
- [ ] Platform-specific differences

## 4. Implementation

---

- [ ] Uses `Animated.SectionList` and compatible animated values and styles.
- [ ] Separates rendering, animation logic, business logic, and data access where useful.
- [ ] Keeps section-list and animation state local unless it must be shared or controlled.
- [ ] Uses stable, unique keys for sections and items.
- [ ] Defines appropriate section-header, item, and list configuration.
- [ ] Cleans up subscriptions, timers, listeners, and async work.
- [ ] Handles stale async results and unmounts safely.
- [ ] Avoids mutating props, state, or shared animation values unexpectedly.
- [ ] Uses memoization only when profiling or component behavior justifies it.
- [ ] Avoids platform-specific code unless needed; isolates it clearly when used.
- [ ] Handles safe areas, keyboard behavior, content insets, and system insets when relevant.

## 5. Accessibility

---

- [ ] Interactive elements expose an appropriate accessibility role.
- [ ] Section headers, items, and controls have clear, localized accessibility labels.
- [ ] Hints explain non-obvious outcomes when useful.
- [ ] Disabled, selected, expanded, checked, or busy state is announced where relevant.
- [ ] Animation does not obscure important content or controls.
- [ ] Touch targets are comfortably usable.
- [ ] Screen-reader focus and reading order make sense across sections as items render, update, and move.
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
- [ ] Has clear section-header, scrolling, animated, pressed, focused, disabled, loading, empty, and error visuals where relevant.
- [ ] Behaves correctly on small screens and with larger text settings.
- [ ] Uses platform-specific visual differences intentionally.
- [ ] Animation timing and transitions follow the app’s motion guidelines.

## 7. Performance

---

- [ ] Avoids expensive work during render.
- [ ] Avoids unnecessary state updates and re-renders while scrolling or animating.
- [ ] Uses section-list virtualization appropriately and configures it for expected data and item sizes.
- [ ] Avoids creating avoidable inline objects or callbacks in hot paths.
- [ ] Uses the native driver where supported and appropriate.
- [ ] Scrolling and animations remain responsive with representative section and item counts.
- [ ] Images and other large resources in list items are sized and loaded appropriately.
- [ ] Performance was checked in a release build on representative devices.
- [ ] Any optimization is based on evidence, not assumption.

## 8. Error handling and resilience

---

- [ ] Handles missing, malformed, or delayed section and item data.
- [ ] Provides useful feedback for recoverable loading or rendering errors.
- [ ] Prevents duplicate submissions or actions where needed.
- [ ] Has sensible behavior when permissions or network access are unavailable.
- [ ] Logs useful diagnostic information without leaking sensitive data.
- [ ] Does not silently swallow errors that need to be handled.
- [ ] Has a defined fallback for animations that fail or are interrupted.

## 9. Testing

---

### Unit / component tests

---

- [ ] Renders the expected sections, headers, items, and default state.
- [ ] Tests user-visible scrolling and section and item interactions.
- [ ] Covers empty, loading, error, disabled, and edge states where relevant.
- [ ] Covers section and item updates, keys, callbacks, and relevant payloads.
- [ ] Covers animation behavior and callbacks where relevant.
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
- [ ] Checked section headers, scrolling, and item layout on at least one small and one large screen size.
- [ ] Checked release-build behavior with representative section and item counts where performance matters.

## 10. Documentation and examples

---

- [ ] Includes a concise usage example.
- [ ] Documents required setup, dependencies, and platform limitations.
- [ ] Documents section and item types, props, defaults, callbacks, keys, and state behavior.
- [ ] Shows important section-list configurations, variants, and animation states.
- [ ] Notes accessibility and reduced-motion expectations for consumers.
- [ ] Includes migration notes if the API changes.

## 11. Code review checklist

---

- [ ] API is understandable and appropriately small.
- [ ] Naming and file organization follow project conventions.
- [ ] No dead code, debug logging, or unrelated changes.
- [ ] No avoidable duplication or overengineering.
- [ ] Tests cover important behavior, not just implementation.
- [ ] Accessibility, section-list performance, animation, and platform behavior have been considered.
- [ ] Type checking, linting, and relevant tests pass.

## 12. Definition of done

---

- [ ] Requirements, section-list behavior, animation behavior, and edge cases are documented.
- [ ] Implementation is complete and reviewed.
- [ ] Tests pass on the project’s supported platforms.
- [ ] Accessibility checks are complete.
- [ ] Documentation and examples are current.
- [ ] Performance is acceptable for the intended use.
- [ ] Changes are compatible with the project’s release process.
