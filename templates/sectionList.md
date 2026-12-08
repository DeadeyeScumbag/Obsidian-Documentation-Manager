## Interaction contract

---

- **Item interaction:** [What happens when an item is selected or activated]
- **Section behavior:** [How sections are ordered, labeled, and collapsed, if applicable]
- **Scrolling:** [Supported directions and how scrolling behaves]
- **Loading / pagination:** [How initial and additional data are loaded]
- **Refresh behavior:** [Pull-to-refresh behavior, if applicable]
- **Empty state:** [What the user sees when there are no sections or items]
- **Failure behavior:** [What the user sees and can do if loading or refreshing fails]
- **State ownership:** [Internal, controlled by parent, or both]

# To Do

---

## 1. Overview

---

- [ ] Solves a clearly defined user or product need.
- [ ] Has a focused responsibility; unrelated behavior lives elsewhere.
- [ ] Fits the app’s design system and established component patterns.
- [ ] Uses native platform scrolling and list behavior where appropriate.
- [ ] Avoids unnecessary dependencies and abstractions.
- [ ] Defines the section and item data shapes, stable keys, and section header or footer rendering.
- [ ] Passes immutable `sections` or `extraData` changes when rendered content depends on external state.
- [ ] Documents empty sections, separators, and sticky headers when used.
- [ ] Handles pagination signals without assuming `onEndReached` fires exactly once.
- [ ] Accounts for off-screen rows being unmounted by virtualization.

## 2. API and types

---

- [ ] Props are named consistently and describe intent.
- [ ] Required, optional, and mutually exclusive props are clear.
- [ ] Defaults are intentional and documented.
- [ ] Section, item, key extractor, and render callback types are defined.
- [ ] Scroll, refresh, and pagination callback types and event payloads are defined.
- [ ] Public types are exported where consumers need them.
- [ ] Types reject invalid combinations where practical.
- [ ] No unnecessary `any`; external data is validated at the boundary.
- [ ] Avoids exposing internal implementation details as public props.
- [ ] Documents how changes to section and item data trigger row updates.

## 3. Behavior and states

---

Document expected behavior for every relevant state:

- [ ] Default list and section order
- [ ] Scrolling
- [ ] Empty sections
- [ ] Empty data
- [ ] Initial loading
- [ ] Refreshing
- [ ] Loading additional items
- [ ] Error
- [ ] End of list
- [ ] Long or missing section headers and item content
- [ ] Inserted, removed, or updated sections and items
- [ ] Repeated or interrupted scrolling
- [ ] Platform-specific differences

## 4. Implementation

---

- [ ] Uses `SectionList` for virtualized rendering of grouped collections.
- [ ] Provides stable, unique keys for sections and items.
- [ ] Separates rendering, business logic, and data access where useful.
- [ ] Keeps state local unless it must be shared or controlled.
- [ ] Avoids mutating section or item data or relying on unstable indices as keys.
- [ ] Handles stale asynchronous results and unmounts safely.
- [ ] Cleans up subscriptions, timers, listeners, and async work.
- [ ] Avoids mutating props, state, or shared data.
- [ ] Uses memoization only when profiling or component behavior justifies it.
- [ ] Avoids platform-specific code unless needed; isolates it clearly when used.
- [ ] Handles safe areas, keyboard behavior, and system insets when relevant.
- [ ] Avoids nested scrolling conflicts or documents intentional nesting.
- [ ] Uses `getItemLayout` only when item dimensions are reliably known.
- [ ] Configures list batching and windowing based on measured needs.
- [ ] Handles sticky headers and section separators intentionally.

## 5. Accessibility

---

- [ ] Section headers and list items expose appropriate accessibility roles where relevant.
- [ ] Interactive items have clear, localized labels and hints.
- [ ] Selected, disabled, expanded, or checked states are announced where relevant.
- [ ] Screen-reader focus and reading order make section boundaries understandable.
- [ ] Important empty, loading, and error states are accessible.
- [ ] Touch targets within rows are comfortably usable.
- [ ] Color is not the only way meaning or state is communicated.
- [ ] Text supports system font scaling without clipping or overlap.
- [ ] Tested manually with VoiceOver on iOS and TalkBack on Android.

## 6. Visual design and theming

---

- [ ] Uses design tokens for color, spacing, typography, radius, and elevation.
- [ ] Supports light/dark themes and other app themes where required.
- [ ] Handles long text, localization, and right-to-left layouts.
- [ ] Avoids hard-coded dimensions unless they are part of the design spec.
- [ ] Has clear section headers, separators, loading, empty, error, selected, and pressed visuals where applicable.
- [ ] Behaves correctly on small screens and with larger text settings.
- [ ] Uses platform-specific visual differences intentionally.
- [ ] Handles content insets and scroll indicators consistently with app conventions.

## 7. Performance

---

- [ ] Avoids expensive work during render and scroll events.
- [ ] Avoids unnecessary state updates and re-renders.
- [ ] Uses stable keys and appropriately memoized row components where justified.
- [ ] Avoids creating avoidable inline objects or callbacks in hot paths.
- [ ] Configures virtualization for the expected section and item sizes.
- [ ] Images and other large resources in rows are sized and loaded appropriately.
- [ ] Animations remain responsive during scrolling.
- [ ] Performance was checked in a release build with representative data on representative devices.
- [ ] Any optimization is based on evidence, not assumption.

## 8. Error handling and resilience

---

- [ ] Handles missing, malformed, or delayed section and item data.
- [ ] Provides useful feedback for recoverable loading or refresh errors.
- [ ] Prevents duplicate refresh or pagination requests where needed.
- [ ] Handles network unavailability and interrupted requests sensibly.
- [ ] Handles data updates without rendering stale or incorrectly grouped rows.
- [ ] Logs useful diagnostic information without leaking sensitive data.
- [ ] Does not silently swallow errors that need to be handled.

## 9. Testing

---

### Unit / component tests

---

- [ ] Renders the expected sections, headers, and items.
- [ ] Tests item interactions and their visible outcomes.
- [ ] Covers empty sections, empty data, loading, refreshing, error, and end-of-list states.
- [ ] Tests section ordering and updates to section and item data.
- [ ] Tests pagination and refresh callbacks where applicable.
- [ ] Covers accessibility labels, roles, and state.
- [ ] Uses user-facing queries where possible.
- [ ] Avoids testing internal state or implementation details.
- [ ] Mocks external dependencies at a clear boundary.

### Platform / integration checks

---

- [ ] Verified on iOS.
- [ ] Verified on Android.
- [ ] Checked keyboard, navigation, and native scrolling behavior where relevant.
- [ ] Checked screen-reader behavior and section navigation on both platforms.
- [ ] Checked safe areas, insets, and nested scrolling where relevant.
- [ ] Checked at least one small and one large screen size.
- [ ] Checked performance with representative section and item counts in a release build.

## 10. Documentation

---

- [ ] Documents props, defaults, callbacks, and list behavior.
- [ ] Documents section and item data shape and key requirements.
- [ ] Documents section ordering, headers, separators, and sticky-header behavior.
- [ ] Documents loading, refresh, pagination, empty, and error behavior.
- [ ] Documents virtualization considerations and relevant performance settings.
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

- [ ] Requirements and section/list edge cases are documented.
- [ ] Implementation is complete and reviewed.
- [ ] Tests pass on the project’s supported platforms.
- [ ] Accessibility checks are complete.
- [ ] Documentation is current.
- [ ] Performance is acceptable for the intended collection size.
- [ ] Changes are compatible with the project’s release process.
