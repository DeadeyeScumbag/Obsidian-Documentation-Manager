---
fileName: "[docProperties.ts](vscode:/storage/Projects/Obsidian Documentation
  Manager/src/config/docProperties.ts)"
componentType: generic
Status: alpha
Platforms: Both
lastReviewed: 2026-12-06
reviewedBy: ""
Author:
  - deadman
whereUsed:
  - "[doc-props-config.test](tests/doc-props-config.test.md)"
  - "[setting-editor-interaction.test](tests/setting-editor-interaction.test.md)"
  - "[typed-doc-properties.test](tests/typed-doc-properties.test.md)"
  - "[typed-property-editor.test](tests/typed-property-editor.test.md)"
  - "[propsEditor](src/commands/propsEditor.md)"
  - "[config](src/config/config.md)"
  - "[constants](src/config/constants.md)"
  - "[docPropsMigration](src/config/docPropsMigration.md)"
  - "[documentationPanel](src/views/documentationPanel.md)"
  - "[documentationPanelApp](src/views/documentationPanelApp.md)"
  - "[ActivityPanel](src/views/components/ActivityPanel.md)"
  - "[docProps](src/fileSync/markdown/blocks/docProps.md)"
  - "[PropertyEditor](src/views/components/fields/PropertyEditor.md)"
  - "[DocPropsEditor](src/views/components/forms/DocPropsEditor.md)"
  - "[ListDefaultEditor](src/views/components/forms/ListDefaultEditor.md)"
  - "[PropertiesForm](src/views/components/forms/PropertiesForm.md)"
  - "[SettingEditor](src/views/components/forms/SettingEditor.md)"
  - "[TextListEditor](src/views/components/forms/TextListEditor.md)"
---
# isReservedDocPropertyName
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
<!-- id:propsTable.name -->
<tr>
<!-- id:propsTable.name.name -->
<td style="vertical-align: middle;"><code>name</code></td>
<!-- /id:propsTable.name.name -->
<!-- id:propsTable.name.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.name.type -->
<!-- id:propsTable.name.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.name.req -->
<!-- id:propsTable.name.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.name.default -->
<!-- id:propsTable.name.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.name.desciption -->
</tr>
<!-- /id:propsTable.name -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: boolean
<!-- /id:returns -->
<!-- id:example -->
### Usage example

```ts
isReservedDocPropertyName(name);
```
<!-- /id:example -->


# resolveDefaultComponentType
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
<!-- id:propsTable.componentKinds -->
<tr>
<!-- id:propsTable.componentKinds.name -->
<td style="vertical-align: middle;"><code>componentKinds</code></td>
<!-- /id:propsTable.componentKinds.name -->
<!-- id:propsTable.componentKinds.type -->
<td style="vertical-align: middle; text-align: center;"><code>Iterable<string></code></td>
<!-- /id:propsTable.componentKinds.type -->
<!-- id:propsTable.componentKinds.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.componentKinds.req -->
<!-- id:propsTable.componentKinds.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.componentKinds.default -->
<!-- id:propsTable.componentKinds.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.componentKinds.desciption -->
</tr>
<!-- /id:propsTable.componentKinds -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: string
<!-- /id:returns -->
<!-- id:example -->
### Usage example

```ts
resolveDefaultComponentType(componentKinds);
```
<!-- /id:example -->


# getDocPropertyOptions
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
<!-- id:propsTable.name -->
<tr>
<!-- id:propsTable.name.name -->
<td style="vertical-align: middle;"><code>name</code></td>
<!-- /id:propsTable.name.name -->
<!-- id:propsTable.name.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.name.type -->
<!-- id:propsTable.name.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.name.req -->
<!-- id:propsTable.name.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.name.default -->
<!-- id:propsTable.name.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.name.desciption -->
</tr>
<!-- /id:propsTable.name -->
<!-- id:propsTable.definitions -->
<tr>
<!-- id:propsTable.definitions.name -->
<td style="vertical-align: middle;"><code>definitions</code></td>
<!-- /id:propsTable.definitions.name -->
<!-- id:propsTable.definitions.type -->
<td style="vertical-align: middle; text-align: center;"><code>Record<string, DocPropertyDefinition></code></td>
<!-- /id:propsTable.definitions.type -->
<!-- id:propsTable.definitions.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.definitions.req -->
<!-- id:propsTable.definitions.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.definitions.default -->
<!-- id:propsTable.definitions.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.definitions.desciption -->
</tr>
<!-- /id:propsTable.definitions -->
<!-- id:propsTable.componentKinds -->
<tr>
<!-- id:propsTable.componentKinds.name -->
<td style="vertical-align: middle;"><code>componentKinds</code></td>
<!-- /id:propsTable.componentKinds.name -->
<!-- id:propsTable.componentKinds.type -->
<td style="vertical-align: middle; text-align: center;"><code>Iterable<string></code></td>
<!-- /id:propsTable.componentKinds.type -->
<!-- id:propsTable.componentKinds.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.componentKinds.req -->
<!-- id:propsTable.componentKinds.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.componentKinds.default -->
<!-- id:propsTable.componentKinds.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.componentKinds.desciption -->
</tr>
<!-- /id:propsTable.componentKinds -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: DocPropertyScalar[]
<!-- /id:returns -->
<!-- id:example -->
### Usage example

```ts
getDocPropertyOptions(name, definitions, componentKinds);
```
<!-- /id:example -->


# copyRenamedRootDefaults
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
<!-- id:propsTable.fields -->
<tr>
<!-- id:propsTable.fields.name -->
<td style="vertical-align: middle;"><code>fields</code></td>
<!-- /id:propsTable.fields.name -->
<!-- id:propsTable.fields.type -->
<td style="vertical-align: middle; text-align: center;"><code>Record<string, DocPropertyDefinition></code></td>
<!-- /id:propsTable.fields.type -->
<!-- id:propsTable.fields.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.fields.req -->
<!-- id:propsTable.fields.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.fields.default -->
<!-- id:propsTable.fields.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.fields.desciption -->
</tr>
<!-- /id:propsTable.fields -->
<!-- id:propsTable.oldRoots -->
<tr>
<!-- id:propsTable.oldRoots.name -->
<td style="vertical-align: middle;"><code>oldRoots</code></td>
<!-- /id:propsTable.oldRoots.name -->
<!-- id:propsTable.oldRoots.type -->
<td style="vertical-align: middle; text-align: center;"><code>string[]</code></td>
<!-- /id:propsTable.oldRoots.type -->
<!-- id:propsTable.oldRoots.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.oldRoots.req -->
<!-- id:propsTable.oldRoots.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.oldRoots.default -->
<!-- id:propsTable.oldRoots.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.oldRoots.desciption -->
</tr>
<!-- /id:propsTable.oldRoots -->
<!-- id:propsTable.newRoots -->
<tr>
<!-- id:propsTable.newRoots.name -->
<td style="vertical-align: middle;"><code>newRoots</code></td>
<!-- /id:propsTable.newRoots.name -->
<!-- id:propsTable.newRoots.type -->
<td style="vertical-align: middle; text-align: center;"><code>string[]</code></td>
<!-- /id:propsTable.newRoots.type -->
<!-- id:propsTable.newRoots.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.newRoots.req -->
<!-- id:propsTable.newRoots.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.newRoots.default -->
<!-- id:propsTable.newRoots.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.newRoots.desciption -->
</tr>
<!-- /id:propsTable.newRoots -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Record&lt;string, DocPropertyDefinition&gt; | undefined
<!-- /id:returns -->
<!-- id:example -->
### Usage example

```ts
copyRenamedRootDefaults(fields, oldRoots, newRoots);
```
<!-- /id:example -->


# isDocPropertyValue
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
<!-- id:propsTable.type -->
<tr>
<!-- id:propsTable.type.name -->
<td style="vertical-align: middle;"><code>type</code></td>
<!-- /id:propsTable.type.name -->
<!-- id:propsTable.type.type -->
<td style="vertical-align: middle; text-align: center;"><code>DocPropertyType</code></td>
<!-- /id:propsTable.type.type -->
<!-- id:propsTable.type.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.type.req -->
<!-- id:propsTable.type.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.type.default -->
<!-- id:propsTable.type.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.type.desciption -->
</tr>
<!-- /id:propsTable.type -->
<!-- id:propsTable.value -->
<tr>
<!-- id:propsTable.value.name -->
<td style="vertical-align: middle;"><code>value</code></td>
<!-- /id:propsTable.value.name -->
<!-- id:propsTable.value.type -->
<td style="vertical-align: middle; text-align: center;"><code>unknown</code></td>
<!-- /id:propsTable.value.type -->
<!-- id:propsTable.value.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.value.req -->
<!-- id:propsTable.value.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.value.default -->
<!-- id:propsTable.value.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.value.desciption -->
</tr>
<!-- /id:propsTable.value -->
<!-- id:propsTable.validValues -->
<tr>
<!-- id:propsTable.validValues.name -->
<td style="vertical-align: middle;"><code>validValues</code></td>
<!-- /id:propsTable.validValues.name -->
<!-- id:propsTable.validValues.type -->
<td style="vertical-align: middle; text-align: center;"><code>DocPropertyScalar[]</code></td>
<!-- /id:propsTable.validValues.type -->
<!-- id:propsTable.validValues.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.validValues.req -->
<!-- id:propsTable.validValues.default -->
<td style="vertical-align: middle; text-align: center;"><code>[]</code></td>
<!-- /id:propsTable.validValues.default -->
<!-- id:propsTable.validValues.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.validValues.desciption -->
</tr>
<!-- /id:propsTable.validValues -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: boolean
<!-- /id:returns -->
<!-- id:example -->
### Usage example

```ts
isDocPropertyValue(type, value, validValues);
```
<!-- /id:example -->


# validateDocPropertyDefinition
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
<!-- id:propsTable.name -->
<tr>
<!-- id:propsTable.name.name -->
<td style="vertical-align: middle;"><code>name</code></td>
<!-- /id:propsTable.name.name -->
<!-- id:propsTable.name.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.name.type -->
<!-- id:propsTable.name.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.name.req -->
<!-- id:propsTable.name.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.name.default -->
<!-- id:propsTable.name.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.name.desciption -->
</tr>
<!-- /id:propsTable.name -->
<!-- id:propsTable.value -->
<tr>
<!-- id:propsTable.value.name -->
<td style="vertical-align: middle;"><code>value</code></td>
<!-- /id:propsTable.value.name -->
<!-- id:propsTable.value.type -->
<td style="vertical-align: middle; text-align: center;"><code>unknown</code></td>
<!-- /id:propsTable.value.type -->
<!-- id:propsTable.value.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.value.req -->
<!-- id:propsTable.value.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.value.default -->
<!-- id:propsTable.value.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.value.desciption -->
</tr>
<!-- /id:propsTable.value -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: string | undefined
<!-- /id:returns -->
<!-- id:example -->
### Usage example

```ts
validateDocPropertyDefinition(name, value);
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
