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

- [ ] Uses native platform image behavior where appropriate.
- [ ] Documents local and remote source requirements, including dimensions where needed.
- [ ] Defines `resizeMode` or equivalent sizing behavior and loading, error, and fallback behavior.
- [ ] Accounts for source changes and does not assume all platforms support the same formats or cache behavior.
- [ ] Distinguishes meaningful images that need labels from decorative images.

## 2. API and types

---

- [ ] Source types and supported image formats are defined.
- [ ] Callback types and event payloads are defined where applicable.
- [ ] No unnecessary `any`; external source data is validated at the boundary.

## 3. Behavior and states

---

Document expected behavior for every relevant state:

- [ ] Error or unavailable source
- [ ] Placeholder or fallback image
- [ ] Empty or missing source
- [ ] Disabled or non-interactive, if applicable
- [ ] Long or missing accessibility text
- [ ] Repeated source changes

## 4. Implementation

---

- [ ] Uses appropriate React Native image primitives or a documented alternative.
- [ ] Handles source changes and stale asynchronous loads safely.
- [ ] Cleans up subscriptions, listeners, and async work.
- [ ] Handles safe areas and layout constraints when relevant.
- [ ] Remote images have explicit layout dimensions; cache and format assumptions match the chosen native image implementation.
- [ ] Avoids loading unnecessarily large image assets.

## 5. Accessibility

---

- [ ] Images expose an appropriate accessible role where relevant.
- [ ] Meaningful images have clear, localized accessibility labels.
- [ ] Interactive images, if any, have an appropriate role and clear action label.
- [ ] Loading and error states are communicated accessibly where relevant.

## 6. Visual design and theming

---

- [ ] Uses design tokens for surrounding color, spacing, radius, and elevation.
- [ ] Handles image aspect ratios, cropping, and transparent assets as intended.
- [ ] Handles long content descriptions and localization.
- [ ] Supports right-to-left layouts where relevant.
- [ ] Has clear loading and error visuals.

## 7. Performance

---

- [ ] Uses appropriately sized image assets for their display dimensions.
- [ ] Handles lists of images without avoidable memory or network use.
- [ ] Uses caching and prefetching only where appropriate.
- [ ] Animations, if any, remain responsive.

## 8. Error handling and resilience

---

- [ ] Handles missing, malformed, delayed, or inaccessible image sources.
- [ ] Provides a useful fallback for recoverable loading errors.
- [ ] Prevents repeated or duplicate loading work where needed.
- [ ] Has sensible behavior when network access or permissions are unavailable.

## 9. Testing

---

### Unit / component tests

---

- [ ] Tests wrapper load callbacks and fallback behavior; actual decoding and caching are checked on supported devices.
- [ ] Tests behavior for missing or changed sources.
- [ ] Tests fallback and placeholder behavior.
- [ ] Mocks image loading at a clear boundary.

### Platform / integration checks

---

- [ ] Checked supported source types and image formats where relevant.
- [ ] Checked network, caching, and native image behavior where relevant.

## 10. Documentation

---

- [ ] Documents props, defaults, source types, and state behavior.
- [ ] Documents supported image formats and platform limitations.
- [ ] Notes loading, failure, fallback, and caching behavior.
- [ ] Documents accessibility expectations for consumers.

## 11. Definition of done

---

- [ ] Requirements and image edge cases are documented.
- [ ] Image loading and performance are acceptable for the intended use.
