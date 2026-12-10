---
fileName: "[HealthSummary.tsx](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/views/components/display/HealthSummary.tsx)"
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
# HealthSummary
---
<!-- id:functionDescription -->
Displays document health checks and navigable findings.
<!-- /id:functionDescription -->
<!-- odm:description-hash:6bd5efbf543e0d2269099f31b24ba6cc29252e0f7ba3d6f174caf6374268024c -->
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
<!-- id:propsTable.report -->
<tr>
<!-- id:propsTable.report.name -->
<td style="vertical-align: middle;"><code>report</code></td>
<!-- /id:propsTable.report.name -->
<!-- id:propsTable.report.type -->
<td style="vertical-align: middle; text-align: center;"><code>DocumentationHealthReport</code></td>
<!-- /id:propsTable.report.type -->
<!-- id:propsTable.report.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.report.req -->
<!-- id:propsTable.report.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.report.default -->
<!-- id:propsTable.report.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.report.desciption -->
</tr>
<!-- /id:propsTable.report -->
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
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.error.desciption -->
</tr>
<!-- /id:propsTable.error -->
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
<td style="vertical-align: middle;"></td>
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
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.readOnly.desciption -->
</tr>
<!-- /id:propsTable.readOnly -->
<!-- id:propsTable.onOpenFinding -->
<tr>
<!-- id:propsTable.onOpenFinding.name -->
<td style="vertical-align: middle;"><code>onOpenFinding</code></td>
<!-- /id:propsTable.onOpenFinding.name -->
<!-- id:propsTable.onOpenFinding.type -->
<td style="vertical-align: middle; text-align: center;"><code>(index: number) => void</code></td>
<!-- /id:propsTable.onOpenFinding.type -->
<!-- id:propsTable.onOpenFinding.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.onOpenFinding.req -->
<!-- id:propsTable.onOpenFinding.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.onOpenFinding.default -->
<!-- id:propsTable.onOpenFinding.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.onOpenFinding.desciption -->
</tr>
<!-- /id:propsTable.onOpenFinding -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: JSX.Element
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The document health summary.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:20766824ab334ef0a6bc5e6bd79566d4db5958e687570767ce15bd262b6a820e -->

<!-- id:example -->
### Usage example

```tsx
// Replace argument placeholders with values from your application.
// arg1: HealthSummaryProps (required) - The health summary properties.
<HealthSummary report={report} error={error} compact={compact} readOnly={readOnly} onOpenFinding={onOpenFinding} />;
```

Returned component structure (schematic; props, HTML elements, and conditions omitted):

```text
<HealthSummaryShell />
```
<!-- /id:example -->
<!-- odm:example-hash:e8d45ad066524cf4192e1affdc8ab0f6e468545b05305cea241c996396c90081 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `report.checks.map`, `report.findings.map`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:931c8c7e1d417b43fa5ac3bb81b0398391f284f4d9e0c79ce4ccc9231dc1a137 -->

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


# ProjectHealthSummary
---
<!-- id:functionDescription -->
Displays project health and an expandable list of affected files.
<!-- /id:functionDescription -->
<!-- odm:description-hash:540aea181fbb7c76571cff3224ccf0241400db2a5a923150f45c16d42a0d15de -->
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
<!-- id:propsTable.report -->
<tr>
<!-- id:propsTable.report.name -->
<td style="vertical-align: middle;"><code>report</code></td>
<!-- /id:propsTable.report.name -->
<!-- id:propsTable.report.type -->
<td style="vertical-align: middle; text-align: center;"><code>ProjectHealthReport</code></td>
<!-- /id:propsTable.report.type -->
<!-- id:propsTable.report.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.report.req -->
<!-- id:propsTable.report.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.report.default -->
<!-- id:propsTable.report.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.report.desciption -->
</tr>
<!-- /id:propsTable.report -->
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
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.error.desciption -->
</tr>
<!-- /id:propsTable.error -->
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
<td style="vertical-align: middle;"></td>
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
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.compact.desciption -->
</tr>
<!-- /id:propsTable.compact -->
<!-- id:propsTable.onOpenFile -->
<tr>
<!-- id:propsTable.onOpenFile.name -->
<td style="vertical-align: middle;"><code>onOpenFile</code></td>
<!-- /id:propsTable.onOpenFile.name -->
<!-- id:propsTable.onOpenFile.type -->
<td style="vertical-align: middle; text-align: center;"><code>(index: number) => void</code></td>
<!-- /id:propsTable.onOpenFile.type -->
<!-- id:propsTable.onOpenFile.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.onOpenFile.req -->
<!-- id:propsTable.onOpenFile.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.onOpenFile.default -->
<!-- id:propsTable.onOpenFile.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.onOpenFile.desciption -->
</tr>
<!-- /id:propsTable.onOpenFile -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: JSX.Element
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The project health summary.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:870e2da32d1cfc1455e4b286d0415d1f074849cf1a499d7ebb20411ae010f03c -->

<!-- id:example -->
### Usage example

```tsx
// Replace argument placeholders with values from your application.
// arg1: { report?: ProjectHealthReport; error?: string; loading?: boolean; compact?: boolean; onOpenFile(index: number): void; } (required) - The project health summary properties.
<ProjectHealthSummary report={report} error={error} loading={loading} compact={compact} onOpenFile={onOpenFile} />;
```

Returned component structure (schematic; props, HTML elements, and conditions omitted):

```text
<HealthSummaryShell>
  <Fragment />
</HealthSummaryShell>
```
<!-- /id:example -->
<!-- odm:example-hash:8a9dc9aaa1f38f70e75954d6132b24446b7a5cb80abcf895586939ee89ddaba9 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `useId`, `useState`, `useRef`, `JSON.stringify`, `useEffect`, `report.files.map`, `createPortal`, `Math.min`, `hoveredFile.findings.map`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:bed94e9dd8b8348d370b1b7ce65ac1fc817e2961a0c7b0edd557e99afd600807 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `react`, `react-dom`. Observed runtime references: `document`, `window`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:30c024436edbfa09c3f0883016259573ab0fc710340f222ccc9149add50a6d09 -->


---
<br>
<br>

## Bugs
---
<!-- id:bugs -->

<!-- /id:bugs -->
<!-- component-type:reactComponent -->

<!-- odm:generated-baseline:eyJbXCJIZWFsdGhTdW1tYXJ5XCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiNzY5MzI2MzY3ZjA5ZmI2MTQ1OGIxZmEyZjA3ZWI1ZDYzMTM5NjY5ZjA1Nzc3MzQ0OTU2MmYyMmFkYTc5ZWY1NCIsInNlbGVjdGVkIjoiNzY5MzI2MzY3ZjA5ZmI2MTQ1OGIxZmEyZjA3ZWI1ZDYzMTM5NjY5ZjA1Nzc3MzQ0OTU2MmYyMmFkYTc5ZWY1NCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkhlYWx0aFN1bW1hcnlcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiNmJkNWVmYmY1NDNlMGQyMjY5MDk5ZjMxYjI0YmE2Y2MyOTI1MmUwZjdiYTNkNmYxNzRjYWY2Mzc0MjY4MDI0YyIsInNlbGVjdGVkIjoiNmJkNWVmYmY1NDNlMGQyMjY5MDk5ZjMxYjI0YmE2Y2MyOTI1MmUwZjdiYTNkNmYxNzRjYWY2Mzc0MjY4MDI0YyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkhlYWx0aFN1bW1hcnlcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJIZWFsdGhTdW1tYXJ5XCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJIZWFsdGhTdW1tYXJ5XCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiSGVhbHRoU3VtbWFyeVwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiIyY2Y0MGQ4OGQ1YTFiNzQ1ZjRkZGJjMzJhZDRjM2JjM2ZiZTQzODM2ZDZiM2U4NDJhYmU2MzI4OGQwZjQxN2I2Iiwic2VsZWN0ZWQiOiIyY2Y0MGQ4OGQ1YTFiNzQ1ZjRkZGJjMzJhZDRjM2JjM2ZiZTQzODM2ZDZiM2U4NDJhYmU2MzI4OGQwZjQxN2I2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiSGVhbHRoU3VtbWFyeVwiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkhlYWx0aFN1bW1hcnlcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMGI5NTYyNWRmZWZmNzMwMjQyZjRmMjE5MzNkNTBkZGI2YWJjMjljN2Q4OWM5ZTg3OTM3YWEwZmJmYTY2OTMxMyIsInNlbGVjdGVkIjoiMGI5NTYyNWRmZWZmNzMwMjQyZjRmMjE5MzNkNTBkZGI2YWJjMjljN2Q4OWM5ZTg3OTM3YWEwZmJmYTY2OTMxMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkhlYWx0aFN1bW1hcnlcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJIZWFsdGhTdW1tYXJ5XCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6IjIwNzY2ODI0YWIzMzRlZjBhNmJjNWU2YmQ3OTU2NmQ0ZGI1OTU4ZTY4NzU3MDc2N2NlMTViZDI2MmI2YTgyMGUiLCJzZWxlY3RlZCI6IjIwNzY2ODI0YWIzMzRlZjBhNmJjNWU2YmQ3OTU2NmQ0ZGI1OTU4ZTY4NzU3MDc2N2NlMTViZDI2MmI2YTgyMGUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJIZWFsdGhTdW1tYXJ5XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiSGVhbHRoU3VtbWFyeVwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJlOGQ0NWFkMDY2NTI0Y2Y0MTkyZTFhZmZkYzhhYjBmNmU0Njg1NDViMDUzMDVjZWEyNDFjOTk2Mzk2YzkwMDgxIiwic2VsZWN0ZWQiOiJlOGQ0NWFkMDY2NTI0Y2Y0MTkyZTFhZmZkYzhhYjBmNmU0Njg1NDViMDUzMDVjZWEyNDFjOTk2Mzk2YzkwMDgxIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiSGVhbHRoU3VtbWFyeVwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkhlYWx0aFN1bW1hcnlcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjkzMWM4YzdlMWQ0MTdiNDNmYTVhYzNiYjgxYjAzOTgzOTFmMjg0ZjRkOWUwYzc5Y2U0Y2NjOTIzMWRjMWExMzciLCJzZWxlY3RlZCI6IjkzMWM4YzdlMWQ0MTdiNDNmYTVhYzNiYjgxYjAzOTgzOTFmMjg0ZjRkOWUwYzc5Y2U0Y2NjOTIzMWRjMWExMzciLCJjb25maXJtZWQiOnRydWV9LCJbXCJIZWFsdGhTdW1tYXJ5XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkhlYWx0aFN1bW1hcnlcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiSGVhbHRoU3VtbWFyeVwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiSGVhbHRoU3VtbWFyeVwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkhlYWx0aFN1bW1hcnlcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJjYzMyZDk4MGI5NzU2YTY1YjczMWFiNGNhMjRlOTRiMzhmOTk3ZjM0YzQ4M2I4OWZkMWE5MWM4ZWNiMDc4MzAzIiwic2VsZWN0ZWQiOiJjYzMyZDk4MGI5NzU2YTY1YjczMWFiNGNhMjRlOTRiMzhmOTk3ZjM0YzQ4M2I4OWZkMWE5MWM4ZWNiMDc4MzAzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aFN1bW1hcnlcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiJhNDhlOGMzNzk4ZTcwYzRlMDVhZmNhYTMwMWY1MTEwZjM5OGI0ZGMzOWQwMWY5NWI5Y2NkZjkxZjkxOTA3NTM2Iiwic2VsZWN0ZWQiOiJhNDhlOGMzNzk4ZTcwYzRlMDVhZmNhYTMwMWY1MTEwZjM5OGI0ZGMzOWQwMWY5NWI5Y2NkZjkxZjkxOTA3NTM2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aFN1bW1hcnlcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiNTQwYWVhMTgxZmJiN2M3NjU3MWNmZjMyMjRjY2YwMjQxNDAwZGIyYTVhOTIzMTUwZjQ1YzE2ZDQyYTBkMTVkZSIsInNlbGVjdGVkIjoiNTQwYWVhMTgxZmJiN2M3NjU3MWNmZjMyMjRjY2YwMjQxNDAwZGIyYTVhOTIzMTUwZjQ1YzE2ZDQyYTBkMTVkZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhTdW1tYXJ5XCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aFN1bW1hcnlcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhTdW1tYXJ5XCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aFN1bW1hcnlcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiY2YwOThmY2Q1N2Y4MjY4Y2Q5ODgxNzY5NjMxNTc0NGIyZWVhYzdmODJlOThjM2NjOTkwYTVkMWI5MTVjZjJkNiIsInNlbGVjdGVkIjoiY2YwOThmY2Q1N2Y4MjY4Y2Q5ODgxNzY5NjMxNTc0NGIyZWVhYzdmODJlOThjM2NjOTkwYTVkMWI5MTVjZjJkNiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhTdW1tYXJ5XCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aFN1bW1hcnlcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMGI5NTYyNWRmZWZmNzMwMjQyZjRmMjE5MzNkNTBkZGI2YWJjMjljN2Q4OWM5ZTg3OTM3YWEwZmJmYTY2OTMxMyIsInNlbGVjdGVkIjoiMGI5NTYyNWRmZWZmNzMwMjQyZjRmMjE5MzNkNTBkZGI2YWJjMjljN2Q4OWM5ZTg3OTM3YWEwZmJmYTY2OTMxMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhTdW1tYXJ5XCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aFN1bW1hcnlcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiODcwZTJkYTMyZDFjZmMxNDU1ZTRiMjg2ZDA0MTVkMWYwNzQ4NDljZjFhNDk5ZDdlYmIyMDQxMWFlMDEwZjAzYyIsInNlbGVjdGVkIjoiODcwZTJkYTMyZDFjZmMxNDU1ZTRiMjg2ZDA0MTVkMWYwNzQ4NDljZjFhNDk5ZDdlYmIyMDQxMWFlMDEwZjAzYyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhTdW1tYXJ5XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aFN1bW1hcnlcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiOGE5ZGM5YWFhMWYzOGY3MGU3NTk1NGQ2MTMyYjI0NDQ2YjdhNWNiODBhYmNmODk1NTg2OTM5ZWU4OWRkYWJhOSIsInNlbGVjdGVkIjoiOGE5ZGM5YWFhMWYzOGY3MGU3NTk1NGQ2MTMyYjI0NDQ2YjdhNWNiODBhYmNmODk1NTg2OTM5ZWU4OWRkYWJhOSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhTdW1tYXJ5XCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aFN1bW1hcnlcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6ImJlZDk0ZTlkZDhiODM0OGQzNzBiMWI3Y2U2NWFjMWZjODE3ZTI5NjFhMGM3YjBlZGQ1NTdlOTlhZmQ2MDA4MDciLCJzZWxlY3RlZCI6ImJlZDk0ZTlkZDhiODM0OGQzNzBiMWI3Y2U2NWFjMWZjODE3ZTI5NjFhMGM3YjBlZGQ1NTdlOTlhZmQ2MDA4MDciLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoU3VtbWFyeVwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoU3VtbWFyeVwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoU3VtbWFyeVwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aFN1bW1hcnlcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjMwYzAyNDQzNmVkYmZhMDljM2YwODgzMDE2MjU5NTczYWIwZmM3MTAzNDBmMjIyY2NjOTE0OWFkZDUwYTZkMDkiLCJzZWxlY3RlZCI6IjMwYzAyNDQzNmVkYmZhMDljM2YwODgzMDE2MjU5NTczYWIwZmM3MTAzNDBmMjIyY2NjOTE0OWFkZDUwYTZkMDkiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoU3VtbWFyeVwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6Ijk3ZmEyODJhNDU5NDYwOGZiMGM0OGVjMDc5NzJmMjVlNjRlMDljODFiYWVmZDliZTEwMTI1OWNmMDA0MTdjNmYiLCJzZWxlY3RlZCI6Ijk3ZmEyODJhNDU5NDYwOGZiMGM0OGVjMDc5NzJmMjVlNjRlMDljODFiYWVmZDliZTEwMTI1OWNmMDA0MTdjNmYiLCJjb25maXJtZWQiOnRydWV9fQ -->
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
