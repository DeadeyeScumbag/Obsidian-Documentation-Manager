### Required setup

---

- **Android permissions:** [Manifest declarations or other setup required]
- **Platform/version requirements:** [Minimum Android version, API-level behavior, or library requirements]
- **Related permissions:** [Any permissions that must be requested together, if applicable]

## Interaction contract

---

- **Already granted:** [What the function returns or does]
- **Not yet granted:** [How the permission request is initiated]
- **Denied:** [What the caller receives and what can happen next]
- **Permanently denied / blocked:** [How this is identified and what guidance the caller should provide]
- **Dismissal / cancellation:** [What happens if the request is dismissed or interrupted]
- **Restricted or unavailable:** [Behavior when the permission cannot be requested]
- **Repeated calls:** [Behavior for concurrent or repeated requests]
- **Failure behavior:** [Errors or recoverable outcomes and how callers should handle them]
- **State ownership:** [Whether the function only reports permission state or also manages related app state]

## Permission states

---

Document the function’s behavior for each relevant state:

- [ ] Granted
- [ ] Not requested
- [ ] Denied, requestable
- [ ] Denied, rationale should be shown
- [ ] Permanently denied / blocked
- [ ] Restricted or unavailable on this device or Android version
- [ ] Request in progress
- [ ] Request interrupted or activity unavailable
- [ ] Permission state changed in Android settings

## Usage guidance

---

- [When and where to call the function]
- [How to explain the permission before requesting it, if appropriate]
- [What to do when access is denied or blocked]
- [Whether the app should re-check permission after returning from system settings]

# To Do

---

## 1. Requirements and scope

---

- [ ] Solves a clearly defined user or product need.
- [ ] Requests only the permission needed for the stated feature.
- [ ] Uses Android’s runtime permission flow where required.
- [ ] Does not request permission before the user reaches a relevant feature.
- [ ] Uses native platform behavior and established project patterns.
- [ ] Avoids unnecessary dependencies and abstractions.
- [ ] Distinguishes manifest declarations from runtime permissions and requests only when required by the Android version.
- [ ] Maps `PermissionsAndroid` results (`granted`, `denied`, and `never_ask_again`) without treating denial as a grant.
- [ ] Handles each result independently when requesting multiple permissions.
- [ ] Documents any unsupported-platform behavior and permissions that require a separate native flow.

## 2. API and types

---

- [ ] Function name and parameters clearly describe intent.
- [ ] Return type distinguishes granted, denied, blocked, and unavailable outcomes where needed.
- [ ] Callback or promise behavior is documented.
- [ ] Errors and rejected promises have defined behavior.
- [ ] Public types are exported where consumers need them.
- [ ] Types make invalid or ambiguous usage difficult.
- [ ] No unnecessary `any`; native or external values are validated at the boundary.
- [ ] Internal implementation details are not exposed as public API.

## 3. Permission behavior

---

- [ ] Handles an already-granted permission.
- [ ] Handles a first-time request.
- [ ] Handles denial and rationale behavior.
- [ ] Handles repeated denial and permanently blocked requests.
- [ ] Handles permission changes made in Android settings.
- [ ] Handles unsupported or restricted permissions.
- [ ] Prevents duplicate or overlapping prompts where necessary.
- [ ] Does not treat a dismissed or interrupted prompt as granted.
- [ ] Documents behavior differences across supported Android versions.

## 4. Android configuration and implementation

---

- [ ] Required permissions are declared correctly in the Android manifest.
- [ ] Manifest declarations match the feature and supported Android versions.
- [ ] Handles relevant API-level changes and permission groups.
- [ ] Uses the project’s established permission library or native bridge.
- [ ] Handles activity lifecycle changes while a prompt is open.
- [ ] Cleans up listeners, subscriptions, and asynchronous work.
- [ ] Avoids stale async results and unsafe updates after unmount.
- [ ] Avoids mutating shared state.
- [ ] Isolates platform-specific code clearly.
- [ ] Handles unavailable activity or application context safely.

## 5. Accessibility and user guidance

---

- [ ] The feature explains why access is needed before the system prompt when appropriate.
- [ ] Denial and blocked states provide clear, accessible next steps.
- [ ] Settings guidance accurately describes how to restore access.
- [ ] Permission state is not communicated by color alone.
- [ ] User-facing text is localized.
- [ ] Permission prompts are not repeatedly triggered without user intent.

## 6. Error handling and resilience

---

- [ ] Handles missing, malformed, or unexpected native results.
- [ ] Provides a clear result for recoverable failures.
- [ ] Does not silently swallow errors that callers need to handle.
- [ ] Logs useful diagnostics without exposing sensitive data.
- [ ] Behaves sensibly when the app is backgrounded or the request is interrupted.
- [ ] Does not assume that a granted permission guarantees the requested resource is available.

## 7. Testing

---

### Unit / function tests

---

- [ ] Tests the already-granted path.
- [ ] Tests first request, denial, and blocked outcomes.
- [ ] Tests unavailable and error outcomes.
- [ ] Tests repeated and concurrent calls.
- [ ] Tests return values and error behavior.
- [ ] Mocks the native permission boundary.
- [ ] Avoids testing internal implementation details.

### Android integration checks

---

- [ ] Verified on the minimum supported Android version.
- [ ] Verified on a recent Android version.
- [ ] Checked manifest configuration in the built app.
- [ ] Checked grant, denial, repeated denial, and settings changes.
- [ ] Checked behavior after backgrounding and returning to the app.
- [ ] Checked behavior on a device or emulator where the permission is unavailable.

## 8. Documentation and examples

---

- [ ] Documents the permission’s purpose and required setup.
- [ ] Documents parameters, return values, and possible errors.
- [ ] Explains denial, blocked, and unavailable outcomes.
- [ ] Notes Android version differences and limitations.
- [ ] Documents caller responsibilities, including rationale and settings guidance.
- [ ] Includes tests or usage guidance appropriate to the project.

## 9. Code review checklist

---

- [ ] API is understandable and appropriately small.
- [ ] Permission scope and manifest declarations are justified.
- [ ] Naming and file organization follow project conventions.
- [ ] No dead code, debug logging, or unrelated changes.
- [ ] Tests cover user-visible outcomes and important edge cases.
- [ ] Android lifecycle and version-specific behavior have been considered.
- [ ] Type checking, linting, and relevant tests pass.

## 10. Definition of done

---

- [ ] Requirements, permission states, and edge cases are documented.
- [ ] Implementation is complete and reviewed.
- [ ] Tests pass for supported Android configurations.
- [ ] Manifest and platform setup are correct.
- [ ] User-facing rationale and recovery guidance are in place where needed.
- [ ] Documentation is current.
- [ ] Changes are compatible with the project’s release process.
