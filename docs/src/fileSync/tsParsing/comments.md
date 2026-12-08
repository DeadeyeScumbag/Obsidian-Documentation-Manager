---
fileName: "[comments.ts](vscode:/storage/Projects/Obsidian Documentation
  Manager/src/fileSync/tsParsing/comments.ts)"
componentType: generic
Author:
  - deadman
Status: alpha
Platforms: Both
lastReviewed: 2026-12-04
reviewedBy: ""
whereUsed:
  - "[docSync](src/commands/docSync.md)"
  - "[crud](src/fileSync/fileSystem/crud.md)"
  - "[files](src/fileSync/tsParsing/files.md)"
  - "[functions](src/fileSync/tsParsing/functions.md)"
  - "[types](src/fileSync/tsParsing/types.md)"
---
# extractJsDocDescription
---
<!-- id:functionDescription -->

<!-- /id:functionDescription -->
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
<!-- id:propsTable.signature -->
<tr>
<!-- id:propsTable.signature.name -->
<td style="vertical-align: middle;"><code>signature</code></td>
<!-- /id:propsTable.signature.name -->
<!-- id:propsTable.signature.type -->
<td style="vertical-align: middle; text-align: center;"><code>PropertySignature | undefined</code></td>
<!-- /id:propsTable.signature.type -->
<!-- id:propsTable.signature.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.signature.req -->
<!-- id:propsTable.signature.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.signature.default -->
<!-- id:propsTable.signature.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.signature.desciption -->
</tr>
<!-- /id:propsTable.signature -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: string
<!-- /id:returns -->
<!-- id:example -->
### Usage example

```ts
extractJsDocDescription(signature);
```
<!-- /id:example -->


# extractParamJsDoc
---
<!-- id:functionDescription -->

<!-- /id:functionDescription -->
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
<!-- id:propsTable.param -->
<tr>
<!-- id:propsTable.param.name -->
<td style="vertical-align: middle;"><code>param</code></td>
<!-- /id:propsTable.param.name -->
<!-- id:propsTable.param.type -->
<td style="vertical-align: middle; text-align: center;"><code>ParameterDeclaration</code></td>
<!-- /id:propsTable.param.type -->
<!-- id:propsTable.param.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.param.req -->
<!-- id:propsTable.param.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.param.default -->
<!-- id:propsTable.param.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.param.desciption -->
</tr>
<!-- /id:propsTable.param -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: string
<!-- /id:returns -->
<!-- id:example -->
### Usage example

```ts
extractParamJsDoc(param);
```
<!-- /id:example -->


# extractPropDefinition
---
<!-- id:functionDescription -->

<!-- /id:functionDescription -->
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
<!-- id:propsTable.property -->
<tr>
<!-- id:propsTable.property.name -->
<td style="vertical-align: middle;"><code>property</code></td>
<!-- /id:propsTable.property.name -->
<!-- id:propsTable.property.type -->
<td style="vertical-align: middle; text-align: center;"><code>TsSymbol</code></td>
<!-- /id:propsTable.property.type -->
<!-- id:propsTable.property.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.property.req -->
<!-- id:propsTable.property.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.property.default -->
<!-- id:propsTable.property.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.property.desciption -->
</tr>
<!-- /id:propsTable.property -->
<!-- id:propsTable.fallbackNode -->
<tr>
<!-- id:propsTable.fallbackNode.name -->
<td style="vertical-align: middle;"><code>fallbackNode</code></td>
<!-- /id:propsTable.fallbackNode.name -->
<!-- id:propsTable.fallbackNode.type -->
<td style="vertical-align: middle; text-align: center;"><code>Node<ts.Node></code></td>
<!-- /id:propsTable.fallbackNode.type -->
<!-- id:propsTable.fallbackNode.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.fallbackNode.req -->
<!-- id:propsTable.fallbackNode.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.fallbackNode.default -->
<!-- id:propsTable.fallbackNode.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.fallbackNode.desciption -->
</tr>
<!-- /id:propsTable.fallbackNode -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: PropDefinition
<!-- /id:returns -->
<!-- id:example -->
### Usage example

```ts
extractPropDefinition(property, fallbackNode);
```
<!-- /id:example -->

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
