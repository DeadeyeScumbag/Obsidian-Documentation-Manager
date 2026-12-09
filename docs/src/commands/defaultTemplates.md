---
fileName: "[defaultTemplates.ts](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/commands/defaultTemplates.ts)"
componentType: generic
Status: alpha
Platforms: Both
lastReviewed: 2026-12-08
reviewedBy: ""
Author:
  - deadman
whereUsed:
  - "[extension](extension.md)"
---
# getExistingDefaultTemplates
---
<!-- id:functionDescription -->
Retrieves the list of default templates that already exist in the workspace.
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
<!-- id:propsTable.source -->
<tr>
<!-- id:propsTable.source.name -->
<td style="vertical-align: middle;"><code>source</code></td>
<!-- /id:propsTable.source.name -->
<!-- id:propsTable.source.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.source.type -->
<!-- id:propsTable.source.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.source.req -->
<!-- id:propsTable.source.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.source.default -->
<!-- id:propsTable.source.desciption -->
<td style="vertical-align: middle;">The source directory containing the default templates.</td>
<!-- /id:propsTable.source.desciption -->
</tr>
<!-- /id:propsTable.source -->
<!-- id:propsTable.destination -->
<tr>
<!-- id:propsTable.destination.name -->
<td style="vertical-align: middle;"><code>destination</code></td>
<!-- /id:propsTable.destination.name -->
<!-- id:propsTable.destination.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.destination.type -->
<!-- id:propsTable.destination.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.destination.req -->
<!-- id:propsTable.destination.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.destination.default -->
<!-- id:propsTable.destination.desciption -->
<td style="vertical-align: middle;">The destination directory in the workspace.</td>
<!-- /id:propsTable.destination.desciption -->
</tr>
<!-- /id:propsTable.destination -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;string[]&gt;
<!-- /id:returns -->
<!-- id:example -->
### Usage example

```ts
getExistingDefaultTemplates(source, destination);
```
<!-- /id:example -->


# createDefaultTemplates
---
<!-- id:functionDescription -->
Creates default templates in the workspace, optionally replacing existing ones.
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
<!-- id:propsTable.source -->
<tr>
<!-- id:propsTable.source.name -->
<td style="vertical-align: middle;"><code>source</code></td>
<!-- /id:propsTable.source.name -->
<!-- id:propsTable.source.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.source.type -->
<!-- id:propsTable.source.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.source.req -->
<!-- id:propsTable.source.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.source.default -->
<!-- id:propsTable.source.desciption -->
<td style="vertical-align: middle;">The source directory containing the default templates.</td>
<!-- /id:propsTable.source.desciption -->
</tr>
<!-- /id:propsTable.source -->
<!-- id:propsTable.destination -->
<tr>
<!-- id:propsTable.destination.name -->
<td style="vertical-align: middle;"><code>destination</code></td>
<!-- /id:propsTable.destination.name -->
<!-- id:propsTable.destination.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.destination.type -->
<!-- id:propsTable.destination.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.destination.req -->
<!-- id:propsTable.destination.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.destination.default -->
<!-- id:propsTable.destination.desciption -->
<td style="vertical-align: middle;">The destination directory in the workspace.</td>
<!-- /id:propsTable.destination.desciption -->
</tr>
<!-- /id:propsTable.destination -->
<!-- id:propsTable.replaceExisting -->
<tr>
<!-- id:propsTable.replaceExisting.name -->
<td style="vertical-align: middle;"><code>replaceExisting</code></td>
<!-- /id:propsTable.replaceExisting.name -->
<!-- id:propsTable.replaceExisting.type -->
<td style="vertical-align: middle; text-align: center;"><code>boolean</code></td>
<!-- /id:propsTable.replaceExisting.type -->
<!-- id:propsTable.replaceExisting.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.replaceExisting.req -->
<!-- id:propsTable.replaceExisting.default -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.replaceExisting.default -->
<!-- id:propsTable.replaceExisting.desciption -->
<td style="vertical-align: middle;">Whether to replace existing templates with the same name.</td>
<!-- /id:propsTable.replaceExisting.desciption -->
</tr>
<!-- /id:propsTable.replaceExisting -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;number&gt;
<!-- /id:returns -->
<!-- id:example -->
### Usage example

```ts
createDefaultTemplates(source, destination, replaceExisting);
```
<!-- /id:example -->


# initializeDefaultTemplates
---
<!-- id:functionDescription -->
Initializes the default templates in the workspace if they haven't been initialized already.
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
<td style="vertical-align: middle; text-align: center;"><code>Memento</code></td>
<!-- /id:propsTable.storage.type -->
<!-- id:propsTable.storage.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.storage.req -->
<!-- id:propsTable.storage.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.storage.default -->
<!-- id:propsTable.storage.desciption -->
<td style="vertical-align: middle;">The VS Code Memento storage to track initialization state.</td>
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
<td style="vertical-align: middle;">The root directory of the workspace.</td>
<!-- /id:propsTable.root.desciption -->
</tr>
<!-- /id:propsTable.root -->
<!-- id:propsTable.source -->
<tr>
<!-- id:propsTable.source.name -->
<td style="vertical-align: middle;"><code>source</code></td>
<!-- /id:propsTable.source.name -->
<!-- id:propsTable.source.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.source.type -->
<!-- id:propsTable.source.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.source.req -->
<!-- id:propsTable.source.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.source.default -->
<!-- id:propsTable.source.desciption -->
<td style="vertical-align: middle;">The source directory containing the default templates.</td>
<!-- /id:propsTable.source.desciption -->
</tr>
<!-- /id:propsTable.source -->
<!-- id:propsTable.destination -->
<tr>
<!-- id:propsTable.destination.name -->
<td style="vertical-align: middle;"><code>destination</code></td>
<!-- /id:propsTable.destination.name -->
<!-- id:propsTable.destination.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.destination.type -->
<!-- id:propsTable.destination.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.destination.req -->
<!-- id:propsTable.destination.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.destination.default -->
<!-- id:propsTable.destination.desciption -->
<td style="vertical-align: middle;">The destination directory in the workspace.</td>
<!-- /id:propsTable.destination.desciption -->
</tr>
<!-- /id:propsTable.destination -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;void&gt;
<!-- /id:returns -->
<!-- id:example -->
### Usage example

```ts
initializeDefaultTemplates(storage, root, source, destination);
```
<!-- /id:example -->

## Bugs
---
<!-- id:bugs -->

<!-- /id:bugs -->
<!-- component-type:generic -->
<!-- odm:template-baseline:eyJ2ZXJzaW9uIjoxLCJjb21wb25lbnRUeXBlIjoiZ2VuZXJpYyIsInNlY3Rpb25zIjpbeyJwYXRoIjpbXSwiaGFzaCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJhbWJpZ3VvdXMiOmZhbHNlfSx7InBhdGgiOlt7ImxldmVsIjoyLCJ0aXRsZSI6IkJlaGF2aW9yIGNvbnRyYWN0Iiwib2NjdXJyZW5jZSI6MX1dLCJoYXNoIjoiZGFjNDgzODJjMGNhMjhlMWExNjVjZjU5MzE0MjdhZmYzMGZlYTIzODllNzIzNTJhMDJhNjNiNDFhZjA0NzIyMiIsImFtYmlndW91cyI6ZmFsc2V9LHsicGF0aCI6W3sibGV2ZWwiOjIsInRpdGxlIjoiRXhhbXBsZSIsIm9jY3VycmVuY2UiOjF9XSwiaGFzaCI6ImVmNDI5ODFmYjk2NDIzYjJmNWNjZGI5NzFkNzU5ZmU3NjI5NDYzYTk2NmNhYmUzYzM4Mzk2MGFmNDZlMTgzNjgiLCJhbWJpZ3VvdXMiOmZhbHNlfSx7InBhdGgiOlt7ImxldmVsIjoxLCJ0aXRsZSI6IlRvIERvIiwib2NjdXJyZW5jZSI6MX1dLCJoYXNoIjoiOTUwMDRlN2Q2ZDQwNzQ5MzAzYzNiNTFiZWRmYWQ0M2RiMzczNjVjODU2YmVkMDE2ZTIyYjZkOWE1YWY4NGExNyIsImFtYmlndW91cyI6ZmFsc2V9LHsicGF0aCI6W3sibGV2ZWwiOjEsInRpdGxlIjoiVG8gRG8iLCJvY2N1cnJlbmNlIjoxfSx7ImxldmVsIjoyLCJ0aXRsZSI6IjEuIFNjb3BlIGFuZCBBUEkiLCJvY2N1cnJlbmNlIjoxfV0sImhhc2giOiJhMTFjYTMwMTZkZGYyNDFiZDVlZDJiMWFlZjY2OGE2NTFhZmRhN2EwYjQ3MGZiYTFhMTE2YTYwYzgxYTRlMmYxIiwiYW1iaWd1b3VzIjpmYWxzZX0seyJwYXRoIjpbeyJsZXZlbCI6MSwidGl0bGUiOiJUbyBEbyIsIm9jY3VycmVuY2UiOjF9LHsibGV2ZWwiOjIsInRpdGxlIjoiMi4gQmVoYXZpb3IgYW5kIHJlbGlhYmlsaXR5Iiwib2NjdXJyZW5jZSI6MX1dLCJoYXNoIjoiZTdjNGI1NTA5MzVlZDM0NTRlYmQ5ZGM2OWMwODJlZWYwMjA0YjkyODU3ODE1Yjc4MWRkMDFjNmJiNWM1NTQ5MSIsImFtYmlndW91cyI6ZmFsc2V9LHsicGF0aCI6W3sibGV2ZWwiOjEsInRpdGxlIjoiVG8gRG8iLCJvY2N1cnJlbmNlIjoxfSx7ImxldmVsIjoyLCJ0aXRsZSI6IjMuIEludGVncmF0aW9uIGFuZCBwZXJmb3JtYW5jZSIsIm9jY3VycmVuY2UiOjF9XSwiaGFzaCI6ImQ1M2E5OWE3MGVhNTE3MDE0NWI4MTI0NGJkZjUxNTc5MzQxMGRhMDIwYjUyNDJlMGYzMTY2YmM2NWUzMWI5MTciLCJhbWJpZ3VvdXMiOmZhbHNlfSx7InBhdGgiOlt7ImxldmVsIjoxLCJ0aXRsZSI6IlRvIERvIiwib2NjdXJyZW5jZSI6MX0seyJsZXZlbCI6MiwidGl0bGUiOiI0LiBUZXN0aW5nIGFuZCBjb21wbGV0aW9uIiwib2NjdXJyZW5jZSI6MX1dLCJoYXNoIjoiNDg0YjQyZTFiNTkzYzYwMmNhNTAyODQyOGNjMGEyM2U1MGUyODY4ZDU3ZTcxMDdjYmE2YTdkNGNiMWZiZDYyMCIsImFtYmlndW91cyI6ZmFsc2V9LHsicGF0aCI6W3sibGV2ZWwiOjEsInRpdGxlIjoiVG8gRG8iLCJvY2N1cnJlbmNlIjoxfSx7ImxldmVsIjoyLCJ0aXRsZSI6IlJlbmRlcmluZyBhbmQgaW50ZXJhY3Rpb24iLCJvY2N1cnJlbmNlIjoxfV0sImhhc2giOiI5ZTM0MDI4ZmJhYjk2ZmIzNzJmNGJjMzBkMTE0MTk1ZDE5YTJkMzMzYWY1NzBlMzZlMDcyZjZmZGFlODY4MmU4IiwiYW1iaWd1b3VzIjpmYWxzZX0seyJwYXRoIjpbeyJsZXZlbCI6MSwidGl0bGUiOiJUbyBEbyIsIm9jY3VycmVuY2UiOjF9LHsibGV2ZWwiOjIsInRpdGxlIjoiUmV2aWV3IGFuZCBjb21wbGV0aW9uIiwib2NjdXJyZW5jZSI6MX1dLCJoYXNoIjoiZjNkODA4MWUxZDQ4OWI2ZGU1ZTM4N2Y3NzljZDUwMTFhMzE0OWNjNTFjYTIzYzBmYmZhYWZmNjBhMjkyMzIwZCIsImFtYmlndW91cyI6ZmFsc2V9XX0 -->

<!-- DOC-BODY -->
## Behavior contract

---

- **Purpose:** [Responsibility and intended callers]
- **Inputs and outputs:** [Accepted values, defaults, and return values]
- **Side effects:** [State changes, I/O, or none]
- **Failure behavior:** [Errors, recovery, and caller responsibilities]
- **Environment:** [Supported runtime and required setup]

## Example

---

[Add a representative usage example.]

# To Do

---

## 1. Scope and API

---

- [ ] Responsibility, supported runtime, inputs, and outputs are documented.
- [ ] Required and optional inputs, defaults, and invalid combinations are clear.
- [ ] Public types describe the contract without unnecessary `any`.
- [ ] External data is validated at its boundary.

## 2. Behavior and reliability

---

- [ ] Normal, empty, missing, and invalid inputs have defined outcomes.
- [ ] Side effects and state ownership are explicit; inputs are not unexpectedly mutated.
- [ ] Async work, cancellation, concurrency, and cleanup are covered if used.
- [ ] Errors reach the responsible caller or user without silent failures.
- [ ] Diagnostics do not expose sensitive values.

## 3. Integration and performance

---

- [ ] Dependencies and environment assumptions are documented and justified.
- [ ] Expensive work is measured with representative input sizes.
- [ ] UI semantics, focus, themes, and accessibility are checked only if this renders UI.
- [ ] Platform-specific behavior is checked only on supported platforms.

## 4. Testing and completion

---

- [ ] Isolated tests cover meaningful results, invalid inputs, and failure behavior.
- [ ] External dependencies are mocked at a clear boundary.
- [ ] Examples match the public API and relevant checks pass.
- [ ] Implementation and documentation are reviewed.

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
