---
fileName: "[backups.ts](vscode:/storage/Projects/Obsidian Documentation
  Manager/src/fileSync/fileSystem/backups.ts)"
componentType: generic
Author:
  - deadman
Status: alpha
Platforms: Both
lastReviewed: 2026-12-04
reviewedBy: ""
whereUsed:
  - "[docSync](src/commands/docSync.md)"
  - "[propsEditor](src/commands/propsEditor.md)"
  - "[startupSync](src/commands/startupSync.md)"
  - "[constants](src/config/constants.md)"
  - "[helpers](src/editorFeatures/helpers.md)"
  - "[documentationPanel](src/views/documentationPanel.md)"
  - "[handlers](src/fileSync/errorHandling/handlers.md)"
  - "[tags](src/fileSync/fileParsing/tags.md)"
  - "[crud](src/fileSync/fileSystem/crud.md)"
  - "[resolution](src/fileSync/fileSystem/resolution.md)"
  - "[docWatcher](src/fileSync/fileWatchers/docWatcher.md)"
  - "[fileTracking](src/fileSync/fileWatchers/fileTracking.md)"
  - "[srcWatcher](src/fileSync/fileWatchers/srcWatcher.md)"
  - "[writeStability](src/fileSync/fileWatchers/writeStability.md)"
  - "[crud](src/fileSync/markdown/crud.md)"
  - "[resolution](src/fileSync/paths/resolution.md)"
  - "[validation](src/fileSync/paths/validation.md)"
  - "[cleanup](src/fileSync/scheduling/cleanup.md)"
  - "[queue](src/fileSync/scheduling/queue.md)"
---
# rollbackStagedRename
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
<!-- id:propsTable.originalError -->
<tr>
<!-- id:propsTable.originalError.name -->
<td style="vertical-align: middle;"><code>originalError</code></td>
<!-- /id:propsTable.originalError.name -->
<!-- id:propsTable.originalError.type -->
<td style="vertical-align: middle; text-align: center;"><code>unknown</code></td>
<!-- /id:propsTable.originalError.type -->
<!-- id:propsTable.originalError.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.originalError.req -->
<!-- id:propsTable.originalError.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.originalError.default -->
<!-- id:propsTable.originalError.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.originalError.desciption -->
</tr>
<!-- /id:propsTable.originalError -->
<!-- id:propsTable.fromPath -->
<tr>
<!-- id:propsTable.fromPath.name -->
<td style="vertical-align: middle;"><code>fromPath</code></td>
<!-- /id:propsTable.fromPath.name -->
<!-- id:propsTable.fromPath.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.fromPath.type -->
<!-- id:propsTable.fromPath.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.fromPath.req -->
<!-- id:propsTable.fromPath.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.fromPath.default -->
<!-- id:propsTable.fromPath.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.fromPath.desciption -->
</tr>
<!-- /id:propsTable.fromPath -->
<!-- id:propsTable.toPath -->
<tr>
<!-- id:propsTable.toPath.name -->
<td style="vertical-align: middle;"><code>toPath</code></td>
<!-- /id:propsTable.toPath.name -->
<!-- id:propsTable.toPath.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.toPath.type -->
<!-- id:propsTable.toPath.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.toPath.req -->
<!-- id:propsTable.toPath.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.toPath.default -->
<!-- id:propsTable.toPath.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.toPath.desciption -->
</tr>
<!-- /id:propsTable.toPath -->
<!-- id:propsTable.stagedPath -->
<tr>
<!-- id:propsTable.stagedPath.name -->
<td style="vertical-align: middle;"><code>stagedPath</code></td>
<!-- /id:propsTable.stagedPath.name -->
<!-- id:propsTable.stagedPath.type -->
<td style="vertical-align: middle; text-align: center;"><code>string | undefined</code></td>
<!-- /id:propsTable.stagedPath.type -->
<!-- id:propsTable.stagedPath.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.stagedPath.req -->
<!-- id:propsTable.stagedPath.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.stagedPath.default -->
<!-- id:propsTable.stagedPath.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.stagedPath.desciption -->
</tr>
<!-- /id:propsTable.stagedPath -->
<!-- id:propsTable.backupPath -->
<tr>
<!-- id:propsTable.backupPath.name -->
<td style="vertical-align: middle;"><code>backupPath</code></td>
<!-- /id:propsTable.backupPath.name -->
<!-- id:propsTable.backupPath.type -->
<td style="vertical-align: middle; text-align: center;"><code>string | undefined</code></td>
<!-- /id:propsTable.backupPath.type -->
<!-- id:propsTable.backupPath.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.backupPath.req -->
<!-- id:propsTable.backupPath.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.backupPath.default -->
<!-- id:propsTable.backupPath.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.backupPath.desciption -->
</tr>
<!-- /id:propsTable.backupPath -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;never&gt;
<!-- /id:returns -->
<!-- id:example -->
### Usage example

```ts
rollbackStagedRename(originalError, fromPath, toPath, stagedPath, backupPath);
```
<!-- /id:example -->


# cleanupBackupFile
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
<!-- id:propsTable.backupPath -->
<tr>
<!-- id:propsTable.backupPath.name -->
<td style="vertical-align: middle;"><code>backupPath</code></td>
<!-- /id:propsTable.backupPath.name -->
<!-- id:propsTable.backupPath.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.backupPath.type -->
<!-- id:propsTable.backupPath.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.backupPath.req -->
<!-- id:propsTable.backupPath.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.backupPath.default -->
<!-- id:propsTable.backupPath.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.backupPath.desciption -->
</tr>
<!-- /id:propsTable.backupPath -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;void&gt;
<!-- /id:returns -->
<!-- id:example -->
### Usage example

```ts
cleanupBackupFile(backupPath);
```
<!-- /id:example -->


# replaceFileWithStagedRename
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
<!-- id:propsTable.fromPath -->
<tr>
<!-- id:propsTable.fromPath.name -->
<td style="vertical-align: middle;"><code>fromPath</code></td>
<!-- /id:propsTable.fromPath.name -->
<!-- id:propsTable.fromPath.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.fromPath.type -->
<!-- id:propsTable.fromPath.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.fromPath.req -->
<!-- id:propsTable.fromPath.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.fromPath.default -->
<!-- id:propsTable.fromPath.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.fromPath.desciption -->
</tr>
<!-- /id:propsTable.fromPath -->
<!-- id:propsTable.toPath -->
<tr>
<!-- id:propsTable.toPath.name -->
<td style="vertical-align: middle;"><code>toPath</code></td>
<!-- /id:propsTable.toPath.name -->
<!-- id:propsTable.toPath.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.toPath.type -->
<!-- id:propsTable.toPath.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.toPath.req -->
<!-- id:propsTable.toPath.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.toPath.default -->
<!-- id:propsTable.toPath.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.toPath.desciption -->
</tr>
<!-- /id:propsTable.toPath -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;void&gt;
<!-- /id:returns -->
<!-- id:example -->
### Usage example

```ts
replaceFileWithStagedRename(fromPath, toPath);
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
