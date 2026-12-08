## Interaction contract

---

- **Activity:** [Which operation the indicator represents]
- **Visibility:** [When animation starts and stops and whether the indicator remains visible]
- **Failure behavior:** [How failure is communicated and what the user can do]
- **State ownership:** [Internal, controlled by parent, or both]

# To Do

---

## 1. Overview

---

- [ ] Communicates a clearly defined in-progress state.
- [ ] Appears only while the represented activity is in progress.
- [ ] Documents how `animating`, `size`, and `color` are configured when exposed.
- [ ] Accounts for `hidesWhenStopped` on iOS without assuming the same behavior on Android.
- [ ] Keeps the indicator's visibility in sync with the operation, including failure and cancellation.

## 2. API and types

---

- [ ] `animating`, size, and color types match the native indicator; wrapper callbacks are documented only if provided.

## 3. Behavior and states

---

Document expected behavior for every relevant state:

- [ ] Default / animating
- [ ] Stopped / hidden
- [ ] Loading / busy context
- [ ] Error and recovery
- [ ] Long or missing accessibility label
- [ ] Repeated start / stop
- [ ] Activity completion or cancellation

## 4. Implementation

---

- [ ] Avoids blocking the JavaScript thread during animation.

## 5. Accessibility

---

- [ ] Interactive elements, if any, expose an appropriate accessibility role.
- [ ] The indicator or its surrounding status has a clear, localized accessible label.
- [ ] Busy state is announced where relevant.
- [ ] Avoids repeated or disruptive screen-reader announcements during animation.
- [ ] Decorative indicators are hidden from assistive technology when equivalent status is announced elsewhere.

## 6. Visual design and theming

---

- [ ] Handles localization and right-to-left layouts for accompanying content.
- [ ] Has clear visibility against its background.
- [ ] Communicates indeterminate progress without implying a specific completion percentage.

## 7. Performance

---

- [ ] Stops or suspends animation when hidden or no longer needed, where appropriate.

## 8. Error handling and resilience

---

- [ ] Handles missing, delayed, or interrupted activity state.
- [ ] Provides useful feedback when an operation fails.
- [ ] The operation owner handles retries; the indicator does not start or duplicate the operation.

## 9. Testing

---

### Unit / component tests

---

- [ ] Tests animating and stopped states.
- [ ] Tests state changes and visibility behavior.
- [ ] Covers callback invocation and relevant payloads, if applicable.
- [ ] Covers platform-specific behavior.
- [ ] Avoids testing internal animation state or implementation details.

### Platform / integration checks

---

- [ ] Checked stopped visibility and spinner sizing on each supported platform.
- [ ] Checked reduced-motion behavior where applicable.

## 10. Documentation and examples

---

- [ ] Documents platform differences and limitations.
- [ ] Explains how consumers control the indicator’s visibility.
- [ ] Describes how completion, cancellation, and failure are communicated.

