---
fileName: "[functionBugs.ts](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/fileSync/tsParsing/functionBugs.ts)"
componentType: generic
Status: alpha
Platforms: Both
lastReviewed: 2026-12-12
reviewedBy: ""
Author:
  - deadman
whereUsed:
  - "[bugDashboard](src/views/bugDashboard.md)"
  - "[crud](src/fileSync/markdown/crud.md)"
---
# getFunctionBugDescriptions
---
<!-- id:functionDescription -->
Retrieves the bug descriptions from the JSDoc comments of the given function node.
<!-- /id:functionDescription -->
<!-- odm:description-hash:a3f98c877ccaac0da66f2bbda4d5d925010c69eb0fffd396769e571db48f111b -->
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
<!-- id:propsTable.node -->
<tr>
<!-- id:propsTable.node.name -->
<td style="vertical-align: middle;"><code>node</code></td>
<!-- /id:propsTable.node.name -->
<!-- id:propsTable.node.type -->
<td style="vertical-align: middle; text-align: center;"><code>ExtractedFunctionNode</code></td>
<!-- /id:propsTable.node.type -->
<!-- id:propsTable.node.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.node.req -->
<!-- id:propsTable.node.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.node.default -->
<!-- id:propsTable.node.desciption -->
<td style="vertical-align: middle;">The function node to extract bug descriptions from.</td>
<!-- /id:propsTable.node.desciption -->
</tr>
<!-- /id:propsTable.node -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: string[]
<!-- /id:returns -->
<!-- id:function-returnDetails -->
An array of bug descriptions found in the JSDoc comments.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:f2035a7160216ecd079ef037e4d6670b41750c1e96ab3d2be0760220d1e30ee5 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
// node: ExtractedFunctionNode (required) - The function node to extract bug descriptions from.
const result = getFunctionBugDescriptions(node);
// result: string[]
```
<!-- /id:example -->
<!-- odm:example-hash:3c3c14fabace8e0e6cacae10ac626cb1337ed27e8e199f7b56f91ac94401e48a -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `getFunctionJsDocs(node)
    .flatMap((doc) => doc.getTags())
    .filter((tag) => tag.getTagName().toLowerCase() === "bug")
    .map`, `getFunctionJsDocs(node)
    .flatMap((doc) => doc.getTags())
    .filter`, `getFunctionJsDocs(node)
    .flatMap`, `getFunctionJsDocs`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:e2e5ba41cdf984feb3edbf81c5ad4db1b39385e9168e18aa4296c8796ce01049 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `./functionDeclarations`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:18c507b1a948a88c56626fbf58b35b07fb35b2ecad6e85b42f0d630f1f9425a6 -->



---
<br>
<br>


# analyzeFunctionBugs
---
<!-- id:functionDescription -->
Analyze sections selected by getExportedFunctions(sourceFile, true).
Uses the supplied project's TypeScript resolution without editing source files.
Only statically resolved calls to selected declarations are followed.
<!-- /id:functionDescription -->
<!-- odm:description-hash:b04c32a6410498db4520573633a976f0a4589416f7dc8bc11ee11e524d2cd540 -->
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
<!-- id:propsTable.sourceFile -->
<tr>
<!-- id:propsTable.sourceFile.name -->
<td style="vertical-align: middle;"><code>sourceFile</code></td>
<!-- /id:propsTable.sourceFile.name -->
<!-- id:propsTable.sourceFile.type -->
<td style="vertical-align: middle; text-align: center;"><code>SourceFile</code></td>
<!-- /id:propsTable.sourceFile.type -->
<!-- id:propsTable.sourceFile.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.sourceFile.req -->
<!-- id:propsTable.sourceFile.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.sourceFile.default -->
<!-- id:propsTable.sourceFile.desciption -->
<td style="vertical-align: middle;">The source file to analyze for function bugs.</td>
<!-- /id:propsTable.sourceFile.desciption -->
</tr>
<!-- /id:propsTable.sourceFile -->
<!-- id:propsTable.shouldTraverseSource -->
<tr>
<!-- id:propsTable.shouldTraverseSource.name -->
<td style="vertical-align: middle;"><code>shouldTraverseSource</code></td>
<!-- /id:propsTable.shouldTraverseSource.name -->
<!-- id:propsTable.shouldTraverseSource.type -->
<td style="vertical-align: middle; text-align: center;"><code>(sourcePath: string) => boolean</code></td>
<!-- /id:propsTable.shouldTraverseSource.type -->
<!-- id:propsTable.shouldTraverseSource.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.shouldTraverseSource.req -->
<!-- id:propsTable.shouldTraverseSource.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.shouldTraverseSource.default -->
<!-- id:propsTable.shouldTraverseSource.desciption -->
<td style="vertical-align: middle;">Excludes source files outside the tracked project from traversal.</td>
<!-- /id:propsTable.shouldTraverseSource.desciption -->
</tr>
<!-- /id:propsTable.shouldTraverseSource -->
<!-- id:propsTable.isLinkable -->
<tr>
<!-- id:propsTable.isLinkable.name -->
<td style="vertical-align: middle;"><code>isLinkable</code></td>
<!-- /id:propsTable.isLinkable.name -->
<!-- id:propsTable.isLinkable.type -->
<td style="vertical-align: middle; text-align: center;"><code>(
    target: FunctionBugTarget,
    node: ExtractedFunctionNode,
  ) => boolean</code></td>
<!-- /id:propsTable.isLinkable.type -->
<!-- id:propsTable.isLinkable.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.isLinkable.req -->
<!-- id:propsTable.isLinkable.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.isLinkable.default -->
<!-- id:propsTable.isLinkable.desciption -->
<td style="vertical-align: middle;">Filters bug origins, not traversal: excluded sections can call linkable ones.</td>
<!-- /id:propsTable.isLinkable.desciption -->
</tr>
<!-- /id:propsTable.isLinkable -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: FunctionBugGraph
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The graph of function bugs found in the source file.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:02241cd06882d165e56366b34db4bd27d03e84e8e165787f530ad49c361f79d2 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
// sourceFile: SourceFile (required) - The source file to analyze for function bugs.
// options: FunctionBugOptions (optional; default: {}) - The options to configure the function bug analysis.
const result = analyzeFunctionBugs(sourceFile, options);
// result: FunctionBugGraph
```
<!-- /id:example -->
<!-- odm:example-hash:59a3cd704389da9fb220cee5b3f471361f336c32f01a6bbf4526e5f03eea3aa6 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `sourceFile.getProject().getTypeChecker`, `sourceFile.getProject`, `indexFile(sourceFile).map`, `indexFile`, `[...dependencies].sort`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:4bc96780b750c236871fee4affea9072ef235c2d8dca0ab3d2f2096451097bed -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `ts-morph`, `./functionDeclarations`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:0cd131faed9dc6484771a62c2c871ac8d1e3ae3e10d212316bd5f7412587f24a -->



---
<br>
<br>

<!-- component-type:generic -->

<!-- odm:generated-baseline:eyJbXCJhbmFseXplRnVuY3Rpb25CdWdzXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiYzY2YWE0ZDhkZWViMWFhNDI0MDdiZDc4YjI3MWFjODFjYzdjYzQyNGQ5NTU3OGJkMzNjNDQ1MGVmY2Y3OWRmZCIsInNlbGVjdGVkIjoiYzY2YWE0ZDhkZWViMWFhNDI0MDdiZDc4YjI3MWFjODFjYzdjYzQyNGQ5NTU3OGJkMzNjNDQ1MGVmY2Y3OWRmZCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImFuYWx5emVGdW5jdGlvbkJ1Z3NcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiYjA0YzMyYTY0MTA0OThkYjQ1MjA1NzM2MzNhOTc2ZjBhNDU4OTQxNmY3ZGM4YmMxMWVlMTFlNTI0ZDJjZDU0MCIsInNlbGVjdGVkIjoiYjA0YzMyYTY0MTA0OThkYjQ1MjA1NzM2MzNhOTc2ZjBhNDU4OTQxNmY3ZGM4YmMxMWVlMTFlNTI0ZDJjZDU0MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImFuYWx5emVGdW5jdGlvbkJ1Z3NcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJhbmFseXplRnVuY3Rpb25CdWdzXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJhbmFseXplRnVuY3Rpb25CdWdzXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYW5hbHl6ZUZ1bmN0aW9uQnVnc1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI4NGM5MjU2ZTgwZWRlZTUzNDUyMjc0ZTBmMDI3MjYxYWZhNDU4MjgyZDViMzIyYmYxZTAxOGJjMjMyMmFiMzRhIiwic2VsZWN0ZWQiOiI4NGM5MjU2ZTgwZWRlZTUzNDUyMjc0ZTBmMDI3MjYxYWZhNDU4MjgyZDViMzIyYmYxZTAxOGJjMjMyMmFiMzRhIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYW5hbHl6ZUZ1bmN0aW9uQnVnc1wiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImFuYWx5emVGdW5jdGlvbkJ1Z3NcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiNzBmNTBkYjQ4YWY2M2RiMDg3MzFlZGRkMjU0Y2Y5YjI5Nzc0MTZlODY5MmM2ZDc3MjRlYWIxMDU5ODRiMGFlZiIsInNlbGVjdGVkIjoiNzBmNTBkYjQ4YWY2M2RiMDg3MzFlZGRkMjU0Y2Y5YjI5Nzc0MTZlODY5MmM2ZDc3MjRlYWIxMDU5ODRiMGFlZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImFuYWx5emVGdW5jdGlvbkJ1Z3NcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJhbmFseXplRnVuY3Rpb25CdWdzXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6IjAyMjQxY2QwNjg4MmQxNjVlNTYzNjZiMzRkYjRiZDI3ZDAzZTg0ZThlMTY1Nzg3ZjUzMGFkNDljMzYxZjc5ZDIiLCJzZWxlY3RlZCI6IjAyMjQxY2QwNjg4MmQxNjVlNTYzNjZiMzRkYjRiZDI3ZDAzZTg0ZThlMTY1Nzg3ZjUzMGFkNDljMzYxZjc5ZDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJhbmFseXplRnVuY3Rpb25CdWdzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYW5hbHl6ZUZ1bmN0aW9uQnVnc1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiI1OWEzY2Q3MDQzODlkYTlmYjIyMGNlZTViM2Y0NzEzNjFmMzM2YzMyZjAxYTZiYmY0NTI2ZTVmMDNlZWEzYWE2Iiwic2VsZWN0ZWQiOiI1OWEzY2Q3MDQzODlkYTlmYjIyMGNlZTViM2Y0NzEzNjFmMzM2YzMyZjAxYTZiYmY0NTI2ZTVmMDNlZWEzYWE2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYW5hbHl6ZUZ1bmN0aW9uQnVnc1wiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImFuYWx5emVGdW5jdGlvbkJ1Z3NcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjRiYzk2NzgwYjc1MGMyMzY4NzFmZWU0YWZmZWE5MDcyZWYyMzVjMmQ4ZGNhMGFiM2QyZjIwOTY0NTEwOTdiZWQiLCJzZWxlY3RlZCI6IjRiYzk2NzgwYjc1MGMyMzY4NzFmZWU0YWZmZWE5MDcyZWYyMzVjMmQ4ZGNhMGFiM2QyZjIwOTY0NTEwOTdiZWQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJhbmFseXplRnVuY3Rpb25CdWdzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImFuYWx5emVGdW5jdGlvbkJ1Z3NcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYW5hbHl6ZUZ1bmN0aW9uQnVnc1wiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYW5hbHl6ZUZ1bmN0aW9uQnVnc1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMGNkMTMxZmFlZDlkYzY0ODQ3NzFhNjJjMmM4NzFhYzhkMWUzYWUzZTEwZDIxMjMxNmJkNWY3NDEyNTg3ZjI0YSIsInNlbGVjdGVkIjoiMGNkMTMxZmFlZDlkYzY0ODQ3NzFhNjJjMmM4NzFhYzhkMWUzYWUzZTEwZDIxMjMxNmJkNWY3NDEyNTg3ZjI0YSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImFuYWx5emVGdW5jdGlvbkJ1Z3NcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI2Njc1ZjA5ZDQ4MGIwOGRkNzJmZjkyY2VlN2UwZDJmZmIzMThhMzg3MmY3NjlmNDU1OWY1MDk1NzMyZjI0MGI5Iiwic2VsZWN0ZWQiOiI2Njc1ZjA5ZDQ4MGIwOGRkNzJmZjkyY2VlN2UwZDJmZmIzMThhMzg3MmY3NjlmNDU1OWY1MDk1NzMyZjI0MGI5IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY3Rpb25CdWdEZXNjcmlwdGlvbnNcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiJjMjAxN2FhZWQ4NmZhNzFlZDE1Y2IzM2JlYWY5YmZjYmU4MGJiNDU1YmFjODRlZDQwMGZmMDYyN2Y5NWZlOGI1Iiwic2VsZWN0ZWQiOiJjMjAxN2FhZWQ4NmZhNzFlZDE1Y2IzM2JlYWY5YmZjYmU4MGJiNDU1YmFjODRlZDQwMGZmMDYyN2Y5NWZlOGI1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY3Rpb25CdWdEZXNjcmlwdGlvbnNcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiYTNmOThjODc3Y2NhYWMwZGE2NmYyYmJkYTRkNWQ5MjUwMTBjNjllYjBmZmZkMzk2NzY5ZTU3MWRiNDhmMTExYiIsInNlbGVjdGVkIjoiYTNmOThjODc3Y2NhYWMwZGE2NmYyYmJkYTRkNWQ5MjUwMTBjNjllYjBmZmZkMzk2NzY5ZTU3MWRiNDhmMTExYiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmN0aW9uQnVnRGVzY3JpcHRpb25zXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY3Rpb25CdWdEZXNjcmlwdGlvbnNcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmN0aW9uQnVnRGVzY3JpcHRpb25zXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY3Rpb25CdWdEZXNjcmlwdGlvbnNcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiMzc4OTEwOTVmZjJiZGQwYTNiMWE3ZDdlYzg1ZDQ5ZTFjZWRmZDgxNTNmY2I3ZjljOWM1MWU3OWUyYjc0ZjBlZCIsInNlbGVjdGVkIjoiMzc4OTEwOTVmZjJiZGQwYTNiMWE3ZDdlYzg1ZDQ5ZTFjZWRmZDgxNTNmY2I3ZjljOWM1MWU3OWUyYjc0ZjBlZCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmN0aW9uQnVnRGVzY3JpcHRpb25zXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY3Rpb25CdWdEZXNjcmlwdGlvbnNcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiZGRiNGJlNGQyZTI0OGFmZGYzNzllNGJiOWFmNGZiNjJiMDIzY2VlNTRhZGFmMTY4NmI1MTYxNWYwODVlOTk4MyIsInNlbGVjdGVkIjoiZGRiNGJlNGQyZTI0OGFmZGYzNzllNGJiOWFmNGZiNjJiMDIzY2VlNTRhZGFmMTY4NmI1MTYxNWYwODVlOTk4MyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmN0aW9uQnVnRGVzY3JpcHRpb25zXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY3Rpb25CdWdEZXNjcmlwdGlvbnNcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiZjIwMzVhNzE2MDIxNmVjZDA3OWVmMDM3ZTRkNjY3MGI0MTc1MGMxZTk2YWIzZDJiZTA3NjAyMjBkMWUzMGVlNSIsInNlbGVjdGVkIjoiZjIwMzVhNzE2MDIxNmVjZDA3OWVmMDM3ZTRkNjY3MGI0MTc1MGMxZTk2YWIzZDJiZTA3NjAyMjBkMWUzMGVlNSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmN0aW9uQnVnRGVzY3JpcHRpb25zXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY3Rpb25CdWdEZXNjcmlwdGlvbnNcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiM2MzYzE0ZmFiYWNlOGUwZTZjYWNhZTEwYWM2MjZjYjEzMzdlZDI3ZThlMTk5ZjdiNTZmOTFhYzk0NDAxZTQ4YSIsInNlbGVjdGVkIjoiM2MzYzE0ZmFiYWNlOGUwZTZjYWNhZTEwYWM2MjZjYjEzMzdlZDI3ZThlMTk5ZjdiNTZmOTFhYzk0NDAxZTQ4YSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmN0aW9uQnVnRGVzY3JpcHRpb25zXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY3Rpb25CdWdEZXNjcmlwdGlvbnNcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6ImUyZTViYTQxY2RmOTg0ZmViM2VkYmY4MWM1YWQ0ZGIxYjM5Mzg1ZTkxNjhlMThhYTQyOTZjODc5NmNlMDEwNDkiLCJzZWxlY3RlZCI6ImEzN2ZjZjM2NDJjMDY3YjFhMzIyNDFiZDIzMTczM2I0NTRiYzVhNDU3YzM3ZmNmNWYxNjI1ZThmNzE0NTA5NTYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jdGlvbkJ1Z0Rlc2NyaXB0aW9uc1wiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jdGlvbkJ1Z0Rlc2NyaXB0aW9uc1wiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jdGlvbkJ1Z0Rlc2NyaXB0aW9uc1wiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY3Rpb25CdWdEZXNjcmlwdGlvbnNcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjE4YzUwN2IxYTk0OGE4OGM1NjYyNmZiZjU4YjM1YjA3ZmIzNWIyZWNhZDZlODViNDJmMGQ2MzBmMWY5NDI1YTYiLCJzZWxlY3RlZCI6IjE4YzUwN2IxYTk0OGE4OGM1NjYyNmZiZjU4YjM1YjA3ZmIzNWIyZWNhZDZlODViNDJmMGQ2MzBmMWY5NDI1YTYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jdGlvbkJ1Z0Rlc2NyaXB0aW9uc1wiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJzZWxlY3RlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJjb25maXJtZWQiOnRydWV9fQ -->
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
