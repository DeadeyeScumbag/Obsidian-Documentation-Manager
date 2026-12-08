## API Signature

---

[Function name and TypeScript signature]

## Interaction contract

---

- **Display:** [What appears when the function is called]
- **Duration:** [How long the toast stays visible and how duration is selected]
- **Position and appearance:** [Placement and styling, if configurable]
- **Repeated calls:** [Whether consecutive toasts replace, queue, or overlap]
- **Dismissal / cancellation:** [Whether the toast can be dismissed or cancelled]
- **Failure behavior:** [What happens if the toast cannot be displayed]
- **State ownership:** [Whether the function is stateless or manages internal state]

## Platform requirements

---

- **Android setup:** [Required native module, configuration, or minimum Android version]
- **Other platforms:** [Fallback or behavior when called outside Android]
- **Platform differences:** [Relevant behavior differences across supported Android versions]

# To Do

---

## 1. Overview

---

- [ ] Fits the app’s design system and established utility patterns.
- [ ] Documents whether the implementation uses `ToastAndroid.show`, `showWithGravity`, or `showWithGravityAndOffset`.
- [ ] Uses supported `SHORT` or `LONG` durations and does not promise precise display times.
- [ ] Accounts for Android version restrictions on toast positioning and does not assume custom styling or dismissal is available.
- [ ] Defines an explicit fallback or error for callers on non-Android platforms.

## 2. API and types

---

- [ ] Function name and parameters describe intent.
- [ ] Required and optional parameters are clear.
- [ ] Message and duration types are defined.
- [ ] Types reject invalid values where practical.
- [ ] No unnecessary `any`; external values are validated at the boundary.
- [ ] Avoids exposing internal implementation details as public parameters.

## 3. Behavior and states

---

Document expected behavior for every relevant state:

- [ ] Normal display
- [ ] Empty or whitespace-only message
- [ ] Long message
- [ ] Repeated or rapid calls
- [ ] App backgrounded or inactive
- [ ] Native module unavailable
- [ ] Unsupported platform
- [ ] Invalid duration or input

## 4. Implementation

---

- [ ] Uses appropriate React Native and Android primitives.
- [ ] Keeps rendering, business logic, and native calls separate where useful.
- [ ] Handles native calls and errors safely.
- [ ] Cleans up timers, listeners, and subscriptions if used.
- [ ] Avoids stale asynchronous work and unsafe updates.
- [ ] Avoids mutating arguments or shared data.
- [ ] Avoids unnecessary state, memoization, or abstractions.
- [ ] Does not invent React state or inset management for a stateless native toast call.

## 5. Accessibility and content

---

- [ ] Toast text is concise and understandable.
- [ ] Important information is not conveyed only through a transient toast.
- [ ] Critical errors have an accessible, persistent alternative where needed.
- [ ] Text is localized through the project’s localization system.
- [ ] Meaning does not rely on color or visual styling alone.

## 6. Visual design and theming

---

- [ ] Appearance follows native Android behavior or the app’s design system.
- [ ] Long text does not clip or obscure essential content.
- [ ] Placement does not conflict with system UI or important app controls.
- [ ] Light and dark themes are handled where appearance is configurable.
- [ ] Duration and animation are appropriate and consistent.

## 7. Performance

---

- [ ] Avoids expensive work when called.
- [ ] Handles rapid repeated calls without unnecessary work.
- [ ] Does not block the UI thread.
- [ ] Releases native resources and timers appropriately.
- [ ] Performance was checked on representative Android devices where relevant.

## 8. Error handling and resilience

---

- [ ] Handles missing or unavailable native functionality.
- [ ] Handles invalid input predictably.
- [ ] Provides useful diagnostics without leaking sensitive data.
- [ ] Native-call failures are reported or propagated; a success result is not fabricated.

## 9. Testing

---

### Unit / function tests

---

- [ ] Tests that a valid message reaches the native boundary.
- [ ] Tests default and custom duration behavior.
- [ ] Tests empty, long, and invalid messages.
- [ ] Tests repeated calls and relevant failure outcomes.
- [ ] Tests unsupported-platform behavior.
- [ ] Mocks native dependencies at a clear boundary.

### Android integration checks

---

- [ ] Checked toast duration and placement.
- [ ] Checked long messages and rapid repeated calls.
- [ ] Checked behavior when the app is backgrounded or inactive.
- [ ] Checked relevant Android version differences.

## 10. Documentation and examples

---

- [ ] Documents parameters, defaults, and return behavior.
- [ ] Notes Android requirements and platform limitations.
- [ ] Explains repeated-call and invalid-input behavior.
- [ ] Notes when a toast is unsuitable for important or persistent information.
- [ ] Includes concise usage guidance.

## 11. Code review checklist

---

- [ ] Accessibility and Android behavior have been considered.

## 12. Definition of done

---

- [ ] Android behavior has been verified.
