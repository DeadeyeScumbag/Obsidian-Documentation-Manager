---
fileName: "[overlayScrollbar.ts](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/views/overlayScrollbar.ts)"
componentType: generic
Status: alpha
Platforms: Both
lastReviewed: 2026-12-10
reviewedBy: ""
Author:
  - deadman
whereUsed:
  - "[documentationPanelApp](src/views/documentationPanelApp.md)"
  - "[templateConflictPrompt](src/fileSync/markdown/templateConflictPrompt.md)"
---
# getScrollbarMetrics
---
<!-- id:functionDescription -->

<!-- /id:functionDescription -->
<!-- odm:description-hash:e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855 -->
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
<!-- id:propsTable.scrollHeight -->
<tr>
<!-- id:propsTable.scrollHeight.name -->
<td style="vertical-align: middle;"><code>scrollHeight</code></td>
<!-- /id:propsTable.scrollHeight.name -->
<!-- id:propsTable.scrollHeight.type -->
<td style="vertical-align: middle; text-align: center;"><code>number</code></td>
<!-- /id:propsTable.scrollHeight.type -->
<!-- id:propsTable.scrollHeight.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.scrollHeight.req -->
<!-- id:propsTable.scrollHeight.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.scrollHeight.default -->
<!-- id:propsTable.scrollHeight.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.scrollHeight.desciption -->
</tr>
<!-- /id:propsTable.scrollHeight -->
<!-- id:propsTable.viewportHeight -->
<tr>
<!-- id:propsTable.viewportHeight.name -->
<td style="vertical-align: middle;"><code>viewportHeight</code></td>
<!-- /id:propsTable.viewportHeight.name -->
<!-- id:propsTable.viewportHeight.type -->
<td style="vertical-align: middle; text-align: center;"><code>number</code></td>
<!-- /id:propsTable.viewportHeight.type -->
<!-- id:propsTable.viewportHeight.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.viewportHeight.req -->
<!-- id:propsTable.viewportHeight.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.viewportHeight.default -->
<!-- id:propsTable.viewportHeight.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.viewportHeight.desciption -->
</tr>
<!-- /id:propsTable.viewportHeight -->
<!-- id:propsTable.scrollTop -->
<tr>
<!-- id:propsTable.scrollTop.name -->
<td style="vertical-align: middle;"><code>scrollTop</code></td>
<!-- /id:propsTable.scrollTop.name -->
<!-- id:propsTable.scrollTop.type -->
<td style="vertical-align: middle; text-align: center;"><code>number</code></td>
<!-- /id:propsTable.scrollTop.type -->
<!-- id:propsTable.scrollTop.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.scrollTop.req -->
<!-- id:propsTable.scrollTop.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.scrollTop.default -->
<!-- id:propsTable.scrollTop.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.scrollTop.desciption -->
</tr>
<!-- /id:propsTable.scrollTop -->
<!-- id:propsTable.trackHeight -->
<tr>
<!-- id:propsTable.trackHeight.name -->
<td style="vertical-align: middle;"><code>trackHeight</code></td>
<!-- /id:propsTable.trackHeight.name -->
<!-- id:propsTable.trackHeight.type -->
<td style="vertical-align: middle; text-align: center;"><code>number</code></td>
<!-- /id:propsTable.trackHeight.type -->
<!-- id:propsTable.trackHeight.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.trackHeight.req -->
<!-- id:propsTable.trackHeight.default -->
<td style="vertical-align: middle; text-align: center;"><code>viewportHeight</code></td>
<!-- /id:propsTable.trackHeight.default -->
<!-- id:propsTable.trackHeight.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.trackHeight.desciption -->
</tr>
<!-- /id:propsTable.trackHeight -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: { height: number; top: number; position: number; maxScroll: number; }
<!-- /id:returns -->
<!-- id:function-returnDetails -->
Needs review.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
// scrollHeight: number (required)
// viewportHeight: number (required)
// scrollTop: number (required)
// trackHeight: number (optional; default: viewportHeight)
const result = getScrollbarMetrics(scrollHeight, viewportHeight, scrollTop, trackHeight);
// result: { height: number; top: number; position: number; maxScroll: number; }
```
<!-- /id:example -->
<!-- odm:example-hash:69b537ef4b6ccae9b11905fed701548b7c9088c4e13a0bb1c1ecdf702c1cc3cc -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `Math.max`, `Math.min`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:e6b8b931b296a5034503a3628979b8ed3a60c66439fef133a0073286005dde2d -->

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


# getEditorScrollbarTrack
---
<!-- id:functionDescription -->

<!-- /id:functionDescription -->
<!-- odm:description-hash:e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855 -->

<!-- id:returns -->
### Returns: { top: number; height: number; }
<!-- /id:returns -->
<!-- id:function-returnDetails -->
Needs review.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

<!-- id:example -->
### Usage example

```ts
const result = getEditorScrollbarTrack();
// result: { top: number; height: number; }
```
<!-- /id:example -->
<!-- odm:example-hash:435c9b0a963dd812488b8fdc9f81d4860e88987dc95113f4010e6b58fd455c47 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `parseFloat`, `getComputedStyle`, `Math.max`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:2a886c70f13ce5becd60807a9e26a5306abe4e04e5cdbc6d780a5f473f0a063e -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed runtime references: `document`, `window`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:923a50e37e4bd41236200cc810d2a5196d5b5cb63a19cc6eea438e1218de30d6 -->


---
<br>
<br>


# mountOverlayScrollbar
---
<!-- id:functionDescription -->

<!-- /id:functionDescription -->
<!-- odm:description-hash:e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855 -->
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
<!-- id:propsTable.element -->
<tr>
<!-- id:propsTable.element.name -->
<td style="vertical-align: middle;"><code>element</code></td>
<!-- /id:propsTable.element.name -->
<!-- id:propsTable.element.type -->
<td style="vertical-align: middle; text-align: center;"><code>HTMLElement</code></td>
<!-- /id:propsTable.element.type -->
<!-- id:propsTable.element.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.element.req -->
<!-- id:propsTable.element.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.element.default -->
<!-- id:propsTable.element.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.element.desciption -->
</tr>
<!-- /id:propsTable.element -->
<!-- id:propsTable.measure -->
<tr>
<!-- id:propsTable.measure.name -->
<td style="vertical-align: middle;"><code>measure</code></td>
<!-- /id:propsTable.measure.name -->
<!-- id:propsTable.measure.type -->
<td style="vertical-align: middle; text-align: center;"><code>(scrollHeight: number, viewportHeight: number, scrollTop: number, trackHeight?: number) => { height: number; top: number; position: number; maxScroll: number; }</code></td>
<!-- /id:propsTable.measure.type -->
<!-- id:propsTable.measure.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.measure.req -->
<!-- id:propsTable.measure.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.measure.default -->
<!-- id:propsTable.measure.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.measure.desciption -->
</tr>
<!-- /id:propsTable.measure -->
<!-- id:propsTable.getTrack -->
<tr>
<!-- id:propsTable.getTrack.name -->
<td style="vertical-align: middle;"><code>getTrack</code></td>
<!-- /id:propsTable.getTrack.name -->
<!-- id:propsTable.getTrack.type -->
<td style="vertical-align: middle; text-align: center;"><code>() => { top: number; height: number; }</code></td>
<!-- /id:propsTable.getTrack.type -->
<!-- id:propsTable.getTrack.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.getTrack.req -->
<!-- id:propsTable.getTrack.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.getTrack.default -->
<!-- id:propsTable.getTrack.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.getTrack.desciption -->
</tr>
<!-- /id:propsTable.getTrack -->
<!-- id:propsTable.observed -->
<tr>
<!-- id:propsTable.observed.name -->
<td style="vertical-align: middle;"><code>observed</code></td>
<!-- /id:propsTable.observed.name -->
<!-- id:propsTable.observed.type -->
<td style="vertical-align: middle; text-align: center;"><code>HTMLElement[]</code></td>
<!-- /id:propsTable.observed.type -->
<!-- id:propsTable.observed.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.observed.req -->
<!-- id:propsTable.observed.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.observed.default -->
<!-- id:propsTable.observed.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.observed.desciption -->
</tr>
<!-- /id:propsTable.observed -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: () =&gt; void
<!-- /id:returns -->
<!-- id:function-returnDetails -->
Needs review.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
// element: HTMLElement (required)
// measure: (scrollHeight: number, viewportHeight: number, scrollTop: number, trackHeight?: number) => { height: number; top: number; position: number; maxScroll: number; } (required)
// getTrack: () => { top: number; height: number; } (required)
// observed: HTMLElement[] (required)
const result = mountOverlayScrollbar(element, measure, getTrack, observed);
// result: () => void
```
<!-- /id:example -->
<!-- odm:example-hash:d38b51aed3a84be05b33522edfbb9b7538ed0081a5c3f4310655e2d462f94752 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `document.createElement`, `element.append`, `measure`, `observed.forEach`, `window.addEventListener`, `element.addEventListener`, `update`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:1d25d5571ee37eca654a751b37f98826160b0e76dedf7429db81e1723af1b972 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed runtime references: `document`, `window`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:923a50e37e4bd41236200cc810d2a5196d5b5cb63a19cc6eea438e1218de30d6 -->


---
<br>
<br>

## Bugs
---
<!-- id:bugs -->

<!-- /id:bugs -->
<!-- component-type:generic -->

<!-- odm:generated-baseline:eyJbXCJnZXRTY3JvbGxiYXJNZXRyaWNzXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiOTI3NWU3OWMwNjM4MGI2ZTIyOWJiNjc0YTIxOGJhY2Q0Mjc0NWRjMTBmNWUyZTNlNjdlYTg2NjljMTNiOGE1NCIsInNlbGVjdGVkIjoiOTI3NWU3OWMwNjM4MGI2ZTIyOWJiNjc0YTIxOGJhY2Q0Mjc0NWRjMTBmNWUyZTNlNjdlYTg2NjljMTNiOGE1NCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFNjcm9sbGJhck1ldHJpY3NcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFNjcm9sbGJhck1ldHJpY3NcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRTY3JvbGxiYXJNZXRyaWNzXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRTY3JvbGxiYXJNZXRyaWNzXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0U2Nyb2xsYmFyTWV0cmljc1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiJmYTBlYzdhYWIwYTkzOTAwNjljMWMxMGZlMmM1ZDBjNDg3MmExY2RlM2Y4ODEyYTU0M2Q2NzFiMTFhNmRlODlhIiwic2VsZWN0ZWQiOiJmYTBlYzdhYWIwYTkzOTAwNjljMWMxMGZlMmM1ZDBjNDg3MmExY2RlM2Y4ODEyYTU0M2Q2NzFiMTFhNmRlODlhIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0U2Nyb2xsYmFyTWV0cmljc1wiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFNjcm9sbGJhck1ldHJpY3NcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiOWNkM2EwYjk2MTgzYmE5MWFiNzY1NGJjNWI2ZDA3Yzc0MzE1ODI5M2JkNmVmZWM1YmEwNGNmYTU2YmI4NjA0ZCIsInNlbGVjdGVkIjoiOWNkM2EwYjk2MTgzYmE5MWFiNzY1NGJjNWI2ZDA3Yzc0MzE1ODI5M2JkNmVmZWM1YmEwNGNmYTU2YmI4NjA0ZCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFNjcm9sbGJhck1ldHJpY3NcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRTY3JvbGxiYXJNZXRyaWNzXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRTY3JvbGxiYXJNZXRyaWNzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0U2Nyb2xsYmFyTWV0cmljc1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiI2OWI1MzdlZjRiNmNjYWU5YjExOTA1ZmVkNzAxNTQ4YjdjOTA4OGM0ZTEzYTBiYjFjMWVjZGY3MDJjMWNjM2NjIiwic2VsZWN0ZWQiOiI2OWI1MzdlZjRiNmNjYWU5YjExOTA1ZmVkNzAxNTQ4YjdjOTA4OGM0ZTEzYTBiYjFjMWVjZGY3MDJjMWNjM2NjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0U2Nyb2xsYmFyTWV0cmljc1wiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFNjcm9sbGJhck1ldHJpY3NcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6ImU2YjhiOTMxYjI5NmE1MDM0NTAzYTM2Mjg5NzliOGVkM2E2MGM2NjQzOWZlZjEzM2EwMDczMjg2MDA1ZGRlMmQiLCJzZWxlY3RlZCI6ImU2YjhiOTMxYjI5NmE1MDM0NTAzYTM2Mjg5NzliOGVkM2E2MGM2NjQzOWZlZjEzM2EwMDczMjg2MDA1ZGRlMmQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRTY3JvbGxiYXJNZXRyaWNzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFNjcm9sbGJhck1ldHJpY3NcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0U2Nyb2xsYmFyTWV0cmljc1wiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0U2Nyb2xsYmFyTWV0cmljc1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFNjcm9sbGJhck1ldHJpY3NcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJjYzMyZDk4MGI5NzU2YTY1YjczMWFiNGNhMjRlOTRiMzhmOTk3ZjM0YzQ4M2I4OWZkMWE5MWM4ZWNiMDc4MzAzIiwic2VsZWN0ZWQiOiJjYzMyZDk4MGI5NzU2YTY1YjczMWFiNGNhMjRlOTRiMzhmOTk3ZjM0YzQ4M2I4OWZkMWE5MWM4ZWNiMDc4MzAzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibW91bnRPdmVybGF5U2Nyb2xsYmFyXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiMzJkM2Y3MTkzMTFmMzM4ZWYzZmMwZTQwY2FkYTVjNGU1NDU1ZGE3MmJjOTA4NmJkMWE2M2UxM2ZkOTg0ZWQyNSIsInNlbGVjdGVkIjoiMzJkM2Y3MTkzMTFmMzM4ZWYzZmMwZTQwY2FkYTVjNGU1NDU1ZGE3MmJjOTA4NmJkMWE2M2UxM2ZkOTg0ZWQyNSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1vdW50T3ZlcmxheVNjcm9sbGJhclwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wibW91bnRPdmVybGF5U2Nyb2xsYmFyXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wibW91bnRPdmVybGF5U2Nyb2xsYmFyXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtb3VudE92ZXJsYXlTY3JvbGxiYXJcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtb3VudE92ZXJsYXlTY3JvbGxiYXJcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzRkNTllYjI4OGIyMzI1ZGUyZjYzZjVmNzcwMWEyNDJlZWEwNDc0Y2JkNmExOTUzZjBkZWY1MTkzMDI1NDhlZCIsInNlbGVjdGVkIjoiNzRkNTllYjI4OGIyMzI1ZGUyZjYzZjVmNzcwMWEyNDJlZWEwNDc0Y2JkNmExOTUzZjBkZWY1MTkzMDI1NDhlZCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1vdW50T3ZlcmxheVNjcm9sbGJhclwiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1vdW50T3ZlcmxheVNjcm9sbGJhclwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiJkMTViYzQ0YmZlZGRkN2VlNmIyYzE1MzM0MTM1NDE3ZTZiODBjNGNmNDFlNzAxYjU0OTlkZTYzNDJkYTM2NDVmIiwic2VsZWN0ZWQiOiJkMTViYzQ0YmZlZGRkN2VlNmIyYzE1MzM0MTM1NDE3ZTZiODBjNGNmNDFlNzAxYjU0OTlkZTYzNDJkYTM2NDVmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibW91bnRPdmVybGF5U2Nyb2xsYmFyXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibW91bnRPdmVybGF5U2Nyb2xsYmFyXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtb3VudE92ZXJsYXlTY3JvbGxiYXJcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtb3VudE92ZXJsYXlTY3JvbGxiYXJcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiZDM4YjUxYWVkM2E4NGJlMDViMzM1MjJlZGZiYjliNzUzOGVkMDA4MWE1YzNmNDMxMDY1NWUyZDQ2MmY5NDc1MiIsInNlbGVjdGVkIjoiZDM4YjUxYWVkM2E4NGJlMDViMzM1MjJlZGZiYjliNzUzOGVkMDA4MWE1YzNmNDMxMDY1NWUyZDQ2MmY5NDc1MiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1vdW50T3ZlcmxheVNjcm9sbGJhclwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1vdW50T3ZlcmxheVNjcm9sbGJhclwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMWQyNWQ1NTcxZWUzN2VjYTY1NGE3NTFiMzdmOTg4MjYxNjBiMGU3NmRlZGY3NDI5ZGI4MWUxNzIzYWYxYjk3MiIsInNlbGVjdGVkIjoiMWQyNWQ1NTcxZWUzN2VjYTY1NGE3NTFiMzdmOTg4MjYxNjBiMGU3NmRlZGY3NDI5ZGI4MWUxNzIzYWYxYjk3MiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1vdW50T3ZlcmxheVNjcm9sbGJhclwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtb3VudE92ZXJsYXlTY3JvbGxiYXJcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibW91bnRPdmVybGF5U2Nyb2xsYmFyXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtb3VudE92ZXJsYXlTY3JvbGxiYXJcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjkyM2E1MGUzN2U0YmQ0MTIzNjIwMGNjODEwZDJhNTE5NmQ1YjVjYjYzYTE5Y2M2ZWVhNDM4ZTEyMThkZTMwZDYiLCJzZWxlY3RlZCI6IjkyM2E1MGUzN2U0YmQ0MTIzNjIwMGNjODEwZDJhNTE5NmQ1YjVjYjYzYTE5Y2M2ZWVhNDM4ZTEyMThkZTMwZDYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtb3VudE92ZXJsYXlTY3JvbGxiYXJcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI5N2ZhMjgyYTQ1OTQ2MDhmYjBjNDhlYzA3OTcyZjI1ZTY0ZTA5YzgxYmFlZmQ5YmUxMDEyNTljZjAwNDE3YzZmIiwic2VsZWN0ZWQiOiI5N2ZhMjgyYTQ1OTQ2MDhmYjBjNDhlYzA3OTcyZjI1ZTY0ZTA5YzgxYmFlZmQ5YmUxMDEyNTljZjAwNDE3YzZmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RWRpdG9yU2Nyb2xsYmFyVHJhY2tcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiJmY2JhNGYwN2UwNTI5MjdiMDg5MmYyZGFkZjdhNTlkYjhjYTRlMjhkYTFiNzYwZTcwNzgyMThmMWNlNjZhZjYxIiwic2VsZWN0ZWQiOiJmY2JhNGYwN2UwNTI5MjdiMDg5MmYyZGFkZjdhNTlkYjhjYTRlMjhkYTFiNzYwZTcwNzgyMThmMWNlNjZhZjYxIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RWRpdG9yU2Nyb2xsYmFyVHJhY2tcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEVkaXRvclNjcm9sbGJhclRyYWNrXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RWRpdG9yU2Nyb2xsYmFyVHJhY2tcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMmM5Y2MwNmZhNDcxNTIxNDk3NTUxM2NmYjI1NGI1OTUyOWNmMDExZTdjM2QzY2YwYTYzYzU4MDdlNGVhNmNlNSIsInNlbGVjdGVkIjoiMmM5Y2MwNmZhNDcxNTIxNDk3NTUxM2NmYjI1NGI1OTUyOWNmMDExZTdjM2QzY2YwYTYzYzU4MDdlNGVhNmNlNSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEVkaXRvclNjcm9sbGJhclRyYWNrXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RWRpdG9yU2Nyb2xsYmFyVHJhY2tcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEVkaXRvclNjcm9sbGJhclRyYWNrXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RWRpdG9yU2Nyb2xsYmFyVHJhY2tcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiNDM1YzliMGE5NjNkZDgxMjQ4OGI4ZmRjOWY4MWQ0ODYwZTg4OTg3ZGM5NTExM2Y0MDEwZTZiNThmZDQ1NWM0NyIsInNlbGVjdGVkIjoiNDM1YzliMGE5NjNkZDgxMjQ4OGI4ZmRjOWY4MWQ0ODYwZTg4OTg3ZGM5NTExM2Y0MDEwZTZiNThmZDQ1NWM0NyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEVkaXRvclNjcm9sbGJhclRyYWNrXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RWRpdG9yU2Nyb2xsYmFyVHJhY2tcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjJhODg2YzcwZjEzY2U1YmVjZDYwODA3YTllMjZhNTMwNmFiZTRlMDRlNWNkYmM2ZDc4MGE1ZjQ3M2YwYTA2M2UiLCJzZWxlY3RlZCI6IjJhODg2YzcwZjEzY2U1YmVjZDYwODA3YTllMjZhNTMwNmFiZTRlMDRlNWNkYmM2ZDc4MGE1ZjQ3M2YwYTA2M2UiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRFZGl0b3JTY3JvbGxiYXJUcmFja1wiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRFZGl0b3JTY3JvbGxiYXJUcmFja1wiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRFZGl0b3JTY3JvbGxiYXJUcmFja1wiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RWRpdG9yU2Nyb2xsYmFyVHJhY2tcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjkyM2E1MGUzN2U0YmQ0MTIzNjIwMGNjODEwZDJhNTE5NmQ1YjVjYjYzYTE5Y2M2ZWVhNDM4ZTEyMThkZTMwZDYiLCJzZWxlY3RlZCI6IjkyM2E1MGUzN2U0YmQ0MTIzNjIwMGNjODEwZDJhNTE5NmQ1YjVjYjYzYTE5Y2M2ZWVhNDM4ZTEyMThkZTMwZDYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRFZGl0b3JTY3JvbGxiYXJUcmFja1wiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImNjMzJkOTgwYjk3NTZhNjViNzMxYWI0Y2EyNGU5NGIzOGY5OTdmMzRjNDgzYjg5ZmQxYTkxYzhlY2IwNzgzMDMiLCJzZWxlY3RlZCI6ImNjMzJkOTgwYjk3NTZhNjViNzMxYWI0Y2EyNGU5NGIzOGY5OTdmMzRjNDgzYjg5ZmQxYTkxYzhlY2IwNzgzMDMiLCJjb25maXJtZWQiOnRydWV9fQ -->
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
