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

- [ ] Uses native platform scrolling behavior where appropriate.
- [ ] Defines scroll direction, bounded container dimensions, and content sizing.
- [ ] Distinguishes `style` on the scroll container from `contentContainerStyle` on its content.
- [ ] Documents keyboard, inset, and nested-scroll behavior where applicable.
- [ ] Uses a virtualized list for large collections instead of eagerly rendering every item.

## 2. API and types

---

- [ ] Scroll event callback types and payloads are defined.
- [ ] Documents supported scroll directions, indicators, and refresh props.

## 3. Behavior and states

---

Document expected behavior for every relevant state:

- [ ] At content start and end
- [ ] Refreshing, if applicable
- [ ] Content shorter than the viewport
- [ ] Long or dynamically changing content
- [ ] Repeated or interrupted scrolling

## 4. Implementation

---

- [ ] Uses appropriate React Native scrolling primitives.
- [ ] Uses a virtualized list instead when content is large or unbounded.
- [ ] Handles content-size and layout changes without unwanted jumps.
- [ ] Avoids nested scrolling conflicts or documents intentional nesting.
- [ ] Bounds programmatic offsets and defines position behavior when content shrinks or the viewport changes.

## 5. Accessibility

---

- [ ] Exposes an appropriate accessibility role where relevant.
- [ ] Screen-reader focus and reading order make sense as content scrolls.
- [ ] Important content and controls remain reachable by assistive technology.
- [ ] Provides clear labels and hints for custom scroll controls, if any.
- [ ] Does not rely on color alone to communicate meaning or state.

## 6. Visual design and theming

---

- [ ] Handles long content, localization, and right-to-left layouts.
- [ ] Scroll indicators are styled or hidden intentionally and accessibly.
- [ ] Handles overscroll, bounce, and edge effects consistently with app conventions.

## 7. Performance

---

- [ ] Avoids expensive work during render and scroll events.
- [ ] Avoids unnecessary state updates and re-renders while scrolling.
- [ ] Uses an appropriate virtualized list for large collections.
- [ ] Animations and scroll-linked effects remain responsive.
- [ ] Images and other large resources inside the content are sized and loaded appropriately.

## 8. Error handling and resilience

---

- [ ] Provides useful feedback for recoverable loading or refresh errors.
- [ ] Prevents duplicate refresh or pagination requests where needed.
- [ ] Handles interrupted requests and network unavailability sensibly.

## 9. Testing

---

### Unit / component tests

---

- [ ] Renders expected content and default state.
- [ ] Tests scroll callbacks and relevant event payloads.
- [ ] Covers empty, loading, error, and edge states.
- [ ] Tests wrapper refresh or pagination only if implemented; `ScrollView` does not provide list pagination itself.
- [ ] Tests programmatic scrolling or position restoration where applicable.

### Platform / integration checks

---

- [ ] Checked keyboard, navigation, and native scrolling behavior where relevant.
- [ ] Checked nested scrolling, safe areas, and system insets where relevant.
- [ ] Checked release-build behavior with representative content sizes.

## 10. Documentation

---

- [ ] Documents props, defaults, callbacks, and scroll behavior.
- [ ] Documents loading, refresh, pagination, and error behavior where applicable.
- [ ] Documents content-size or virtualization considerations.

## 11. Definition of done

---

- [ ] Requirements and scrolling edge cases are documented.
- [ ] Performance is acceptable for the intended content size.
