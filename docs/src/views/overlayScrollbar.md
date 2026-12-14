---
fileName: "[overlayScrollbar.ts](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/views/overlayScrollbar.ts)"
componentType: generic
Status: alpha
Platforms: Both
lastReviewed: 2026-12-14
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
Calculates the metrics for an overlay scrollbar based on the scrollable content and viewport dimensions.
<!-- /id:functionDescription -->
<!-- odm:description-hash:becae298bc7c2688fbeb33409031f971f9fbdec1a61a5c81f709dca27a7e4a78 -->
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
<td style="vertical-align: middle;">The total height of the scrollable content.</td>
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
<td style="vertical-align: middle;">The height of the viewport.</td>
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
<td style="vertical-align: middle;">The current scroll position from the top.</td>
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
<td style="vertical-align: middle;">The height of the scrollbar track.</td>
<!-- /id:propsTable.trackHeight.desciption -->
</tr>
<!-- /id:propsTable.trackHeight -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: { height: number; top: number; position: number; maxScroll: number; }
<!-- /id:returns -->
<!-- id:function-returnDetails -->
An object containing the scrollbar metrics: `height`, `top`, `position`, and `maxScroll`.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:768045691cdc838e2c99e52abef14ef688028cd2feafb27cb3596409296d0178 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
const result = getScrollbarMetrics(scrollHeight, viewportHeight, scrollTop, trackHeight);
// result: { height: number; top: number; position: number; maxScroll: number; }
```
<!-- /id:example -->
<!-- odm:example-hash:35d33653f650e65d56e4bf876f93bba6dbc686bc1adac781d2e3b67ad68b771f -->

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
Needs review. Observed runtime references: `document`, `window`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:923a50e37e4bd41236200cc810d2a5196d5b5cb63a19cc6eea438e1218de30d6 -->



---
<br>
<br>


# getEditorScrollbarTrack
---
<!-- id:functionDescription -->
Retrieves the track metrics for the editor scrollbar.
<!-- /id:functionDescription -->
<!-- odm:description-hash:26baa45449a4a0120bf3be6cb572cf19a7d15147b2fdf8cbe65e0d9e3bb9209e -->

<!-- id:returns -->
### Returns: { top: number; height: number; }
<!-- /id:returns -->
<!-- id:function-returnDetails -->
An object containing the `top` offset and `height` of the scrollbar track.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:184f53a96b04714e09d31308b9e91daeb24dfde20c55d50b85e47f0c0ef2777b -->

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
Mounts an overlay scrollbar on the specified element and synchronizes it with the observed scrollable elements.
<!-- /id:functionDescription -->
<!-- odm:description-hash:0ccc6903de14b2e7c27414fc5edff00424fa188119fc52f61bee5c0d62d14f93 -->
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
<td style="vertical-align: middle;">The container element for the overlay scrollbar.</td>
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
<td style="vertical-align: middle;">The function to calculate scrollbar metrics.</td>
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
<td style="vertical-align: middle;">The function to retrieve the scrollbar track metrics.</td>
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
<td style="vertical-align: middle;">An array of elements whose scroll positions should be observed.</td>
<!-- /id:propsTable.observed.desciption -->
</tr>
<!-- /id:propsTable.observed -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: () =&gt; void
<!-- /id:returns -->
<!-- id:function-returnDetails -->
Nothing.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:9cc3e24fe9d0a9d86f56f80390504afa0a9a3fbbb57ec0911fc8c11493ff9c50 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
const result = mountOverlayScrollbar(element, measure, getTrack, observed);
// result: () => void
```
<!-- /id:example -->
<!-- odm:example-hash:3c6d37e86fb9d040039a7a3ae55aee70a12ff802a86515ab93286f1cbfacb653 -->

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

<!-- component-type:generic -->

<!-- odm:generated-baseline:eyJbXCJnZXRTY3JvbGxiYXJNZXRyaWNzXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiOTI3NWU3OWMwNjM4MGI2ZTIyOWJiNjc0YTIxOGJhY2Q0Mjc0NWRjMTBmNWUyZTNlNjdlYTg2NjljMTNiOGE1NCIsInNlbGVjdGVkIjoiOTI3NWU3OWMwNjM4MGI2ZTIyOWJiNjc0YTIxOGJhY2Q0Mjc0NWRjMTBmNWUyZTNlNjdlYTg2NjljMTNiOGE1NCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFNjcm9sbGJhck1ldHJpY3NcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiYmVjYWUyOThiYzdjMjY4OGZiZWIzMzQwOTAzMWY5NzFmOWZiZGVjMWE2MWE1YzgxZjcwOWRjYTI3YTdlNGE3OCIsInNlbGVjdGVkIjoiYmVjYWUyOThiYzdjMjY4OGZiZWIzMzQwOTAzMWY5NzFmOWZiZGVjMWE2MWE1YzgxZjcwOWRjYTI3YTdlNGE3OCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFNjcm9sbGJhck1ldHJpY3NcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRTY3JvbGxiYXJNZXRyaWNzXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRTY3JvbGxiYXJNZXRyaWNzXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0U2Nyb2xsYmFyTWV0cmljc1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI2OGRhZjAyNjRmMzEyODdjZGUyZTIwZGFkMDYxNmUzM2QwODliMzM2YzlkZGI3ZmQzZmQ5N2FkMWZmNTk0ZWI5Iiwic2VsZWN0ZWQiOiI2OGRhZjAyNjRmMzEyODdjZGUyZTIwZGFkMDYxNmUzM2QwODliMzM2YzlkZGI3ZmQzZmQ5N2FkMWZmNTk0ZWI5IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0U2Nyb2xsYmFyTWV0cmljc1wiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFNjcm9sbGJhck1ldHJpY3NcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiOWNkM2EwYjk2MTgzYmE5MWFiNzY1NGJjNWI2ZDA3Yzc0MzE1ODI5M2JkNmVmZWM1YmEwNGNmYTU2YmI4NjA0ZCIsInNlbGVjdGVkIjoiOWNkM2EwYjk2MTgzYmE5MWFiNzY1NGJjNWI2ZDA3Yzc0MzE1ODI5M2JkNmVmZWM1YmEwNGNmYTU2YmI4NjA0ZCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFNjcm9sbGJhck1ldHJpY3NcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRTY3JvbGxiYXJNZXRyaWNzXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc2ODA0NTY5MWNkYzgzOGUyYzk5ZTUyYWJlZjE0ZWY2ODgwMjhjZDJmZWFmYjI3Y2IzNTk2NDA5Mjk2ZDAxNzgiLCJzZWxlY3RlZCI6Ijc2ODA0NTY5MWNkYzgzOGUyYzk5ZTUyYWJlZjE0ZWY2ODgwMjhjZDJmZWFmYjI3Y2IzNTk2NDA5Mjk2ZDAxNzgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRTY3JvbGxiYXJNZXRyaWNzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0U2Nyb2xsYmFyTWV0cmljc1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIzNWQzMzY1M2Y2NTBlNjVkNTZlNGJmODc2ZjkzYmJhNmRiYzY4NmJjMWFkYWM3ODFkMmUzYjY3YWQ2OGI3NzFmIiwic2VsZWN0ZWQiOiIzNWQzMzY1M2Y2NTBlNjVkNTZlNGJmODc2ZjkzYmJhNmRiYzY4NmJjMWFkYWM3ODFkMmUzYjY3YWQ2OGI3NzFmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0U2Nyb2xsYmFyTWV0cmljc1wiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFNjcm9sbGJhck1ldHJpY3NcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6ImU2YjhiOTMxYjI5NmE1MDM0NTAzYTM2Mjg5NzliOGVkM2E2MGM2NjQzOWZlZjEzM2EwMDczMjg2MDA1ZGRlMmQiLCJzZWxlY3RlZCI6ImU2YjhiOTMxYjI5NmE1MDM0NTAzYTM2Mjg5NzliOGVkM2E2MGM2NjQzOWZlZjEzM2EwMDczMjg2MDA1ZGRlMmQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRTY3JvbGxiYXJNZXRyaWNzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFNjcm9sbGJhck1ldHJpY3NcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0U2Nyb2xsYmFyTWV0cmljc1wiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0U2Nyb2xsYmFyTWV0cmljc1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiOTIzYTUwZTM3ZTRiZDQxMjM2MjAwY2M4MTBkMmE1MTk2ZDViNWNiNjNhMTljYzZlZWE0MzhlMTIxOGRlMzBkNiIsInNlbGVjdGVkIjoiOTIzYTUwZTM3ZTRiZDQxMjM2MjAwY2M4MTBkMmE1MTk2ZDViNWNiNjNhMTljYzZlZWE0MzhlMTIxOGRlMzBkNiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFNjcm9sbGJhck1ldHJpY3NcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI2OTM2ZWQxNzhhNTc5NWI5NmE5OWFiYjJkNWFjMDM3Mjk3NjMwNTViMzAzOWE2NDZlOGU1M2JiYjNkOTlmMzIzIiwic2VsZWN0ZWQiOiI2OTM2ZWQxNzhhNTc5NWI5NmE5OWFiYjJkNWFjMDM3Mjk3NjMwNTViMzAzOWE2NDZlOGU1M2JiYjNkOTlmMzIzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RWRpdG9yU2Nyb2xsYmFyVHJhY2tcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiJmY2JhNGYwN2UwNTI5MjdiMDg5MmYyZGFkZjdhNTlkYjhjYTRlMjhkYTFiNzYwZTcwNzgyMThmMWNlNjZhZjYxIiwic2VsZWN0ZWQiOiJmY2JhNGYwN2UwNTI5MjdiMDg5MmYyZGFkZjdhNTlkYjhjYTRlMjhkYTFiNzYwZTcwNzgyMThmMWNlNjZhZjYxIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RWRpdG9yU2Nyb2xsYmFyVHJhY2tcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiMjZiYWE0NTQ0OWE0YTAxMjBiZjNiZTZjYjU3MmNmMTlhN2QxNTE0N2IyZmRmOGNiZTY1ZTBkOWUzYmI5MjA5ZSIsInNlbGVjdGVkIjoiMjZiYWE0NTQ0OWE0YTAxMjBiZjNiZTZjYjU3MmNmMTlhN2QxNTE0N2IyZmRmOGNiZTY1ZTBkOWUzYmI5MjA5ZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEVkaXRvclNjcm9sbGJhclRyYWNrXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RWRpdG9yU2Nyb2xsYmFyVHJhY2tcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMmM5Y2MwNmZhNDcxNTIxNDk3NTUxM2NmYjI1NGI1OTUyOWNmMDExZTdjM2QzY2YwYTYzYzU4MDdlNGVhNmNlNSIsInNlbGVjdGVkIjoiMmM5Y2MwNmZhNDcxNTIxNDk3NTUxM2NmYjI1NGI1OTUyOWNmMDExZTdjM2QzY2YwYTYzYzU4MDdlNGVhNmNlNSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEVkaXRvclNjcm9sbGJhclRyYWNrXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RWRpdG9yU2Nyb2xsYmFyVHJhY2tcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiMTg0ZjUzYTk2YjA0NzE0ZTA5ZDMxMzA4YjllOTFkYWViMjRkZmRlMjBjNTVkNTBiODVlNDdmMGMwZWYyNzc3YiIsInNlbGVjdGVkIjoiMTg0ZjUzYTk2YjA0NzE0ZTA5ZDMxMzA4YjllOTFkYWViMjRkZmRlMjBjNTVkNTBiODVlNDdmMGMwZWYyNzc3YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEVkaXRvclNjcm9sbGJhclRyYWNrXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RWRpdG9yU2Nyb2xsYmFyVHJhY2tcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiNDM1YzliMGE5NjNkZDgxMjQ4OGI4ZmRjOWY4MWQ0ODYwZTg4OTg3ZGM5NTExM2Y0MDEwZTZiNThmZDQ1NWM0NyIsInNlbGVjdGVkIjoiNDM1YzliMGE5NjNkZDgxMjQ4OGI4ZmRjOWY4MWQ0ODYwZTg4OTg3ZGM5NTExM2Y0MDEwZTZiNThmZDQ1NWM0NyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEVkaXRvclNjcm9sbGJhclRyYWNrXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RWRpdG9yU2Nyb2xsYmFyVHJhY2tcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjJhODg2YzcwZjEzY2U1YmVjZDYwODA3YTllMjZhNTMwNmFiZTRlMDRlNWNkYmM2ZDc4MGE1ZjQ3M2YwYTA2M2UiLCJzZWxlY3RlZCI6IjJhODg2YzcwZjEzY2U1YmVjZDYwODA3YTllMjZhNTMwNmFiZTRlMDRlNWNkYmM2ZDc4MGE1ZjQ3M2YwYTA2M2UiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRFZGl0b3JTY3JvbGxiYXJUcmFja1wiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRFZGl0b3JTY3JvbGxiYXJUcmFja1wiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRFZGl0b3JTY3JvbGxiYXJUcmFja1wiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RWRpdG9yU2Nyb2xsYmFyVHJhY2tcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjkyM2E1MGUzN2U0YmQ0MTIzNjIwMGNjODEwZDJhNTE5NmQ1YjVjYjYzYTE5Y2M2ZWVhNDM4ZTEyMThkZTMwZDYiLCJzZWxlY3RlZCI6IjkyM2E1MGUzN2U0YmQ0MTIzNjIwMGNjODEwZDJhNTE5NmQ1YjVjYjYzYTE5Y2M2ZWVhNDM4ZTEyMThkZTMwZDYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRFZGl0b3JTY3JvbGxiYXJUcmFja1wiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJzZWxlY3RlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtb3VudE92ZXJsYXlTY3JvbGxiYXJcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiIzMmQzZjcxOTMxMWYzMzhlZjNmYzBlNDBjYWRhNWM0ZTU0NTVkYTcyYmM5MDg2YmQxYTYzZTEzZmQ5ODRlZDI1Iiwic2VsZWN0ZWQiOiIzMmQzZjcxOTMxMWYzMzhlZjNmYzBlNDBjYWRhNWM0ZTU0NTVkYTcyYmM5MDg2YmQxYTYzZTEzZmQ5ODRlZDI1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wibW91bnRPdmVybGF5U2Nyb2xsYmFyXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjBjY2M2OTAzZGUxNGIyZTdjMjc0MTRmYzVlZGZmMDA0MjRmYTE4ODExOWZjNTJmNjFiZWU1YzBkNjJkMTRmOTMiLCJzZWxlY3RlZCI6IjBjY2M2OTAzZGUxNGIyZTdjMjc0MTRmYzVlZGZmMDA0MjRmYTE4ODExOWZjNTJmNjFiZWU1YzBkNjJkMTRmOTMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtb3VudE92ZXJsYXlTY3JvbGxiYXJcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtb3VudE92ZXJsYXlTY3JvbGxiYXJcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1vdW50T3ZlcmxheVNjcm9sbGJhclwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1vdW50T3ZlcmxheVNjcm9sbGJhclwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI4ZWVhY2YyZTE1Nzc4NGE0YzBiMzQxYzMxNWJlM2UzNmI0NzBkMTJiMzM4MDgxOGUyOTc5MzQ4NzJkMjFjOGI1Iiwic2VsZWN0ZWQiOiI4ZWVhY2YyZTE1Nzc4NGE0YzBiMzQxYzMxNWJlM2UzNmI0NzBkMTJiMzM4MDgxOGUyOTc5MzQ4NzJkMjFjOGI1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wibW91bnRPdmVybGF5U2Nyb2xsYmFyXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibW91bnRPdmVybGF5U2Nyb2xsYmFyXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6ImQxNWJjNDRiZmVkZGQ3ZWU2YjJjMTUzMzQxMzU0MTdlNmI4MGM0Y2Y0MWU3MDFiNTQ5OWRlNjM0MmRhMzY0NWYiLCJzZWxlY3RlZCI6ImQxNWJjNDRiZmVkZGQ3ZWU2YjJjMTUzMzQxMzU0MTdlNmI4MGM0Y2Y0MWU3MDFiNTQ5OWRlNjM0MmRhMzY0NWYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtb3VudE92ZXJsYXlTY3JvbGxiYXJcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtb3VudE92ZXJsYXlTY3JvbGxiYXJcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiOWNjM2UyNGZlOWQwYTlkODZmNTZmODAzOTA1MDRhZmEwYTlhM2ZiYmI1N2VjMDkxMWZjOGMxMTQ5M2ZmOWM1MCIsInNlbGVjdGVkIjoiOWNjM2UyNGZlOWQwYTlkODZmNTZmODAzOTA1MDRhZmEwYTlhM2ZiYmI1N2VjMDkxMWZjOGMxMTQ5M2ZmOWM1MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1vdW50T3ZlcmxheVNjcm9sbGJhclwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1vdW50T3ZlcmxheVNjcm9sbGJhclwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIzYzZkMzdlODZmYjlkMDQwMDM5YTdhM2FlNTVhZWU3MGExMmZmODAyYTg2NTE1YWI5MzI4NmYxY2JmYWNiNjUzIiwic2VsZWN0ZWQiOiIzYzZkMzdlODZmYjlkMDQwMDM5YTdhM2FlNTVhZWU3MGExMmZmODAyYTg2NTE1YWI5MzI4NmYxY2JmYWNiNjUzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibW91bnRPdmVybGF5U2Nyb2xsYmFyXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibW91bnRPdmVybGF5U2Nyb2xsYmFyXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIxZDI1ZDU1NzFlZTM3ZWNhNjU0YTc1MWIzN2Y5ODgyNjE2MGIwZTc2ZGVkZjc0MjlkYjgxZTE3MjNhZjFiOTcyIiwic2VsZWN0ZWQiOiIxZDI1ZDU1NzFlZTM3ZWNhNjU0YTc1MWIzN2Y5ODgyNjE2MGIwZTc2ZGVkZjc0MjlkYjgxZTE3MjNhZjFiOTcyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibW91bnRPdmVybGF5U2Nyb2xsYmFyXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1vdW50T3ZlcmxheVNjcm9sbGJhclwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtb3VudE92ZXJsYXlTY3JvbGxiYXJcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1vdW50T3ZlcmxheVNjcm9sbGJhclwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiOTIzYTUwZTM3ZTRiZDQxMjM2MjAwY2M4MTBkMmE1MTk2ZDViNWNiNjNhMTljYzZlZWE0MzhlMTIxOGRlMzBkNiIsInNlbGVjdGVkIjoiOTIzYTUwZTM3ZTRiZDQxMjM2MjAwY2M4MTBkMmE1MTk2ZDViNWNiNjNhMTljYzZlZWE0MzhlMTIxOGRlMzBkNiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1vdW50T3ZlcmxheVNjcm9sbGJhclwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImM0OGIyMzVjOWNjNTYzMGZlM2U2N2U1MDIwMzBjYjE4YzIyZjc0YTRlMzk4N2RkMDNjMDRmMjE1OGY3NWQzNTAiLCJzZWxlY3RlZCI6ImM0OGIyMzVjOWNjNTYzMGZlM2U2N2U1MDIwMzBjYjE4YzIyZjc0YTRlMzk4N2RkMDNjMDRmMjE1OGY3NWQzNTAiLCJjb25maXJtZWQiOnRydWV9fQ -->
<!-- odm:template-baseline:eyJ2ZXJzaW9uIjoxLCJjb21wb25lbnRUeXBlIjoiZ2VuZXJpYyIsInNlY3Rpb25zIjpbeyJwYXRoIjpbXSwiaGFzaCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJhbWJpZ3VvdXMiOmZhbHNlfSx7InBhdGgiOlt7ImxldmVsIjoxLCJ0aXRsZSI6IlRvIERvIiwib2NjdXJyZW5jZSI6MX1dLCJoYXNoIjoiOTUwMDRlN2Q2ZDQwNzQ5MzAzYzNiNTFiZWRmYWQ0M2RiMzczNjVjODU2YmVkMDE2ZTIyYjZkOWE1YWY4NGExNyIsImFtYmlndW91cyI6ZmFsc2V9LHsicGF0aCI6W3sibGV2ZWwiOjEsInRpdGxlIjoiVG8gRG8iLCJvY2N1cnJlbmNlIjoxfSx7ImxldmVsIjoyLCJ0aXRsZSI6IjEuIFNjb3BlIGFuZCBBUEkiLCJvY2N1cnJlbmNlIjoxfV0sImhhc2giOiJhMTFjYTMwMTZkZGYyNDFiZDVlZDJiMWFlZjY2OGE2NTFhZmRhN2EwYjQ3MGZiYTFhMTE2YTYwYzgxYTRlMmYxIiwiYW1iaWd1b3VzIjpmYWxzZSwidG9kb1Rhc2tzIjpbIi0gWyBdIFJlc3BvbnNpYmlsaXR5LCBzdXBwb3J0ZWQgcnVudGltZSwgaW5wdXRzLCBhbmQgb3V0cHV0cyBhcmUgZG9jdW1lbnRlZC4iLCItIFsgXSBSZXF1aXJlZCBhbmQgb3B0aW9uYWwgaW5wdXRzLCBkZWZhdWx0cywgYW5kIGludmFsaWQgY29tYmluYXRpb25zIGFyZSBjbGVhci4iLCItIFsgXSBQdWJsaWMgdHlwZXMgZGVzY3JpYmUgdGhlIGNvbnRyYWN0IHdpdGhvdXQgdW5uZWNlc3NhcnkgYGFueWAuIiwiLSBbIF0gRXh0ZXJuYWwgZGF0YSBpcyB2YWxpZGF0ZWQgYXQgaXRzIGJvdW5kYXJ5LiJdfSx7InBhdGgiOlt7ImxldmVsIjoxLCJ0aXRsZSI6IlRvIERvIiwib2NjdXJyZW5jZSI6MX0seyJsZXZlbCI6MiwidGl0bGUiOiIyLiBCZWhhdmlvciBhbmQgcmVsaWFiaWxpdHkiLCJvY2N1cnJlbmNlIjoxfV0sImhhc2giOiJlN2M0YjU1MDkzNWVkMzQ1NGViZDlkYzY5YzA4MmVlZjAyMDRiOTI4NTc4MTViNzgxZGQwMWM2YmI1YzU1NDkxIiwiYW1iaWd1b3VzIjpmYWxzZSwidG9kb1Rhc2tzIjpbIi0gWyBdIE5vcm1hbCwgZW1wdHksIG1pc3NpbmcsIGFuZCBpbnZhbGlkIGlucHV0cyBoYXZlIGRlZmluZWQgb3V0Y29tZXMuIiwiLSBbIF0gU2lkZSBlZmZlY3RzIGFuZCBzdGF0ZSBvd25lcnNoaXAgYXJlIGV4cGxpY2l0OyBpbnB1dHMgYXJlIG5vdCB1bmV4cGVjdGVkbHkgbXV0YXRlZC4iLCItIFsgXSBBc3luYyB3b3JrLCBjYW5jZWxsYXRpb24sIGNvbmN1cnJlbmN5LCBhbmQgY2xlYW51cCBhcmUgY292ZXJlZCBpZiB1c2VkLiIsIi0gWyBdIEVycm9ycyByZWFjaCB0aGUgcmVzcG9uc2libGUgY2FsbGVyIG9yIHVzZXIgd2l0aG91dCBzaWxlbnQgZmFpbHVyZXMuIiwiLSBbIF0gRGlhZ25vc3RpY3MgZG8gbm90IGV4cG9zZSBzZW5zaXRpdmUgdmFsdWVzLiJdfSx7InBhdGgiOlt7ImxldmVsIjoxLCJ0aXRsZSI6IlRvIERvIiwib2NjdXJyZW5jZSI6MX0seyJsZXZlbCI6MiwidGl0bGUiOiIzLiBJbnRlZ3JhdGlvbiBhbmQgcGVyZm9ybWFuY2UiLCJvY2N1cnJlbmNlIjoxfV0sImhhc2giOiJkNTNhOTlhNzBlYTUxNzAxNDViODEyNDRiZGY1MTU3OTM0MTBkYTAyMGI1MjQyZTBmMzE2NmJjNjVlMzFiOTE3IiwiYW1iaWd1b3VzIjpmYWxzZSwidG9kb1Rhc2tzIjpbIi0gWyBdIERlcGVuZGVuY2llcyBhbmQgZW52aXJvbm1lbnQgYXNzdW1wdGlvbnMgYXJlIGRvY3VtZW50ZWQgYW5kIGp1c3RpZmllZC4iLCItIFsgXSBFeHBlbnNpdmUgd29yayBpcyBtZWFzdXJlZCB3aXRoIHJlcHJlc2VudGF0aXZlIGlucHV0IHNpemVzLiIsIi0gWyBdIFVJIHNlbWFudGljcywgZm9jdXMsIHRoZW1lcywgYW5kIGFjY2Vzc2liaWxpdHkgYXJlIGNoZWNrZWQgb25seSBpZiB0aGlzIHJlbmRlcnMgVUkuIiwiLSBbIF0gUGxhdGZvcm0tc3BlY2lmaWMgYmVoYXZpb3IgaXMgY2hlY2tlZCBvbmx5IG9uIHN1cHBvcnRlZCBwbGF0Zm9ybXMuIl19LHsicGF0aCI6W3sibGV2ZWwiOjEsInRpdGxlIjoiVG8gRG8iLCJvY2N1cnJlbmNlIjoxfSx7ImxldmVsIjoyLCJ0aXRsZSI6IjQuIFRlc3RpbmcgYW5kIGNvbXBsZXRpb24iLCJvY2N1cnJlbmNlIjoxfV0sImhhc2giOiI0ODRiNDJlMWI1OTNjNjAyY2E1MDI4NDI4Y2MwYTIzZTUwZTI4NjhkNTdlNzEwN2NiYTZhN2Q0Y2IxZmJkNjIwIiwiYW1iaWd1b3VzIjpmYWxzZSwidG9kb1Rhc2tzIjpbIi0gWyBdIElzb2xhdGVkIHRlc3RzIGNvdmVyIG1lYW5pbmdmdWwgcmVzdWx0cywgaW52YWxpZCBpbnB1dHMsIGFuZCBmYWlsdXJlIGJlaGF2aW9yLiIsIi0gWyBdIEV4dGVybmFsIGRlcGVuZGVuY2llcyBhcmUgbW9ja2VkIGF0IGEgY2xlYXIgYm91bmRhcnkuIiwiLSBbIF0gRXhhbXBsZXMgbWF0Y2ggdGhlIHB1YmxpYyBBUEkgYW5kIHJlbGV2YW50IGNoZWNrcyBwYXNzLiIsIi0gWyBdIEltcGxlbWVudGF0aW9uIGFuZCBkb2N1bWVudGF0aW9uIGFyZSByZXZpZXdlZC4iXX0seyJwYXRoIjpbeyJsZXZlbCI6MSwidGl0bGUiOiJUbyBEbyIsIm9jY3VycmVuY2UiOjF9LHsibGV2ZWwiOjIsInRpdGxlIjoiUmVuZGVyaW5nIGFuZCBpbnRlcmFjdGlvbiIsIm9jY3VycmVuY2UiOjF9XSwiaGFzaCI6IjllMzQwMjhmYmFiOTZmYjM3MmY0YmMzMGQxMTQxOTVkMTlhMmQzMzNhZjU3MGUzNmUwNzJmNmZkYWU4NjgyZTgiLCJhbWJpZ3VvdXMiOmZhbHNlLCJ0b2RvVGFza3MiOlsiLSBbIF0gUmVuZGVyaW5nIHJlbWFpbnMgcHVyZSBhbmQgZWZmZWN0cyBjbGVhbiB1cCB0aGVpciB3b3JrIHdoZXJlIGFwcGxpY2FibGUuIiwiLSBbIF0gSG9va3MgZm9sbG93IHRoZSBSdWxlcyBvZiBIb29rcyB3aGVyZSB1c2VkLiIsIi0gWyBdIEJyb3dzZXItb25seSBBUElzIGFyZSBhY2Nlc3NlZCBvbmx5IGluIGEgY29tcGF0aWJsZSBydW50aW1lLiIsIi0gWyBdIEludGVyYWN0aXZlIGNvbnRlbnQgaGFzIGFwcHJvcHJpYXRlIHNlbWFudGljcywgYWNjZXNzaWJsZSBuYW1lcywgYW5kIGtleWJvYXJkIGJlaGF2aW9yLiIsIi0gWyBdIFRlc3RzIGNvdmVyIHVzZXItdmlzaWJsZSBiZWhhdmlvciBhbmQgbGlmZWN5Y2xlIGNoYW5nZXMgd2hlcmUgcmVsZXZhbnQuIl19LHsicGF0aCI6W3sibGV2ZWwiOjEsInRpdGxlIjoiVG8gRG8iLCJvY2N1cnJlbmNlIjoxfSx7ImxldmVsIjoyLCJ0aXRsZSI6IlJldmlldyBhbmQgY29tcGxldGlvbiIsIm9jY3VycmVuY2UiOjF9XSwiaGFzaCI6ImYzZDgwODFlMWQ0ODliNmRlNWUzODdmNzc5Y2Q1MDExYTMxNDljYzUxY2EyM2MwZmJmYWFmZjYwYTI5MjMyMGQiLCJhbWJpZ3VvdXMiOmZhbHNlLCJ0b2RvVGFza3MiOlsiLSBbIF0gU29sdmVzIGEgY2xlYXJseSBkZWZpbmVkIHVzZXIgb3IgcHJvZHVjdCBuZWVkLiIsIi0gWyBdIEhhcyBhIGZvY3VzZWQgcmVzcG9uc2liaWxpdHk7IHVucmVsYXRlZCBiZWhhdmlvciBsaXZlcyBlbHNld2hlcmUuIiwiLSBbIF0gQVBJIGlzIHVuZGVyc3RhbmRhYmxlIGFuZCBhcHByb3ByaWF0ZWx5IHNtYWxsLiIsIi0gWyBdIE5hbWVzIGRlc2NyaWJlIGludGVudCwgYW5kIHJlcXVpcmVkLCBvcHRpb25hbCwgYW5kIG11dHVhbGx5IGV4Y2x1c2l2ZSBpbnB1dHMgYXJlIGNsZWFyLiIsIi0gWyBdIFRoZSBwdWJsaWMgQVBJIGF2b2lkcyBleHBvc2luZyBpbnRlcm5hbCBpbXBsZW1lbnRhdGlvbiBkZXRhaWxzLiIsIi0gWyBdIERlZmF1bHRzIGFyZSBpbnRlbnRpb25hbCBhbmQgZG9jdW1lbnRlZC4iLCItIFsgXSBQdWJsaWMgdHlwZXMgYXJlIGV4cG9ydGVkIHdoZXJlIGNvbnN1bWVycyBuZWVkIHRoZW0uIiwiLSBbIF0gVHlwZXMgcmVqZWN0IGludmFsaWQgY29tYmluYXRpb25zIHdoZXJlIHByYWN0aWNhbC4iLCItIFsgXSBObyB1bm5lY2Vzc2FyeSBgYW55YDsgZXh0ZXJuYWwgZGF0YSBpcyB2YWxpZGF0ZWQgYXQgdGhlIGJvdW5kYXJ5LiIsIi0gWyBdIEF2b2lkcyB1bm5lY2Vzc2FyeSBkZXBlbmRlbmNpZXMgYW5kIGFic3RyYWN0aW9ucy4iLCItIFsgXSBObyBhdm9pZGFibGUgZHVwbGljYXRpb24gb3Igb3ZlcmVuZ2luZWVyaW5nLiIsIi0gWyBdIERvZXMgbm90IHNpbGVudGx5IHN3YWxsb3cgZXJyb3JzIHRoYXQgbmVlZCB0byBiZSBoYW5kbGVkLiIsIi0gWyBdIEludmFsaWQsIG1pc3NpbmcsIGRlbGF5ZWQsIG9yIHVuYXZhaWxhYmxlIGlucHV0cyBhbmQgcmVjb3ZlcmFibGUgZmFpbHVyZXMgaGF2ZSBkZWZpbmVkIG91dGNvbWVzLCBpbmNsdWRpbmcgdW5hdmFpbGFibGUgcGVybWlzc2lvbnMgb3IgbmV0d29yayBhY2Nlc3Mgd2hlcmUgcmVsZXZhbnQuIiwiLSBbIF0gUmVwZWF0ZWQgYWN0aW9ucyBhbmQgY29uY3VycmVudCB3b3JrIGFyZSBoYW5kbGVkIHNhZmVseSB3aGVyZSBhcHBsaWNhYmxlLiIsIi0gWyBdIExvZ3MgdXNlZnVsIGRpYWdub3N0aWMgaW5mb3JtYXRpb24gd2l0aG91dCBsZWFraW5nIHNlbnNpdGl2ZSBkYXRhLiIsIi0gWyBdIENsZWFucyB1cCBzdWJzY3JpcHRpb25zLCB0aW1lcnMsIGxpc3RlbmVycywgYW5kIGFzeW5jIHdvcmsuIiwiLSBbIF0gU3RhbGUgYXN5bmNocm9ub3VzIHJlc3VsdHMgY2Fubm90IHVwZGF0ZSBpbnZhbGlkIG9yIHVubW91bnRlZCBzdGF0ZS4iLCItIFsgXSBBbnkgb3B0aW1pemF0aW9uIGlzIGJhc2VkIG9uIGV2aWRlbmNlLCBub3QgYXNzdW1wdGlvbi4iLCItIFsgXSBQZXJmb3JtYW5jZSBpcyBhY2NlcHRhYmxlIGZvciB0aGUgaW50ZW5kZWQgdXNlLiIsIi0gWyBdIFRlc3RzIGNvdmVyIGltcG9ydGFudCBiZWhhdmlvciwgaW5jbHVkaW5nIHJlcGVhdGVkIGFjdGlvbnMgd2hlcmUgcmVsZXZhbnQsIG5vdCBqdXN0IGltcGxlbWVudGF0aW9uLiIsIi0gWyBdIE1vY2tzIGV4dGVybmFsIGRlcGVuZGVuY2llcyBhdCBhIGNsZWFyIGJvdW5kYXJ5LiIsIi0gWyBdIFVzZXMgdXNlci1mYWNpbmcgcXVlcmllcyB3aGVyZSBwb3NzaWJsZS4iLCItIFsgXSBBdm9pZHMgdGVzdGluZyBpbnRlcm5hbCBzdGF0ZSBvciBpbXBsZW1lbnRhdGlvbiBkZXRhaWxzLiIsIi0gWyBdIE5hbWluZyBhbmQgZmlsZSBvcmdhbml6YXRpb24gZm9sbG93IHByb2plY3QgY29udmVudGlvbnMuIiwiLSBbIF0gTm8gZGVhZCBjb2RlLCBkZWJ1ZyBsb2dnaW5nLCBvciB1bnJlbGF0ZWQgY2hhbmdlcy4iLCItIFsgXSBJbXBsZW1lbnRhdGlvbiBpcyBjb21wbGV0ZSBhbmQgcmV2aWV3ZWQuIiwiLSBbIF0gVHlwZSBjaGVja2luZywgbGludGluZywgYW5kIHJlbGV2YW50IHRlc3RzIHBhc3MuIiwiLSBbIF0gRG9jdW1lbnRhdGlvbiBpcyBjdXJyZW50LiIsIi0gWyBdIFJlcXVpcmVtZW50cywgcmVsZXZhbnQgc3RhdGVzLCBjYWxsYmFja3MsIGFuZCBlZGdlIGNhc2VzIGFyZSBkb2N1bWVudGVkIHdpdGggZXhhbXBsZXMgd2hlcmUgdXNlZnVsLiIsIi0gWyBdIERvY3VtZW50cyByZXF1aXJlZCBzZXR1cCwgZGVwZW5kZW5jaWVzLCBhbmQgcGxhdGZvcm0gbGltaXRhdGlvbnMuIiwiLSBbIF0gSW5jbHVkZXMgbWlncmF0aW9uIG5vdGVzIGlmIHRoZSBBUEkgY2hhbmdlcy4iLCItIFsgXSBDaGFuZ2VzIGFyZSBjb21wYXRpYmxlIHdpdGggdGhlIHByb2plY3TigJlzIHJlbGVhc2UgcHJvY2Vzcy4iXX1dfQ -->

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
- [ ] Implementation and documentation are reviewed.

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
