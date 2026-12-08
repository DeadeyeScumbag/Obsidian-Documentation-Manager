## Image behavior

---

- **Source:** [Supported source types and how the source is resolved]
- **Sizing and cropping:** [How the image fits its container, including resize behavior]
- **Loading:** [Placeholder, loading indicator, or other behavior while the image loads]
- **Failure:** [What appears when loading fails and whether retry or fallback is available]
- **Accessibility:** [How accessible labels and decorative images are handled]
- **State ownership:** [Internal, controlled by parent, or both]

# To Do

---

## 1. Overview

---

- [ ] Solves a clearly defined user or product need.
- [ ] Has a focused responsibility; unrelated behavior lives elsewhere.
- [ ] Fits the app’s design system and established component patterns.
- [ ] Uses native platform image behavior where appropriate.
- [ ] Avoids unnecessary dependencies and abstractions.
- [ ] Documents local and remote source requirements, including dimensions where needed.
- [ ] Defines `resizeMode` or equivalent sizing behavior and loading, error, and fallback behavior.
- [ ] Accounts for source changes and does not assume all platforms support the same formats or cache behavior.
- [ ] Distinguishes meaningful images that need labels from decorative images.

## 2. API and types

---

- [ ] Props are named consistently and describe intent.
- [ ] Required, optional, and mutually exclusive props are clear.
- [ ] Defaults are intentional and documented.
- [ ] Source types and supported image formats are defined.
- [ ] Callback types and event payloads are defined where applicable.
- [ ] Public types are exported where consumers need them.
- [ ] Types reject invalid combinations where practical.
- [ ] No unnecessary `any`; external source data is validated at the boundary.
- [ ] Avoids exposing internal implementation details as public props.

## 3. Behavior and states

---

Document expected behavior for every relevant state:

- [ ] Default
- [ ] Loading
- [ ] Loaded
- [ ] Error or unavailable source
- [ ] Placeholder or fallback image
- [ ] Empty or missing source
- [ ] Disabled or non-interactive, if applicable
- [ ] Long or missing accessibility text
- [ ] Repeated source changes
- [ ] Platform-specific differences

## 4. Implementation

---

- [ ] Uses appropriate React Native image primitives or a documented alternative.
- [ ] Separates rendering, business logic, and data access where useful.
- [ ] Keeps state local unless it must be shared or controlled.
- [ ] Handles source changes and stale asynchronous loads safely.
- [ ] Cleans up subscriptions, listeners, and async work.
- [ ] Avoids mutating props, state, or shared data.
- [ ] Uses memoization only when profiling or component behavior justifies it.
- [ ] Avoids platform-specific code unless needed; isolates it clearly when used.
- [ ] Handles safe areas and layout constraints when relevant.
- [ ] Defines appropriate image sizing and caching behavior.
- [ ] Avoids loading unnecessarily large image assets.

## 5. Accessibility

---

- [ ] Images expose an appropriate accessible role where relevant.
- [ ] Meaningful images have clear, localized accessibility labels.
- [ ] Decorative images are hidden from assistive technology.
- [ ] Interactive images, if any, have an appropriate role and clear action label.
- [ ] Loading and error states are communicated accessibly where relevant.
- [ ] Screen-reader focus and reading order make sense.
- [ ] Color is not the only way meaning or state is communicated.
- [ ] Tested manually with VoiceOver on iOS and TalkBack on Android.

## 6. Visual design and theming

---

- [ ] Uses design tokens for surrounding color, spacing, radius, and elevation.
- [ ] Supports light/dark themes and other app themes where required.
- [ ] Handles image aspect ratios, cropping, and transparent assets as intended.
- [ ] Handles long content descriptions and localization.
- [ ] Supports right-to-left layouts where relevant.
- [ ] Avoids hard-coded dimensions unless they are part of the design spec.
- [ ] Has clear loading and error visuals.
- [ ] Behaves correctly on small screens and with larger text settings.

## 7. Performance

---

- [ ] Avoids expensive work during render.
- [ ] Avoids unnecessary state updates and re-renders.
- [ ] Uses appropriately sized image assets for their display dimensions.
- [ ] Handles lists of images without avoidable memory or network use.
- [ ] Uses caching and prefetching only where appropriate.
- [ ] Animations, if any, remain responsive.
- [ ] Performance was checked in a release build on representative devices.
- [ ] Any optimization is based on evidence, not assumption.

## 8. Error handling and resilience

---

- [ ] Handles missing, malformed, delayed, or inaccessible image sources.
- [ ] Provides a useful fallback for recoverable loading errors.
- [ ] Prevents repeated or duplicate loading work where needed.
- [ ] Has sensible behavior when network access or permissions are unavailable.
- [ ] Logs useful diagnostic information without leaking sensitive data.
- [ ] Does not silently swallow errors that need to be handled.

## 9. Testing

---

### Unit / component tests

---

- [ ] Renders the expected content and default state.
- [ ] Tests loading, success, and failure outcomes.
- [ ] Tests behavior for missing or changed sources.
- [ ] Tests fallback and placeholder behavior.
- [ ] Covers accessibility labels, roles, and state.
- [ ] Uses user-facing queries where possible.
- [ ] Avoids testing internal state or implementation details.
- [ ] Mocks image loading at a clear boundary.

### Platform / integration checks

---

- [ ] Verified on iOS.
- [ ] Verified on Android.
- [ ] Checked supported source types and image formats where relevant.
- [ ] Checked network, caching, and native image behavior where relevant.
- [ ] Checked screen-reader behavior on both platforms.
- [ ] Checked at least one small and one large screen size.
- [ ] Checked release-build behavior where performance matters.

## 10. Documentation

---

- [ ] Documents props, defaults, source types, and state behavior.
- [ ] Documents supported image formats and platform limitations.
- [ ] Notes loading, failure, fallback, and caching behavior.
- [ ] Documents accessibility expectations for consumers.
- [ ] Includes migration notes if the API changes.

## 11. Code review checklist

---

- [ ] API is understandable and appropriately small.
- [ ] Naming and file organization follow project conventions.
- [ ] No dead code, debug logging, or unrelated changes.
- [ ] No avoidable duplication or overengineering.
- [ ] Tests cover important behavior, not just implementation.
- [ ] Accessibility and platform behavior have been considered.
- [ ] Type checking, linting, and relevant tests pass.

## 12. Definition of done

---

- [ ] Requirements and image edge cases are documented.
- [ ] Implementation is complete and reviewed.
- [ ] Tests pass on the project’s supported platforms.
- [ ] Accessibility checks are complete.
- [ ] Documentation is current.
- [ ] Image loading and performance are acceptable for the intended use.
- [ ] Changes are compatible with the project’s release process.
