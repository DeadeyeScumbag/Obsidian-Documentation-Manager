---
fileName: "[propTables.ts](vscode:/storage/Projects/Obsidian Documentation
  Manager/src/fileSync/markdown/blocks/propTables.ts)"
componentType: generic
Author:
  - deadman
Status: alpha
Platforms: Both
lastReviewed: 2026-12-04
reviewedBy: ""
whereUsed:
  - "[function-selection-sync.test](tests/function-selection-sync.test.md)"
  - "[function-usage-example.test](tests/function-usage-example.test.md)"
  - "[markdown-table-style.test](tests/markdown-table-style.test.md)"
  - "[parameter-descriptions.test](tests/parameter-descriptions.test.md)"
  - "[docSync](src/commands/docSync.md)"
  - "[documentationPanel](src/views/documentationPanel.md)"
  - "[tags](src/fileSync/fileParsing/tags.md)"
  - "[crud](src/fileSync/fileSystem/crud.md)"
  - "[docWatcher](src/fileSync/fileWatchers/docWatcher.md)"
  - "[crud](src/fileSync/markdown/crud.md)"
  - "[docProps](src/fileSync/markdown/blocks/docProps.md)"
  - "[header](src/fileSync/markdown/blocks/header.md)"
  - "[sections](src/fileSync/markdown/blocks/sections.md)"
  - "[tables](src/fileSync/markdown/blocks/tables.md)"
  - "[bug](src/fileSync/markdown/primitives/bug.md)"
---
# prepareFunctionSections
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
<!-- id:propsTable.markdown -->
<tr>
<!-- id:propsTable.markdown.name -->
<td style="vertical-align: middle;"><code>markdown</code></td>
<!-- /id:propsTable.markdown.name -->
<!-- id:propsTable.markdown.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.markdown.type -->
<!-- id:propsTable.markdown.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.markdown.req -->
<!-- id:propsTable.markdown.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.markdown.default -->
<!-- id:propsTable.markdown.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.markdown.desciption -->
</tr>
<!-- /id:propsTable.markdown -->
<!-- id:propsTable.propTables -->
<tr>
<!-- id:propsTable.propTables.name -->
<td style="vertical-align: middle;"><code>propTables</code></td>
<!-- /id:propsTable.propTables.name -->
<!-- id:propsTable.propTables.type -->
<td style="vertical-align: middle; text-align: center;"><code>PropsTable[]</code></td>
<!-- /id:propsTable.propTables.type -->
<!-- id:propsTable.propTables.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.propTables.req -->
<!-- id:propsTable.propTables.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.propTables.default -->
<!-- id:propsTable.propTables.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.propTables.desciption -->
</tr>
<!-- /id:propsTable.propTables -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: { header: string; sections: string; hidden: string; }
<!-- /id:returns -->
<!-- id:example -->
### Usage example

```ts
prepareFunctionSections(markdown, propTables);
```
<!-- /id:example -->


# mergePropDescriptions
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
<!-- id:propsTable.propTables -->
<tr>
<!-- id:propsTable.propTables.name -->
<td style="vertical-align: middle;"><code>propTables</code></td>
<!-- /id:propsTable.propTables.name -->
<!-- id:propsTable.propTables.type -->
<td style="vertical-align: middle; text-align: center;"><code>PropsTable[]</code></td>
<!-- /id:propsTable.propTables.type -->
<!-- id:propsTable.propTables.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.propTables.req -->
<!-- id:propsTable.propTables.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.propTables.default -->
<!-- id:propsTable.propTables.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.propTables.desciption -->
</tr>
<!-- /id:propsTable.propTables -->
<!-- id:propsTable.existingDescriptions -->
<tr>
<!-- id:propsTable.existingDescriptions.name -->
<td style="vertical-align: middle;"><code>existingDescriptions</code></td>
<!-- /id:propsTable.existingDescriptions.name -->
<!-- id:propsTable.existingDescriptions.type -->
<td style="vertical-align: middle; text-align: center;"><code>Map<string, Map<string, string>></code></td>
<!-- /id:propsTable.existingDescriptions.type -->
<!-- id:propsTable.existingDescriptions.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.existingDescriptions.req -->
<!-- id:propsTable.existingDescriptions.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.existingDescriptions.default -->
<!-- id:propsTable.existingDescriptions.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.existingDescriptions.desciption -->
</tr>
<!-- /id:propsTable.existingDescriptions -->
<!-- id:propsTable.existingMarkdown -->
<tr>
<!-- id:propsTable.existingMarkdown.name -->
<td style="vertical-align: middle;"><code>existingMarkdown</code></td>
<!-- /id:propsTable.existingMarkdown.name -->
<!-- id:propsTable.existingMarkdown.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.existingMarkdown.type -->
<!-- id:propsTable.existingMarkdown.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.existingMarkdown.req -->
<!-- id:propsTable.existingMarkdown.default -->
<td style="vertical-align: middle; text-align: center;"><code>""</code></td>
<!-- /id:propsTable.existingMarkdown.default -->
<!-- id:propsTable.existingMarkdown.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.existingMarkdown.desciption -->
</tr>
<!-- /id:propsTable.existingMarkdown -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: PropsTable[]
<!-- /id:returns -->
<!-- id:example -->
### Usage example

```ts
mergePropDescriptions(propTables, existingDescriptions, existingMarkdown);
```
<!-- /id:example -->


# extractExistingPropDescriptions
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
<!-- id:propsTable.markdown -->
<tr>
<!-- id:propsTable.markdown.name -->
<td style="vertical-align: middle;"><code>markdown</code></td>
<!-- /id:propsTable.markdown.name -->
<!-- id:propsTable.markdown.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.markdown.type -->
<!-- id:propsTable.markdown.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.markdown.req -->
<!-- id:propsTable.markdown.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.markdown.default -->
<!-- id:propsTable.markdown.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.markdown.desciption -->
</tr>
<!-- /id:propsTable.markdown -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Map&lt;string, Map&lt;string, string&gt;&gt;
<!-- /id:returns -->
<!-- id:example -->
### Usage example

```ts
extractExistingPropDescriptions(markdown);
```
<!-- /id:example -->


# propToTableRow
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
<!-- id:propsTable.prop -->
<tr>
<!-- id:propsTable.prop.name -->
<td style="vertical-align: middle;"><code>prop</code></td>
<!-- /id:propsTable.prop.name -->
<!-- id:propsTable.prop.type -->
<td style="vertical-align: middle; text-align: center;"><code>PropDefinition</code></td>
<!-- /id:propsTable.prop.type -->
<!-- id:propsTable.prop.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.prop.req -->
<!-- id:propsTable.prop.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.prop.default -->
<!-- id:propsTable.prop.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.prop.desciption -->
</tr>
<!-- /id:propsTable.prop -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: TableRow
<!-- /id:returns -->
<!-- id:example -->
### Usage example

```ts
propToTableRow(prop);
```
<!-- /id:example -->


# metaToPropTable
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
<!-- id:propsTable.meta -->
<tr>
<!-- id:propsTable.meta.name -->
<td style="vertical-align: middle;"><code>meta</code></td>
<!-- /id:propsTable.meta.name -->
<!-- id:propsTable.meta.type -->
<td style="vertical-align: middle; text-align: center;"><code>FunctionMetaData</code></td>
<!-- /id:propsTable.meta.type -->
<!-- id:propsTable.meta.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.meta.req -->
<!-- id:propsTable.meta.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.meta.default -->
<!-- id:propsTable.meta.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.meta.desciption -->
</tr>
<!-- /id:propsTable.meta -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: PropsTable
<!-- /id:returns -->
<!-- id:example -->
### Usage example

```ts
metaToPropTable(meta);
```
<!-- /id:example -->


# mdPropsTable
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
<!-- id:propsTable.tableDef -->
<tr>
<!-- id:propsTable.tableDef.name -->
<td style="vertical-align: middle;"><code>tableDef</code></td>
<!-- /id:propsTable.tableDef.name -->
<!-- id:propsTable.tableDef.type -->
<td style="vertical-align: middle; text-align: center;"><code>Table</code></td>
<!-- /id:propsTable.tableDef.type -->
<!-- id:propsTable.tableDef.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.tableDef.req -->
<!-- id:propsTable.tableDef.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.tableDef.default -->
<!-- id:propsTable.tableDef.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.tableDef.desciption -->
</tr>
<!-- /id:propsTable.tableDef -->
<!-- id:propsTable.intersection -->
<tr>
<!-- id:propsTable.intersection.name -->
<td style="vertical-align: middle;"><code>intersection</code></td>
<!-- /id:propsTable.intersection.name -->
<!-- id:propsTable.intersection.type -->
<td style="vertical-align: middle; text-align: center;"><code>string | undefined</code></td>
<!-- /id:propsTable.intersection.type -->
<!-- id:propsTable.intersection.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.intersection.req -->
<!-- id:propsTable.intersection.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.intersection.default -->
<!-- id:propsTable.intersection.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.intersection.desciption -->
</tr>
<!-- /id:propsTable.intersection -->
<!-- id:propsTable.returnType -->
<tr>
<!-- id:propsTable.returnType.name -->
<td style="vertical-align: middle;"><code>returnType</code></td>
<!-- /id:propsTable.returnType.name -->
<!-- id:propsTable.returnType.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.returnType.type -->
<!-- id:propsTable.returnType.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.returnType.req -->
<!-- id:propsTable.returnType.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.returnType.default -->
<!-- id:propsTable.returnType.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.returnType.desciption -->
</tr>
<!-- /id:propsTable.returnType -->
<!-- id:propsTable.example -->
<tr>
<!-- id:propsTable.example.name -->
<td style="vertical-align: middle;"><code>example</code></td>
<!-- /id:propsTable.example.name -->
<!-- id:propsTable.example.type -->
<td style="vertical-align: middle; text-align: center;"><code>string | undefined</code></td>
<!-- /id:propsTable.example.type -->
<!-- id:propsTable.example.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.example.req -->
<!-- id:propsTable.example.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.example.default -->
<!-- id:propsTable.example.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.example.desciption -->
</tr>
<!-- /id:propsTable.example -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: string
<!-- /id:returns -->
<!-- id:example -->
### Usage example

```ts
mdPropsTable(tableDef, intersection, returnType, functionName, example, description);
```
<!-- /id:example -->


# renderPropsSection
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
<!-- id:propsTable.props -->
<tr>
<!-- id:propsTable.props.name -->
<td style="vertical-align: middle;"><code>props</code></td>
<!-- /id:propsTable.props.name -->
<!-- id:propsTable.props.type -->
<td style="vertical-align: middle; text-align: center;"><code>PropsTable</code></td>
<!-- /id:propsTable.props.type -->
<!-- id:propsTable.props.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.props.req -->
<!-- id:propsTable.props.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.props.default -->
<!-- id:propsTable.props.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.props.desciption -->
</tr>
<!-- /id:propsTable.props -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: string
<!-- /id:returns -->
<!-- id:example -->
### Usage example

```ts
renderPropsSection(props);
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
