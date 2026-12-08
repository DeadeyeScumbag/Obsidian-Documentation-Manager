---
fileName: "[schedulerDefaults.ts](vscode:/storage/Projects/Obsidian
  Documentation Manager/src/config/schedulerDefaults.ts)"
componentType: generic
Status: alpha
Platforms: Both
lastReviewed: 2026-12-07
reviewedBy: ""
Author:
  - deadman
whereUsed:
  - "[extension](extension.md)"
  - "[doc-props-config.test](tests/doc-props-config.test.md)"
  - "[root-completion-refresh.test](tests/root-completion-refresh.test.md)"
  - "[scheduler-defaults.test](tests/scheduler-defaults.test.md)"
  - "[startup-sync-lifecycle.test](tests/startup-sync-lifecycle.test.md)"
  - "[config](src/config/config.md)"
  - "[documentationPanel](src/views/documentationPanel.md)"
---
# initializeSchedulerDefaults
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
<!-- id:propsTable.storage -->
<tr>
<!-- id:propsTable.storage.name -->
<td style="vertical-align: middle;"><code>storage</code></td>
<!-- /id:propsTable.storage.name -->
<!-- id:propsTable.storage.type -->
<td style="vertical-align: middle; text-align: center;"><code>vscode.Memento</code></td>
<!-- /id:propsTable.storage.type -->
<!-- id:propsTable.storage.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.storage.req -->
<!-- id:propsTable.storage.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.storage.default -->
<!-- id:propsTable.storage.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.storage.desciption -->
</tr>
<!-- /id:propsTable.storage -->
<!-- id:propsTable.root -->
<tr>
<!-- id:propsTable.root.name -->
<td style="vertical-align: middle;"><code>root</code></td>
<!-- /id:propsTable.root.name -->
<!-- id:propsTable.root.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.root.type -->
<!-- id:propsTable.root.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.root.req -->
<!-- id:propsTable.root.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.root.default -->
<!-- id:propsTable.root.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.root.desciption -->
</tr>
<!-- /id:propsTable.root -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;void&gt;
<!-- /id:returns -->
<!-- id:example -->
### Usage example

```ts
initializeSchedulerDefaults(storage, root);
```
<!-- /id:example -->


# reanalyzeSchedulerDefaults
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
<!-- id:propsTable.storage -->
<tr>
<!-- id:propsTable.storage.name -->
<td style="vertical-align: middle;"><code>storage</code></td>
<!-- /id:propsTable.storage.name -->
<!-- id:propsTable.storage.type -->
<td style="vertical-align: middle; text-align: center;"><code>vscode.Memento</code></td>
<!-- /id:propsTable.storage.type -->
<!-- id:propsTable.storage.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.storage.req -->
<!-- id:propsTable.storage.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.storage.default -->
<!-- id:propsTable.storage.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.storage.desciption -->
</tr>
<!-- /id:propsTable.storage -->
<!-- id:propsTable.root -->
<tr>
<!-- id:propsTable.root.name -->
<td style="vertical-align: middle;"><code>root</code></td>
<!-- /id:propsTable.root.name -->
<!-- id:propsTable.root.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.root.type -->
<!-- id:propsTable.root.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.root.req -->
<!-- id:propsTable.root.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.root.default -->
<!-- id:propsTable.root.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.root.desciption -->
</tr>
<!-- /id:propsTable.root -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;SchedulerDefaults&gt;
<!-- /id:returns -->
<!-- id:example -->
### Usage example

```ts
reanalyzeSchedulerDefaults(storage, root);
```
<!-- /id:example -->


# applyAnalyzedSchedulerOverrides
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
<!-- id:propsTable.settings -->
<tr>
<!-- id:propsTable.settings.name -->
<td style="vertical-align: middle;"><code>settings</code></td>
<!-- /id:propsTable.settings.name -->
<!-- id:propsTable.settings.type -->
<td style="vertical-align: middle; text-align: center;"><code>vscode.WorkspaceConfiguration</code></td>
<!-- /id:propsTable.settings.type -->
<!-- id:propsTable.settings.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.settings.req -->
<!-- id:propsTable.settings.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.settings.default -->
<!-- id:propsTable.settings.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.settings.desciption -->
</tr>
<!-- /id:propsTable.settings -->
<!-- id:propsTable.target -->
<tr>
<!-- id:propsTable.target.name -->
<td style="vertical-align: middle;"><code>target</code></td>
<!-- /id:propsTable.target.name -->
<!-- id:propsTable.target.type -->
<td style="vertical-align: middle; text-align: center;"><code>vscode.ConfigurationTarget</code></td>
<!-- /id:propsTable.target.type -->
<!-- id:propsTable.target.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.target.req -->
<!-- id:propsTable.target.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.target.default -->
<!-- id:propsTable.target.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.target.desciption -->
</tr>
<!-- /id:propsTable.target -->
<!-- id:propsTable.hashStreamChunkSize -->
<tr>
<!-- id:propsTable.hashStreamChunkSize.name -->
<td style="vertical-align: middle;"><code>hashStreamChunkSize</code></td>
<!-- /id:propsTable.hashStreamChunkSize.name -->
<!-- id:propsTable.hashStreamChunkSize.type -->
<td style="vertical-align: middle; text-align: center;"><code>number</code></td>
<!-- /id:propsTable.hashStreamChunkSize.type -->
<!-- id:propsTable.hashStreamChunkSize.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.hashStreamChunkSize.req -->
<!-- id:propsTable.hashStreamChunkSize.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.hashStreamChunkSize.default -->
<!-- id:propsTable.hashStreamChunkSize.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.hashStreamChunkSize.desciption -->
</tr>
<!-- /id:propsTable.hashStreamChunkSize -->
<!-- id:propsTable.retryDelayMs -->
<tr>
<!-- id:propsTable.retryDelayMs.name -->
<td style="vertical-align: middle;"><code>retryDelayMs</code></td>
<!-- /id:propsTable.retryDelayMs.name -->
<!-- id:propsTable.retryDelayMs.type -->
<td style="vertical-align: middle; text-align: center;"><code>number</code></td>
<!-- /id:propsTable.retryDelayMs.type -->
<!-- id:propsTable.retryDelayMs.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.retryDelayMs.req -->
<!-- id:propsTable.retryDelayMs.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.retryDelayMs.default -->
<!-- id:propsTable.retryDelayMs.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.retryDelayMs.desciption -->
</tr>
<!-- /id:propsTable.retryDelayMs -->
<!-- id:propsTable.baseRetryDelayMs -->
<tr>
<!-- id:propsTable.baseRetryDelayMs.name -->
<td style="vertical-align: middle;"><code>baseRetryDelayMs</code></td>
<!-- /id:propsTable.baseRetryDelayMs.name -->
<!-- id:propsTable.baseRetryDelayMs.type -->
<td style="vertical-align: middle; text-align: center;"><code>number</code></td>
<!-- /id:propsTable.baseRetryDelayMs.type -->
<!-- id:propsTable.baseRetryDelayMs.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.baseRetryDelayMs.req -->
<!-- id:propsTable.baseRetryDelayMs.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.baseRetryDelayMs.default -->
<!-- id:propsTable.baseRetryDelayMs.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.baseRetryDelayMs.desciption -->
</tr>
<!-- /id:propsTable.baseRetryDelayMs -->
<!-- id:propsTable.writeStabilityMs -->
<tr>
<!-- id:propsTable.writeStabilityMs.name -->
<td style="vertical-align: middle;"><code>writeStabilityMs</code></td>
<!-- /id:propsTable.writeStabilityMs.name -->
<!-- id:propsTable.writeStabilityMs.type -->
<td style="vertical-align: middle; text-align: center;"><code>number</code></td>
<!-- /id:propsTable.writeStabilityMs.type -->
<!-- id:propsTable.writeStabilityMs.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.writeStabilityMs.req -->
<!-- id:propsTable.writeStabilityMs.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.writeStabilityMs.default -->
<!-- id:propsTable.writeStabilityMs.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.writeStabilityMs.desciption -->
</tr>
<!-- /id:propsTable.writeStabilityMs -->
<!-- id:propsTable.writePollIntervalMs -->
<tr>
<!-- id:propsTable.writePollIntervalMs.name -->
<td style="vertical-align: middle;"><code>writePollIntervalMs</code></td>
<!-- /id:propsTable.writePollIntervalMs.name -->
<!-- id:propsTable.writePollIntervalMs.type -->
<td style="vertical-align: middle; text-align: center;"><code>number</code></td>
<!-- /id:propsTable.writePollIntervalMs.type -->
<!-- id:propsTable.writePollIntervalMs.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.writePollIntervalMs.req -->
<!-- id:propsTable.writePollIntervalMs.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.writePollIntervalMs.default -->
<!-- id:propsTable.writePollIntervalMs.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.writePollIntervalMs.desciption -->
</tr>
<!-- /id:propsTable.writePollIntervalMs -->
<!-- id:propsTable.renameMarkDurationMs -->
<tr>
<!-- id:propsTable.renameMarkDurationMs.name -->
<td style="vertical-align: middle;"><code>renameMarkDurationMs</code></td>
<!-- /id:propsTable.renameMarkDurationMs.name -->
<!-- id:propsTable.renameMarkDurationMs.type -->
<td style="vertical-align: middle; text-align: center;"><code>number</code></td>
<!-- /id:propsTable.renameMarkDurationMs.type -->
<!-- id:propsTable.renameMarkDurationMs.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.renameMarkDurationMs.req -->
<!-- id:propsTable.renameMarkDurationMs.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.renameMarkDurationMs.default -->
<!-- id:propsTable.renameMarkDurationMs.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.renameMarkDurationMs.desciption -->
</tr>
<!-- /id:propsTable.renameMarkDurationMs -->
<!-- id:propsTable.cleanupDebounceMs -->
<tr>
<!-- id:propsTable.cleanupDebounceMs.name -->
<td style="vertical-align: middle;"><code>cleanupDebounceMs</code></td>
<!-- /id:propsTable.cleanupDebounceMs.name -->
<!-- id:propsTable.cleanupDebounceMs.type -->
<td style="vertical-align: middle; text-align: center;"><code>number</code></td>
<!-- /id:propsTable.cleanupDebounceMs.type -->
<!-- id:propsTable.cleanupDebounceMs.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.cleanupDebounceMs.req -->
<!-- id:propsTable.cleanupDebounceMs.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.cleanupDebounceMs.default -->
<!-- id:propsTable.cleanupDebounceMs.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.cleanupDebounceMs.desciption -->
</tr>
<!-- /id:propsTable.cleanupDebounceMs -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;void&gt;
<!-- /id:returns -->
<!-- id:example -->
### Usage example

```ts
applyAnalyzedSchedulerOverrides(settings, target, defaults);
```
<!-- /id:example -->


# getSchedulerSetting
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
<!-- id:propsTable.settings -->
<tr>
<!-- id:propsTable.settings.name -->
<td style="vertical-align: middle;"><code>settings</code></td>
<!-- /id:propsTable.settings.name -->
<!-- id:propsTable.settings.type -->
<td style="vertical-align: middle; text-align: center;"><code>vscode.WorkspaceConfiguration</code></td>
<!-- /id:propsTable.settings.type -->
<!-- id:propsTable.settings.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.settings.req -->
<!-- id:propsTable.settings.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.settings.default -->
<!-- id:propsTable.settings.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.settings.desciption -->
</tr>
<!-- /id:propsTable.settings -->
<!-- id:propsTable.key -->
<tr>
<!-- id:propsTable.key.name -->
<td style="vertical-align: middle;"><code>key</code></td>
<!-- /id:propsTable.key.name -->
<!-- id:propsTable.key.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.key.type -->
<!-- id:propsTable.key.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.key.req -->
<!-- id:propsTable.key.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.key.default -->
<!-- id:propsTable.key.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.key.desciption -->
</tr>
<!-- /id:propsTable.key -->
<!-- id:propsTable.fallback -->
<tr>
<!-- id:propsTable.fallback.name -->
<td style="vertical-align: middle;"><code>fallback</code></td>
<!-- /id:propsTable.fallback.name -->
<!-- id:propsTable.fallback.type -->
<td style="vertical-align: middle; text-align: center;"><code>number</code></td>
<!-- /id:propsTable.fallback.type -->
<!-- id:propsTable.fallback.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.fallback.req -->
<!-- id:propsTable.fallback.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.fallback.default -->
<!-- id:propsTable.fallback.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.fallback.desciption -->
</tr>
<!-- /id:propsTable.fallback -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: number
<!-- /id:returns -->
<!-- id:example -->
### Usage example

```ts
getSchedulerSetting(settings, key, fallback);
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
