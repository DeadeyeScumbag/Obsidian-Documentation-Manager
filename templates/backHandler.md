## Signature

---

- **Parameters:** {{parameters}}
- **Return value:** {{returnValue}}
- **Side effects:** {{sideEffects}}

## Behavior contract

---

- **Trigger:** [When the handler is invoked]
- **Handled behavior:** [What happens when the event is handled]
- **Unrecognized behavior:** [What happens when the event is not handled]
- **Priority / registration:** [How handler ordering or registration is managed]
- **Cleanup:** [How and when the handler is removed]
- **State ownership:** [Internal, controlled by the caller, or both]

## Platform behavior

---

- **Android:** [Expected behavior and platform-specific notes]
- **iOS:** [Expected behavior and platform-specific notes]
- **Other:** [Expected behavior on other supported platforms]

# To Do

---

## 1. Purpose and scope

---

- [ ] Solves a clearly defined user or product need.
- [ ] Has a focused responsibility; unrelated behavior lives elsewhere.
- [ ] Uses the appropriate React Native back-handling API for the supported version.
- [ ] Documents which navigation or application contexts it applies to.
- [ ] Accounts for Android listeners being called in reverse registration order; returning `true` stops propagation.
- [ ] Returns `false` or no handled result when earlier handlers or the system should handle the event.
- [ ] Removes the subscription when inactive and avoids assuming `BackHandler` events fire while a native `Modal` is open.
- [ ] Documents that Android hardware-back behavior is not an iOS navigation implementation.

## 2. API and types

---

- [ ] Parameters are named consistently and describe intent.
- [ ] Callback and return types are explicit.
- [ ] Return values clearly indicate whether the event was handled.
- [ ] Required, optional, and mutually exclusive arguments are clear.
- [ ] Public types are exported where consumers need them.
- [ ] Types reject invalid combinations where practical.
- [ ] No unnecessary `any`; external data is validated at the boundary.

## 3. Behavior and states

---

Document expected behavior for every relevant state:

- [ ] Handler registered
- [ ] Handler not registered
- [ ] Event handled
- [ ] Event not handled
- [ ] Multiple handlers or nested navigation contexts
- [ ] Repeated back presses
- [ ] App in background or transitioning between screens
- [ ] Missing, stale, or unavailable state
- [ ] Platform-specific differences

## 4. Registration and cleanup

---

- [ ] Registration occurs at the intended lifecycle point.
- [ ] The handler is removed when its owner is no longer active.
- [ ] Re-registration does not create duplicate listeners.
- [ ] Dependencies and captured values remain current.
- [ ] Subscriptions and asynchronous work are cleaned up safely.
- [ ] Cleanup is safe to call more than once where applicable.

## 5. Implementation

---

- [ ] Uses the current, supported React Native APIs.
- [ ] Keeps state local unless it must be shared or controlled.
- [ ] Avoids mutating arguments, state, or shared data.
- [ ] Avoids stale closures and unsafe asynchronous updates.
- [ ] Handles rapid or repeated events without duplicate actions.
- [ ] Uses platform-specific code only when needed and isolates it clearly.
- [ ] Avoids unnecessary dependencies and abstractions.

## 6. Accessibility and user experience

---

- [ ] Back behavior is predictable and consistent with platform conventions.
- [ ] The handler does not prevent expected accessibility or navigation behavior.
- [ ] Any confirmation or dismissal flow is accessible.
- [ ] Focus and screen-reader behavior remain sensible after navigation.
- [ ] Destructive or data-losing actions provide appropriate confirmation.

## 7. Error handling and resilience

---

- [ ] Handles missing, malformed, or delayed state safely.
- [ ] Defines behavior when navigation or required context is unavailable.
- [ ] Prevents duplicate submissions or actions where needed.
- [ ] Does not silently swallow errors that need to be handled.
- [ ] Logs useful diagnostics without exposing sensitive data.

## 8. Testing

---

### Unit / function tests

---

- [ ] Tests the handled and unhandled return paths.
- [ ] Tests callback invocation and relevant arguments.
- [ ] Covers registration, removal, and repeated registration.
- [ ] Covers repeated events and relevant edge states.
- [ ] Tests behavior with missing or changing state.
- [ ] Avoids testing implementation details unnecessarily.

### Platform / integration checks

---

- [ ] Verified on iOS.
- [ ] Verified on Android.
- [ ] Checked interaction with navigation and nested handlers.
- [ ] Checked app backgrounding and foregrounding where relevant.
- [ ] Checked behavior on supported React Native versions.

## 9. Documentation and maintenance

---

- [ ] Describes when the function should and should not be used.
- [ ] Documents parameters, return values, side effects, and cleanup.
- [ ] Notes platform limitations and required setup.
- [ ] Includes migration notes if the API changes.
- [ ] Documentation matches the implementation.

## 10. Code review checklist

---

- [ ] API is understandable and appropriately small.
- [ ] Naming and file organization follow project conventions.
- [ ] No dead code, debug logging, or unrelated changes.
- [ ] Tests cover important behavior, not just implementation.
- [ ] Lifecycle, cleanup, and platform behavior have been considered.
- [ ] Type checking, linting, and relevant tests pass.

## 11. Definition of done

---

- [ ] Requirements and edge cases are documented.
- [ ] Implementation is complete and reviewed.
- [ ] Tests pass on supported platforms.
- [ ] Registration and cleanup behavior are verified.
- [ ] Documentation is current.
- [ ] Changes are compatible with the project’s release process.
