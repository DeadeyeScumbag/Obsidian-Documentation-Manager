---
fileName: "[ignoredDocumentation.ts](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/commands/ignoredDocumentation.ts)"
componentType: generic
Status: alpha
Platforms: Both
lastReviewed: 2026-12-08
reviewedBy: ""
Author:
  - deadman
whereUsed:
  - "[docSync](src/commands/docSync.md)"
---
# removeIgnoredDocumentation
---
<!-- id:functionDescription -->
Remove generated documents whose linked source is now ignored.
<!-- /id:functionDescription -->
<!-- odm:description-hash:b857516e48cd21923774889c00b0fe1083491f54947d304b083f46e91a141d09 -->

<!-- id:returns -->
### Returns: Promise&lt;void&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
A promise that resolves when cleanup is complete.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:331ac86ad10b950e8eed7dbe985d621e5b685c20ec4c0521a6281e3e228a7ea7 -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
await removeIgnoredDocumentation();
```
<!-- /id:example -->
<!-- odm:example-hash:a8ffcf52daca4942c5b6423adf0f624935ff1414001aa2aff75997902414bfbb -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `collectWatchedFiles`, `activeDocuments.add`, `path.resolve`, `repExt`, `getDocRelativePath`, `vscode.workspace.findFiles`, `vscode.Uri.file`, `isInsideRoot`, `activeDocuments.has`, `readFile`, `/^---\s*\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/.exec`, `YAML.parseDocument`, `yaml.get`, `/^\[[^\]]+\]\((vscode:\/\/file\/[^)\r\n]+)\)$/.exec`, `vscode.Uri.parse`, `uri.with`, `roots.some`, `shouldIgnorePath`, `(await fsStat(sourcePath))?.isFile`, `fsStat`, `vscode.workspace.textDocuments.some`, `remove`, `path.relative`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:196d99340a2bbbf00b9110adc44d1e349645dede827aeff3128078529172057e -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review. Observed throw messages: `Source configuration changed during ignored documentation cleanup.`.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:a2e2a483ea264b98f55e06b623fa63b63278158e8373f2fe074b776fc355b39d -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `../config`, `../fileSync/fileWatchers`, `node:path`, `../fileSync/paths`, `vscode`, `../fileSync/fileSystem`, `yaml`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:b7eef411561710eeaa3f849b241100bbfd26e8de008b92c964d7d29b0b0c4b57 -->


---
<br>
<br>

## Bugs
---
<!-- id:bugs -->

<!-- /id:bugs -->
<!-- component-type:generic -->

<!-- odm:generated-baseline:eyJbXCJyZW1vdmVJZ25vcmVkRG9jdW1lbnRhdGlvblwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjU0OWE1NTdiZDg3Yzk4ZmQ3NjA3OWQ5Yzc5OWY3N2UxYjk0ZWY0NTAyYWM2YTNkMWQ5ZjA2MGNhZjFlZWVhN2QiLCJzZWxlY3RlZCI6IjU0OWE1NTdiZDg3Yzk4ZmQ3NjA3OWQ5Yzc5OWY3N2UxYjk0ZWY0NTAyYWM2YTNkMWQ5ZjA2MGNhZjFlZWVhN2QiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW1vdmVJZ25vcmVkRG9jdW1lbnRhdGlvblwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJiODU3NTE2ZTQ4Y2QyMTkyMzc3NDg4OWMwMGIwZmUxMDgzNDkxZjU0OTQ3ZDMwNGIwODNmNDZlOTFhMTQxZDA5Iiwic2VsZWN0ZWQiOiJiODU3NTE2ZTQ4Y2QyMTkyMzc3NDg4OWMwMGIwZmUxMDgzNDkxZjU0OTQ3ZDMwNGIwODNmNDZlOTFhMTQxZDA5IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVtb3ZlSWdub3JlZERvY3VtZW50YXRpb25cIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW1vdmVJZ25vcmVkRG9jdW1lbnRhdGlvblwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiI1M2Q3ODlhMDcyOWYzNGI4MWJkMzZlMDhmNTdjYTMwZjg2YmM0NjIyNzQzMzVhOTIxMjUzZWZlM2IxMmZmZTI3Iiwic2VsZWN0ZWQiOiI1M2Q3ODlhMDcyOWYzNGI4MWJkMzZlMDhmNTdjYTMwZjg2YmM0NjIyNzQzMzVhOTIxMjUzZWZlM2IxMmZmZTI3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVtb3ZlSWdub3JlZERvY3VtZW50YXRpb25cIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW1vdmVJZ25vcmVkRG9jdW1lbnRhdGlvblwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiIzMzFhYzg2YWQxMGI5NTBlOGVlZDdkYmU5ODVkNjIxZTViNjg1YzIwZWM0YzA1MjFhNjI4MWUzZTIyOGE3ZWE3Iiwic2VsZWN0ZWQiOiIzMzFhYzg2YWQxMGI5NTBlOGVlZDdkYmU5ODVkNjIxZTViNjg1YzIwZWM0YzA1MjFhNjI4MWUzZTIyOGE3ZWE3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVtb3ZlSWdub3JlZERvY3VtZW50YXRpb25cIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW1vdmVJZ25vcmVkRG9jdW1lbnRhdGlvblwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJhOGZmY2Y1MmRhY2E0OTQyYzViNjQyM2FkZjBmNjI0OTM1ZmYxNDE0MDAxYWEyYWZmNzU5OTc5MDI0MTRiZmJiIiwic2VsZWN0ZWQiOiJhOGZmY2Y1MmRhY2E0OTQyYzViNjQyM2FkZjBmNjI0OTM1ZmYxNDE0MDAxYWEyYWZmNzU5OTc5MDI0MTRiZmJiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVtb3ZlSWdub3JlZERvY3VtZW50YXRpb25cIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW1vdmVJZ25vcmVkRG9jdW1lbnRhdGlvblwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMTk2ZDk5MzQwYTJiYmJmMDBiOTExMGFkYzQ0ZDFlMzQ5NjQ1ZGVkZTgyN2FlZmYzMTI4MDc4NTI5MTcyMDU3ZSIsInNlbGVjdGVkIjoiMTk2ZDk5MzQwYTJiYmJmMDBiOTExMGFkYzQ0ZDFlMzQ5NjQ1ZGVkZTgyN2FlZmYzMTI4MDc4NTI5MTcyMDU3ZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbW92ZUlnbm9yZWREb2N1bWVudGF0aW9uXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbW92ZUlnbm9yZWREb2N1bWVudGF0aW9uXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYTJlMmE0ODNlYTI2NGI5OGY1NWUwNmI2MjNmYTYzYjYzMjc4MTU4ZTgzNzNmMmZlMDc0Yjc3NmZjMzU1YjM5ZCIsInNlbGVjdGVkIjoiYTJlMmE0ODNlYTI2NGI5OGY1NWUwNmI2MjNmYTYzYjYzMjc4MTU4ZTgzNzNmMmZlMDc0Yjc3NmZjMzU1YjM5ZCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbW92ZUlnbm9yZWREb2N1bWVudGF0aW9uXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW1vdmVJZ25vcmVkRG9jdW1lbnRhdGlvblwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYjdlZWY0MTE1NjE3MTBlZWFhM2Y4NDliMjQxMTAwYmJmZDI2ZThkZTAwOGI5MmM5NjRkN2QyOWIwYjBjNGI1NyIsInNlbGVjdGVkIjoiYjdlZWY0MTE1NjE3MTBlZWFhM2Y4NDliMjQxMTAwYmJmZDI2ZThkZTAwOGI5MmM5NjRkN2QyOWIwYjBjNGI1NyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbW92ZUlnbm9yZWREb2N1bWVudGF0aW9uXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiOTdmYTI4MmE0NTk0NjA4ZmIwYzQ4ZWMwNzk3MmYyNWU2NGUwOWM4MWJhZWZkOWJlMTAxMjU5Y2YwMDQxN2M2ZiIsInNlbGVjdGVkIjoiOTdmYTI4MmE0NTk0NjA4ZmIwYzQ4ZWMwNzk3MmYyNWU2NGUwOWM4MWJhZWZkOWJlMTAxMjU5Y2YwMDQxN2M2ZiIsImNvbmZpcm1lZCI6dHJ1ZX19 -->
<!-- odm:template-baseline:eyJ2ZXJzaW9uIjoxLCJjb21wb25lbnRUeXBlIjoiZ2VuZXJpYyIsInNlY3Rpb25zIjpbeyJwYXRoIjpbXSwiaGFzaCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJhbWJpZ3VvdXMiOmZhbHNlfSx7InBhdGgiOlt7ImxldmVsIjoxLCJ0aXRsZSI6IlRvIERvIiwib2NjdXJyZW5jZSI6MX1dLCJoYXNoIjoiOTUwMDRlN2Q2ZDQwNzQ5MzAzYzNiNTFiZWRmYWQ0M2RiMzczNjVjODU2YmVkMDE2ZTIyYjZkOWE1YWY4NGExNyIsImFtYmlndW91cyI6ZmFsc2V9LHsicGF0aCI6W3sibGV2ZWwiOjEsInRpdGxlIjoiVG8gRG8iLCJvY2N1cnJlbmNlIjoxfSx7ImxldmVsIjoyLCJ0aXRsZSI6IjEuIFNjb3BlIGFuZCBBUEkiLCJvY2N1cnJlbmNlIjoxfV0sImhhc2giOiJhMTFjYTMwMTZkZGYyNDFiZDVlZDJiMWFlZjY2OGE2NTFhZmRhN2EwYjQ3MGZiYTFhMTE2YTYwYzgxYTRlMmYxIiwiYW1iaWd1b3VzIjpmYWxzZX0seyJwYXRoIjpbeyJsZXZlbCI6MSwidGl0bGUiOiJUbyBEbyIsIm9jY3VycmVuY2UiOjF9LHsibGV2ZWwiOjIsInRpdGxlIjoiMi4gQmVoYXZpb3IgYW5kIHJlbGlhYmlsaXR5Iiwib2NjdXJyZW5jZSI6MX1dLCJoYXNoIjoiZTdjNGI1NTA5MzVlZDM0NTRlYmQ5ZGM2OWMwODJlZWYwMjA0YjkyODU3ODE1Yjc4MWRkMDFjNmJiNWM1NTQ5MSIsImFtYmlndW91cyI6ZmFsc2V9LHsicGF0aCI6W3sibGV2ZWwiOjEsInRpdGxlIjoiVG8gRG8iLCJvY2N1cnJlbmNlIjoxfSx7ImxldmVsIjoyLCJ0aXRsZSI6IjMuIEludGVncmF0aW9uIGFuZCBwZXJmb3JtYW5jZSIsIm9jY3VycmVuY2UiOjF9XSwiaGFzaCI6ImQ1M2E5OWE3MGVhNTE3MDE0NWI4MTI0NGJkZjUxNTc5MzQxMGRhMDIwYjUyNDJlMGYzMTY2YmM2NWUzMWI5MTciLCJhbWJpZ3VvdXMiOmZhbHNlfSx7InBhdGgiOlt7ImxldmVsIjoxLCJ0aXRsZSI6IlRvIERvIiwib2NjdXJyZW5jZSI6MX0seyJsZXZlbCI6MiwidGl0bGUiOiI0LiBUZXN0aW5nIGFuZCBjb21wbGV0aW9uIiwib2NjdXJyZW5jZSI6MX1dLCJoYXNoIjoiNWYwNGU2YzQ3ZDU1MDFiMDcwZTJmYjdjOGNhZmYwOWJiN2ViMjg2YTNhNDU3NDAzMzhkMDViYzlkMzg0NDJkYyIsImFtYmlndW91cyI6ZmFsc2V9LHsicGF0aCI6W3sibGV2ZWwiOjEsInRpdGxlIjoiVG8gRG8iLCJvY2N1cnJlbmNlIjoxfSx7ImxldmVsIjoyLCJ0aXRsZSI6IlJlbmRlcmluZyBhbmQgaW50ZXJhY3Rpb24iLCJvY2N1cnJlbmNlIjoxfV0sImhhc2giOiI5ZTM0MDI4ZmJhYjk2ZmIzNzJmNGJjMzBkMTE0MTk1ZDE5YTJkMzMzYWY1NzBlMzZlMDcyZjZmZGFlODY4MmU4IiwiYW1iaWd1b3VzIjpmYWxzZX0seyJwYXRoIjpbeyJsZXZlbCI6MSwidGl0bGUiOiJUbyBEbyIsIm9jY3VycmVuY2UiOjF9LHsibGV2ZWwiOjIsInRpdGxlIjoiUmV2aWV3IGFuZCBjb21wbGV0aW9uIiwib2NjdXJyZW5jZSI6MX1dLCJoYXNoIjoiZjNkODA4MWUxZDQ4OWI2ZGU1ZTM4N2Y3NzljZDUwMTFhMzE0OWNjNTFjYTIzYzBmYmZhYWZmNjBhMjkyMzIwZCIsImFtYmlndW91cyI6ZmFsc2V9XX0 -->

<!-- DOC-BODY -->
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
- [ ] Implementation and documentation are reviewed and approved.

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
