---
fileName: "[PropertiesForm.tsx](vscode:/storage/Projects/Obsidian Documentation
  Manager/src/views/components/forms/PropertiesForm.tsx)"
componentType: generic
Status: alpha
Platforms: Both
lastReviewed: 2026-12-06
reviewedBy: ""
Author:
  - deadman
whereUsed:
  - "[review-date-field.test](tests/review-date-field.test.md)"
  - "[typed-property-editor.test](tests/typed-property-editor.test.md)"
  - "[ActivityPanel](src/views/components/ActivityPanel.md)"
---
# Documentation
---
## Description
---
<!-- id:description -->

<!-- /id:description -->
## Props
---
<!-- id:extends -->

<!-- /id:extends -->
<!-- id:propsTable -->
<table>
<!-- id:propsTable.header -->
<tr>
<!-- id:propsTable.header.name -->
<th style="vertical-align: middle;">Name</th>
<!-- /id:propsTable.header.name -->
<!-- id:propsTable.header.type -->
<th style="vertical-align: middle; text-align: center;">Type</th>
<!-- /id:propsTable.header.type -->
<!-- id:propsTable.header.required -->
<th style="vertical-align: middle; text-align: center;">Required</th>
<!-- /id:propsTable.header.required -->
<!-- id:propsTable.header.default -->
<th style="vertical-align: middle; text-align: center;">Default</th>
<!-- /id:propsTable.header.default -->
<!-- id:propsTable.header.description -->
<th style="vertical-align: middle;">Description</th>
<!-- /id:propsTable.header.description -->
</tr>
<!-- /id:propsTable.header -->
<!-- id:propsTable.properties -->
<tr>
<!-- id:propsTable.properties.name -->
<td style="vertical-align: middle;"><code>properties</code></td>
<!-- /id:propsTable.properties.name -->
<!-- id:propsTable.properties.type -->
<td style="vertical-align: middle; text-align: center;"><code>PanelProperty[]</code></td>
<!-- /id:propsTable.properties.type -->
<!-- id:propsTable.properties.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.properties.req -->
<!-- id:propsTable.properties.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.properties.default -->
<!-- id:propsTable.properties.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.properties.desciption -->
</tr>
<!-- /id:propsTable.properties -->
<!-- id:propsTable.documentKey -->
<tr>
<!-- id:propsTable.documentKey.name -->
<td style="vertical-align: middle;"><code>documentKey</code></td>
<!-- /id:propsTable.documentKey.name -->
<!-- id:propsTable.documentKey.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.documentKey.type -->
<!-- id:propsTable.documentKey.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.documentKey.req -->
<!-- id:propsTable.documentKey.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.documentKey.default -->
<!-- id:propsTable.documentKey.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.documentKey.desciption -->
</tr>
<!-- /id:propsTable.documentKey -->
<!-- id:propsTable.currentUser -->
<tr>
<!-- id:propsTable.currentUser.name -->
<td style="vertical-align: middle;"><code>currentUser</code></td>
<!-- /id:propsTable.currentUser.name -->
<!-- id:propsTable.currentUser.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.currentUser.type -->
<!-- id:propsTable.currentUser.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.currentUser.req -->
<!-- id:propsTable.currentUser.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.currentUser.default -->
<!-- id:propsTable.currentUser.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.currentUser.desciption -->
</tr>
<!-- /id:propsTable.currentUser -->
<!-- id:propsTable.values -->
<tr>
<!-- id:propsTable.values.name -->
<td style="vertical-align: middle;"><code>values</code></td>
<!-- /id:propsTable.values.name -->
<!-- id:propsTable.values.type -->
<td style="vertical-align: middle; text-align: center;"><code>Record<string, DocPropertyValue></code></td>
<!-- /id:propsTable.values.type -->
<!-- id:propsTable.values.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.values.req -->
<!-- id:propsTable.values.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.values.default -->
<!-- id:propsTable.values.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.values.desciption -->
</tr>
<!-- /id:propsTable.values -->
<!-- id:propsTable.formRef -->
<tr>
<!-- id:propsTable.formRef.name -->
<td style="vertical-align: middle;"><code>formRef</code></td>
<!-- /id:propsTable.formRef.name -->
<!-- id:propsTable.formRef.type -->
<td style="vertical-align: middle; text-align: center;"><code>RefObject<HTMLFormElement | null></code></td>
<!-- /id:propsTable.formRef.type -->
<!-- id:propsTable.formRef.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.formRef.req -->
<!-- id:propsTable.formRef.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.formRef.default -->
<!-- id:propsTable.formRef.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.formRef.desciption -->
</tr>
<!-- /id:propsTable.formRef -->
<!-- id:propsTable.onChange -->
<tr>
<!-- id:propsTable.onChange.name -->
<td style="vertical-align: middle;"><code>onChange</code></td>
<!-- /id:propsTable.onChange.name -->
<!-- id:propsTable.onChange.type -->
<td style="vertical-align: middle; text-align: center;"><code>(key: string, value: DocPropertyValue) => void</code></td>
<!-- /id:propsTable.onChange.type -->
<!-- id:propsTable.onChange.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.onChange.req -->
<!-- id:propsTable.onChange.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.onChange.default -->
<!-- id:propsTable.onChange.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.onChange.desciption -->
</tr>
<!-- /id:propsTable.onChange -->
<!-- id:propsTable.onTextFocus -->
<tr>
<!-- id:propsTable.onTextFocus.name -->
<td style="vertical-align: middle;"><code>onTextFocus</code></td>
<!-- /id:propsTable.onTextFocus.name -->
<!-- id:propsTable.onTextFocus.type -->
<td style="vertical-align: middle; text-align: center;"><code>() => void</code></td>
<!-- /id:propsTable.onTextFocus.type -->
<!-- id:propsTable.onTextFocus.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.onTextFocus.req -->
<!-- id:propsTable.onTextFocus.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.onTextFocus.default -->
<!-- id:propsTable.onTextFocus.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.onTextFocus.desciption -->
</tr>
<!-- /id:propsTable.onTextFocus -->
<!-- id:propsTable.onTextBlur -->
<tr>
<!-- id:propsTable.onTextBlur.name -->
<td style="vertical-align: middle;"><code>onTextBlur</code></td>
<!-- /id:propsTable.onTextBlur.name -->
<!-- id:propsTable.onTextBlur.type -->
<td style="vertical-align: middle; text-align: center;"><code>(nextTextInput: boolean) => void</code></td>
<!-- /id:propsTable.onTextBlur.type -->
<!-- id:propsTable.onTextBlur.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.onTextBlur.req -->
<!-- id:propsTable.onTextBlur.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.onTextBlur.default -->
<!-- id:propsTable.onTextBlur.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.onTextBlur.desciption -->
</tr>
<!-- /id:propsTable.onTextBlur -->
<!-- id:propsTable.onSubmit -->
<tr>
<!-- id:propsTable.onSubmit.name -->
<td style="vertical-align: middle;"><code>onSubmit</code></td>
<!-- /id:propsTable.onSubmit.name -->
<!-- id:propsTable.onSubmit.type -->
<td style="vertical-align: middle; text-align: center;"><code>(event: FormEvent<HTMLFormElement>) => void</code></td>
<!-- /id:propsTable.onSubmit.type -->
<!-- id:propsTable.onSubmit.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.onSubmit.req -->
<!-- id:propsTable.onSubmit.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.onSubmit.default -->
<!-- id:propsTable.onSubmit.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.onSubmit.desciption -->
</tr>
<!-- /id:propsTable.onSubmit -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: React.JSX.Element
<!-- /id:returns -->

## Notes
---
<!-- id:notes -->

<!-- /id:notes -->
## Bugs
---
<!-- id:bugs -->

<!-- /id:bugs -->
<!-- component-type:generic -->

<!-- DOC-BODY -->
## Interaction contract

---

- **Primary action:** [What happens]
- **Secondary action:** [What happens, if applicable]
- **Dismissal / cancellation:** [What happens, if applicable]
- **Failure behavior:** [What the user sees and can do]
- **State ownership:** [Internal, controlled by parent, or both]

## Example

---

```tsx
<{{componentName}}
    {{propName}}={{default}}
/>
```

# To Do

---

## 1. Overview

---

- [ ] Solves a clearly defined user or product need.
- [ ] Has a focused responsibility; unrelated behavior lives elsewhere.
- [ ] Fits the app’s design system and established component patterns.
- [ ] Uses native platform behavior where appropriate.
- [ ] Avoids unnecessary dependencies and abstractions.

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

## 3. Behavior and states

---

Document expected behavior for every relevant state:

- [ ] Default
- [ ] Pressed / focused
- [ ] Disabled
- [ ] Loading
- [ ] Selected / active
- [ ] Empty
- [ ] Error
- [ ] Long or missing content
- [ ] Repeated interaction
- [ ] Platform-specific differences

## 4. Implementation

---

- [ ] Uses appropriate React Native primitives.
- [ ] Separates rendering, business logic, and data access where useful.
- [ ] Keeps state local unless it must be shared or controlled.
- [ ] Uses stable keys for rendered collections.
- [ ] Cleans up subscriptions, timers, listeners, and async work.
- [ ] Handles stale async results and unmounts safely.
- [ ] Avoids mutating props, state, or shared data.
- [ ] Uses memoization only when profiling or component behavior justifies it.
- [ ] Avoids platform-specific code unless needed; isolates it clearly when used.
- [ ] Handles safe areas, keyboard behavior, and system insets when relevant.

## 5. Accessibility

---

- [ ] Interactive elements expose an appropriate accessibility role.
- [ ] Controls have clear, localized labels.
- [ ] Hints explain non-obvious outcomes when useful.
- [ ] Disabled, selected, expanded, checked, or busy state is announced where relevant.
- [ ] Touch targets are comfortably usable.
- [ ] Screen-reader focus and reading order make sense.
- [ ] Decorative content is hidden from assistive technology.
- [ ] Color is not the only way meaning or state is communicated.
- [ ] Text supports system font scaling without clipping or overlap.
- [ ] Tested manually with VoiceOver on iOS and TalkBack on Android.

## 6. Visual design and theming

---

- [ ] Uses design tokens for color, spacing, typography, radius, and elevation.
- [ ] Supports light/dark themes and other app themes where required.
- [ ] Handles long text, localization, and right-to-left layouts.
- [ ] Avoids hard-coded dimensions unless they are part of the design spec.
- [ ] Has clear pressed, focused, disabled, loading, and error visuals.
- [ ] Behaves correctly on small screens and with larger text settings.
- [ ] Uses platform-specific visual differences intentionally.

## 7. Performance

---

- [ ] Avoids expensive work during render.
- [ ] Avoids unnecessary state updates and re-renders.
- [ ] Handles large collections with an appropriate virtualized list.
- [ ] Avoids creating avoidable inline objects or callbacks in hot paths.
- [ ] Animations use an appropriate animation approach and remain responsive.
- [ ] Images and other large resources are sized and loaded appropriately.
- [ ] Performance was checked in a release build on representative devices.
- [ ] Any optimization is based on evidence, not assumption.

## 8. Error handling and resilience

---

- [ ] Handles missing, malformed, or delayed data.
- [ ] Provides useful feedback for recoverable errors.
- [ ] Prevents duplicate submissions or actions where needed.
- [ ] Has sensible behavior when permissions or network access are unavailable.
- [ ] Logs useful diagnostic information without leaking sensitive data.
- [ ] Does not silently swallow errors that need to be handled.

## 9. Testing

---

### Unit / component tests

---

- [ ] Renders the expected content and default state.
- [ ] Tests user-visible interactions and outcomes.
- [ ] Covers disabled, loading, error, and edge states.
- [ ] Covers callback invocation and relevant payloads.
- [ ] Covers accessibility labels, roles, and state.
- [ ] Uses user-facing queries where possible.
- [ ] Avoids testing internal state or implementation details.
- [ ] Mocks external dependencies at a clear boundary.

### Platform / integration checks

---

- [ ] Verified on iOS.
- [ ] Verified on Android.
- [ ] Checked keyboard, navigation, and native integrations where relevant.
- [ ] Checked screen-reader behavior on both platforms.
- [ ] Checked at least one small and one large screen size.
- [ ] Checked release-build behavior where performance matters.

## 10. Documentation and examples

---

- [ ] Includes a concise usage example.
- [ ] Documents required setup, dependencies, and platform limitations.
- [ ] Documents props, defaults, callbacks, and state behavior.
- [ ] Shows important variants and states.
- [ ] Notes accessibility expectations for consumers.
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
- [ ] Documentation and examples are current.
- [ ] Performance is acceptable for the intended use.
- [ ] Changes are compatible with the project’s release process.
