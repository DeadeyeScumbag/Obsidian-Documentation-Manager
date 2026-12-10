---
fileName: "[jsDocDiagnostics.ts](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/editorFeatures/jsDocDiagnostics.ts)"
componentType: generic
Status: alpha
Platforms: Both
lastReviewed: 2026-12-08
reviewedBy: ""
Author:
  - deadman
whereUsed: []
---
# registerJsDocDiagnostics
---
<!-- id:functionDescription -->
Register live warnings for JSDoc descriptions in watched source files.
<!-- /id:functionDescription -->
<!-- odm:description-hash:82462d5eaffa84b1192699a06681265c2b1253e00c8ec949fce7b0545c50e8eb -->

<!-- id:returns -->
### Returns: vscode.Disposable
<!-- /id:returns -->
<!-- id:function-returnDetails -->
A disposable that removes the warnings and listeners.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:8ae8b9bfe0f6fb3d701935b9bcc8a8a85852e9b0b85462a0bd4fdf4ace43c263 -->

<!-- id:example -->
### Usage example

```ts
const result = registerJsDocDiagnostics();
// result: vscode.Disposable
```
<!-- /id:example -->
<!-- odm:example-hash:43e867c8c2f62d1ea6ffb4c99f262ced8dd4ccf500dae9f2450e9b64bc9842fc -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `vscode.languages.createDiagnosticCollection`, `vscode.workspace.onDidOpenTextDocument`, `vscode.workspace.onDidChangeTextDocument`, `vscode.workspace.onDidCloseTextDocument`, `vscode.workspace.onDidChangeConfiguration`, `vscode.workspace.onDidChangeWorkspaceFolders`, `refresh`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:beb25a73c26f2d2bb91fe3a1dbafb5fae8243c3ee38baf9bc6a1a76ba780c1ad -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `vscode`, `ts-morph`, `../config/config`, `node:path`, `../fileSync/paths`, `node:fs`, `../fileSync/tsParsing/functionDeclarations`, `../fileSync/tsParsing/functions`, `../fileSync/tsParsing/jsDocHealth`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:99b3524db8a65de79e3373fbcffce9617527a35796dc32fcaf960b6272fca190 -->


---
<br>
<br>

## Bugs
---
<!-- id:bugs -->

<!-- /id:bugs -->
<!-- component-type:generic -->

<!-- odm:generated-baseline:eyJbXCJyZWdpc3RlckpzRG9jRGlhZ25vc3RpY3NcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiIxZDI5MTBmNmEyYzUzZTM1Y2E0MGU1NTIxZDI4M2M1NmVmYjc3MDIyY2MwY2YzMzBhOGJjY2IyNTY3MjljMzgxIiwic2VsZWN0ZWQiOiIxZDI5MTBmNmEyYzUzZTM1Y2E0MGU1NTIxZDI4M2M1NmVmYjc3MDIyY2MwY2YzMzBhOGJjY2IyNTY3MjljMzgxIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVnaXN0ZXJKc0RvY0RpYWdub3N0aWNzXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjgyNDYyZDVlYWZmYTg0YjExOTI2OTlhMDY2ODEyNjVjMmIxMjUzZTAwYzhlYzk0OWZjZTdiMDU0NWM1MGU4ZWIiLCJzZWxlY3RlZCI6IjgyNDYyZDVlYWZmYTg0YjExOTI2OTlhMDY2ODEyNjVjMmIxMjUzZTAwYzhlYzk0OWZjZTdiMDU0NWM1MGU4ZWIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWdpc3RlckpzRG9jRGlhZ25vc3RpY3NcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWdpc3RlckpzRG9jRGlhZ25vc3RpY3NcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMTAyM2VjMGVkNmFkMmFkMGQ1YWMzZjQ2YmU5Y2U0ZTg5YWVhMzVhZjBmMmQ5Y2M1YmM4MjE4ZDVkNWQzYjk0OCIsInNlbGVjdGVkIjoiMTAyM2VjMGVkNmFkMmFkMGQ1YWMzZjQ2YmU5Y2U0ZTg5YWVhMzVhZjBmMmQ5Y2M1YmM4MjE4ZDVkNWQzYjk0OCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlZ2lzdGVySnNEb2NEaWFnbm9zdGljc1wiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlZ2lzdGVySnNEb2NEaWFnbm9zdGljc1wiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI4YWU4YjliZmUwZjZmYjNkNzAxOTM1YjliY2M4YThhODU4NTJlOWIwYjg1NDYyYTBiZDRmZGY0YWNlNDNjMjYzIiwic2VsZWN0ZWQiOiI4YWU4YjliZmUwZjZmYjNkNzAxOTM1YjliY2M4YThhODU4NTJlOWIwYjg1NDYyYTBiZDRmZGY0YWNlNDNjMjYzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVnaXN0ZXJKc0RvY0RpYWdub3N0aWNzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVnaXN0ZXJKc0RvY0RpYWdub3N0aWNzXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjQzZTg2N2M4YzJmNjJkMWVhNmZmYjRjOTlmMjYyY2VkOGRkNGNjZjUwMGRhZTlmMjQ1MGU5YjY0YmM5ODQyZmMiLCJzZWxlY3RlZCI6IjQzZTg2N2M4YzJmNjJkMWVhNmZmYjRjOTlmMjYyY2VkOGRkNGNjZjUwMGRhZTlmMjQ1MGU5YjY0YmM5ODQyZmMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWdpc3RlckpzRG9jRGlhZ25vc3RpY3NcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWdpc3RlckpzRG9jRGlhZ25vc3RpY3NcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6ImJlYjI1YTczYzI2ZjJkMmJiOTFmZTNhMWRiYWZiNWZhZTgyNDNjM2VlMzhiYWY5YmM2YTFhNzZiYTc4MGMxYWQiLCJzZWxlY3RlZCI6ImJlYjI1YTczYzI2ZjJkMmJiOTFmZTNhMWRiYWZiNWZhZTgyNDNjM2VlMzhiYWY5YmM2YTFhNzZiYTc4MGMxYWQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWdpc3RlckpzRG9jRGlhZ25vc3RpY3NcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVnaXN0ZXJKc0RvY0RpYWdub3N0aWNzXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlZ2lzdGVySnNEb2NEaWFnbm9zdGljc1wiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVnaXN0ZXJKc0RvY0RpYWdub3N0aWNzXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI5OWIzNTI0ZGI4YTY1ZGU3OWUzMzczZmJjZmZjZTk2MTc1MjdhMzU3OTZkYzMyZmNhZjk2MGI2MjcyZmNhMTkwIiwic2VsZWN0ZWQiOiI5OWIzNTI0ZGI4YTY1ZGU3OWUzMzczZmJjZmZjZTk2MTc1MjdhMzU3OTZkYzMyZmNhZjk2MGI2MjcyZmNhMTkwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVnaXN0ZXJKc0RvY0RpYWdub3N0aWNzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiOTdmYTI4MmE0NTk0NjA4ZmIwYzQ4ZWMwNzk3MmYyNWU2NGUwOWM4MWJhZWZkOWJlMTAxMjU5Y2YwMDQxN2M2ZiIsInNlbGVjdGVkIjoiOTdmYTI4MmE0NTk0NjA4ZmIwYzQ4ZWMwNzk3MmYyNWU2NGUwOWM4MWJhZWZkOWJlMTAxMjU5Y2YwMDQxN2M2ZiIsImNvbmZpcm1lZCI6dHJ1ZX19 -->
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
