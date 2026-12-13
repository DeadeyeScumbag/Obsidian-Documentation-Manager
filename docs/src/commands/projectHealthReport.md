---
fileName: "[projectHealthReport.ts](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/commands/projectHealthReport.ts)"
componentType: generic
Status: alpha
Platforms: Both
lastReviewed: 2026-12-13
reviewedBy: ""
Author:
  - deadman
whereUsed:
  - "[documentationHealth](src/commands/documentationHealth.md)"
---
# updateProjectHealthReport
---
<!-- id:functionDescription -->
Updates the project health report based on the changes in source health.
<!-- /id:functionDescription -->
<!-- odm:description-hash:e162816cc04c48b3cae9cca04ec7446cdc72941085362885fb6a9a37dacab27f -->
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
<!-- id:propsTable.previous -->
<tr>
<!-- id:propsTable.previous.name -->
<td style="vertical-align: middle;"><code>previous</code></td>
<!-- /id:propsTable.previous.name -->
<!-- id:propsTable.previous.type -->
<td style="vertical-align: middle; text-align: center;"><code>ProjectHealthReport</code></td>
<!-- /id:propsTable.previous.type -->
<!-- id:propsTable.previous.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.previous.req -->
<!-- id:propsTable.previous.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.previous.default -->
<!-- id:propsTable.previous.desciption -->
<td style="vertical-align: middle;">The previous project health report.</td>
<!-- /id:propsTable.previous.desciption -->
</tr>
<!-- /id:propsTable.previous -->
<!-- id:propsTable.changes -->
<tr>
<!-- id:propsTable.changes.name -->
<td style="vertical-align: middle;"><code>changes</code></td>
<!-- /id:propsTable.changes.name -->
<!-- id:propsTable.changes.type -->
<td style="vertical-align: middle; text-align: center;"><code>ChangedSourceHealth[]</code></td>
<!-- /id:propsTable.changes.type -->
<!-- id:propsTable.changes.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.changes.req -->
<!-- id:propsTable.changes.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.changes.default -->
<!-- id:propsTable.changes.desciption -->
<td style="vertical-align: middle;">The list of changes in source health.</td>
<!-- /id:propsTable.changes.desciption -->
</tr>
<!-- /id:propsTable.changes -->
<!-- id:propsTable.scoreSum -->
<tr>
<!-- id:propsTable.scoreSum.name -->
<td style="vertical-align: middle;"><code>scoreSum</code></td>
<!-- /id:propsTable.scoreSum.name -->
<!-- id:propsTable.scoreSum.type -->
<td style="vertical-align: middle; text-align: center;"><code>number</code></td>
<!-- /id:propsTable.scoreSum.type -->
<!-- id:propsTable.scoreSum.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.scoreSum.req -->
<!-- id:propsTable.scoreSum.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.scoreSum.default -->
<!-- id:propsTable.scoreSum.desciption -->
<td style="vertical-align: middle;">The current sum of scores for the project.</td>
<!-- /id:propsTable.scoreSum.desciption -->
</tr>
<!-- /id:propsTable.scoreSum -->
<!-- id:propsTable.sources -->
<tr>
<!-- id:propsTable.sources.name -->
<td style="vertical-align: middle;"><code>sources</code></td>
<!-- /id:propsTable.sources.name -->
<!-- id:propsTable.sources.type -->
<td style="vertical-align: middle; text-align: center;"><code>ReadonlyMap<string, CachedSourceHealth></code></td>
<!-- /id:propsTable.sources.type -->
<!-- id:propsTable.sources.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.sources.req -->
<!-- id:propsTable.sources.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.sources.default -->
<!-- id:propsTable.sources.desciption -->
<td style="vertical-align: middle;">The map of source file paths to their cached health information.</td>
<!-- /id:propsTable.sources.desciption -->
</tr>
<!-- /id:propsTable.sources -->
<!-- id:propsTable.projectRoot -->
<tr>
<!-- id:propsTable.projectRoot.name -->
<td style="vertical-align: middle;"><code>projectRoot</code></td>
<!-- /id:propsTable.projectRoot.name -->
<!-- id:propsTable.projectRoot.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.projectRoot.type -->
<!-- id:propsTable.projectRoot.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.projectRoot.req -->
<!-- id:propsTable.projectRoot.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.projectRoot.default -->
<!-- id:propsTable.projectRoot.desciption -->
<td style="vertical-align: middle;">The root directory of the project.</td>
<!-- /id:propsTable.projectRoot.desciption -->
</tr>
<!-- /id:propsTable.projectRoot -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: { report: ProjectHealthReport; scoreSum: number; } | undefined
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The updated project health report and the new score sum, or `undefined` if the update could not be performed.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:863fad43f4ed4e350734e41c3215de6c285ae9e1839814dc6655d4192fb76fa2 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
const result = updateProjectHealthReport(previous, changes, scoreSum, sources, projectRoot);
// result: { report: ProjectHealthReport; scoreSum: number; } | undefined
```
<!-- /id:example -->
<!-- odm:example-hash:3cea9e55853674c5b6d8495db942b81087ef7c140073401feefc7354af83b732 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `Number.isSafeInteger`, `path.resolve`, `affected.get`, `entry[kind].push`, `affected.set`, `files.push`, `entry.previous.some`, `firstLine`, `affected.delete`, `affected.has`, `sourcesByMD.has`, `sourcesByMD.set`, `sourcesByMD.get`, `toPosixPath`, `path.relative`, `files.sort`, `files[i - 1].label.localeCompare`, `Math.round`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:4e991bf52018e35ddea6a373b3b0fa6efd393604ae65e41bdab372b250997168 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `node:path`, `../fileSync/paths/formatting`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:12e6f77a18ff78c584790392d724f6be2922e5d7ffbfb7227f8974e1eda8e6df -->



---
<br>
<br>


# createProjectHealthReport
---
<!-- id:functionDescription -->
Creates a project health report by summarizing the individual documentation health reports and link audit results.
<!-- /id:functionDescription -->
<!-- odm:description-hash:8bfce9eff0b854818ae03c4c9f3a4b09b4d305803db6993aa8d1331973d504aa -->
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
<!-- id:propsTable.reports -->
<tr>
<!-- id:propsTable.reports.name -->
<td style="vertical-align: middle;"><code>reports</code></td>
<!-- /id:propsTable.reports.name -->
<!-- id:propsTable.reports.type -->
<td style="vertical-align: middle; text-align: center;"><code>DocumentationHealthReport[]</code></td>
<!-- /id:propsTable.reports.type -->
<!-- id:propsTable.reports.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.reports.req -->
<!-- id:propsTable.reports.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.reports.default -->
<!-- id:propsTable.reports.desciption -->
<td style="vertical-align: middle;">The list of individual documentation health reports.</td>
<!-- /id:propsTable.reports.desciption -->
</tr>
<!-- /id:propsTable.reports -->
<!-- id:propsTable.linkAudit -->
<tr>
<!-- id:propsTable.linkAudit.name -->
<td style="vertical-align: middle;"><code>linkAudit</code></td>
<!-- /id:propsTable.linkAudit.name -->
<!-- id:propsTable.linkAudit.type -->
<td style="vertical-align: middle; text-align: center;"><code>DocumentationLinkAudit</code></td>
<!-- /id:propsTable.linkAudit.type -->
<!-- id:propsTable.linkAudit.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.linkAudit.req -->
<!-- id:propsTable.linkAudit.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.linkAudit.default -->
<!-- id:propsTable.linkAudit.desciption -->
<td style="vertical-align: middle;">The results of the documentation link audit.</td>
<!-- /id:propsTable.linkAudit.desciption -->
</tr>
<!-- /id:propsTable.linkAudit -->
<!-- id:propsTable.sources -->
<tr>
<!-- id:propsTable.sources.name -->
<td style="vertical-align: middle;"><code>sources</code></td>
<!-- /id:propsTable.sources.name -->
<!-- id:propsTable.sources.type -->
<td style="vertical-align: middle; text-align: center;"><code>ReadonlyMap<string, CachedSourceHealth></code></td>
<!-- /id:propsTable.sources.type -->
<!-- id:propsTable.sources.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.sources.req -->
<!-- id:propsTable.sources.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.sources.default -->
<!-- id:propsTable.sources.desciption -->
<td style="vertical-align: middle;">The map of source file paths to their cached health information.</td>
<!-- /id:propsTable.sources.desciption -->
</tr>
<!-- /id:propsTable.sources -->
<!-- id:propsTable.projectRoot -->
<tr>
<!-- id:propsTable.projectRoot.name -->
<td style="vertical-align: middle;"><code>projectRoot</code></td>
<!-- /id:propsTable.projectRoot.name -->
<!-- id:propsTable.projectRoot.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.projectRoot.type -->
<!-- id:propsTable.projectRoot.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.projectRoot.req -->
<!-- id:propsTable.projectRoot.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.projectRoot.default -->
<!-- id:propsTable.projectRoot.desciption -->
<td style="vertical-align: middle;">The root directory of the project.</td>
<!-- /id:propsTable.projectRoot.desciption -->
</tr>
<!-- /id:propsTable.projectRoot -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: { report: ProjectHealthReport; scoreSum: number | undefined; }
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The aggregated project health report and the total score sum.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:9856ca840fe7b98cd32f4d8e455dc86f679e0af94db250e3b317a12b41d50903 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
const result = createProjectHealthReport(reports, linkAudit, sources, projectRoot);
// result: { report: ProjectHealthReport; scoreSum: number | undefined; }
```
<!-- /id:example -->
<!-- odm:example-hash:7ae4bdb923048d83c9f5a809cd1e96e2951f25d4de548cfb4d4a5a64a8eb021f -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `summarizeProjectHealth`, `reports.flatMap`, `linkAudit.issues.map`, `path.resolve`, `sourcesByMD.has`, `sourcesByMD.set`, `sourcesByMD.get`, `reports.reduce`, `Number.isSafeInteger`, `reports.every`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:764bd0d83dbd06566fd6de693d0ea16f827c9978856bebf2d4ae9bda5ae3a037 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `../fileSync/markdown/documentationHealth`, `node:path`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:f44405fbe76351339cca83e1438140b32852283f53f4da7b09a153bb00b541cf -->



---
<br>
<br>

<!-- component-type:generic -->

<!-- odm:generated-baseline:eyJbXCJ1cGRhdGVQcm9qZWN0SGVhbHRoUmVwb3J0XCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiMWIwNTFjNjIwNDE0NzBlZjM0ZDc1ZmI4NThhOTA1NTQzMWM3ZjIzNjk0NzNlNjAzMjFjMGVkNzQ3OWMyZWYyZCIsInNlbGVjdGVkIjoiMWIwNTFjNjIwNDE0NzBlZjM0ZDc1ZmI4NThhOTA1NTQzMWM3ZjIzNjk0NzNlNjAzMjFjMGVkNzQ3OWMyZWYyZCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInVwZGF0ZVByb2plY3RIZWFsdGhSZXBvcnRcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTE2MjgxNmNjMDRjNDhiM2NhZTljY2EwNGVjNzQ0NmNkYzcyOTQxMDg1MzYyODg1ZmI2YTlhMzdkYWNhYjI3ZiIsInNlbGVjdGVkIjoiZTE2MjgxNmNjMDRjNDhiM2NhZTljY2EwNGVjNzQ0NmNkYzcyOTQxMDg1MzYyODg1ZmI2YTlhMzdkYWNhYjI3ZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInVwZGF0ZVByb2plY3RIZWFsdGhSZXBvcnRcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ1cGRhdGVQcm9qZWN0SGVhbHRoUmVwb3J0XCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ1cGRhdGVQcm9qZWN0SGVhbHRoUmVwb3J0XCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1widXBkYXRlUHJvamVjdEhlYWx0aFJlcG9ydFwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI0NGVlOGJlZjI0NGNjY2Q3NzFmN2I4ZmExNWY2OGFhMDQ2MzhiNWIyZGNhMTMzZGI4OGY2Mzg2NzhmZDhlODA5Iiwic2VsZWN0ZWQiOiI0NGVlOGJlZjI0NGNjY2Q3NzFmN2I4ZmExNWY2OGFhMDQ2MzhiNWIyZGNhMTMzZGI4OGY2Mzg2NzhmZDhlODA5IiwiY29uZmlybWVkIjp0cnVlfSwiW1widXBkYXRlUHJvamVjdEhlYWx0aFJlcG9ydFwiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInVwZGF0ZVByb2plY3RIZWFsdGhSZXBvcnRcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMTU4MzI1YzJhZmM3ZWY2ZDY5ZmMxNjg4M2M5ZDU5MjMzMWY1MTUyMjc0YjM0NGU1Y2QxNDc3MmZjOTk4YjhiZCIsInNlbGVjdGVkIjoiMTU4MzI1YzJhZmM3ZWY2ZDY5ZmMxNjg4M2M5ZDU5MjMzMWY1MTUyMjc0YjM0NGU1Y2QxNDc3MmZjOTk4YjhiZCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInVwZGF0ZVByb2plY3RIZWFsdGhSZXBvcnRcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ1cGRhdGVQcm9qZWN0SGVhbHRoUmVwb3J0XCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijg2M2ZhZDQzZjRlZDRlMzUwNzM0ZTQxYzMyMTVkZTZjMjg1YWU5ZTE4Mzk4MTRkYzY2NTVkNDE5MmZiNzZmYTIiLCJzZWxlY3RlZCI6Ijg2M2ZhZDQzZjRlZDRlMzUwNzM0ZTQxYzMyMTVkZTZjMjg1YWU5ZTE4Mzk4MTRkYzY2NTVkNDE5MmZiNzZmYTIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ1cGRhdGVQcm9qZWN0SGVhbHRoUmVwb3J0XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1widXBkYXRlUHJvamVjdEhlYWx0aFJlcG9ydFwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIzY2VhOWU1NTg1MzY3NGM1YjZkODQ5NWRiOTQyYjgxMDg3ZWY3YzE0MDA3MzQwMWZlZWZjNzM1NGFmODNiNzMyIiwic2VsZWN0ZWQiOiIzY2VhOWU1NTg1MzY3NGM1YjZkODQ5NWRiOTQyYjgxMDg3ZWY3YzE0MDA3MzQwMWZlZWZjNzM1NGFmODNiNzMyIiwiY29uZmlybWVkIjp0cnVlfSwiW1widXBkYXRlUHJvamVjdEhlYWx0aFJlcG9ydFwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInVwZGF0ZVByb2plY3RIZWFsdGhSZXBvcnRcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjRlOTkxYmY1MjAxOGUzNWRkZWE2YTM3M2IzYjBmYTZlZmQzOTM2MDRhZTY1ZTQxYmRhYjM3MmIyNTA5OTcxNjgiLCJzZWxlY3RlZCI6IjRlOTkxYmY1MjAxOGUzNWRkZWE2YTM3M2IzYjBmYTZlZmQzOTM2MDRhZTY1ZTQxYmRhYjM3MmIyNTA5OTcxNjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ1cGRhdGVQcm9qZWN0SGVhbHRoUmVwb3J0XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInVwZGF0ZVByb2plY3RIZWFsdGhSZXBvcnRcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1widXBkYXRlUHJvamVjdEhlYWx0aFJlcG9ydFwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1widXBkYXRlUHJvamVjdEhlYWx0aFJlcG9ydFwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMTJlNmY3N2ExOGZmNzhjNTg0NzkwMzkyZDcyNGY2YmUyOTIyZTVkN2ZmYmZiNzIyN2Y4OTc0ZTFlZGE4ZTZkZiIsInNlbGVjdGVkIjoiMTJlNmY3N2ExOGZmNzhjNTg0NzkwMzkyZDcyNGY2YmUyOTIyZTVkN2ZmYmZiNzIyN2Y4OTc0ZTFlZGE4ZTZkZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInVwZGF0ZVByb2plY3RIZWFsdGhSZXBvcnRcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4Iiwic2VsZWN0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY3JlYXRlUHJvamVjdEhlYWx0aFJlcG9ydFwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6ImZjZjg5OWMzZGE5NTgyMTliMjY1NWVjZWE2ZjBhOGZiYTI4MTc5MjE3Zjk2NzQ4ZDA3NzI4YjY4MDRjODJhZWEiLCJzZWxlY3RlZCI6ImZjZjg5OWMzZGE5NTgyMTliMjY1NWVjZWE2ZjBhOGZiYTI4MTc5MjE3Zjk2NzQ4ZDA3NzI4YjY4MDRjODJhZWEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjcmVhdGVQcm9qZWN0SGVhbHRoUmVwb3J0XCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjhiZmNlOWVmZjBiODU0ODE4YWUwM2M0YzlmM2E0YjA5YjRkMzA1ODAzZGI2OTkzYWE4ZDEzMzE5NzNkNTA0YWEiLCJzZWxlY3RlZCI6IjhiZmNlOWVmZjBiODU0ODE4YWUwM2M0YzlmM2E0YjA5YjRkMzA1ODAzZGI2OTkzYWE4ZDEzMzE5NzNkNTA0YWEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjcmVhdGVQcm9qZWN0SGVhbHRoUmVwb3J0XCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY3JlYXRlUHJvamVjdEhlYWx0aFJlcG9ydFwiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY3JlYXRlUHJvamVjdEhlYWx0aFJlcG9ydFwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNyZWF0ZVByb2plY3RIZWFsdGhSZXBvcnRcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNWNlNmVkODMwMzgzNjYzYWU3ZmJjODUyNmFkMTc5OGYxZjI0OWUwODRjMjViOTlmNDgzZWJkMDA3YjliMzNhOSIsInNlbGVjdGVkIjoiNWNlNmVkODMwMzgzNjYzYWU3ZmJjODUyNmFkMTc5OGYxZjI0OWUwODRjMjViOTlmNDgzZWJkMDA3YjliMzNhOSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNyZWF0ZVByb2plY3RIZWFsdGhSZXBvcnRcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjcmVhdGVQcm9qZWN0SGVhbHRoUmVwb3J0XCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6Ijc5Y2YwZjhiOGUzNzg3YzZkYTU2NDZmNjM2ZjgzZjMzY2U3NzM1ZjEyOGRiMzNkZGMwMzFlM2M5ZjdlOWVhYTMiLCJzZWxlY3RlZCI6Ijc5Y2YwZjhiOGUzNzg3YzZkYTU2NDZmNjM2ZjgzZjMzY2U3NzM1ZjEyOGRiMzNkZGMwMzFlM2M5ZjdlOWVhYTMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjcmVhdGVQcm9qZWN0SGVhbHRoUmVwb3J0XCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY3JlYXRlUHJvamVjdEhlYWx0aFJlcG9ydFwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI5ODU2Y2E4NDBmZTdiOThjZDMyZjRkOGU0NTVkYzg2ZjY3OWUwYWY5NGRiMjUwZTNiMzE3YTEyYjQxZDUwOTAzIiwic2VsZWN0ZWQiOiI5ODU2Y2E4NDBmZTdiOThjZDMyZjRkOGU0NTVkYzg2ZjY3OWUwYWY5NGRiMjUwZTNiMzE3YTEyYjQxZDUwOTAzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY3JlYXRlUHJvamVjdEhlYWx0aFJlcG9ydFwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNyZWF0ZVByb2plY3RIZWFsdGhSZXBvcnRcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiN2FlNGJkYjkyMzA0OGQ4M2M5ZjVhODA5Y2QxZTk2ZTI5NTFmMjVkNGRlNTQ4Y2ZiNGQ0YTVhNjRhOGViMDIxZiIsInNlbGVjdGVkIjoiN2FlNGJkYjkyMzA0OGQ4M2M5ZjVhODA5Y2QxZTk2ZTI5NTFmMjVkNGRlNTQ4Y2ZiNGQ0YTVhNjRhOGViMDIxZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNyZWF0ZVByb2plY3RIZWFsdGhSZXBvcnRcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjcmVhdGVQcm9qZWN0SGVhbHRoUmVwb3J0XCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiI3NjRiZDBkODNkYmQwNjU2NmZkNmRlNjkzZDBlYTE2ZjgyN2M5OTc4ODU2YmViZjJkNGFlOWJkYTVhZTNhMDM3Iiwic2VsZWN0ZWQiOiI3NjRiZDBkODNkYmQwNjU2NmZkNmRlNjkzZDBlYTE2ZjgyN2M5OTc4ODU2YmViZjJkNGFlOWJkYTVhZTNhMDM3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY3JlYXRlUHJvamVjdEhlYWx0aFJlcG9ydFwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjcmVhdGVQcm9qZWN0SGVhbHRoUmVwb3J0XCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNyZWF0ZVByb2plY3RIZWFsdGhSZXBvcnRcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNyZWF0ZVByb2plY3RIZWFsdGhSZXBvcnRcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImY0NDQwNWZiZTc2MzUxMzM5Y2NhODNlMTQzODE0MGIzMjg1MjI4M2Y1M2Y0ZGE3YjA5YTE1M2JiMDBiNTQxY2YiLCJzZWxlY3RlZCI6ImY0NDQwNWZiZTc2MzUxMzM5Y2NhODNlMTQzODE0MGIzMjg1MjI4M2Y1M2Y0ZGE3YjA5YTE1M2JiMDBiNTQxY2YiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjcmVhdGVQcm9qZWN0SGVhbHRoUmVwb3J0XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNjY3NWYwOWQ0ODBiMDhkZDcyZmY5MmNlZTdlMGQyZmZiMzE4YTM4NzJmNzY5ZjQ1NTlmNTA5NTczMmYyNDBiOSIsInNlbGVjdGVkIjoiNjY3NWYwOWQ0ODBiMDhkZDcyZmY5MmNlZTdlMGQyZmZiMzE4YTM4NzJmNzY5ZjQ1NTlmNTA5NTczMmYyNDBiOSIsImNvbmZpcm1lZCI6dHJ1ZX19 -->
<!-- odm:template-baseline:eyJ2ZXJzaW9uIjoxLCJjb21wb25lbnRUeXBlIjoiZ2VuZXJpYyIsInNlY3Rpb25zIjpbeyJwYXRoIjpbXSwiaGFzaCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJhbWJpZ3VvdXMiOmZhbHNlfSx7InBhdGgiOlt7ImxldmVsIjoxLCJ0aXRsZSI6IlRvIERvIiwib2NjdXJyZW5jZSI6MX1dLCJoYXNoIjoiOTUwMDRlN2Q2ZDQwNzQ5MzAzYzNiNTFiZWRmYWQ0M2RiMzczNjVjODU2YmVkMDE2ZTIyYjZkOWE1YWY4NGExNyIsImFtYmlndW91cyI6ZmFsc2V9LHsicGF0aCI6W3sibGV2ZWwiOjEsInRpdGxlIjoiVG8gRG8iLCJvY2N1cnJlbmNlIjoxfSx7ImxldmVsIjoyLCJ0aXRsZSI6IjEuIFNjb3BlIGFuZCBBUEkiLCJvY2N1cnJlbmNlIjoxfV0sImhhc2giOiJhMTFjYTMwMTZkZGYyNDFiZDVlZDJiMWFlZjY2OGE2NTFhZmRhN2EwYjQ3MGZiYTFhMTE2YTYwYzgxYTRlMmYxIiwiYW1iaWd1b3VzIjpmYWxzZSwidG9kb1Rhc2tzIjpbIi0gWyBdIFJlc3BvbnNpYmlsaXR5LCBzdXBwb3J0ZWQgcnVudGltZSwgaW5wdXRzLCBhbmQgb3V0cHV0cyBhcmUgZG9jdW1lbnRlZC4iLCItIFsgXSBSZXF1aXJlZCBhbmQgb3B0aW9uYWwgaW5wdXRzLCBkZWZhdWx0cywgYW5kIGludmFsaWQgY29tYmluYXRpb25zIGFyZSBjbGVhci4iLCItIFsgXSBQdWJsaWMgdHlwZXMgZGVzY3JpYmUgdGhlIGNvbnRyYWN0IHdpdGhvdXQgdW5uZWNlc3NhcnkgYGFueWAuIiwiLSBbIF0gRXh0ZXJuYWwgZGF0YSBpcyB2YWxpZGF0ZWQgYXQgaXRzIGJvdW5kYXJ5LiJdfSx7InBhdGgiOlt7ImxldmVsIjoxLCJ0aXRsZSI6IlRvIERvIiwib2NjdXJyZW5jZSI6MX0seyJsZXZlbCI6MiwidGl0bGUiOiIyLiBCZWhhdmlvciBhbmQgcmVsaWFiaWxpdHkiLCJvY2N1cnJlbmNlIjoxfV0sImhhc2giOiJlN2M0YjU1MDkzNWVkMzQ1NGViZDlkYzY5YzA4MmVlZjAyMDRiOTI4NTc4MTViNzgxZGQwMWM2YmI1YzU1NDkxIiwiYW1iaWd1b3VzIjpmYWxzZSwidG9kb1Rhc2tzIjpbIi0gWyBdIE5vcm1hbCwgZW1wdHksIG1pc3NpbmcsIGFuZCBpbnZhbGlkIGlucHV0cyBoYXZlIGRlZmluZWQgb3V0Y29tZXMuIiwiLSBbIF0gU2lkZSBlZmZlY3RzIGFuZCBzdGF0ZSBvd25lcnNoaXAgYXJlIGV4cGxpY2l0OyBpbnB1dHMgYXJlIG5vdCB1bmV4cGVjdGVkbHkgbXV0YXRlZC4iLCItIFsgXSBBc3luYyB3b3JrLCBjYW5jZWxsYXRpb24sIGNvbmN1cnJlbmN5LCBhbmQgY2xlYW51cCBhcmUgY292ZXJlZCBpZiB1c2VkLiIsIi0gWyBdIEVycm9ycyByZWFjaCB0aGUgcmVzcG9uc2libGUgY2FsbGVyIG9yIHVzZXIgd2l0aG91dCBzaWxlbnQgZmFpbHVyZXMuIiwiLSBbIF0gRGlhZ25vc3RpY3MgZG8gbm90IGV4cG9zZSBzZW5zaXRpdmUgdmFsdWVzLiJdfSx7InBhdGgiOlt7ImxldmVsIjoxLCJ0aXRsZSI6IlRvIERvIiwib2NjdXJyZW5jZSI6MX0seyJsZXZlbCI6MiwidGl0bGUiOiIzLiBJbnRlZ3JhdGlvbiBhbmQgcGVyZm9ybWFuY2UiLCJvY2N1cnJlbmNlIjoxfV0sImhhc2giOiJkNTNhOTlhNzBlYTUxNzAxNDViODEyNDRiZGY1MTU3OTM0MTBkYTAyMGI1MjQyZTBmMzE2NmJjNjVlMzFiOTE3IiwiYW1iaWd1b3VzIjpmYWxzZSwidG9kb1Rhc2tzIjpbIi0gWyBdIERlcGVuZGVuY2llcyBhbmQgZW52aXJvbm1lbnQgYXNzdW1wdGlvbnMgYXJlIGRvY3VtZW50ZWQgYW5kIGp1c3RpZmllZC4iLCItIFsgXSBFeHBlbnNpdmUgd29yayBpcyBtZWFzdXJlZCB3aXRoIHJlcHJlc2VudGF0aXZlIGlucHV0IHNpemVzLiIsIi0gWyBdIFVJIHNlbWFudGljcywgZm9jdXMsIHRoZW1lcywgYW5kIGFjY2Vzc2liaWxpdHkgYXJlIGNoZWNrZWQgb25seSBpZiB0aGlzIHJlbmRlcnMgVUkuIiwiLSBbIF0gUGxhdGZvcm0tc3BlY2lmaWMgYmVoYXZpb3IgaXMgY2hlY2tlZCBvbmx5IG9uIHN1cHBvcnRlZCBwbGF0Zm9ybXMuIl19LHsicGF0aCI6W3sibGV2ZWwiOjEsInRpdGxlIjoiVG8gRG8iLCJvY2N1cnJlbmNlIjoxfSx7ImxldmVsIjoyLCJ0aXRsZSI6IjQuIFRlc3RpbmcgYW5kIGNvbXBsZXRpb24iLCJvY2N1cnJlbmNlIjoxfV0sImhhc2giOiI1ZjA0ZTZjNDdkNTUwMWIwNzBlMmZiN2M4Y2FmZjA5YmI3ZWIyODZhM2E0NTc0MDMzOGQwNWJjOWQzODQ0MmRjIiwiYW1iaWd1b3VzIjpmYWxzZSwidG9kb1Rhc2tzIjpbIi0gWyBdIElzb2xhdGVkIHRlc3RzIGNvdmVyIG1lYW5pbmdmdWwgcmVzdWx0cywgaW52YWxpZCBpbnB1dHMsIGFuZCBmYWlsdXJlIGJlaGF2aW9yLiIsIi0gWyBdIEV4dGVybmFsIGRlcGVuZGVuY2llcyBhcmUgbW9ja2VkIGF0IGEgY2xlYXIgYm91bmRhcnkuIiwiLSBbIF0gRXhhbXBsZXMgbWF0Y2ggdGhlIHB1YmxpYyBBUEkgYW5kIHJlbGV2YW50IGNoZWNrcyBwYXNzLiIsIi0gWyBdIEltcGxlbWVudGF0aW9uIGFuZCBkb2N1bWVudGF0aW9uIGFyZSByZXZpZXdlZCBhbmQgYXBwcm92ZWQuIl19LHsicGF0aCI6W3sibGV2ZWwiOjEsInRpdGxlIjoiVG8gRG8iLCJvY2N1cnJlbmNlIjoxfSx7ImxldmVsIjoyLCJ0aXRsZSI6IlJlbmRlcmluZyBhbmQgaW50ZXJhY3Rpb24iLCJvY2N1cnJlbmNlIjoxfV0sImhhc2giOiI5ZTM0MDI4ZmJhYjk2ZmIzNzJmNGJjMzBkMTE0MTk1ZDE5YTJkMzMzYWY1NzBlMzZlMDcyZjZmZGFlODY4MmU4IiwiYW1iaWd1b3VzIjpmYWxzZSwidG9kb1Rhc2tzIjpbIi0gWyBdIFJlbmRlcmluZyByZW1haW5zIHB1cmUgYW5kIGVmZmVjdHMgY2xlYW4gdXAgdGhlaXIgd29yayB3aGVyZSBhcHBsaWNhYmxlLiIsIi0gWyBdIEhvb2tzIGZvbGxvdyB0aGUgUnVsZXMgb2YgSG9va3Mgd2hlcmUgdXNlZC4iLCItIFsgXSBCcm93c2VyLW9ubHkgQVBJcyBhcmUgYWNjZXNzZWQgb25seSBpbiBhIGNvbXBhdGlibGUgcnVudGltZS4iLCItIFsgXSBJbnRlcmFjdGl2ZSBjb250ZW50IGhhcyBhcHByb3ByaWF0ZSBzZW1hbnRpY3MsIGFjY2Vzc2libGUgbmFtZXMsIGFuZCBrZXlib2FyZCBiZWhhdmlvci4iLCItIFsgXSBUZXN0cyBjb3ZlciB1c2VyLXZpc2libGUgYmVoYXZpb3IgYW5kIGxpZmVjeWNsZSBjaGFuZ2VzIHdoZXJlIHJlbGV2YW50LiJdfSx7InBhdGgiOlt7ImxldmVsIjoxLCJ0aXRsZSI6IlRvIERvIiwib2NjdXJyZW5jZSI6MX0seyJsZXZlbCI6MiwidGl0bGUiOiJSZXZpZXcgYW5kIGNvbXBsZXRpb24iLCJvY2N1cnJlbmNlIjoxfV0sImhhc2giOiJmM2Q4MDgxZTFkNDg5YjZkZTVlMzg3Zjc3OWNkNTAxMWEzMTQ5Y2M1MWNhMjNjMGZiZmFhZmY2MGEyOTIzMjBkIiwiYW1iaWd1b3VzIjpmYWxzZSwidG9kb1Rhc2tzIjpbIi0gWyBdIFNvbHZlcyBhIGNsZWFybHkgZGVmaW5lZCB1c2VyIG9yIHByb2R1Y3QgbmVlZC4iLCItIFsgXSBIYXMgYSBmb2N1c2VkIHJlc3BvbnNpYmlsaXR5OyB1bnJlbGF0ZWQgYmVoYXZpb3IgbGl2ZXMgZWxzZXdoZXJlLiIsIi0gWyBdIEFQSSBpcyB1bmRlcnN0YW5kYWJsZSBhbmQgYXBwcm9wcmlhdGVseSBzbWFsbC4iLCItIFsgXSBOYW1lcyBkZXNjcmliZSBpbnRlbnQsIGFuZCByZXF1aXJlZCwgb3B0aW9uYWwsIGFuZCBtdXR1YWxseSBleGNsdXNpdmUgaW5wdXRzIGFyZSBjbGVhci4iLCItIFsgXSBUaGUgcHVibGljIEFQSSBhdm9pZHMgZXhwb3NpbmcgaW50ZXJuYWwgaW1wbGVtZW50YXRpb24gZGV0YWlscy4iLCItIFsgXSBEZWZhdWx0cyBhcmUgaW50ZW50aW9uYWwgYW5kIGRvY3VtZW50ZWQuIiwiLSBbIF0gUHVibGljIHR5cGVzIGFyZSBleHBvcnRlZCB3aGVyZSBjb25zdW1lcnMgbmVlZCB0aGVtLiIsIi0gWyBdIFR5cGVzIHJlamVjdCBpbnZhbGlkIGNvbWJpbmF0aW9ucyB3aGVyZSBwcmFjdGljYWwuIiwiLSBbIF0gTm8gdW5uZWNlc3NhcnkgYGFueWA7IGV4dGVybmFsIGRhdGEgaXMgdmFsaWRhdGVkIGF0IHRoZSBib3VuZGFyeS4iLCItIFsgXSBBdm9pZHMgdW5uZWNlc3NhcnkgZGVwZW5kZW5jaWVzIGFuZCBhYnN0cmFjdGlvbnMuIiwiLSBbIF0gTm8gYXZvaWRhYmxlIGR1cGxpY2F0aW9uIG9yIG92ZXJlbmdpbmVlcmluZy4iLCItIFsgXSBEb2VzIG5vdCBzaWxlbnRseSBzd2FsbG93IGVycm9ycyB0aGF0IG5lZWQgdG8gYmUgaGFuZGxlZC4iLCItIFsgXSBJbnZhbGlkLCBtaXNzaW5nLCBkZWxheWVkLCBvciB1bmF2YWlsYWJsZSBpbnB1dHMgYW5kIHJlY292ZXJhYmxlIGZhaWx1cmVzIGhhdmUgZGVmaW5lZCBvdXRjb21lcywgaW5jbHVkaW5nIHVuYXZhaWxhYmxlIHBlcm1pc3Npb25zIG9yIG5ldHdvcmsgYWNjZXNzIHdoZXJlIHJlbGV2YW50LiIsIi0gWyBdIFJlcGVhdGVkIGFjdGlvbnMgYW5kIGNvbmN1cnJlbnQgd29yayBhcmUgaGFuZGxlZCBzYWZlbHkgd2hlcmUgYXBwbGljYWJsZS4iLCItIFsgXSBMb2dzIHVzZWZ1bCBkaWFnbm9zdGljIGluZm9ybWF0aW9uIHdpdGhvdXQgbGVha2luZyBzZW5zaXRpdmUgZGF0YS4iLCItIFsgXSBDbGVhbnMgdXAgc3Vic2NyaXB0aW9ucywgdGltZXJzLCBsaXN0ZW5lcnMsIGFuZCBhc3luYyB3b3JrLiIsIi0gWyBdIFN0YWxlIGFzeW5jaHJvbm91cyByZXN1bHRzIGNhbm5vdCB1cGRhdGUgaW52YWxpZCBvciB1bm1vdW50ZWQgc3RhdGUuIiwiLSBbIF0gQW55IG9wdGltaXphdGlvbiBpcyBiYXNlZCBvbiBldmlkZW5jZSwgbm90IGFzc3VtcHRpb24uIiwiLSBbIF0gUGVyZm9ybWFuY2UgaXMgYWNjZXB0YWJsZSBmb3IgdGhlIGludGVuZGVkIHVzZS4iLCItIFsgXSBUZXN0cyBjb3ZlciBpbXBvcnRhbnQgYmVoYXZpb3IsIGluY2x1ZGluZyByZXBlYXRlZCBhY3Rpb25zIHdoZXJlIHJlbGV2YW50LCBub3QganVzdCBpbXBsZW1lbnRhdGlvbi4iLCItIFsgXSBNb2NrcyBleHRlcm5hbCBkZXBlbmRlbmNpZXMgYXQgYSBjbGVhciBib3VuZGFyeS4iLCItIFsgXSBVc2VzIHVzZXItZmFjaW5nIHF1ZXJpZXMgd2hlcmUgcG9zc2libGUuIiwiLSBbIF0gQXZvaWRzIHRlc3RpbmcgaW50ZXJuYWwgc3RhdGUgb3IgaW1wbGVtZW50YXRpb24gZGV0YWlscy4iLCItIFsgXSBOYW1pbmcgYW5kIGZpbGUgb3JnYW5pemF0aW9uIGZvbGxvdyBwcm9qZWN0IGNvbnZlbnRpb25zLiIsIi0gWyBdIE5vIGRlYWQgY29kZSwgZGVidWcgbG9nZ2luZywgb3IgdW5yZWxhdGVkIGNoYW5nZXMuIiwiLSBbIF0gSW1wbGVtZW50YXRpb24gaXMgY29tcGxldGUgYW5kIHJldmlld2VkLiIsIi0gWyBdIFR5cGUgY2hlY2tpbmcsIGxpbnRpbmcsIGFuZCByZWxldmFudCB0ZXN0cyBwYXNzLiIsIi0gWyBdIERvY3VtZW50YXRpb24gaXMgY3VycmVudC4iLCItIFsgXSBSZXF1aXJlbWVudHMsIHJlbGV2YW50IHN0YXRlcywgY2FsbGJhY2tzLCBhbmQgZWRnZSBjYXNlcyBhcmUgZG9jdW1lbnRlZCB3aXRoIGV4YW1wbGVzIHdoZXJlIHVzZWZ1bC4iLCItIFsgXSBEb2N1bWVudHMgcmVxdWlyZWQgc2V0dXAsIGRlcGVuZGVuY2llcywgYW5kIHBsYXRmb3JtIGxpbWl0YXRpb25zLiIsIi0gWyBdIEluY2x1ZGVzIG1pZ3JhdGlvbiBub3RlcyBpZiB0aGUgQVBJIGNoYW5nZXMuIiwiLSBbIF0gQ2hhbmdlcyBhcmUgY29tcGF0aWJsZSB3aXRoIHRoZSBwcm9qZWN04oCZcyByZWxlYXNlIHByb2Nlc3MuIl19XX0 -->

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
