## Interaction contract

---

- **Scrolling:** [Supported directions and how scrolling begins and behaves]
- **Content behavior:** [How content size, layout, and overflow are handled]
- **Refresh behavior:** [Pull-to-refresh behavior, if applicable]
- **Pagination / loading:** [How additional content is loaded, if applicable]
- **Failure behavior:** [What the user sees and can do if loading or refresh fails]
- **State ownership:** [Internal, controlled by parent, or both]

# To Do

---

## 1. Overview

---

- [ ] Solves a clearly defined user or product need.
- [ ] Has a focused responsibility; unrelated behavior lives elsewhere.
- [ ] Fits the app’s design system and established component patterns.
- [ ] Uses native platform scrolling behavior where appropriate.
- [ ] Avoids unnecessary dependencies and abstractions.
- [ ] Defines scroll direction, bounded container dimensions, and content sizing.
- [ ] Distinguishes `style` on the scroll container from `contentContainerStyle` on its content.
- [ ] Documents keyboard, inset, and nested-scroll behavior where applicable.
- [ ] Uses a virtualized list for large collections instead of eagerly rendering every item.

## 2. API and types

---

- [ ] Props are named consistently and describe intent.
- [ ] Required, optional, and mutually exclusive props are clear.
- [ ] Defaults are intentional and documented.
- [ ] Scroll event callback types and payloads are defined.
- [ ] Public types are exported where consumers need them.
- [ ] Types reject invalid combinations where practical.
- [ ] No unnecessary `any`; external data is validated at the boundary.
- [ ] Avoids exposing internal implementation details as public props.
- [ ] Documents supported scroll directions, indicators, and refresh props.

## 3. Behavior and states

---

Document expected behavior for every relevant state:

- [ ] Default
- [ ] Scrolling
- [ ] At content start and end
- [ ] Empty content
- [ ] Loading
- [ ] Refreshing, if applicable
- [ ] Error
- [ ] Content shorter than the viewport
- [ ] Long or dynamically changing content
- [ ] Repeated or interrupted scrolling
- [ ] Platform-specific differences

## 4. Implementation

---

- [ ] Uses appropriate React Native scrolling primitives.
- [ ] Uses a virtualized list instead when content is large or unbounded.
- [ ] Separates rendering, business logic, and data access where useful.
- [ ] Keeps state local unless it must be shared or controlled.
- [ ] Handles content-size and layout changes without unwanted jumps.
- [ ] Cleans up subscriptions, timers, listeners, and async work.
- [ ] Handles stale async results and unmounts safely.
- [ ] Avoids mutating props, state, or shared data.
- [ ] Uses memoization only when profiling or component behavior justifies it.
- [ ] Avoids platform-specific code unless needed; isolates it clearly when used.
- [ ] Handles safe areas, keyboard behavior, and system insets when relevant.
- [ ] Avoids nested scrolling conflicts or documents intentional nesting.
- [ ] Handles programmatic scrolling and restored position where applicable.

## 5. Accessibility

---

- [ ] Exposes an appropriate accessibility role where relevant.
- [ ] Screen-reader focus and reading order make sense as content scrolls.
- [ ] Important content and controls remain reachable by assistive technology.
- [ ] Provides clear labels and hints for custom scroll controls, if any.
- [ ] Does not rely on color alone to communicate meaning or state.
- [ ] Supports system font scaling without clipping or overlap.
- [ ] Tested manually with VoiceOver on iOS and TalkBack on Android.

## 6. Visual design and theming

---

- [ ] Uses design tokens for color, spacing, typography, radius, and elevation.
- [ ] Supports light/dark themes and other app themes where required.
- [ ] Handles long content, localization, and right-to-left layouts.
- [ ] Avoids hard-coded dimensions unless they are part of the design spec.
- [ ] Scroll indicators are styled or hidden intentionally and accessibly.
- [ ] Behaves correctly on small screens and with larger text settings.
- [ ] Uses platform-specific visual differences intentionally.
- [ ] Handles overscroll, bounce, and edge effects consistently with app conventions.

## 7. Performance

---

- [ ] Avoids expensive work during render and scroll events.
- [ ] Avoids unnecessary state updates and re-renders while scrolling.
- [ ] Uses an appropriate virtualized list for large collections.
- [ ] Avoids creating avoidable inline objects or callbacks in hot paths.
- [ ] Animations and scroll-linked effects remain responsive.
- [ ] Images and other large resources inside the content are sized and loaded appropriately.
- [ ] Performance was checked in a release build on representative devices.
- [ ] Any optimization is based on evidence, not assumption.

## 8. Error handling and resilience

---

- [ ] Handles missing, malformed, or delayed content.
- [ ] Provides useful feedback for recoverable loading or refresh errors.
- [ ] Prevents duplicate refresh or pagination requests where needed.
- [ ] Handles interrupted requests and network unavailability sensibly.
- [ ] Logs useful diagnostic information without leaking sensitive data.
- [ ] Does not silently swallow errors that need to be handled.

## 9. Testing

---

### Unit / component tests

---

- [ ] Renders expected content and default state.
- [ ] Tests scroll callbacks and relevant event payloads.
- [ ] Covers empty, loading, error, and edge states.
- [ ] Tests refresh and pagination behavior where applicable.
- [ ] Tests programmatic scrolling or position restoration where applicable.
- [ ] Covers accessibility labels, roles, and state.
- [ ] Uses user-facing queries where possible.
- [ ] Avoids testing internal state or implementation details.
- [ ] Mocks external dependencies at a clear boundary.

### Platform / integration checks

---

- [ ] Verified on iOS.
- [ ] Verified on Android.
- [ ] Checked keyboard, navigation, and native scrolling behavior where relevant.
- [ ] Checked screen-reader behavior on both platforms.
- [ ] Checked nested scrolling, safe areas, and system insets where relevant.
- [ ] Checked at least one small and one large screen size.
- [ ] Checked release-build behavior with representative content sizes.

## 10. Documentation

---

- [ ] Documents props, defaults, callbacks, and scroll behavior.
- [ ] Documents loading, refresh, pagination, and error behavior where applicable.
- [ ] Documents content-size or virtualization considerations.
- [ ] Documents required setup, dependencies, and platform limitations.
- [ ] Notes accessibility expectations for consumers.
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

- [ ] Requirements and scrolling edge cases are documented.
- [ ] Implementation is complete and reviewed.
- [ ] Tests pass on the project’s supported platforms.
- [ ] Accessibility checks are complete.
- [ ] Documentation is current.
- [ ] Performance is acceptable for the intended content size.
- [ ] Changes are compatible with the project’s release process.
