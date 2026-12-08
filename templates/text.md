## Text behavior

---

- **Content:** [Accepted content, including whether nested text or inline elements are supported]
- **Formatting:** [How font, color, alignment, decoration, and other text styles are applied]
- **Wrapping and truncation:** [Line wrapping, maximum lines, ellipsis, and overflow behavior]
- **Selection:** [Whether text can be selected or copied]
- **Interaction:** [Whether the text is interactive, and how links or press actions behave]
- **Localization:** [Expected handling of translated and right-to-left text]

## Accessibility

---

- **Accessible content:** [What assistive technology reads]
- **Role:** [Text, link, or other appropriate role]
- **Label and hint:** [Accessible label or hint, if needed]
- **Dynamic content:** [How updates are announced, if applicable]

# To Do

---

## 1. Overview

---

- [ ] Solves a clearly defined user or product need.
- [ ] Has a focused responsibility; unrelated behavior lives elsewhere.
- [ ] Fits the app’s design system and established component patterns.
- [ ] Uses native platform behavior where appropriate.
- [ ] Avoids unnecessary dependencies and abstractions.
- [ ] Documents text content, nested text, and formatting or emphasis where used.
- [ ] Checks font scaling, wrapping, `numberOfLines`, and truncation for supported layouts.
- [ ] Documents selectable or pressable text behavior only when enabled.
- [ ] Preserves meaningful reading order and accessible labels.

## 2. API and types

---

- [ ] Props are named consistently and describe intent.
- [ ] Required, optional, and mutually exclusive props are clear.
- [ ] Defaults are intentional and documented.
- [ ] Callback types and event payloads are defined.
- [ ] Public types are exported where consumers need them.
- [ ] Types reject invalid combinations where practical.
- [ ] No unnecessary `any`; external data is validated at the boundary.
- [ ] Avoids exposing internal implementation details as public props.
- [ ] Supported children and nested text composition are documented.

## 3. Behavior and states

---

Document expected behavior for every relevant state:

- [ ] Default
- [ ] Pressed / focused, if interactive
- [ ] Disabled, if interactive
- [ ] Loading, if applicable
- [ ] Selected / active, if applicable
- [ ] Empty or missing content
- [ ] Error, if applicable
- [ ] Long content and line wrapping
- [ ] Truncation and ellipsis
- [ ] Repeated interaction, if interactive
- [ ] Font scaling and accessibility text sizes
- [ ] Platform-specific differences

## 4. Implementation

---

- [ ] Uses appropriate React Native text primitives.
- [ ] Separates rendering, business logic, and data access where useful.
- [ ] Keeps state local unless it must be shared or controlled.
- [ ] Cleans up subscriptions, timers, listeners, and async work.
- [ ] Handles stale async results and unmounts safely.
- [ ] Avoids mutating props, state, or shared data.
- [ ] Uses memoization only when profiling or component behavior justifies it.
- [ ] Avoids platform-specific code unless needed; isolates it clearly when used.
- [ ] Supports nested text and inline styling only as documented.
- [ ] Avoids unnecessary layout measurement or render-time text processing.

## 5. Accessibility

---

- [ ] Exposes an appropriate accessibility role.
- [ ] Provides a clear, localized accessible label when needed.
- [ ] Provides a useful hint for non-obvious interactive behavior.
- [ ] Disabled or selected state is announced where relevant.
- [ ] Interactive text has a usable touch target or an accessible alternative.
- [ ] Screen-reader focus and reading order make sense.
- [ ] Decorative text is hidden from assistive technology when appropriate.
- [ ] Color is not the only way meaning or state is communicated.
- [ ] Supports system font scaling without clipping or overlap.
- [ ] Tested manually with VoiceOver on iOS and TalkBack on Android.

## 6. Visual design and theming

---

- [ ] Uses design tokens for color, typography, spacing, and decoration.
- [ ] Supports light/dark themes and other app themes where required.
- [ ] Handles localization and right-to-left layouts.
- [ ] Avoids hard-coded dimensions unless they are part of the design spec.
- [ ] Has clear pressed, focused, disabled, and link states where relevant.
- [ ] Behaves correctly on small screens and with larger text settings.
- [ ] Uses platform-specific visual differences intentionally.
- [ ] Maintains readable contrast across supported themes and states.

## 7. Performance

---

- [ ] Avoids expensive work during render.
- [ ] Avoids unnecessary state updates and re-renders.
- [ ] Avoids creating avoidable inline objects or callbacks in hot paths.
- [ ] Handles long or frequently updated text without unnecessary processing.
- [ ] Performance was checked in a release build on representative devices.
- [ ] Any optimization is based on evidence, not assumption.

## 8. Error handling and resilience

---

- [ ] Handles missing, malformed, or delayed text content.
- [ ] Provides sensible behavior for unsupported content or formatting.
- [ ] Logs useful diagnostic information without leaking sensitive data.
- [ ] Does not silently swallow errors that need to be handled.

## 9. Testing

---

### Unit / component tests

---

- [ ] Renders the expected content and default styles.
- [ ] Tests nested text and inline formatting where supported.
- [ ] Covers wrapping, truncation, and long-content behavior.
- [ ] Covers interactive outcomes and callback invocation, if applicable.
- [ ] Covers accessibility labels, roles, and state.
- [ ] Uses user-facing queries where possible.
- [ ] Avoids testing internal state or implementation details.
- [ ] Mocks external dependencies at a clear boundary.

### Platform / integration checks

---

- [ ] Verified on iOS.
- [ ] Verified on Android.
- [ ] Checked font scaling and larger accessibility text sizes.
- [ ] Checked screen-reader behavior on both platforms.
- [ ] Checked localization and right-to-left layout where supported.
- [ ] Checked release-build behavior where performance matters.

## 10. Documentation

---

- [ ] Documents props, defaults, and supported text styles.
- [ ] Documents nested text and inline content rules.
- [ ] Documents wrapping, truncation, and selection behavior.
- [ ] Documents interaction and accessibility expectations for consumers.
- [ ] Documents required setup, dependencies, and platform limitations.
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

- [ ] Requirements and edge cases are documented.
- [ ] Implementation is complete and reviewed.
- [ ] Tests pass on the project’s supported platforms.
- [ ] Accessibility checks are complete.
- [ ] Documentation is current.
- [ ] Performance is acceptable for the intended use.
- [ ] Changes are compatible with the project’s release process.
