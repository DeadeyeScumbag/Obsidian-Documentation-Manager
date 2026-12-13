---
fileName: "[ExpandableCompletionCard.tsx](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/views/components/display/ExpandableCompletionCard.tsx)"
componentType: reactComponent
Status: alpha
Platforms: Both
lastReviewed: 2026-12-08
reviewedBy: ""
Author:
  - deadman
whereUsed:
  - "[DocHealthPanel](src/views/components/DocHealthPanel.md)"
---
# ExpandableCompletionCard
---
<!-- id:functionDescription -->
Displays a completion card with an expandable details area.
<!-- /id:functionDescription -->
<!-- odm:description-hash:b7be0ca56d66b7ecbd9e39cdf21031db951910f6d0902ac5c8d9836b8ac7217d -->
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
<!-- id:propsTable.title -->
<tr>
<!-- id:propsTable.title.name -->
<td style="vertical-align: middle;"><code>title</code></td>
<!-- /id:propsTable.title.name -->
<!-- id:propsTable.title.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.title.type -->
<!-- id:propsTable.title.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.title.req -->
<!-- id:propsTable.title.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.title.default -->
<!-- id:propsTable.title.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.title.desciption -->
</tr>
<!-- /id:propsTable.title -->
<!-- id:propsTable.subtitle -->
<tr>
<!-- id:propsTable.subtitle.name -->
<td style="vertical-align: middle;"><code>subtitle</code></td>
<!-- /id:propsTable.subtitle.name -->
<!-- id:propsTable.subtitle.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.subtitle.type -->
<!-- id:propsTable.subtitle.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.subtitle.req -->
<!-- id:propsTable.subtitle.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.subtitle.default -->
<!-- id:propsTable.subtitle.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.subtitle.desciption -->
</tr>
<!-- /id:propsTable.subtitle -->
<!-- id:propsTable.collapsible -->
<tr>
<!-- id:propsTable.collapsible.name -->
<td style="vertical-align: middle;"><code>collapsible</code></td>
<!-- /id:propsTable.collapsible.name -->
<!-- id:propsTable.collapsible.type -->
<td style="vertical-align: middle; text-align: center;"><code>boolean</code></td>
<!-- /id:propsTable.collapsible.type -->
<!-- id:propsTable.collapsible.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.collapsible.req -->
<!-- id:propsTable.collapsible.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.collapsible.default -->
<!-- id:propsTable.collapsible.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.collapsible.desciption -->
</tr>
<!-- /id:propsTable.collapsible -->
<!-- id:propsTable.actions -->
<tr>
<!-- id:propsTable.actions.name -->
<td style="vertical-align: middle;"><code>actions</code></td>
<!-- /id:propsTable.actions.name -->
<!-- id:propsTable.actions.type -->
<td style="vertical-align: middle; text-align: center;"><code>ReactNode</code></td>
<!-- /id:propsTable.actions.type -->
<!-- id:propsTable.actions.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.actions.req -->
<!-- id:propsTable.actions.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.actions.default -->
<!-- id:propsTable.actions.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.actions.desciption -->
</tr>
<!-- /id:propsTable.actions -->
<!-- id:propsTable.summary -->
<tr>
<!-- id:propsTable.summary.name -->
<td style="vertical-align: middle;"><code>summary</code></td>
<!-- /id:propsTable.summary.name -->
<!-- id:propsTable.summary.type -->
<td style="vertical-align: middle; text-align: center;"><code>(expanded: boolean) => ReactNode</code></td>
<!-- /id:propsTable.summary.type -->
<!-- id:propsTable.summary.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.summary.req -->
<!-- id:propsTable.summary.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.summary.default -->
<!-- id:propsTable.summary.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.summary.desciption -->
</tr>
<!-- /id:propsTable.summary -->
<!-- id:propsTable.children -->
<tr>
<!-- id:propsTable.children.name -->
<td style="vertical-align: middle;"><code>children</code></td>
<!-- /id:propsTable.children.name -->
<!-- id:propsTable.children.type -->
<td style="vertical-align: middle; text-align: center;"><code>ReactNode</code></td>
<!-- /id:propsTable.children.type -->
<!-- id:propsTable.children.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.children.req -->
<!-- id:propsTable.children.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.children.default -->
<!-- id:propsTable.children.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.children.desciption -->
</tr>
<!-- /id:propsTable.children -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: JSX.Element
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The expandable completion card.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:e31cd0af1fb60e975aab33436c65e23c04d74ea57e069546fa4086d18652f446 -->

<!-- id:example -->
### Usage example

```tsx
// Replace argument placeholders with values from your application.
// arg1: ExpandableCompletionCardProps (required) - The card properties.
<ExpandableCompletionCard title={title} subtitle={subtitle} collapsible={collapsible} actions={actions} summary={summary} children={children} />;
```

Returned component structure (schematic; props, HTML elements, and conditions omitted):

```text
<PanelCard />
```
<!-- /id:example -->
<!-- odm:example-hash:7f76459b08c8734961736998ba2bbe7ba0021399011b77d7346ee4a3c93ed802 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `useState`, `useId`, `summary`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:8707777e96f5a2a0d04886589ad084efb0b04110b47323dd39ddfb4d5c5983f9 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `react`, `../layout/PanelCard`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:002519f1896c70c2a05a4bbb1f1bbbde08588dc336924fc8ea215906f905381c -->



---
<br>
<br>

<!-- component-type:reactComponent -->

<!-- odm:generated-baseline:eyJbXCJFeHBhbmRhYmxlQ29tcGxldGlvbkNhcmRcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiIzNzZjOTc4YmQ5ZjY3NDE2NjQyYzJkZTAxMzk3OGY3ZDhmYzJiYzI4NzkzNDUyNmIxYTVhOWRhMzc2NWY0MWQzIiwic2VsZWN0ZWQiOiIzNzZjOTc4YmQ5ZjY3NDE2NjQyYzJkZTAxMzk3OGY3ZDhmYzJiYzI4NzkzNDUyNmIxYTVhOWRhMzc2NWY0MWQzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRXhwYW5kYWJsZUNvbXBsZXRpb25DYXJkXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImI3YmUwY2E1NmQ2NmI3ZWNiZDllMzljZGYyMTAzMWRiOTUxOTEwZjZkMDkwMmFjNWM4ZDk4MzZiOGFjNzIxN2QiLCJzZWxlY3RlZCI6ImI3YmUwY2E1NmQ2NmI3ZWNiZDllMzljZGYyMTAzMWRiOTUxOTEwZjZkMDkwMmFjNWM4ZDk4MzZiOGFjNzIxN2QiLCJjb25maXJtZWQiOnRydWV9LCJbXCJFeHBhbmRhYmxlQ29tcGxldGlvbkNhcmRcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJFeHBhbmRhYmxlQ29tcGxldGlvbkNhcmRcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkV4cGFuZGFibGVDb21wbGV0aW9uQ2FyZFwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkV4cGFuZGFibGVDb21wbGV0aW9uQ2FyZFwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiJmYWU2NmYzNWE5MmFiYWFhOTg4NGRjZjk5ZWM4Mzk5NjM0ZTIyYjdiNjk1YmVmZjQxOTVkOWNjNzI0YzhkNDZiIiwic2VsZWN0ZWQiOiJmYWU2NmYzNWE5MmFiYWFhOTg4NGRjZjk5ZWM4Mzk5NjM0ZTIyYjdiNjk1YmVmZjQxOTVkOWNjNzI0YzhkNDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRXhwYW5kYWJsZUNvbXBsZXRpb25DYXJkXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRXhwYW5kYWJsZUNvbXBsZXRpb25DYXJkXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjBiOTU2MjVkZmVmZjczMDI0MmY0ZjIxOTMzZDUwZGRiNmFiYzI5YzdkODljOWU4NzkzN2FhMGZiZmE2NjkzMTMiLCJzZWxlY3RlZCI6IjBiOTU2MjVkZmVmZjczMDI0MmY0ZjIxOTMzZDUwZGRiNmFiYzI5YzdkODljOWU4NzkzN2FhMGZiZmE2NjkzMTMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJFeHBhbmRhYmxlQ29tcGxldGlvbkNhcmRcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJFeHBhbmRhYmxlQ29tcGxldGlvbkNhcmRcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTMxY2QwYWYxZmI2MGU5NzVhYWIzMzQzNmM2NWUyM2MwNGQ3NGVhNTdlMDY5NTQ2ZmE0MDg2ZDE4NjUyZjQ0NiIsInNlbGVjdGVkIjoiZTMxY2QwYWYxZmI2MGU5NzVhYWIzMzQzNmM2NWUyM2MwNGQ3NGVhNTdlMDY5NTQ2ZmE0MDg2ZDE4NjUyZjQ0NiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkV4cGFuZGFibGVDb21wbGV0aW9uQ2FyZFwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkV4cGFuZGFibGVDb21wbGV0aW9uQ2FyZFwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3Zjc2NDU5YjA4Yzg3MzQ5NjE3MzY5OThiYTJiYmU3YmEwMDIxMzk5MDExYjc3ZDczNDZlZTRhM2M5M2VkODAyIiwic2VsZWN0ZWQiOiI3Zjc2NDU5YjA4Yzg3MzQ5NjE3MzY5OThiYTJiYmU3YmEwMDIxMzk5MDExYjc3ZDczNDZlZTRhM2M5M2VkODAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRXhwYW5kYWJsZUNvbXBsZXRpb25DYXJkXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRXhwYW5kYWJsZUNvbXBsZXRpb25DYXJkXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiI4NzA3Nzc3ZTk2ZjVhMmEwZDA0ODg2NTg5YWQwODRlZmIwYjA0MTEwYjQ3MzIzZGQzOWRkZmI0ZDVjNTk4M2Y5Iiwic2VsZWN0ZWQiOiI4NzA3Nzc3ZTk2ZjVhMmEwZDA0ODg2NTg5YWQwODRlZmIwYjA0MTEwYjQ3MzIzZGQzOWRkZmI0ZDVjNTk4M2Y5IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRXhwYW5kYWJsZUNvbXBsZXRpb25DYXJkXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkV4cGFuZGFibGVDb21wbGV0aW9uQ2FyZFwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJFeHBhbmRhYmxlQ29tcGxldGlvbkNhcmRcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkV4cGFuZGFibGVDb21wbGV0aW9uQ2FyZFwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMDAyNTE5ZjE4OTZjNzBjMmEwNWE0YmJiMWYxYmJiZGUwODU4OGRjMzM2OTI0ZmM4ZWEyMTU5MDZmOTA1MzgxYyIsInNlbGVjdGVkIjoiMDAyNTE5ZjE4OTZjNzBjMmEwNWE0YmJiMWYxYmJiZGUwODU4OGRjMzM2OTI0ZmM4ZWEyMTU5MDZmOTA1MzgxYyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkV4cGFuZGFibGVDb21wbGV0aW9uQ2FyZFwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjY2NzVmMDlkNDgwYjA4ZGQ3MmZmOTJjZWU3ZTBkMmZmYjMxOGEzODcyZjc2OWY0NTU5ZjUwOTU3MzJmMjQwYjkiLCJzZWxlY3RlZCI6IjY2NzVmMDlkNDgwYjA4ZGQ3MmZmOTJjZWU3ZTBkMmZmYjMxOGEzODcyZjc2OWY0NTU5ZjUwOTU3MzJmMjQwYjkiLCJjb25maXJtZWQiOnRydWV9fQ -->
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
