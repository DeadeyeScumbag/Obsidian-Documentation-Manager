---
fileName: "[propsEditor.ts](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/commands/propsEditor.ts)"
componentType: generic
Status: alpha
Platforms: Both
lastReviewed: 2026-12-08
reviewedBy: ""
Author:
  - deadman
whereUsed: []
---
# openPropsEditor
---
<!-- id:functionDescription -->
Opens the properties editor for a given Markdown document, allowing the user to view and edit its frontmatter properties.
<!-- /id:functionDescription -->
<!-- odm:description-hash:16527e11979e8cac0264eb706a343a75d67223cdb670cecc865595260d55eaeb -->
## Arguments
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
<!-- id:propsTable.targetPath -->
<tr>
<!-- id:propsTable.targetPath.name -->
<td style="vertical-align: middle;"><code>targetPath</code></td>
<!-- /id:propsTable.targetPath.name -->
<!-- id:propsTable.targetPath.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.targetPath.type -->
<!-- id:propsTable.targetPath.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.targetPath.req -->
<!-- id:propsTable.targetPath.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.targetPath.default -->
<!-- id:propsTable.targetPath.desciption -->
<td style="vertical-align: middle;">The path to the target Markdown document.</td>
<!-- /id:propsTable.targetPath.desciption -->
</tr>
<!-- /id:propsTable.targetPath -->
<!-- id:propsTable.sourcePath -->
<tr>
<!-- id:propsTable.sourcePath.name -->
<td style="vertical-align: middle;"><code>sourcePath</code></td>
<!-- /id:propsTable.sourcePath.name -->
<!-- id:propsTable.sourcePath.type -->
<td style="vertical-align: middle; text-align: center;"><code>string | undefined</code></td>
<!-- /id:propsTable.sourcePath.type -->
<!-- id:propsTable.sourcePath.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.sourcePath.req -->
<!-- id:propsTable.sourcePath.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.sourcePath.default -->
<!-- id:propsTable.sourcePath.desciption -->
<td style="vertical-align: middle;">Optional path to the source Markdown document for resolving defaults.</td>
<!-- /id:propsTable.sourcePath.desciption -->
</tr>
<!-- /id:propsTable.sourcePath -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;void&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
A promise that resolves when the properties editor has been opened and any changes have been applied.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:2e632f48557d5b16f3a460acd071d94984429c5d889e8d5cb9a97a0bbb28978d -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
// targetPath: string (required) - The path to the target Markdown document.
// sourcePath: string | undefined (optional) - Optional path to the source Markdown document for resolving defaults.
await openPropsEditor(targetPath, sourcePath);
```
<!-- /id:example -->
<!-- odm:example-hash:db11b3f24b6fb9b9f5efe802afb5d7919aa7dc72863f8fbcca402d7dc81e0460 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `getRelPath`, `relativePath.startsWith`, `vscode.window.showErrorMessage`, `fs.readFile`, `String`, `FRONT_MATTER_REGEX.exec`, `YAML.parse`, `Array.isArray`, `Object.keys(CUSTOM_DOC_PROPS).filter`, `Object.keys`, `getCustomDocDefaults`, `Object.fromEntries`, `Object.entries(CUSTOM_DOC_PROPS).filter`, `Object.entries`, ``Object.entries(properties)
    .filter(([key]) => !HIDDEN_EDITOR_PROPERTIES.has(key))
    .filter(([, value]) => isUntypedDocPropertyValue(value))
    .map(([key, value]) => {
      const field = DOC_PROPERTY_DEFINITIONS[key];
      const allowed = getDocPropertyOptions(
        key,
        DOC_PROPERTY_DEFINITIONS,
        COMPONENT_KINDS,
      );
      const options = field ? allowed : (selectOptions[key] ?? []);
      const isArray = field
        ? field.type === "list" || field.type === "tags"
        : Array.isArray(value);
      if (options.length && !isArray) {
        const label = PROPERTY_LABELS[key] ?? key;
        if (
          (key === "Status" || key === "Platforms") &&
          options.every((option) => typeof option === "string")
        ) {
          return createChipField(
            key,
            label,
            typeof value === "string" ? value : "",
            options.filter(
              (option): option is string => typeof option === "string",
            ),
          );
        }

        if (options.every((option) => typeof option === "string")) {
          return createSelectField(
            key,
            label,
            typeof value === "string" ? value : "",
            options.filter(
              (option): option is string => typeof option === "string",
            ),
          );
        }
        const selected = options.some((option) => option === value);
        const choices = options
          .map(
            (option) =>
              `<option value="${escapeHtml(JSON.stringify(option))}"${option === value ? " selected" : ""}>${escapeHtml(String(option))}</option>`,
          )
          .join("");
        const placeholder = selected
          ? ""
          : '<option value="" selected disabled>Choose a valid value</option>';
        return `<label><span>${escapeHtml(label)}</span><select name="${escapeHtml(key)}" data-kind="scalar" required>${placeholder}${choices}</select></label>`;
      }

      const initialValue = isArray
        ? JSON.stringify(value)
        : String(value ?? "");
      const type =
        field?.type ??
        (typeof value === "boolean"
          ? "checkbox"
          : typeof value === "number"
            ? "number"
            : "text");
      const invalid =
        field && !isDocPropertyValue(field.type, value, allowed)
          ? ' data-invalid-value="true"'
          : "";
      const control = isArray
        ? `<textarea name="${escapeHtml(key)}" data-kind="list">${escapeHtml(initialValue)}</textarea>`
        : type === "checkbox"
          ? `<input type="checkbox" name="${escapeHtml(key)}" data-kind="checkbox"${value === true ? " checked" : ""}${invalid} />`
          : `<input type="${type === "number" ? "number" : type === "date" ? "date" : type === "datetime" ? "datetime-local" : "text"}" name="${escapeHtml(key)}" value="${escapeHtml(initialValue)}"${type === "number" ? ' step="any"' : ""}${type === "number" || type === "date" || type === "datetime" ? " required" : ""}${key === "componentType" ? " disabled" : ""}${invalid} />`;

      return `<label><span>${escapeHtml(key)}</span>${control}</label>`;
    })
    .join``, `Object.entries(properties)
    .filter(([key]) => !HIDDEN_EDITOR_PROPERTIES.has(key))
    .filter(([, value]) => isUntypedDocPropertyValue(value))
    .map`, `Object.entries(properties)
    .filter(([key]) => !HIDDEN_EDITOR_PROPERTIES.has(key))
    .filter`, `Object.entries(properties)
    .filter`, `vscode.window.createWebviewPanel`, `Promise.resolve`, `panel.webview.onDidReceiveMessage`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:29446f05de03c3416f1f158f6c5546328ca5b21b4a1bfa76121c5c694ac0f896 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `../config`, `../fileSync/paths`, `vscode`, `node:fs/promises`, `yaml`, `../fileSync/markdown/blocks/docProps`, `../config/docProperties`, `../fileSync/markdown/blocks/yamlHeader`, `../fileSync/markdown/documentGuard`, `../fileSync/markdown/crud`, `../fileSync/markdown/obsidianLinkUpdates`, `../fileSync/scheduling`, `../fileSync/fileSystem`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:f2948c25137196c7e4bd87cb95b5ba67d0d32ec1f28b983998d15a45c6ca7b33 -->


---
<br>
<br>

## Bugs
---
<!-- id:bugs -->

<!-- /id:bugs -->
<!-- component-type:generic -->

<!-- odm:generated-baseline:eyJbXCJvcGVuUHJvcHNFZGl0b3JcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiJjZDM0Njc4NWQzYzYxNzI0OWYzMTZkNDYwY2Y3YzYyOGY4YWM0ZjNhYTBiMWJjZDJlZmJiZjk1ODMxMzQ4MzNhIiwic2VsZWN0ZWQiOiJjZDM0Njc4NWQzYzYxNzI0OWYzMTZkNDYwY2Y3YzYyOGY4YWM0ZjNhYTBiMWJjZDJlZmJiZjk1ODMxMzQ4MzNhIiwiY29uZmlybWVkIjp0cnVlfSwiW1wib3BlblByb3BzRWRpdG9yXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjE2NTI3ZTExOTc5ZThjYWMwMjY0ZWI3MDZhMzQzYTc1ZDY3MjIzY2RiNjcwY2VjYzg2NTU5NTI2MGQ1NWVhZWIiLCJzZWxlY3RlZCI6IjE2NTI3ZTExOTc5ZThjYWMwMjY0ZWI3MDZhMzQzYTc1ZDY3MjIzY2RiNjcwY2VjYzg2NTU5NTI2MGQ1NWVhZWIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvcGVuUHJvcHNFZGl0b3JcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvcGVuUHJvcHNFZGl0b3JcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9wZW5Qcm9wc0VkaXRvclwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9wZW5Qcm9wc0VkaXRvclwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI0ZGQyM2Q2MjA2ZDg3YTI4MTQ3NWQxZDViYjZlMWQ2MzlhMjMwMDZhMTg1YmY5YTFlNmJjODllNjZkZWQzNTY4Iiwic2VsZWN0ZWQiOiI0ZGQyM2Q2MjA2ZDg3YTI4MTQ3NWQxZDViYjZlMWQ2MzlhMjMwMDZhMTg1YmY5YTFlNmJjODllNjZkZWQzNTY4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wib3BlblByb3BzRWRpdG9yXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wib3BlblByb3BzRWRpdG9yXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjUzZDc4OWEwNzI5ZjM0YjgxYmQzNmUwOGY1N2NhMzBmODZiYzQ2MjI3NDMzNWE5MjEyNTNlZmUzYjEyZmZlMjciLCJzZWxlY3RlZCI6IjUzZDc4OWEwNzI5ZjM0YjgxYmQzNmUwOGY1N2NhMzBmODZiYzQ2MjI3NDMzNWE5MjEyNTNlZmUzYjEyZmZlMjciLCJjb25maXJtZWQiOnRydWV9LCJbXCJvcGVuUHJvcHNFZGl0b3JcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvcGVuUHJvcHNFZGl0b3JcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiMmU2MzJmNDg1NTdkNWIxNmYzYTQ2MGFjZDA3MWQ5NDk4NDQyOWM1ZDg4OWU4ZDVjYjlhOTdhMGJiYjI4OTc4ZCIsInNlbGVjdGVkIjoiMmU2MzJmNDg1NTdkNWIxNmYzYTQ2MGFjZDA3MWQ5NDk4NDQyOWM1ZDg4OWU4ZDVjYjlhOTdhMGJiYjI4OTc4ZCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9wZW5Qcm9wc0VkaXRvclwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9wZW5Qcm9wc0VkaXRvclwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJkYjExYjNmMjRiNmZiOWI5ZjVlZmU4MDJhZmI1ZDc5MTlhYTdkYzcyODYzZjhmYmNjYTQwMmQ3ZGM4MWUwNDYwIiwic2VsZWN0ZWQiOiJkYjExYjNmMjRiNmZiOWI5ZjVlZmU4MDJhZmI1ZDc5MTlhYTdkYzcyODYzZjhmYmNjYTQwMmQ3ZGM4MWUwNDYwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wib3BlblByb3BzRWRpdG9yXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wib3BlblByb3BzRWRpdG9yXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIyOTQ0NmYwNWRlMDNjMzQxNmYxZjE1OGY2YzU1NDYzMjhjYTViMjFiNGExYmZhNzYxMjFjNWM2OTRhYzBmODk2Iiwic2VsZWN0ZWQiOiIyOTQ0NmYwNWRlMDNjMzQxNmYxZjE1OGY2YzU1NDYzMjhjYTViMjFiNGExYmZhNzYxMjFjNWM2OTRhYzBmODk2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wib3BlblByb3BzRWRpdG9yXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9wZW5Qcm9wc0VkaXRvclwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvcGVuUHJvcHNFZGl0b3JcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9wZW5Qcm9wc0VkaXRvclwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiZjI5NDhjMjUxMzcxOTZjN2U0YmQ4N2NiOTViNWJhNjdkMGQzMmVjMWYyOGI5ODM5OThkMTVhNDVjNmNhN2IzMyIsInNlbGVjdGVkIjoiZjI5NDhjMjUxMzcxOTZjN2U0YmQ4N2NiOTViNWJhNjdkMGQzMmVjMWYyOGI5ODM5OThkMTVhNDVjNmNhN2IzMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9wZW5Qcm9wc0VkaXRvclwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6Ijk3ZmEyODJhNDU5NDYwOGZiMGM0OGVjMDc5NzJmMjVlNjRlMDljODFiYWVmZDliZTEwMTI1OWNmMDA0MTdjNmYiLCJzZWxlY3RlZCI6Ijk3ZmEyODJhNDU5NDYwOGZiMGM0OGVjMDc5NzJmMjVlNjRlMDljODFiYWVmZDliZTEwMTI1OWNmMDA0MTdjNmYiLCJjb25maXJtZWQiOnRydWV9fQ -->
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
