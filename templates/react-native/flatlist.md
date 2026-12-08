<!-- odm:include:react-native-list -->
## Interaction contract

---

- **Item interaction:** [What happens when an item is selected or activated]
- **Scrolling:** [Supported directions and how scrolling behaves]
- **Loading / pagination:** [How initial and additional data are loaded]
- **Refresh behavior:** [Pull-to-refresh behavior, if applicable]
- **Empty state:** [What the user sees when the list has no items]
- **Failure behavior:** [What the user sees and can do if loading or refreshing fails]
- **State ownership:** [Internal, controlled by parent, or both]

# To Do

---

## 1. Overview

---

- [ ] Defines `data`, `renderItem`, and stable item keys, including behavior when items are reordered.
- [ ] Passes immutable `data` or `extraData` changes when rows depend on external state.
- [ ] Documents empty, header, footer, and separator rendering when provided.
- [ ] Treats `onEndReached` as a pagination signal, not a guarantee of exactly one request.

## 2. API and types

---

- [ ] Item, key extractor, and render callback types are defined.
- [ ] Documents how changes to item data trigger row updates.

## 3. Behavior and states

---

Document expected behavior for every relevant state:

- [ ] Default list
- [ ] Long or missing item content
- [ ] Inserted, removed, or updated items

## 4. Implementation

---

- [ ] Uses `FlatList` for virtualized rendering of collections.
- [ ] Provides a stable, unique key for each item.
- [ ] Avoids mutating data or relying on unstable item indices as keys.
- [ ] Uses `getItemLayout` only with reliable offsets, including separators; failed scroll-to-index requests have a recovery path.

## 5. Accessibility

---

- [ ] List items expose appropriate accessibility roles where relevant.
- [ ] Screen-reader focus and reading order make sense as items are loaded and scrolled.

## 6. Visual design and theming

---

- [ ] Has clear loading, empty, error, selected, and pressed visuals where applicable.
- [ ] Handles separators, content insets, and scroll indicators consistently with app conventions.

## 7. Performance

---

- [ ] Configures virtualization for the expected item size and collection.

## 8. Error handling and resilience

---

- [ ] Handles missing, malformed, or delayed item data.
- [ ] Handles updates to data without rendering stale or incorrect rows.

## 9. Testing

---

### Unit / component tests

---

- [ ] Covers empty data and any loading, refresh, pagination, or error states implemented by the wrapper.
- [ ] Tests updates, additions, and removals of list data.

### Platform / integration checks

---

- [ ] Checked performance with representative collection sizes in a release build.

## 10. Documentation

---

- [ ] Documents item key requirements and data-update behavior.

## 11. Definition of done

---

- [ ] Requirements and list edge cases are documented.
