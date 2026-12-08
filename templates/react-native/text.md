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

- [ ] Documents text content, nested text, and formatting or emphasis where used.
- [ ] Checks font scaling, wrapping, `numberOfLines`, and truncation for supported layouts.
- [ ] Documents selectable or pressable text behavior only when enabled.
- [ ] Preserves meaningful reading order and accessible labels.

## 2. API and types

---

- [ ] Interaction callbacks are documented only for interactive text; static text needs no event contract.
- [ ] Supported children and nested text composition are documented.

## 3. Behavior and states

---

Document expected behavior for every relevant state:

- [ ] Empty or missing content
- [ ] Long content and line wrapping
- [ ] Truncation and ellipsis
- [ ] Repeated interaction, if interactive
- [ ] Font scaling and accessibility text sizes

## 4. Implementation

---

- [ ] Uses appropriate React Native text primitives.
- [ ] Supports nested text and inline styling only as documented.
- [ ] Avoids unnecessary layout measurement or render-time text processing.

## 5. Accessibility

---

- [ ] Provides a clear, localized accessible label when needed.
- [ ] Provides a useful hint for non-obvious interactive behavior.
- [ ] Disabled or selected state is announced where relevant.
- [ ] Interactive text has a usable touch target or an accessible alternative.

## 6. Visual design and theming

---

- [ ] Uses design tokens for color, typography, spacing, and decoration.
- [ ] Handles localization and right-to-left layouts.
- [ ] Has clear pressed, focused, disabled, and link states where relevant.
- [ ] Maintains readable contrast across supported themes and states.

## 7. Performance

---

- [ ] Handles long or frequently updated text without unnecessary processing.

## 8. Error handling and resilience

---

- [ ] Provides sensible behavior for unsupported content or formatting.

## 9. Testing

---

### Unit / component tests

---

- [ ] Renders the expected content and default styles.
- [ ] Tests rendered content and nested text; truncation and font scaling are verified on supported devices.
- [ ] Covers wrapping, truncation, and long-content behavior.
- [ ] Covers interactive outcomes and callback invocation, if applicable.

### Platform / integration checks

---

- [ ] Checked font scaling and larger accessibility text sizes.
- [ ] Checked localization and right-to-left layout where supported.

## 10. Documentation

---

- [ ] Documents props, defaults, and supported text styles.
- [ ] Documents nested text and inline content rules.
- [ ] Documents wrapping, truncation, and selection behavior.
- [ ] Documents interaction and accessibility expectations for consumers.

