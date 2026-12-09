---
fileName: "[useActivityPanelAnimation.ts](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/views/components/useActivityPanelAnimation.ts)"
componentType: hook
Status: alpha
Platforms: Both
lastReviewed: 2026-12-08
reviewedBy: ""
Author:
  - deadman
whereUsed:
  - "[ActivityPanel](src/views/components/ActivityPanel.md)"
---
# useActivityPanelAnimation
---
<!-- id:functionDescription -->
Animates changed activity panel values when switching documents.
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
<!-- id:propsTable.propertiesFile -->
<tr>
<!-- id:propsTable.propertiesFile.name -->
<td style="vertical-align: middle;"><code>propertiesFile</code></td>
<!-- /id:propsTable.propertiesFile.name -->
<!-- id:propsTable.propertiesFile.type -->
<td style="vertical-align: middle; text-align: center;"><code>string | undefined</code></td>
<!-- /id:propsTable.propertiesFile.type -->
<!-- id:propsTable.propertiesFile.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.propertiesFile.req -->
<!-- id:propsTable.propertiesFile.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.propertiesFile.default -->
<!-- id:propsTable.propertiesFile.desciption -->
<td style="vertical-align: middle;">The current document path, if any.</td>
<!-- /id:propsTable.propertiesFile.desciption -->
</tr>
<!-- /id:propsTable.propertiesFile -->
<!-- id:propsTable.hidden -->
<tr>
<!-- id:propsTable.hidden.name -->
<td style="vertical-align: middle;"><code>hidden</code></td>
<!-- /id:propsTable.hidden.name -->
<!-- id:propsTable.hidden.type -->
<td style="vertical-align: middle; text-align: center;"><code>boolean</code></td>
<!-- /id:propsTable.hidden.type -->
<!-- id:propsTable.hidden.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.hidden.req -->
<!-- id:propsTable.hidden.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.hidden.default -->
<!-- id:propsTable.hidden.desciption -->
<td style="vertical-align: middle;">Whether the activity panel is hidden.</td>
<!-- /id:propsTable.hidden.desciption -->
</tr>
<!-- /id:propsTable.hidden -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: RefObject&lt;HTMLElement | null&gt;
<!-- /id:returns -->
<!-- id:example -->
### Usage example

```ts
useActivityPanelAnimation(propertiesFile, hidden);
```
<!-- /id:example -->

## Bugs
---
<!-- id:bugs -->

<!-- /id:bugs -->
<!-- component-type:hook -->
<!-- odm:template-baseline:eyJ2ZXJzaW9uIjoxLCJjb21wb25lbnRUeXBlIjoiaG9vayIsInNlY3Rpb25zIjpbeyJwYXRoIjpbXSwiaGFzaCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJhbWJpZ3VvdXMiOmZhbHNlfSx7InBhdGgiOlt7ImxldmVsIjoyLCJ0aXRsZSI6Ikhvb2sgY29udHJhY3QiLCJvY2N1cnJlbmNlIjoxfV0sImhhc2giOiI3MzJiOGEzZmEyM2I0ZDBjZjhmMWMwNzMxOTVlNmZiMWI4NGFhYTljODBlYjNhOTg5NGU1NTVjZmY4MTcyMjI5IiwiYW1iaWd1b3VzIjpmYWxzZX0seyJwYXRoIjpbeyJsZXZlbCI6MSwidGl0bGUiOiJUbyBEbyIsIm9jY3VycmVuY2UiOjF9XSwiaGFzaCI6Ijk1MDA0ZTdkNmQ0MDc0OTMwM2MzYjUxYmVkZmFkNDNkYjM3MzY1Yzg1NmJlZDAxNmUyMmI2ZDlhNWFmODRhMTciLCJhbWJpZ3VvdXMiOmZhbHNlfSx7InBhdGgiOlt7ImxldmVsIjoxLCJ0aXRsZSI6IlRvIERvIiwib2NjdXJyZW5jZSI6MX0seyJsZXZlbCI6MiwidGl0bGUiOiIxLiBBUEkgYW5kIGxpZmVjeWNsZSIsIm9jY3VycmVuY2UiOjF9XSwiaGFzaCI6IjMzOThiMGE2ZTRjNjNhNmVkN2M0N2I1ODM0ZTNhZWVhYWM2ZDc4MzJhOWE2OWFkNzdiOWUyZDRkZTBlNzA4NmYiLCJhbWJpZ3VvdXMiOmZhbHNlfSx7InBhdGgiOlt7ImxldmVsIjoxLCJ0aXRsZSI6IlRvIERvIiwib2NjdXJyZW5jZSI6MX0seyJsZXZlbCI6MiwidGl0bGUiOiIyLiBTdGF0ZSBhbmQgZmFpbHVyZXMiLCJvY2N1cnJlbmNlIjoxfV0sImhhc2giOiJiYTgxNDg2MmM4NzRiOGE4NzQxNjA2NDUyOWU3MGM2MGFjZDRiZjA1NmRhYmM4ZmMwMTkzMzJjNTA5ZTgxMWQ5IiwiYW1iaWd1b3VzIjpmYWxzZX0seyJwYXRoIjpbeyJsZXZlbCI6MSwidGl0bGUiOiJUbyBEbyIsIm9jY3VycmVuY2UiOjF9LHsibGV2ZWwiOjIsInRpdGxlIjoiMy4gVGVzdGluZyBhbmQgZG9jdW1lbnRhdGlvbiIsIm9jY3VycmVuY2UiOjF9XSwiaGFzaCI6IjY2Mzg2ZTQ1MjY0YWUwYTM1ZWIzMGY1ZTBlMjJiZTVkMjEzMGRjYjJjMzk2NzJjMzY0ZWMwNmM4NjM4OTMzMWUiLCJhbWJpZ3VvdXMiOmZhbHNlfSx7InBhdGgiOlt7ImxldmVsIjoxLCJ0aXRsZSI6IlRvIERvIiwib2NjdXJyZW5jZSI6MX0seyJsZXZlbCI6MiwidGl0bGUiOiJSZW5kZXJpbmcgYW5kIGludGVyYWN0aW9uIiwib2NjdXJyZW5jZSI6MX1dLCJoYXNoIjoiOWUzNDAyOGZiYWI5NmZiMzcyZjRiYzMwZDExNDE5NWQxOWEyZDMzM2FmNTcwZTM2ZTA3MmY2ZmRhZTg2ODJlOCIsImFtYmlndW91cyI6ZmFsc2V9LHsicGF0aCI6W3sibGV2ZWwiOjEsInRpdGxlIjoiVG8gRG8iLCJvY2N1cnJlbmNlIjoxfSx7ImxldmVsIjoyLCJ0aXRsZSI6IlJldmlldyBhbmQgY29tcGxldGlvbiIsIm9jY3VycmVuY2UiOjF9XSwiaGFzaCI6ImYzZDgwODFlMWQ0ODliNmRlNWUzODdmNzc5Y2Q1MDExYTMxNDljYzUxY2EyM2MwZmJmYWFmZjYwYTI5MjMyMGQiLCJhbWJpZ3VvdXMiOmZhbHNlfV19 -->

<!-- DOC-BODY -->
## Hook contract

---

- **Purpose and callers:** [React state or lifecycle behavior provided]
- **Inputs and returned values:** [Defaults, identity guarantees, and required providers]
- **Effects:** [Subscriptions, requests, cleanup, and cancellation]
- **Runtime:** [React DOM, React Native, or shared; client-only dependencies]

# To Do

---

## 1. API and lifecycle

---

- [ ] Hook follows the Rules of Hooks and exposes a focused typed contract.
- [ ] Effects declare their dependencies and do not rely on stale closures.
- [ ] Setup and cleanup tolerate Strict Mode's development setup/cleanup cycle.
- [ ] Input changes and unmounts release subscriptions and invalidate stale async results.
- [ ] Returned callbacks or objects have stable identity only where the contract requires it.
- [ ] Derived values are not unnecessarily duplicated into state.

## 2. State and failures

---

- [ ] Initial, pending, success, empty, and error states are defined when relevant.
- [ ] Concurrent work and cancellation cannot let an old result overwrite a newer one.
- [ ] Required context is validated with an actionable error if absent.
- [ ] Server rendering does not access browser or native-only APIs during render.
- [ ] Errors are exposed to consumers instead of hidden behind success-shaped defaults.

## 3. Testing and documentation

---

- [ ] Isolated tests cover returned behavior, rerenders with new inputs, and unmount cleanup.
- [ ] Effectful hooks are checked under Strict Mode where supported.
- [ ] Timers, storage, and network dependencies are controlled in tests.
- [ ] Examples document required providers and caller responsibilities.

## Rendering and interaction

---

- [ ] Rendering remains pure and effects clean up their work where applicable.
- [ ] Hooks follow the Rules of Hooks where used.
- [ ] Browser-only APIs are accessed only in a compatible runtime.
- [ ] Interactive content has appropriate semantics, accessible names, and keyboard behavior.
- [ ] Tests cover user-visible behavior and lifecycle changes where relevant.

## Review and completion

---

- [ ] Solves a clearly defined user or product need.
- [ ] Has a focused responsibility; unrelated behavior lives elsewhere.
- [ ] API is understandable and appropriately small.
- [ ] Names describe intent, and required, optional, and mutually exclusive inputs are clear.
- [ ] The public API avoids exposing internal implementation details.
- [ ] Defaults are intentional and documented.
- [ ] Public types are exported where consumers need them.
- [ ] Types reject invalid combinations where practical.
- [ ] No unnecessary `any`; external data is validated at the boundary.
- [ ] Avoids unnecessary dependencies and abstractions.
- [ ] No avoidable duplication or overengineering.
- [ ] Does not silently swallow errors that need to be handled.
- [ ] Invalid, missing, delayed, or unavailable inputs and recoverable failures have defined outcomes, including unavailable permissions or network access where relevant.
- [ ] Repeated actions and concurrent work are handled safely where applicable.
- [ ] Logs useful diagnostic information without leaking sensitive data.
- [ ] Cleans up subscriptions, timers, listeners, and async work.
- [ ] Stale asynchronous results cannot update invalid or unmounted state.
- [ ] Any optimization is based on evidence, not assumption.
- [ ] Performance is acceptable for the intended use.
- [ ] Tests cover important behavior, including repeated actions where relevant, not just implementation.
- [ ] Mocks external dependencies at a clear boundary.
- [ ] Uses user-facing queries where possible.
- [ ] Avoids testing internal state or implementation details.
- [ ] Naming and file organization follow project conventions.
- [ ] No dead code, debug logging, or unrelated changes.
- [ ] Implementation is complete and reviewed.
- [ ] Type checking, linting, and relevant tests pass.
- [ ] Documentation is current.
- [ ] Requirements, relevant states, callbacks, and edge cases are documented with examples where useful.
- [ ] Documents required setup, dependencies, and platform limitations.
- [ ] Includes migration notes if the API changes.
- [ ] Changes are compatible with the project’s release process.
