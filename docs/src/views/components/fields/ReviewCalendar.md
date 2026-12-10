---
fileName: "[ReviewCalendar.tsx](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/views/components/fields/ReviewCalendar.tsx)"
componentType: reactComponent
Status: alpha
Platforms: Both
lastReviewed: 2026-12-08
reviewedBy: ""
Author:
  - deadman
whereUsed:
  - "[ReviewDateField](src/views/components/fields/ReviewDateField.md)"
---
# ReviewCalendar
---
<!-- id:functionDescription -->
Renders a localized calendar for selecting a review date.
<!-- /id:functionDescription -->
<!-- odm:description-hash:ff446e60788b5bf011f54d1df4ca02a1c48e9e9ae80d4a4ae21988bd12293f0f -->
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
<!-- id:propsTable.id -->
<tr>
<!-- id:propsTable.id.name -->
<td style="vertical-align: middle;"><code>id</code></td>
<!-- /id:propsTable.id.name -->
<!-- id:propsTable.id.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.id.type -->
<!-- id:propsTable.id.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.id.req -->
<!-- id:propsTable.id.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.id.default -->
<!-- id:propsTable.id.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.id.desciption -->
</tr>
<!-- /id:propsTable.id -->
<!-- id:propsTable.month -->
<tr>
<!-- id:propsTable.month.name -->
<td style="vertical-align: middle;"><code>month</code></td>
<!-- /id:propsTable.month.name -->
<!-- id:propsTable.month.type -->
<td style="vertical-align: middle; text-align: center;"><code>Date</code></td>
<!-- /id:propsTable.month.type -->
<!-- id:propsTable.month.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.month.req -->
<!-- id:propsTable.month.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.month.default -->
<!-- id:propsTable.month.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.month.desciption -->
</tr>
<!-- /id:propsTable.month -->
<!-- id:propsTable.selected -->
<tr>
<!-- id:propsTable.selected.name -->
<td style="vertical-align: middle;"><code>selected</code></td>
<!-- /id:propsTable.selected.name -->
<!-- id:propsTable.selected.type -->
<td style="vertical-align: middle; text-align: center;"><code>Date | undefined</code></td>
<!-- /id:propsTable.selected.type -->
<!-- id:propsTable.selected.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.selected.req -->
<!-- id:propsTable.selected.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.selected.default -->
<!-- id:propsTable.selected.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.selected.desciption -->
</tr>
<!-- /id:propsTable.selected -->
<!-- id:propsTable.onMonthChange -->
<tr>
<!-- id:propsTable.onMonthChange.name -->
<td style="vertical-align: middle;"><code>onMonthChange</code></td>
<!-- /id:propsTable.onMonthChange.name -->
<!-- id:propsTable.onMonthChange.type -->
<td style="vertical-align: middle; text-align: center;"><code>(month: Date) => void</code></td>
<!-- /id:propsTable.onMonthChange.type -->
<!-- id:propsTable.onMonthChange.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.onMonthChange.req -->
<!-- id:propsTable.onMonthChange.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.onMonthChange.default -->
<!-- id:propsTable.onMonthChange.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.onMonthChange.desciption -->
</tr>
<!-- /id:propsTable.onMonthChange -->
<!-- id:propsTable.onSelect -->
<tr>
<!-- id:propsTable.onSelect.name -->
<td style="vertical-align: middle;"><code>onSelect</code></td>
<!-- /id:propsTable.onSelect.name -->
<!-- id:propsTable.onSelect.type -->
<td style="vertical-align: middle; text-align: center;"><code>(date: string) => void</code></td>
<!-- /id:propsTable.onSelect.type -->
<!-- id:propsTable.onSelect.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.onSelect.req -->
<!-- id:propsTable.onSelect.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.onSelect.default -->
<!-- id:propsTable.onSelect.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.onSelect.desciption -->
</tr>
<!-- /id:propsTable.onSelect -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: JSX.Element
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The review date calendar.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:9ba9ed51390573ccf08b859e138f0034a53911601433a9ee641c12f4074220d2 -->

<!-- id:example -->
### Usage example

```tsx
// Replace argument placeholders with values from your application.
// arg1: { id: string; month: Date; selected: Date | undefined; onMonthChange(month: Date): void; onSelect(date: string): void; } (required) - The calendar properties.
<ReviewCalendar id={id} month={month} selected={selected} onMonthChange={onMonthChange} onSelect={onSelect} />;
```
<!-- /id:example -->
<!-- odm:example-hash:b743af638eec04bbcd1979a04ef880e0cc024c4848428ffac469286c0a174aec -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `month.getUTCFullYear`, `month.getUTCMonth`, `new Intl.DateTimeFormat().resolvedOptions`, `hasWeekInfo`, `locale.getWeekInfo`, `month.getUTCDay`, `utcDate(year, monthIndex + 1, 0).getUTCDate`, `utcDate`, `new Intl.DateTimeFormat(undefined, {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format`, `Array.from`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:18659c75bd328efc3806610e979714d2dfdccf37a9f5af4fb7f201aece155261 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `./reviewDate`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:63a7b124ab194cd0c42ac711609c7bf0641144572deb30d1dfa05d2612c30f1e -->


---
<br>
<br>

## Bugs
---
<!-- id:bugs -->

<!-- /id:bugs -->
<!-- component-type:reactComponent -->

<!-- odm:generated-baseline:eyJbXCJSZXZpZXdDYWxlbmRhclwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6ImRjMDUxMTE5MDdlNDlmYTNlNWE2YjVkMGRkZjY0N2YxNTA0NzZkYWMwOTZkOTI1MzlkM2NkNDI3OWZiOTM3YTEiLCJzZWxlY3RlZCI6ImRjMDUxMTE5MDdlNDlmYTNlNWE2YjVkMGRkZjY0N2YxNTA0NzZkYWMwOTZkOTI1MzlkM2NkNDI3OWZiOTM3YTEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJSZXZpZXdDYWxlbmRhclwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJmZjQ0NmU2MDc4OGI1YmYwMTFmNTRkMWRmNGNhMDJhMWM0OGU5ZTlhZTgwZDRhNGFlMjE5ODhiZDEyMjkzZjBmIiwic2VsZWN0ZWQiOiJmZjQ0NmU2MDc4OGI1YmYwMTFmNTRkMWRmNGNhMDJhMWM0OGU5ZTlhZTgwZDRhNGFlMjE5ODhiZDEyMjkzZjBmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUmV2aWV3Q2FsZW5kYXJcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJSZXZpZXdDYWxlbmRhclwiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUmV2aWV3Q2FsZW5kYXJcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJSZXZpZXdDYWxlbmRhclwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3YTllNDFmMjNiNDJhYzhkYTIzM2MxYWJkZjlhYzk4OGEzZWY1MTA5NmNiNTUxNTI3YzMzMDQ2MjVkOTM1ODRkIiwic2VsZWN0ZWQiOiI3YTllNDFmMjNiNDJhYzhkYTIzM2MxYWJkZjlhYzk4OGEzZWY1MTA5NmNiNTUxNTI3YzMzMDQ2MjVkOTM1ODRkIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUmV2aWV3Q2FsZW5kYXJcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJSZXZpZXdDYWxlbmRhclwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwYjk1NjI1ZGZlZmY3MzAyNDJmNGYyMTkzM2Q1MGRkYjZhYmMyOWM3ZDg5YzllODc5MzdhYTBmYmZhNjY5MzEzIiwic2VsZWN0ZWQiOiIwYjk1NjI1ZGZlZmY3MzAyNDJmNGYyMTkzM2Q1MGRkYjZhYmMyOWM3ZDg5YzllODc5MzdhYTBmYmZhNjY5MzEzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUmV2aWV3Q2FsZW5kYXJcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJSZXZpZXdDYWxlbmRhclwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI5YmE5ZWQ1MTM5MDU3M2NjZjA4Yjg1OWUxMzhmMDAzNGE1MzkxMTYwMTQzM2E5ZWU2NDFjMTJmNDA3NDIyMGQyIiwic2VsZWN0ZWQiOiI5YmE5ZWQ1MTM5MDU3M2NjZjA4Yjg1OWUxMzhmMDAzNGE1MzkxMTYwMTQzM2E5ZWU2NDFjMTJmNDA3NDIyMGQyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUmV2aWV3Q2FsZW5kYXJcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJSZXZpZXdDYWxlbmRhclwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJiNzQzYWY2MzhlZWMwNGJiY2QxOTc5YTA0ZWY4ODBlMGNjMDI0YzQ4NDg0MjhmZmFjNDY5Mjg2YzBhMTc0YWVjIiwic2VsZWN0ZWQiOiJiNzQzYWY2MzhlZWMwNGJiY2QxOTc5YTA0ZWY4ODBlMGNjMDI0YzQ4NDg0MjhmZmFjNDY5Mjg2YzBhMTc0YWVjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUmV2aWV3Q2FsZW5kYXJcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJSZXZpZXdDYWxlbmRhclwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMTg2NTljNzViZDMyOGVmYzM4MDY2MTBlOTc5NzE0ZDJkZmRjY2YzN2E5ZjVhZjRmYjdmMjAxYWVjZTE1NTI2MSIsInNlbGVjdGVkIjoiMTg2NTljNzViZDMyOGVmYzM4MDY2MTBlOTc5NzE0ZDJkZmRjY2YzN2E5ZjVhZjRmYjdmMjAxYWVjZTE1NTI2MSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlJldmlld0NhbGVuZGFyXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlJldmlld0NhbGVuZGFyXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlJldmlld0NhbGVuZGFyXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJSZXZpZXdDYWxlbmRhclwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNjNhN2IxMjRhYjE5NGNkMGM0MmFjNzExNjA5YzdiZjA2NDExNDQ1NzJkZWIzMGQxZGZhMDVkMjYxMmMzMGYxZSIsInNlbGVjdGVkIjoiNjNhN2IxMjRhYjE5NGNkMGM0MmFjNzExNjA5YzdiZjA2NDExNDQ1NzJkZWIzMGQxZGZhMDVkMjYxMmMzMGYxZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlJldmlld0NhbGVuZGFyXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiOTdmYTI4MmE0NTk0NjA4ZmIwYzQ4ZWMwNzk3MmYyNWU2NGUwOWM4MWJhZWZkOWJlMTAxMjU5Y2YwMDQxN2M2ZiIsInNlbGVjdGVkIjoiOTdmYTI4MmE0NTk0NjA4ZmIwYzQ4ZWMwNzk3MmYyNWU2NGUwOWM4MWJhZWZkOWJlMTAxMjU5Y2YwMDQxN2M2ZiIsImNvbmZpcm1lZCI6dHJ1ZX19 -->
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
