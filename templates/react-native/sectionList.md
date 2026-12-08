<!-- odm:include:react-native-list -->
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

- [ ] Defines the section and item data shapes, stable keys, and section header or footer rendering.
- [ ] Passes immutable `sections` or `extraData` changes when rendered content depends on external state.
- [ ] Documents empty sections, separators, and sticky headers when used.
- [ ] Handles pagination signals without assuming `onEndReached` fires exactly once.

## 2. API and types

---

- [ ] Section, item, key extractor, and render callback types are defined.
- [ ] Documents how changes to section and item data trigger row updates.

## 3. Behavior and states

---

Document expected behavior for every relevant state:

- [ ] Default list and section order
- [ ] Empty sections
- [ ] Long or missing section headers and item content
- [ ] Inserted, removed, or updated sections and items

## 4. Implementation

---

- [ ] Uses `SectionList` for virtualized rendering of grouped collections.
- [ ] Provides stable, unique keys for sections and items.
- [ ] Avoids mutating section or item data or relying on unstable indices as keys.
- [ ] Scroll-to-location offsets account for headers, footers, and separators; unmeasured targets have a recovery path.
- [ ] Handles sticky headers and section separators intentionally.

## 5. Accessibility

---

- [ ] Section headers and list items expose appropriate accessibility roles where relevant.
- [ ] Screen-reader focus and reading order make section boundaries understandable.

## 6. Visual design and theming

---

- [ ] Has clear section headers, separators, loading, empty, error, selected, and pressed visuals where applicable.
- [ ] Handles content insets and scroll indicators consistently with app conventions.

## 7. Performance

---

- [ ] Configures virtualization for the expected section and item sizes.

## 8. Error handling and resilience

---

- [ ] Handles data updates without rendering stale or incorrectly grouped rows.

## 9. Testing

---

### Unit / component tests

---

- [ ] Renders the expected sections, headers, and items.
- [ ] Covers empty sections and data plus loading, refresh, pagination, and error states only when implemented.
- [ ] Tests section ordering and updates to section and item data.

### Platform / integration checks

---

- [ ] Checked screen-reader behavior and section navigation on both platforms.
- [ ] Checked performance with representative section and item counts in a release build.

## 10. Documentation

---

- [ ] Documents section and item data shape and key requirements.
- [ ] Documents section ordering, headers, separators, and sticky-header behavior.

## 11. Definition of done

---

- [ ] Requirements and section/list edge cases are documented.
