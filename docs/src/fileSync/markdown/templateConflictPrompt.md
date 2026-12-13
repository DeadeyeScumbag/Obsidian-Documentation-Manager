---
fileName: "[templateConflictPrompt.ts](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/fileSync/markdown/templateConflictPrompt.ts)"
componentType: generic
Status: alpha
Platforms: Both
lastReviewed: 2026-12-08
reviewedBy: ""
Author:
  - deadman
whereUsed:
  - "[crud](src/fileSync/markdown/crud.md)"
---
# chooseTemplateSections
---
<!-- id:functionDescription -->
Prompts for which existing sections to retain during a template update.
<!-- /id:functionDescription -->
<!-- odm:description-hash:5b3905a0561ffd312b1098e7917efcfee94c6d0a8af7aedf3ea0ee5d82b74146 -->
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
<!-- id:propsTable.documentPath -->
<tr>
<!-- id:propsTable.documentPath.name -->
<td style="vertical-align: middle;"><code>documentPath</code></td>
<!-- /id:propsTable.documentPath.name -->
<!-- id:propsTable.documentPath.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.documentPath.type -->
<!-- id:propsTable.documentPath.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.documentPath.req -->
<!-- id:propsTable.documentPath.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.documentPath.default -->
<!-- id:propsTable.documentPath.desciption -->
<td style="vertical-align: middle;">The affected document path.</td>
<!-- /id:propsTable.documentPath.desciption -->
</tr>
<!-- /id:propsTable.documentPath -->
<!-- id:propsTable.conflicts -->
<tr>
<!-- id:propsTable.conflicts.name -->
<td style="vertical-align: middle;"><code>conflicts</code></td>
<!-- /id:propsTable.conflicts.name -->
<!-- id:propsTable.conflicts.type -->
<td style="vertical-align: middle; text-align: center;"><code>TemplateConflict[]</code></td>
<!-- /id:propsTable.conflicts.type -->
<!-- id:propsTable.conflicts.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.conflicts.req -->
<!-- id:propsTable.conflicts.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.conflicts.default -->
<!-- id:propsTable.conflicts.desciption -->
<td style="vertical-align: middle;">The conflicting sections to choose between.</td>
<!-- /id:propsTable.conflicts.desciption -->
</tr>
<!-- /id:propsTable.conflicts -->
<!-- id:propsTable.additions -->
<tr>
<!-- id:propsTable.additions.name -->
<td style="vertical-align: middle;"><code>additions</code></td>
<!-- /id:propsTable.additions.name -->
<!-- id:propsTable.additions.type -->
<td style="vertical-align: middle; text-align: center;"><code>AddedTemplateSection[]</code></td>
<!-- /id:propsTable.additions.type -->
<!-- id:propsTable.additions.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.additions.req -->
<!-- id:propsTable.additions.default -->
<td style="vertical-align: middle; text-align: center;"><code>[]</code></td>
<!-- /id:propsTable.additions.default -->
<!-- id:propsTable.additions.desciption -->
<td style="vertical-align: middle;">The new sections to preview.</td>
<!-- /id:propsTable.additions.desciption -->
</tr>
<!-- /id:propsTable.additions -->
<!-- id:propsTable.generatedSections -->
<tr>
<!-- id:propsTable.generatedSections.name -->
<td style="vertical-align: middle;"><code>generatedSections</code></td>
<!-- /id:propsTable.generatedSections.name -->
<!-- id:propsTable.generatedSections.type -->
<td style="vertical-align: middle; text-align: center;"><code>boolean</code></td>
<!-- /id:propsTable.generatedSections.type -->
<!-- id:propsTable.generatedSections.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.generatedSections.req -->
<!-- id:propsTable.generatedSections.default -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.generatedSections.default -->
<!-- id:propsTable.generatedSections.desciption -->
<td style="vertical-align: middle;">Whether to allow merging of generated sections with existing ones.</td>
<!-- /id:propsTable.generatedSections.desciption -->
</tr>
<!-- /id:propsTable.generatedSections -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;ConflictSelection | undefined&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The selected versions and edits, or undefined if the update is skipped.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:2292133451aa8e0c3f061c552ce9df90600e7682d27f80831c67fb5fae555e9d -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
// documentPath: string (required) - The affected document path.
// conflicts: TemplateConflict[] (required) - The conflicting sections to choose between.
// additions: AddedTemplateSection[] (optional; default: []) - The new sections to preview.
// generatedSections: boolean (optional; default: false) - Whether to allow merging of generated sections with existing ones.
const result = await chooseTemplateSections(documentPath, conflicts, additions, generatedSections);
// result: ConflictSelection | undefined
```
<!-- /id:example -->
<!-- odm:example-hash:fb5930c040704577e38adc4d25d4e4d2ec44c7b9f0c8aa73048d6b00805f8f3d -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `templateConflictSession.getStore`, `randomBytes(16).toString`, `randomBytes`, ``additions
    .map(
      (section) => `
    <section>
      <h3>${escapeHtml(titleForPath(section.path))}</h3>
      <div class="added-preview preview">${escapeHtml(section.content)}</div>
    </section>`,
    )
    .join``, `additions
    .map`, ``conflicts
    .map((conflict) => {
      const title = titleForPath(conflict.path);
      const card = (
        label: string,
        value: string | undefined,
        current: boolean,
      ) => `
      <div class="card" data-selected="${current}" data-current="${current}" data-present="${value !== undefined}" data-empty="${value === ""}">
        <button type="button" class="card-select" aria-label="${label}" aria-pressed="${current}">
          <span class="card-heading"><strong>${label}</strong><span class="selected" aria-hidden="true">Selected</span></span>
          <span class="preview">${value === undefined ? "<em>Section not present</em>" : value === "" ? "<em>Section is empty</em>" : escapeHtml(value)}</span>
        </button>
        ${value === undefined ? "" : `<div class="editor" hidden><div class="editor-highlight" aria-hidden="true"></div><textarea aria-label="Edit ${label}" placeholder="Section is empty" rows="1" spellcheck="false"></textarea></div>`}
      </div>`;
      const canMerge =
        generatedSections &&
        conflict.existing !== undefined &&
        conflict.template !== undefined;
      return `<fieldset><legend>${escapeHtml(title)}</legend><div class="choices"${canMerge ? ' data-mergeable="true" data-merged="false"' : ""}>
    <div class="choice-pair">
      ${card("Original text", conflict.existing, true)}
      ${card("Generated text", conflict.template, false)}
      ${
        canMerge
          ? `<button type="button" class="merge-toggle" aria-label="Merge sections" title="Merge sections">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h4l8 14h4M4 19h4l8-14h4M17 2l3 3-3 3M17 16l3 3-3 3"/></svg>
      </button>`
          : ""
      }
    </div>
    ${
      canMerge
        ? `<div class="merged-card" hidden>
      <div class="merged-heading"><strong>Merged text</strong><button type="button" class="split-toggle" aria-label="Split sections" title="Split sections">
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M8.5 7.5 20 19M8.5 16.5 20 5"/></svg>
      </button></div>
      <p class="merge-hint">Review the combined text, especially tables and code. Splitting preserves this draft and both original drafts.</p>
      <div class="merged-editor"><textarea aria-label="Edit Merged text" rows="1" spellcheck="false"></textarea></div>
    </div>`
        : ""
    }
    </div>
    <div class="diff-status" role="status"></div>
    </fieldset>`;
    })
    .join``, `conflicts
    .map`, `vscode.window.createWebviewPanel`, `registerEditorDocument`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:78cfbbd64d6abbca05d3dfce55d18dae6ed3eb86b8219b6c4dadb1e30a45b76f -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `./templateConflictSession`, `node:crypto`, `vscode`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:ce81cb5d039fb9db4f9d0cb2aac44d110275173dcd77dda8da69a1d91c757597 -->



---
<br>
<br>

<!-- component-type:generic -->

<!-- odm:generated-baseline:eyJbXCJjaG9vc2VUZW1wbGF0ZVNlY3Rpb25zXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiYmZkZjg2MDI0MjM0MzhjMmU5MjQ5NWU0MTQ2YWM5YjM2MDJlZjYxMTE4YWM1MWEwNmI4YjM0N2NiOTIxMmYwNyIsInNlbGVjdGVkIjoiYmZkZjg2MDI0MjM0MzhjMmU5MjQ5NWU0MTQ2YWM5YjM2MDJlZjYxMTE4YWM1MWEwNmI4YjM0N2NiOTIxMmYwNyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNob29zZVRlbXBsYXRlU2VjdGlvbnNcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiNWIzOTA1YTA1NjFmZmQzMTJiMTA5OGU3OTE3ZWZjZmVlOTRjNmQwYThhZjdhZWRmM2VhMGVlNWQ4MmI3NDE0NiIsInNlbGVjdGVkIjoiNWIzOTA1YTA1NjFmZmQzMTJiMTA5OGU3OTE3ZWZjZmVlOTRjNmQwYThhZjdhZWRmM2VhMGVlNWQ4MmI3NDE0NiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNob29zZVRlbXBsYXRlU2VjdGlvbnNcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjaG9vc2VUZW1wbGF0ZVNlY3Rpb25zXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjaG9vc2VUZW1wbGF0ZVNlY3Rpb25zXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY2hvb3NlVGVtcGxhdGVTZWN0aW9uc1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwN2Q5MGQxZTRiYzkwMDY3M2ZjNzI2MzI5Y2RjYTQ4OWZhNWNlNWFiYjU3ZTFjMjJmMTJmN2NkYTk3YzY3MDI2Iiwic2VsZWN0ZWQiOiIwN2Q5MGQxZTRiYzkwMDY3M2ZjNzI2MzI5Y2RjYTQ4OWZhNWNlNWFiYjU3ZTFjMjJmMTJmN2NkYTk3YzY3MDI2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY2hvb3NlVGVtcGxhdGVTZWN0aW9uc1wiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNob29zZVRlbXBsYXRlU2VjdGlvbnNcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMjY1MjM5YzhiMWQ1Njk4OTBiNjcxYjA1MjMxYzU1MmY0ZWQ4MDRlOTU0MWZhMjAyYzA2ZmM5ZDFiOTA0NDg4MCIsInNlbGVjdGVkIjoiMjY1MjM5YzhiMWQ1Njk4OTBiNjcxYjA1MjMxYzU1MmY0ZWQ4MDRlOTU0MWZhMjAyYzA2ZmM5ZDFiOTA0NDg4MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNob29zZVRlbXBsYXRlU2VjdGlvbnNcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjaG9vc2VUZW1wbGF0ZVNlY3Rpb25zXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6IjIyOTIxMzM0NTFhYThlMGMzZjA2MWM1NTJjZTlkZjkwNjAwZTc2ODJkMjdmODA4MzFjNjdmYjVmYWU1NTVlOWQiLCJzZWxlY3RlZCI6IjIyOTIxMzM0NTFhYThlMGMzZjA2MWM1NTJjZTlkZjkwNjAwZTc2ODJkMjdmODA4MzFjNjdmYjVmYWU1NTVlOWQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjaG9vc2VUZW1wbGF0ZVNlY3Rpb25zXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY2hvb3NlVGVtcGxhdGVTZWN0aW9uc1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJmYjU5MzBjMDQwNzA0NTc3ZTM4YWRjNGQyNWQ0ZTRkMmVjNDRjN2I5ZjBjOGFhNzMwNDhkNmIwMDgwNWY4ZjNkIiwic2VsZWN0ZWQiOiJmYjU5MzBjMDQwNzA0NTc3ZTM4YWRjNGQyNWQ0ZTRkMmVjNDRjN2I5ZjBjOGFhNzMwNDhkNmIwMDgwNWY4ZjNkIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY2hvb3NlVGVtcGxhdGVTZWN0aW9uc1wiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNob29zZVRlbXBsYXRlU2VjdGlvbnNcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6Ijc4Y2ZiYmQ2NGQ2YWJiY2EwNWQzZGZjZTU1ZDE4ZGFlNmVkM2ViODZiODIxOWI2YzRkYWRiMWUzMGE0NWI3NmYiLCJzZWxlY3RlZCI6Ijc4Y2ZiYmQ2NGQ2YWJiY2EwNWQzZGZjZTU1ZDE4ZGFlNmVkM2ViODZiODIxOWI2YzRkYWRiMWUzMGE0NWI3NmYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjaG9vc2VUZW1wbGF0ZVNlY3Rpb25zXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNob29zZVRlbXBsYXRlU2VjdGlvbnNcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY2hvb3NlVGVtcGxhdGVTZWN0aW9uc1wiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY2hvb3NlVGVtcGxhdGVTZWN0aW9uc1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiY2U4MWNiNWQwMzlmYjlkYjRmOWQwY2IyYWFjNDRkMTEwMjc1MTczZGNkNzdkZGE4ZGE2OWExZDkxYzc1NzU5NyIsInNlbGVjdGVkIjoiY2U4MWNiNWQwMzlmYjlkYjRmOWQwY2IyYWFjNDRkMTEwMjc1MTczZGNkNzdkZGE4ZGE2OWExZDkxYzc1NzU5NyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNob29zZVRlbXBsYXRlU2VjdGlvbnNcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI2Njc1ZjA5ZDQ4MGIwOGRkNzJmZjkyY2VlN2UwZDJmZmIzMThhMzg3MmY3NjlmNDU1OWY1MDk1NzMyZjI0MGI5Iiwic2VsZWN0ZWQiOiI2Njc1ZjA5ZDQ4MGIwOGRkNzJmZjkyY2VlN2UwZDJmZmIzMThhMzg3MmY3NjlmNDU1OWY1MDk1NzMyZjI0MGI5IiwiY29uZmlybWVkIjp0cnVlfX0 -->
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
