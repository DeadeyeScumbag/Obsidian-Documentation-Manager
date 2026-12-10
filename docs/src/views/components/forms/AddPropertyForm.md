---
fileName: "[AddPropertyForm.tsx](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/views/components/forms/AddPropertyForm.tsx)"
componentType: reactComponent
Status: alpha
Platforms: Both
lastReviewed: 2026-12-08
reviewedBy: ""
Author:
  - deadman
whereUsed:
  - "[ActivityPanel](src/views/components/ActivityPanel.md)"
---
# AddPropertyForm
---
<!-- id:functionDescription -->
Renders an expandable form for adding a custom document property.
<!-- /id:functionDescription -->
<!-- odm:description-hash:6c54150c477d475052528f0d4ea51c8a177591d6065b68d8756e45729ad5f4cb -->
## Properties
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
<!-- id:propsTable.busy -->
<tr>
<!-- id:propsTable.busy.name -->
<td style="vertical-align: middle;"><code>busy</code></td>
<!-- /id:propsTable.busy.name -->
<!-- id:propsTable.busy.type -->
<td style="vertical-align: middle; text-align: center;"><code>boolean</code></td>
<!-- /id:propsTable.busy.type -->
<!-- id:propsTable.busy.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.busy.req -->
<!-- id:propsTable.busy.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.busy.default -->
<!-- id:propsTable.busy.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.busy.desciption -->
</tr>
<!-- /id:propsTable.busy -->
<!-- id:propsTable.error -->
<tr>
<!-- id:propsTable.error.name -->
<td style="vertical-align: middle;"><code>error</code></td>
<!-- /id:propsTable.error.name -->
<!-- id:propsTable.error.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.error.type -->
<!-- id:propsTable.error.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.error.req -->
<!-- id:propsTable.error.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.error.default -->
<!-- id:propsTable.error.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.error.desciption -->
</tr>
<!-- /id:propsTable.error -->
<!-- id:propsTable.existingNames -->
<tr>
<!-- id:propsTable.existingNames.name -->
<td style="vertical-align: middle;"><code>existingNames</code></td>
<!-- /id:propsTable.existingNames.name -->
<!-- id:propsTable.existingNames.type -->
<td style="vertical-align: middle; text-align: center;"><code>string[]</code></td>
<!-- /id:propsTable.existingNames.type -->
<!-- id:propsTable.existingNames.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.existingNames.req -->
<!-- id:propsTable.existingNames.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.existingNames.default -->
<!-- id:propsTable.existingNames.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.existingNames.desciption -->
</tr>
<!-- /id:propsTable.existingNames -->
<!-- id:propsTable.componentKinds -->
<tr>
<!-- id:propsTable.componentKinds.name -->
<td style="vertical-align: middle;"><code>componentKinds</code></td>
<!-- /id:propsTable.componentKinds.name -->
<!-- id:propsTable.componentKinds.type -->
<td style="vertical-align: middle; text-align: center;"><code>string[]</code></td>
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
<!-- id:propsTable.onAdd -->
<tr>
<!-- id:propsTable.onAdd.name -->
<td style="vertical-align: middle;"><code>onAdd</code></td>
<!-- /id:propsTable.onAdd.name -->
<!-- id:propsTable.onAdd.type -->
<td style="vertical-align: middle; text-align: center;"><code>(name: string, field: DocPropertyDefinition) => void</code></td>
<!-- /id:propsTable.onAdd.type -->
<!-- id:propsTable.onAdd.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.onAdd.req -->
<!-- id:propsTable.onAdd.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.onAdd.default -->
<!-- id:propsTable.onAdd.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.onAdd.desciption -->
</tr>
<!-- /id:propsTable.onAdd -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: JSX.Element
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The add-property control and form.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:ecfa6b52aae8560f1911c194c3ed2a06a5361cac3d47f57ad957a60bacd59742 -->

<!-- id:example -->
### Usage example

```tsx
// Replace argument placeholders with values from your application.
// arg1: { busy: boolean; error: string; existingNames: string[]; componentKinds: string[]; onAdd(name: string, field: DocPropertyDefinition): void; } (required) - The form properties.
<AddPropertyForm busy={busy} error={error} existingNames={existingNames} componentKinds={componentKinds} onAdd={onAdd} />;
```

Returned component structure (schematic; props, HTML elements, and conditions omitted):

```text
<DocPropertyCreationForm />
<StatusMessage />
```
<!-- /id:example -->
<!-- odm:example-hash:72c472da28f60e8e2b961eac255b0078822411629aed5f4b81a2b218608db96a -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `useState`, `useRef`, `useEffect`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:01f6b2191dc4cc6a5668b76d6b370152cf80de907a18cfe44103dea76574f3b3 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `react`, `../../../config/docProperties`, `./DocPropsEditor`, `../display/StatusMessage`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:853bbdf40c0fedd1b87cd17f679842125c438db2a300ff16df7791ee4844dd0e -->


---
<br>
<br>

## Bugs
---
<!-- id:bugs -->

<!-- /id:bugs -->
<!-- component-type:reactComponent -->

<!-- odm:generated-baseline:eyJbXCJBZGRQcm9wZXJ0eUZvcm1cIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiIzYzA3ZDBkMzFmYTBhMjE4MGNiZDhlZWNlZjM1NDZjNmZlZTE0ZjdjNDM1NGNhZTU2MDYxZmUyOGEzNDRhMGZmIiwic2VsZWN0ZWQiOiIzYzA3ZDBkMzFmYTBhMjE4MGNiZDhlZWNlZjM1NDZjNmZlZTE0ZjdjNDM1NGNhZTU2MDYxZmUyOGEzNDRhMGZmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiQWRkUHJvcGVydHlGb3JtXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjZjNTQxNTBjNDc3ZDQ3NTA1MjUyOGYwZDRlYTUxYzhhMTc3NTkxZDYwNjViNjhkODc1NmU0NTcyOWFkNWY0Y2IiLCJzZWxlY3RlZCI6IjZjNTQxNTBjNDc3ZDQ3NTA1MjUyOGYwZDRlYTUxYzhhMTc3NTkxZDYwNjViNjhkODc1NmU0NTcyOWFkNWY0Y2IiLCJjb25maXJtZWQiOnRydWV9LCJbXCJBZGRQcm9wZXJ0eUZvcm1cIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJBZGRQcm9wZXJ0eUZvcm1cIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkFkZFByb3BlcnR5Rm9ybVwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkFkZFByb3BlcnR5Rm9ybVwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiJjNWMxNmY5NDY1YTY0NTgwYWM1M2UzM2E0MWZkNzc1MDZjMDNlMDdiMWQ1ZWM0MTM2ZDEwM2NhMjk2YzQ1NDQzIiwic2VsZWN0ZWQiOiJjNWMxNmY5NDY1YTY0NTgwYWM1M2UzM2E0MWZkNzc1MDZjMDNlMDdiMWQ1ZWM0MTM2ZDEwM2NhMjk2YzQ1NDQzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiQWRkUHJvcGVydHlGb3JtXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiQWRkUHJvcGVydHlGb3JtXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjBiOTU2MjVkZmVmZjczMDI0MmY0ZjIxOTMzZDUwZGRiNmFiYzI5YzdkODljOWU4NzkzN2FhMGZiZmE2NjkzMTMiLCJzZWxlY3RlZCI6IjBiOTU2MjVkZmVmZjczMDI0MmY0ZjIxOTMzZDUwZGRiNmFiYzI5YzdkODljOWU4NzkzN2FhMGZiZmE2NjkzMTMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJBZGRQcm9wZXJ0eUZvcm1cIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJBZGRQcm9wZXJ0eUZvcm1cIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiZWNmYTZiNTJhYWU4NTYwZjE5MTFjMTk0YzNlZDJhMDZhNTM2MWNhYzNkNDdmNTdhZDk1N2E2MGJhY2Q1OTc0MiIsInNlbGVjdGVkIjoiZWNmYTZiNTJhYWU4NTYwZjE5MTFjMTk0YzNlZDJhMDZhNTM2MWNhYzNkNDdmNTdhZDk1N2E2MGJhY2Q1OTc0MiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkFkZFByb3BlcnR5Rm9ybVwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkFkZFByb3BlcnR5Rm9ybVwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3MmM0NzJkYTI4ZjYwZThlMmI5NjFlYWMyNTViMDA3ODgyMjQxMTYyOWFlZDVmNGI4MWEyYjIxODYwOGRiOTZhIiwic2VsZWN0ZWQiOiI3MmM0NzJkYTI4ZjYwZThlMmI5NjFlYWMyNTViMDA3ODgyMjQxMTYyOWFlZDVmNGI4MWEyYjIxODYwOGRiOTZhIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiQWRkUHJvcGVydHlGb3JtXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiQWRkUHJvcGVydHlGb3JtXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWY2YjIxOTFkYzRjYzZhNTY2OGI3NmQ2YjM3MDE1MmNmODBkZTkwN2ExOGNmZTQ0MTAzZGVhNzY1NzRmM2IzIiwic2VsZWN0ZWQiOiIwMWY2YjIxOTFkYzRjYzZhNTY2OGI3NmQ2YjM3MDE1MmNmODBkZTkwN2ExOGNmZTQ0MTAzZGVhNzY1NzRmM2IzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiQWRkUHJvcGVydHlGb3JtXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkFkZFByb3BlcnR5Rm9ybVwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJBZGRQcm9wZXJ0eUZvcm1cIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkFkZFByb3BlcnR5Rm9ybVwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiODUzYmJkZjQwYzBmZWRkMWI4N2NkMTdmNjc5ODQyMTI1YzQzOGRiMmEzMDBmZjE2ZGY3NzkxZWU0ODQ0ZGQwZSIsInNlbGVjdGVkIjoiODUzYmJkZjQwYzBmZWRkMWI4N2NkMTdmNjc5ODQyMTI1YzQzOGRiMmEzMDBmZjE2ZGY3NzkxZWU0ODQ0ZGQwZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkFkZFByb3BlcnR5Rm9ybVwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6Ijk3ZmEyODJhNDU5NDYwOGZiMGM0OGVjMDc5NzJmMjVlNjRlMDljODFiYWVmZDliZTEwMTI1OWNmMDA0MTdjNmYiLCJzZWxlY3RlZCI6Ijk3ZmEyODJhNDU5NDYwOGZiMGM0OGVjMDc5NzJmMjVlNjRlMDljODFiYWVmZDliZTEwMTI1OWNmMDA0MTdjNmYiLCJjb25maXJtZWQiOnRydWV9fQ -->
<!-- odm:template-baseline:eyJ2ZXJzaW9uIjoxLCJjb21wb25lbnRUeXBlIjoicmVhY3RDb21wb25lbnQiLCJzZWN0aW9ucyI6W3sicGF0aCI6W10sImhhc2giOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiYW1iaWd1b3VzIjpmYWxzZX0seyJwYXRoIjpbeyJsZXZlbCI6MiwidGl0bGUiOiJDb21wb25lbnQgY29udHJhY3QiLCJvY2N1cnJlbmNlIjoxfV0sImhhc2giOiJkMmEwMGMyMTQ2ZmMyNjlhMThhMTlhMGNhYTc1ZDQxNDRhYmRmNjgzZTExNjAxNDVhYzNkYzA5ZjBhNzM2ZjQyIiwiYW1iaWd1b3VzIjpmYWxzZX0seyJwYXRoIjpbeyJsZXZlbCI6MSwidGl0bGUiOiJUbyBEbyIsIm9jY3VycmVuY2UiOjF9XSwiaGFzaCI6Ijk1MDA0ZTdkNmQ0MDc0OTMwM2MzYjUxYmVkZmFkNDNkYjM3MzY1Yzg1NmJlZDAxNmUyMmI2ZDlhNWFmODRhMTciLCJhbWJpZ3VvdXMiOmZhbHNlfSx7InBhdGgiOlt7ImxldmVsIjoxLCJ0aXRsZSI6IlRvIERvIiwib2NjdXJyZW5jZSI6MX0seyJsZXZlbCI6MiwidGl0bGUiOiIxLiBBUEkgYW5kIHJlbmRlcmluZyIsIm9jY3VycmVuY2UiOjF9XSwiaGFzaCI6ImE5NWY4Yjg4ZmI0NjNmMmEwY2VhMWQwMjNiNWIyNDY2OTIzYzA1ZTMzNDAyZjU1NmU1NTQ1N2MzMWEyZGFiNTIiLCJhbWJpZ3VvdXMiOmZhbHNlfSx7InBhdGgiOlt7ImxldmVsIjoxLCJ0aXRsZSI6IlRvIERvIiwib2NjdXJyZW5jZSI6MX0seyJsZXZlbCI6MiwidGl0bGUiOiIyLiBBY2Nlc3NpYmlsaXR5IGFuZCBwcmVzZW50YXRpb24iLCJvY2N1cnJlbmNlIjoxfV0sImhhc2giOiIwY2ZiYThiNTBjZjZlNTI5YjM3NzY1OGNkNzY5ZTI4ODdkNjJkOGExMjdhNjA2NTkwNjQ4NzYwNWZjNTRhOWFkIiwiYW1iaWd1b3VzIjpmYWxzZX0seyJwYXRoIjpbeyJsZXZlbCI6MSwidGl0bGUiOiJUbyBEbyIsIm9jY3VycmVuY2UiOjF9LHsibGV2ZWwiOjIsInRpdGxlIjoiMy4gVmVyaWZpY2F0aW9uIiwib2NjdXJyZW5jZSI6MX1dLCJoYXNoIjoiMjlhM2ZiODhhNjk0MWRlMmRmMDRhOTViMjk4ZmExNjJjNWE2ZjY1ZTk5Y2FiZGY4M2FlYWU5ZWVhNjgzNDU4MSIsImFtYmlndW91cyI6ZmFsc2V9LHsicGF0aCI6W3sibGV2ZWwiOjEsInRpdGxlIjoiVG8gRG8iLCJvY2N1cnJlbmNlIjoxfSx7ImxldmVsIjoyLCJ0aXRsZSI6IlJlbmRlcmluZyBhbmQgaW50ZXJhY3Rpb24iLCJvY2N1cnJlbmNlIjoxfV0sImhhc2giOiI5ZTM0MDI4ZmJhYjk2ZmIzNzJmNGJjMzBkMTE0MTk1ZDE5YTJkMzMzYWY1NzBlMzZlMDcyZjZmZGFlODY4MmU4IiwiYW1iaWd1b3VzIjpmYWxzZX0seyJwYXRoIjpbeyJsZXZlbCI6MSwidGl0bGUiOiJUbyBEbyIsIm9jY3VycmVuY2UiOjF9LHsibGV2ZWwiOjIsInRpdGxlIjoiUmV2aWV3IGFuZCBjb21wbGV0aW9uIiwib2NjdXJyZW5jZSI6MX1dLCJoYXNoIjoiZjNkODA4MWUxZDQ4OWI2ZGU1ZTM4N2Y3NzljZDUwMTFhMzE0OWNjNTFjYTIzYzBmYmZhYWZmNjBhMjkyMzIwZCIsImFtYmlndW91cyI6ZmFsc2V9XX0 -->

<!-- DOC-BODY -->
## Component contract

---

- **Purpose and markup:** [Semantic HTML, children, and composition rules]
- **Props and events:** [Controlled state, defaults, refs, and event forwarding]
- **Runtime:** [Client-only behavior, server rendering, or both]
- **Interaction:** [Keyboard, pointer, focus, and disabled behavior if interactive]

# To Do

---

## 1. API and rendering

---

- [ ] Props and supported children are typed without leaking invalid attributes into the DOM.
- [ ] Native HTML semantics are used before adding custom ARIA roles.
- [ ] Controlled values and initial/default values are not mixed unintentionally.
- [ ] Render remains pure; effects clean up listeners, timers, and async work.
- [ ] Browser-only APIs are not accessed during server render.
- [ ] IDs and initial content remain consistent across server render and hydration.
- [ ] Raw HTML is avoided or sanitized through a trusted, documented boundary.

## 2. Accessibility and presentation

---

- [ ] Interactive elements have names, keyboard support, visible focus, and appropriate state.
- [ ] Links navigate and buttons perform actions; form button types are intentional.
- [ ] Loading, empty, error, and disabled states are checked only if implemented.
- [ ] Zoom, narrow viewports, long content, themes, and reduced motion remain usable.
- [ ] Event/ref forwarding preserves consumer behavior and documented composition.
- [ ] Memoization and expensive rendering optimizations are based on evidence.

## 3. Verification

---

- [ ] React Testing Library tests exercise rendered roles, content, and user-visible outcomes.
- [ ] Browser checks cover layout, focus, keyboard input, and hydration where relevant.
- [ ] Examples show supported variants and state ownership.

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
