---
fileName: "[PanelTabs.tsx](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/views/components/layout/PanelTabs.tsx)"
componentType: reactComponent
Status: alpha
Platforms: Both
lastReviewed: 2026-12-08
reviewedBy: ""
Author:
  - deadman
whereUsed:
  - "[documentationPanelApp](src/views/documentationPanelApp.md)"
---
# PanelTabs
---
<!-- id:functionDescription -->
Renders dashboard tabs and the current save status.
<!-- /id:functionDescription -->
<!-- odm:description-hash:bc008319d09c9968a94912c3f270fe20764061ff57403747d8c19a67fcfd73ee -->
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
<!-- id:propsTable.activeTab -->
<tr>
<!-- id:propsTable.activeTab.name -->
<td style="vertical-align: middle;"><code>activeTab</code></td>
<!-- /id:propsTable.activeTab.name -->
<!-- id:propsTable.activeTab.type -->
<td style="vertical-align: middle; text-align: center;"><code>PanelTab</code></td>
<!-- /id:propsTable.activeTab.type -->
<!-- id:propsTable.activeTab.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.activeTab.req -->
<!-- id:propsTable.activeTab.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.activeTab.default -->
<!-- id:propsTable.activeTab.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.activeTab.desciption -->
</tr>
<!-- /id:propsTable.activeTab -->
<!-- id:propsTable.bugCount -->
<tr>
<!-- id:propsTable.bugCount.name -->
<td style="vertical-align: middle;"><code>bugCount</code></td>
<!-- /id:propsTable.bugCount.name -->
<!-- id:propsTable.bugCount.type -->
<td style="vertical-align: middle; text-align: center;"><code>number</code></td>
<!-- /id:propsTable.bugCount.type -->
<!-- id:propsTable.bugCount.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.bugCount.req -->
<!-- id:propsTable.bugCount.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.bugCount.default -->
<!-- id:propsTable.bugCount.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.bugCount.desciption -->
</tr>
<!-- /id:propsTable.bugCount -->
<!-- id:propsTable.healthCount -->
<tr>
<!-- id:propsTable.healthCount.name -->
<td style="vertical-align: middle;"><code>healthCount</code></td>
<!-- /id:propsTable.healthCount.name -->
<!-- id:propsTable.healthCount.type -->
<td style="vertical-align: middle; text-align: center;"><code>number</code></td>
<!-- /id:propsTable.healthCount.type -->
<!-- id:propsTable.healthCount.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.healthCount.req -->
<!-- id:propsTable.healthCount.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.healthCount.default -->
<!-- id:propsTable.healthCount.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.healthCount.desciption -->
</tr>
<!-- /id:propsTable.healthCount -->
<!-- id:propsTable.healthSeverity -->
<tr>
<!-- id:propsTable.healthSeverity.name -->
<td style="vertical-align: middle;"><code>healthSeverity</code></td>
<!-- /id:propsTable.healthSeverity.name -->
<!-- id:propsTable.healthSeverity.type -->
<td style="vertical-align: middle; text-align: center;"><code>HealthSeverity</code></td>
<!-- /id:propsTable.healthSeverity.type -->
<!-- id:propsTable.healthSeverity.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.healthSeverity.req -->
<!-- id:propsTable.healthSeverity.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.healthSeverity.default -->
<!-- id:propsTable.healthSeverity.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.healthSeverity.desciption -->
</tr>
<!-- /id:propsTable.healthSeverity -->
<!-- id:propsTable.saveStatus -->
<tr>
<!-- id:propsTable.saveStatus.name -->
<td style="vertical-align: middle;"><code>saveStatus</code></td>
<!-- /id:propsTable.saveStatus.name -->
<!-- id:propsTable.saveStatus.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.saveStatus.type -->
<!-- id:propsTable.saveStatus.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.saveStatus.req -->
<!-- id:propsTable.saveStatus.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.saveStatus.default -->
<!-- id:propsTable.saveStatus.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.saveStatus.desciption -->
</tr>
<!-- /id:propsTable.saveStatus -->
<!-- id:propsTable.saveError -->
<tr>
<!-- id:propsTable.saveError.name -->
<td style="vertical-align: middle;"><code>saveError</code></td>
<!-- /id:propsTable.saveError.name -->
<!-- id:propsTable.saveError.type -->
<td style="vertical-align: middle; text-align: center;"><code>boolean</code></td>
<!-- /id:propsTable.saveError.type -->
<!-- id:propsTable.saveError.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.saveError.req -->
<!-- id:propsTable.saveError.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.saveError.default -->
<!-- id:propsTable.saveError.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.saveError.desciption -->
</tr>
<!-- /id:propsTable.saveError -->
<!-- id:propsTable.onChange -->
<tr>
<!-- id:propsTable.onChange.name -->
<td style="vertical-align: middle;"><code>onChange</code></td>
<!-- /id:propsTable.onChange.name -->
<!-- id:propsTable.onChange.type -->
<td style="vertical-align: middle; text-align: center;"><code>(tab: PanelTab) => void</code></td>
<!-- /id:propsTable.onChange.type -->
<!-- id:propsTable.onChange.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.onChange.req -->
<!-- id:propsTable.onChange.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.onChange.default -->
<!-- id:propsTable.onChange.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.onChange.desciption -->
</tr>
<!-- /id:propsTable.onChange -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: JSX.Element
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The tab navigation.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:b2bee6303abe9ee04a464e69c67aa9f5a88683a16c43b4dd3c280d39b5222ace -->

<!-- id:example -->
### Usage example

```tsx
// Replace argument placeholders with values from your application.
// arg1: PanelTabsProps (required) - The tab properties.
<PanelTabs activeTab={activeTab} bugCount={bugCount} healthCount={healthCount} healthSeverity={healthSeverity} saveStatus={saveStatus} saveError={saveError} onChange={onChange} />;
```
<!-- /id:example -->
<!-- odm:example-hash:cd3b4731522e845b371c7ae91aa1f5691ceb5719bb6a6f6d01927dbaa415daf3 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->



---
<br>
<br>

<!-- component-type:reactComponent -->

<!-- odm:generated-baseline:eyJbXCJQYW5lbFRhYnNcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiIzNGQ4N2RkMDMwMWMzZjYxN2FkZTE4MDAzYWU4MzIyNmQyODEwY2JmYWUxYjY2ZDQzZDY0NjVhODg4MmIwODFiIiwic2VsZWN0ZWQiOiIzNGQ4N2RkMDMwMWMzZjYxN2FkZTE4MDAzYWU4MzIyNmQyODEwY2JmYWUxYjY2ZDQzZDY0NjVhODg4MmIwODFiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUGFuZWxUYWJzXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImJjMDA4MzE5ZDA5Yzk5NjhhOTQ5MTJjM2YyNzBmZTIwNzY0MDYxZmY1NzQwMzc0N2Q4YzE5YTY3ZmNmZDczZWUiLCJzZWxlY3RlZCI6ImJjMDA4MzE5ZDA5Yzk5NjhhOTQ5MTJjM2YyNzBmZTIwNzY0MDYxZmY1NzQwMzc0N2Q4YzE5YTY3ZmNmZDczZWUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQYW5lbFRhYnNcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQYW5lbFRhYnNcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlBhbmVsVGFic1wiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlBhbmVsVGFic1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiJkMzY5ZDY2ODhmMzJjZGMzMDg3NmI3OGU3YTc3ZWEwMTI0NzQ1ODFjZjM5MGQ0MTdjYzM2MmZiNzQyZmM2Y2U2Iiwic2VsZWN0ZWQiOiJkMzY5ZDY2ODhmMzJjZGMzMDg3NmI3OGU3YTc3ZWEwMTI0NzQ1ODFjZjM5MGQ0MTdjYzM2MmZiNzQyZmM2Y2U2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUGFuZWxUYWJzXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUGFuZWxUYWJzXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjBiOTU2MjVkZmVmZjczMDI0MmY0ZjIxOTMzZDUwZGRiNmFiYzI5YzdkODljOWU4NzkzN2FhMGZiZmE2NjkzMTMiLCJzZWxlY3RlZCI6IjBiOTU2MjVkZmVmZjczMDI0MmY0ZjIxOTMzZDUwZGRiNmFiYzI5YzdkODljOWU4NzkzN2FhMGZiZmE2NjkzMTMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQYW5lbFRhYnNcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQYW5lbFRhYnNcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiYjJiZWU2MzAzYWJlOWVlMDRhNDY0ZTY5YzY3YWE5ZjVhODg2ODNhMTZjNDNiNGRkM2MyODBkMzliNTIyMmFjZSIsInNlbGVjdGVkIjoiYjJiZWU2MzAzYWJlOWVlMDRhNDY0ZTY5YzY3YWE5ZjVhODg2ODNhMTZjNDNiNGRkM2MyODBkMzliNTIyMmFjZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlBhbmVsVGFic1wiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlBhbmVsVGFic1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJjZDNiNDczMTUyMmU4NDViMzcxYzdhZTkxYWExZjU2OTFjZWI1NzE5YmI2YTZmNmQwMTkyN2RiYWE0MTVkYWYzIiwic2VsZWN0ZWQiOiJjZDNiNDczMTUyMmU4NDViMzcxYzdhZTkxYWExZjU2OTFjZWI1NzE5YmI2YTZmNmQwMTkyN2RiYWE0MTVkYWYzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUGFuZWxUYWJzXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUGFuZWxUYWJzXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUGFuZWxUYWJzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlBhbmVsVGFic1wiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQYW5lbFRhYnNcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlBhbmVsVGFic1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlBhbmVsVGFic1wiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjY2NzVmMDlkNDgwYjA4ZGQ3MmZmOTJjZWU3ZTBkMmZmYjMxOGEzODcyZjc2OWY0NTU5ZjUwOTU3MzJmMjQwYjkiLCJzZWxlY3RlZCI6IjY2NzVmMDlkNDgwYjA4ZGQ3MmZmOTJjZWU3ZTBkMmZmYjMxOGEzODcyZjc2OWY0NTU5ZjUwOTU3MzJmMjQwYjkiLCJjb25maXJtZWQiOnRydWV9fQ -->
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
