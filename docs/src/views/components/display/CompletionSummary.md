---
fileName: "[CompletionSummary.tsx](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/views/components/display/CompletionSummary.tsx)"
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
# CompletionSummary
---
<!-- id:functionDescription -->
Displays document completion and, when available, an expandable task list.
<!-- /id:functionDescription -->
<!-- odm:description-hash:d606b7f099058c596e6efbcdbdc46ce8ae0a977911d97694c1e3d962f66b6b44 -->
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
<!-- id:propsTable.completion -->
<tr>
<!-- id:propsTable.completion.name -->
<td style="vertical-align: middle;"><code>completion</code></td>
<!-- /id:propsTable.completion.name -->
<!-- id:propsTable.completion.type -->
<td style="vertical-align: middle; text-align: center;"><code>PanelState["completionStats"]</code></td>
<!-- /id:propsTable.completion.type -->
<!-- id:propsTable.completion.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.completion.req -->
<!-- id:propsTable.completion.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.completion.default -->
<!-- id:propsTable.completion.desciption -->
<td style="vertical-align: middle;">Completion statistics for the displayed document.</td>
<!-- /id:propsTable.completion.desciption -->
</tr>
<!-- /id:propsTable.completion -->
<!-- id:propsTable.label -->
<tr>
<!-- id:propsTable.label.name -->
<td style="vertical-align: middle;"><code>label</code></td>
<!-- /id:propsTable.label.name -->
<!-- id:propsTable.label.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.label.type -->
<!-- id:propsTable.label.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.label.req -->
<!-- id:propsTable.label.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.label.default -->
<!-- id:propsTable.label.desciption -->
<td style="vertical-align: middle;">Label shown beside the completion percentage and on the progress bar.</td>
<!-- /id:propsTable.label.desciption -->
</tr>
<!-- /id:propsTable.label -->
<!-- id:propsTable.loading -->
<tr>
<!-- id:propsTable.loading.name -->
<td style="vertical-align: middle;"><code>loading</code></td>
<!-- /id:propsTable.loading.name -->
<!-- id:propsTable.loading.type -->
<td style="vertical-align: middle; text-align: center;"><code>boolean</code></td>
<!-- /id:propsTable.loading.type -->
<!-- id:propsTable.loading.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.loading.req -->
<!-- id:propsTable.loading.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.loading.default -->
<!-- id:propsTable.loading.desciption -->
<td style="vertical-align: middle;">Whether completion data is currently being loaded.</td>
<!-- /id:propsTable.loading.desciption -->
</tr>
<!-- /id:propsTable.loading -->
<!-- id:propsTable.compact -->
<tr>
<!-- id:propsTable.compact.name -->
<td style="vertical-align: middle;"><code>compact</code></td>
<!-- /id:propsTable.compact.name -->
<!-- id:propsTable.compact.type -->
<td style="vertical-align: middle; text-align: center;"><code>boolean</code></td>
<!-- /id:propsTable.compact.type -->
<!-- id:propsTable.compact.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.compact.req -->
<!-- id:propsTable.compact.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.compact.default -->
<!-- id:propsTable.compact.desciption -->
<td style="vertical-align: middle;">Whether to show only the progress bar and errors.</td>
<!-- /id:propsTable.compact.desciption -->
</tr>
<!-- /id:propsTable.compact -->
<!-- id:propsTable.readOnly -->
<tr>
<!-- id:propsTable.readOnly.name -->
<td style="vertical-align: middle;"><code>readOnly</code></td>
<!-- /id:propsTable.readOnly.name -->
<!-- id:propsTable.readOnly.type -->
<td style="vertical-align: middle; text-align: center;"><code>boolean</code></td>
<!-- /id:propsTable.readOnly.type -->
<!-- id:propsTable.readOnly.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.readOnly.req -->
<!-- id:propsTable.readOnly.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.readOnly.default -->
<!-- id:propsTable.readOnly.desciption -->
<td style="vertical-align: middle;">Whether task changes are disabled.</td>
<!-- /id:propsTable.readOnly.desciption -->
</tr>
<!-- /id:propsTable.readOnly -->
<!-- id:propsTable.tasks -->
<tr>
<!-- id:propsTable.tasks.name -->
<td style="vertical-align: middle;"><code>tasks</code></td>
<!-- /id:propsTable.tasks.name -->
<!-- id:propsTable.tasks.type -->
<td style="vertical-align: middle; text-align: center;"><code>CompletionTask[]</code></td>
<!-- /id:propsTable.tasks.type -->
<!-- id:propsTable.tasks.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.tasks.req -->
<!-- id:propsTable.tasks.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.tasks.default -->
<!-- id:propsTable.tasks.desciption -->
<td style="vertical-align: middle;">Tasks that can be shown and toggled in the expandable list.</td>
<!-- /id:propsTable.tasks.desciption -->
</tr>
<!-- /id:propsTable.tasks -->
<!-- id:propsTable.error -->
<tr>
<!-- id:propsTable.error.name -->
<td style="vertical-align: middle;"><code>error</code></td>
<!-- /id:propsTable.error.name -->
<!-- id:propsTable.error.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.error.type -->
<!-- id:propsTable.error.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.error.req -->
<!-- id:propsTable.error.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.error.default -->
<!-- id:propsTable.error.desciption -->
<td style="vertical-align: middle;">Error message to display beneath the completion details.</td>
<!-- /id:propsTable.error.desciption -->
</tr>
<!-- /id:propsTable.error -->
<!-- id:propsTable.onToggleTask -->
<tr>
<!-- id:propsTable.onToggleTask.name -->
<td style="vertical-align: middle;"><code>onToggleTask</code></td>
<!-- /id:propsTable.onToggleTask.name -->
<!-- id:propsTable.onToggleTask.type -->
<td style="vertical-align: middle; text-align: center;"><code>((task: CompletionTask, checked: boolean) => void) | undefined</code></td>
<!-- /id:propsTable.onToggleTask.type -->
<!-- id:propsTable.onToggleTask.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.onToggleTask.req -->
<!-- id:propsTable.onToggleTask.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.onToggleTask.default -->
<!-- id:propsTable.onToggleTask.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.onToggleTask.desciption -->
</tr>
<!-- /id:propsTable.onToggleTask -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: JSX.Element
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The completion summary and optional task list.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:b9379e620a40280d1a6911fa10363657612596fdcace9f429f7f1a29b889eb62 -->

<!-- id:example -->
### Usage example

```tsx
// Replace argument placeholders with values from your application.
// arg1: CompletionSummaryProps (required) - The completion summary properties.
<CompletionSummary completion={completion} label={label} loading={loading} compact={compact} readOnly={readOnly} tasks={tasks} error={error} onToggleTask={onToggleTask} />;
```

Returned component structure (schematic; props, HTML elements, and conditions omitted):

```text
<ProgressSummaryLayout>
  <CompletionTaskList />
</ProgressSummaryLayout>
```
<!-- /id:example -->
<!-- odm:example-hash:9b8813699baff3fc523dc94c243d719dad38fbeca95efa444ea0301d90f20171 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `useState`, `useId`, `getCompletionText`, `useEffect`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:43f41055ae851979758c65a189f3e659738a85948aedc39c6e7f3a9ef673b7dd -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `react`, `./CompletionTaskList`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:bfb77c6ce14aaddcc798dc63ac2e4d145a7a2876926cc2ddbdbec364539ad49a -->


---
<br>
<br>

## Bugs
---
<!-- id:bugs -->

<!-- /id:bugs -->
<!-- component-type:reactComponent -->

<!-- odm:generated-baseline:eyJbXCJDb21wbGV0aW9uU3VtbWFyeVwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjlkOTNmY2UwMTYzM2E4OGFhYmRiODI0ZTFlNDQ5MGRiMjcwZDEwNTg5NGI4YTE0M2NiZDAwZmM1MGI4YTMwNDYiLCJzZWxlY3RlZCI6IjlkOTNmY2UwMTYzM2E4OGFhYmRiODI0ZTFlNDQ5MGRiMjcwZDEwNTg5NGI4YTE0M2NiZDAwZmM1MGI4YTMwNDYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJDb21wbGV0aW9uU3VtbWFyeVwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJkNjA2YjdmMDk5MDU4YzU5NmU2ZWZiY2RiZGM0NmNlOGFlMGE5Nzc5MTFkOTc2OTRjMWUzZDk2MmY2NmI2YjQ0Iiwic2VsZWN0ZWQiOiJkNjA2YjdmMDk5MDU4YzU5NmU2ZWZiY2RiZGM0NmNlOGFlMGE5Nzc5MTFkOTc2OTRjMWUzZDk2MmY2NmI2YjQ0IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiQ29tcGxldGlvblN1bW1hcnlcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJDb21wbGV0aW9uU3VtbWFyeVwiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiQ29tcGxldGlvblN1bW1hcnlcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJDb21wbGV0aW9uU3VtbWFyeVwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiJjN2YwMDM4NGZlYmMyMGI4MGVlYjRjNDk2ZDNiN2VmZGVmNjU2ZDFiMWQ4MWY1ZGQ1OTdiMDM0OWVmNjI2MzJlIiwic2VsZWN0ZWQiOiJjN2YwMDM4NGZlYmMyMGI4MGVlYjRjNDk2ZDNiN2VmZGVmNjU2ZDFiMWQ4MWY1ZGQ1OTdiMDM0OWVmNjI2MzJlIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiQ29tcGxldGlvblN1bW1hcnlcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJDb21wbGV0aW9uU3VtbWFyeVwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwYjk1NjI1ZGZlZmY3MzAyNDJmNGYyMTkzM2Q1MGRkYjZhYmMyOWM3ZDg5YzllODc5MzdhYTBmYmZhNjY5MzEzIiwic2VsZWN0ZWQiOiIwYjk1NjI1ZGZlZmY3MzAyNDJmNGYyMTkzM2Q1MGRkYjZhYmMyOWM3ZDg5YzllODc5MzdhYTBmYmZhNjY5MzEzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiQ29tcGxldGlvblN1bW1hcnlcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJDb21wbGV0aW9uU3VtbWFyeVwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiJiOTM3OWU2MjBhNDAyODBkMWE2OTExZmExMDM2MzY1NzYxMjU5NmZkY2FjZTlmNDI5ZjdmMWEyOWI4ODllYjYyIiwic2VsZWN0ZWQiOiJiOTM3OWU2MjBhNDAyODBkMWE2OTExZmExMDM2MzY1NzYxMjU5NmZkY2FjZTlmNDI5ZjdmMWEyOWI4ODllYjYyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiQ29tcGxldGlvblN1bW1hcnlcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJDb21wbGV0aW9uU3VtbWFyeVwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiI5Yjg4MTM2OTliYWZmM2ZjNTIzZGM5NGMyNDNkNzE5ZGFkMzhmYmVjYTk1ZWZhNDQ0ZWEwMzAxZDkwZjIwMTcxIiwic2VsZWN0ZWQiOiI5Yjg4MTM2OTliYWZmM2ZjNTIzZGM5NGMyNDNkNzE5ZGFkMzhmYmVjYTk1ZWZhNDQ0ZWEwMzAxZDkwZjIwMTcxIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiQ29tcGxldGlvblN1bW1hcnlcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJDb21wbGV0aW9uU3VtbWFyeVwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiNDNmNDEwNTVhZTg1MTk3OTc1OGM2NWExODlmM2U2NTk3MzhhODU5NDhhZWRjMzljNmU3ZjNhOWVmNjczYjdkZCIsInNlbGVjdGVkIjoiNDNmNDEwNTVhZTg1MTk3OTc1OGM2NWExODlmM2U2NTk3MzhhODU5NDhhZWRjMzljNmU3ZjNhOWVmNjczYjdkZCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkNvbXBsZXRpb25TdW1tYXJ5XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkNvbXBsZXRpb25TdW1tYXJ5XCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkNvbXBsZXRpb25TdW1tYXJ5XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJDb21wbGV0aW9uU3VtbWFyeVwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYmZiNzdjNmNlMTRhYWRkY2M3OThkYzYzYWMyZTRkMTQ1YTdhMjg3NjkyNmNjMmRkYmRiZWMzNjQ1MzlhZDQ5YSIsInNlbGVjdGVkIjoiYmZiNzdjNmNlMTRhYWRkY2M3OThkYzYzYWMyZTRkMTQ1YTdhMjg3NjkyNmNjMmRkYmRiZWMzNjQ1MzlhZDQ5YSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkNvbXBsZXRpb25TdW1tYXJ5XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiOTdmYTI4MmE0NTk0NjA4ZmIwYzQ4ZWMwNzk3MmYyNWU2NGUwOWM4MWJhZWZkOWJlMTAxMjU5Y2YwMDQxN2M2ZiIsInNlbGVjdGVkIjoiOTdmYTI4MmE0NTk0NjA4ZmIwYzQ4ZWMwNzk3MmYyNWU2NGUwOWM4MWJhZWZkOWJlMTAxMjU5Y2YwMDQxN2M2ZiIsImNvbmZpcm1lZCI6dHJ1ZX19 -->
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
