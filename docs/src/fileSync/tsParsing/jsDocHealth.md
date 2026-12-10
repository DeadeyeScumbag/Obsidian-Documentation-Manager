---
fileName: "[jsDocHealth.ts](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/fileSync/tsParsing/jsDocHealth.ts)"
componentType: generic
Status: alpha
Platforms: Both
lastReviewed: 2026-12-08
reviewedBy: ""
Author:
  - deadman
whereUsed:
  - "[documentationHealth](src/commands/documentationHealth.md)"
  - "[jsDocDiagnostics](src/editorFeatures/jsDocDiagnostics.md)"
  - "[healthIssueJsDoc](src/fileSync/tsParsing/healthIssueJsDoc.md)"
---
# getParameterDescriptionChecks
---
<!-- id:functionDescription -->
Check descriptions for a function's parameters.
<!-- /id:functionDescription -->
<!-- odm:description-hash:f7f3cf02d0fb2ec9b00b5526461b0cd393ed27fff100579f535175eec9ab1225 -->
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
<td style="vertical-align: middle;">The function to inspect.</td>
<!-- /id:propsTable.node.desciption -->
</tr>
<!-- /id:propsTable.node -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: { name: string; passed: boolean; tag: JSDocParameterTag | undefined; }[]
<!-- /id:returns -->
<!-- id:function-returnDetails -->
Parameter names, status, and any corresponding tag.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:bc64a3e586a6cacaab18b609a0f4466c056d40c4eade18e8b69083703ec16af2 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
// node: ExtractedFunctionNode (required) - The function to inspect.
const result = getParameterDescriptionChecks(node);
// result: { name: string; passed: boolean; tag: JSDocParameterTag | undefined; }[]
```
<!-- /id:example -->
<!-- odm:example-hash:e5422bebdf136cb485b57ba1a956009fde5f199f576dcc64d3a7745cae7abe78 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `getFunctionJsDocs`, `docs.flatMap`, ``tags
      .filter((tag) => {
        const name = getJsDocParameterName(tag);
        const suffix = name.startsWith(`${tag.getName()}[`)
          ? name.slice(tag.getName().length + 1)
          : "";
        let comment = tag.getCommentText();
        if (suffix && comment?.startsWith(suffix))
          comment = comment.slice(suffix.length);
        // Some optional defaults are parsed as part of the comment.
        const afterName = tag
          .getSourceFile()
          .getFullText()
          .slice(tag.getNameNode().getEnd());
        const defaultValue = afterName.match(/^=([^\]\r\n]*)\]/)?.[1];
        if (
          defaultValue !== undefined &&
          comment?.startsWith(`${defaultValue}]`)
        )
          comment = comment.slice(defaultValue.length + 1);
        return hasDescription(comment);
      })
      .map``, `tags
      .filter`, `tagsByName.set`, `getJsDocParameterName`, `getFunctionParameterNames(node, docs).map`, `getFunctionParameterNames`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:51bd4b54c2b69b3399dc37a90e27431420de214691f999bd0092f47bb4ddeff7 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `./functionDeclarations`, `ts-morph`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:afc1bf67453d1f72a9dbc4040d16e6bee5f60bd9bcbb0b99783801b8b13534ef -->


---
<br>
<br>


# hasReturnDescription
---
<!-- id:functionDescription -->
Check whether a value-returning function has a return description.
<!-- /id:functionDescription -->
<!-- odm:description-hash:bc298724b2643560530121cd80b978e213c1739a468287c292a8443d5a8d823f -->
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
<td style="vertical-align: middle;">The function to inspect.</td>
<!-- /id:propsTable.node.desciption -->
</tr>
<!-- /id:propsTable.node -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: boolean | undefined
<!-- /id:returns -->
<!-- id:function-returnDetails -->
Whether a description exists, or undefined if no value is returned.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:b541fa3dfb9b17fc8bcb8395b07ad2ec4e3f78ecbb765c5aa9f3f1267ef4ce72 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
// node: ExtractedFunctionNode (required) - The function to inspect.
const result = hasReturnDescription(node);
// result: boolean | undefined
```
<!-- /id:example -->
<!-- odm:example-hash:923482be709f5758068c21f0acaec15257e354955d04c941b803cca4a9db3ab2 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `node.getReturnType`, `returnType.getAwaitedType`, `valueType.isUnion`, `valueType.getUnionTypes`, `types.every`, `getFunctionJsDocs(node).some`, `getFunctionJsDocs`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:ff29877734160d5a07831ea4a5599a446df8892193666de71fa50fed6f820199 -->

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

## Bugs
---
<!-- id:bugs -->

<!-- /id:bugs -->
<!-- component-type:generic -->

<!-- odm:generated-baseline:eyJbXCJnZXRQYXJhbWV0ZXJEZXNjcmlwdGlvbkNoZWNrc1wiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6ImQ0M2RiNzY4YTNhZTYyNWViODljODBlZGZmMmViOWJhMDViODM2MTI3MjQ2ZWI4MDEzYjNlZjYwN2QyNjVlM2MiLCJzZWxlY3RlZCI6ImQ0M2RiNzY4YTNhZTYyNWViODljODBlZGZmMmViOWJhMDViODM2MTI3MjQ2ZWI4MDEzYjNlZjYwN2QyNjVlM2MiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRQYXJhbWV0ZXJEZXNjcmlwdGlvbkNoZWNrc1wiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJmN2YzY2YwMmQwZmIyZWM5YjAwYjU1MjY0NjFiMGNkMzkzZWQyN2ZmZjEwMDU3OWY1MzUxNzVlZWM5YWIxMjI1Iiwic2VsZWN0ZWQiOiJmN2YzY2YwMmQwZmIyZWM5YjAwYjU1MjY0NjFiMGNkMzkzZWQyN2ZmZjEwMDU3OWY1MzUxNzVlZWM5YWIxMjI1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0UGFyYW1ldGVyRGVzY3JpcHRpb25DaGVja3NcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRQYXJhbWV0ZXJEZXNjcmlwdGlvbkNoZWNrc1wiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0UGFyYW1ldGVyRGVzY3JpcHRpb25DaGVja3NcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRQYXJhbWV0ZXJEZXNjcmlwdGlvbkNoZWNrc1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiIxNzhhNTczZmEzZTdkM2Y4NWExMjEzYTJiMTVhMTZkNWQ4NDVmYzAwOTM4ZjAwZjZjMWNkZWUwMGRlZDBkM2Y0Iiwic2VsZWN0ZWQiOiIxNzhhNTczZmEzZTdkM2Y4NWExMjEzYTJiMTVhMTZkNWQ4NDVmYzAwOTM4ZjAwZjZjMWNkZWUwMGRlZDBkM2Y0IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0UGFyYW1ldGVyRGVzY3JpcHRpb25DaGVja3NcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRQYXJhbWV0ZXJEZXNjcmlwdGlvbkNoZWNrc1wiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiJlNTRiYTc2ZTA2NTBiZTU4ZjFkNGI4YzQ5ZGFiNDg5ZWE2OTlkMDBkOWM4MGRkM2M1ZTZiODJmMWRkYzI0YzA0Iiwic2VsZWN0ZWQiOiJlNTRiYTc2ZTA2NTBiZTU4ZjFkNGI4YzQ5ZGFiNDg5ZWE2OTlkMDBkOWM4MGRkM2M1ZTZiODJmMWRkYzI0YzA0IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0UGFyYW1ldGVyRGVzY3JpcHRpb25DaGVja3NcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRQYXJhbWV0ZXJEZXNjcmlwdGlvbkNoZWNrc1wiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiJiYzY0YTNlNTg2YTZjYWNhYWIxOGI2MDlhMGY0NDY2YzA1NmQ0MGM0ZWFkZTE4ZThiNjkwODM3MDNlYzE2YWYyIiwic2VsZWN0ZWQiOiJiYzY0YTNlNTg2YTZjYWNhYWIxOGI2MDlhMGY0NDY2YzA1NmQ0MGM0ZWFkZTE4ZThiNjkwODM3MDNlYzE2YWYyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0UGFyYW1ldGVyRGVzY3JpcHRpb25DaGVja3NcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRQYXJhbWV0ZXJEZXNjcmlwdGlvbkNoZWNrc1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJlNTQyMmJlYmRmMTM2Y2I0ODViNTdiYTFhOTU2MDA5ZmRlNWYxOTlmNTc2ZGNjNjRkM2E3NzQ1Y2FlN2FiZTc4Iiwic2VsZWN0ZWQiOiJlNTQyMmJlYmRmMTM2Y2I0ODViNTdiYTFhOTU2MDA5ZmRlNWYxOTlmNTc2ZGNjNjRkM2E3NzQ1Y2FlN2FiZTc4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0UGFyYW1ldGVyRGVzY3JpcHRpb25DaGVja3NcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRQYXJhbWV0ZXJEZXNjcmlwdGlvbkNoZWNrc1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiNTFiZDRiNTRjMmI2OWIzMzk5ZGMzN2E5MGUyNzQzMTQyMGRlMjE0NjkxZjk5OWJkMDA5MmY0N2JiNGRkZWZmNyIsInNlbGVjdGVkIjoiNTFiZDRiNTRjMmI2OWIzMzk5ZGMzN2E5MGUyNzQzMTQyMGRlMjE0NjkxZjk5OWJkMDA5MmY0N2JiNGRkZWZmNyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFBhcmFtZXRlckRlc2NyaXB0aW9uQ2hlY2tzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFBhcmFtZXRlckRlc2NyaXB0aW9uQ2hlY2tzXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFBhcmFtZXRlckRlc2NyaXB0aW9uQ2hlY2tzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRQYXJhbWV0ZXJEZXNjcmlwdGlvbkNoZWNrc1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYWZjMWJmNjc0NTNkMWY3MmE5ZGJjNDA0MGQxNmU2YmVlNWY2MGJkOWJjYmIwYjk5NzgzODAxYjhiMTM1MzRlZiIsInNlbGVjdGVkIjoiYWZjMWJmNjc0NTNkMWY3MmE5ZGJjNDA0MGQxNmU2YmVlNWY2MGJkOWJjYmIwYjk5NzgzODAxYjhiMTM1MzRlZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFBhcmFtZXRlckRlc2NyaXB0aW9uQ2hlY2tzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiY2MzMmQ5ODBiOTc1NmE2NWI3MzFhYjRjYTI0ZTk0YjM4Zjk5N2YzNGM0ODNiODlmZDFhOTFjOGVjYjA3ODMwMyIsInNlbGVjdGVkIjoiY2MzMmQ5ODBiOTc1NmE2NWI3MzFhYjRjYTI0ZTk0YjM4Zjk5N2YzNGM0ODNiODlmZDFhOTFjOGVjYjA3ODMwMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImhhc1JldHVybkRlc2NyaXB0aW9uXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiNjkyMWIzMjRlM2NmYTVhNTUyYTI3ZTFjYmQ2YzQ3MDc3NTZiMGQyZGMzYjMzNmRiMzQwMzNlYWQxMjhlODk4YiIsInNlbGVjdGVkIjoiNjkyMWIzMjRlM2NmYTVhNTUyYTI3ZTFjYmQ2YzQ3MDc3NTZiMGQyZGMzYjMzNmRiMzQwMzNlYWQxMjhlODk4YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImhhc1JldHVybkRlc2NyaXB0aW9uXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImJjMjk4NzI0YjI2NDM1NjA1MzAxMjFjZDgwYjk3OGUyMTNjMTczOWE0NjgyODdjMjkyYTg0NDNkNWE4ZDgyM2YiLCJzZWxlY3RlZCI6ImJjMjk4NzI0YjI2NDM1NjA1MzAxMjFjZDgwYjk3OGUyMTNjMTczOWE0NjgyODdjMjkyYTg0NDNkNWE4ZDgyM2YiLCJjb25maXJtZWQiOnRydWV9LCJbXCJoYXNSZXR1cm5EZXNjcmlwdGlvblwiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImhhc1JldHVybkRlc2NyaXB0aW9uXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJoYXNSZXR1cm5EZXNjcmlwdGlvblwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImhhc1JldHVybkRlc2NyaXB0aW9uXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6IjE3OGE1NzNmYTNlN2QzZjg1YTEyMTNhMmIxNWExNmQ1ZDg0NWZjMDA5MzhmMDBmNmMxY2RlZTAwZGVkMGQzZjQiLCJzZWxlY3RlZCI6IjE3OGE1NzNmYTNlN2QzZjg1YTEyMTNhMmIxNWExNmQ1ZDg0NWZjMDA5MzhmMDBmNmMxY2RlZTAwZGVkMGQzZjQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJoYXNSZXR1cm5EZXNjcmlwdGlvblwiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImhhc1JldHVybkRlc2NyaXB0aW9uXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6ImFjMDllNjhmZjA4NDAyMjk3YzUyNTUwNzdlMWMwYmFmYTRlNGYxMzljZGFhMzg2NjI3NDViYzhiMWMzNzgyZmMiLCJzZWxlY3RlZCI6ImFjMDllNjhmZjA4NDAyMjk3YzUyNTUwNzdlMWMwYmFmYTRlNGYxMzljZGFhMzg2NjI3NDViYzhiMWMzNzgyZmMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJoYXNSZXR1cm5EZXNjcmlwdGlvblwiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImhhc1JldHVybkRlc2NyaXB0aW9uXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6ImI1NDFmYTNkZmI5YjE3ZmM4YmNiODM5NWIwN2FkMmVjNGUzZjc4ZWNiYjc2NWM1YWE5ZjNmMTI2N2VmNGNlNzIiLCJzZWxlY3RlZCI6ImI1NDFmYTNkZmI5YjE3ZmM4YmNiODM5NWIwN2FkMmVjNGUzZjc4ZWNiYjc2NWM1YWE5ZjNmMTI2N2VmNGNlNzIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJoYXNSZXR1cm5EZXNjcmlwdGlvblwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImhhc1JldHVybkRlc2NyaXB0aW9uXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjkyMzQ4MmJlNzA5ZjU3NTgwNjhjMjFmMGFjYWVjMTUyNTdlMzU0OTU1ZDA0Yzk0MWI4MDNjY2E0YTlkYjNhYjIiLCJzZWxlY3RlZCI6IjkyMzQ4MmJlNzA5ZjU3NTgwNjhjMjFmMGFjYWVjMTUyNTdlMzU0OTU1ZDA0Yzk0MWI4MDNjY2E0YTlkYjNhYjIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJoYXNSZXR1cm5EZXNjcmlwdGlvblwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImhhc1JldHVybkRlc2NyaXB0aW9uXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJmZjI5ODc3NzM0MTYwZDVhMDc4MzFlYTRhNTU5OWE0NDZkZjg4OTIxOTM2NjZkZTcxZmE1MGZlZDZmODIwMTk5Iiwic2VsZWN0ZWQiOiJmZjI5ODc3NzM0MTYwZDVhMDc4MzFlYTRhNTU5OWE0NDZkZjg4OTIxOTM2NjZkZTcxZmE1MGZlZDZmODIwMTk5IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaGFzUmV0dXJuRGVzY3JpcHRpb25cIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaGFzUmV0dXJuRGVzY3JpcHRpb25cIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaGFzUmV0dXJuRGVzY3JpcHRpb25cIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImhhc1JldHVybkRlc2NyaXB0aW9uXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIxOGM1MDdiMWE5NDhhODhjNTY2MjZmYmY1OGIzNWIwN2ZiMzViMmVjYWQ2ZTg1YjQyZjBkNjMwZjFmOTQyNWE2Iiwic2VsZWN0ZWQiOiIxOGM1MDdiMWE5NDhhODhjNTY2MjZmYmY1OGIzNWIwN2ZiMzViMmVjYWQ2ZTg1YjQyZjBkNjMwZjFmOTQyNWE2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaGFzUmV0dXJuRGVzY3JpcHRpb25cIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI5N2ZhMjgyYTQ1OTQ2MDhmYjBjNDhlYzA3OTcyZjI1ZTY0ZTA5YzgxYmFlZmQ5YmUxMDEyNTljZjAwNDE3YzZmIiwic2VsZWN0ZWQiOiI5N2ZhMjgyYTQ1OTQ2MDhmYjBjNDhlYzA3OTcyZjI1ZTY0ZTA5YzgxYmFlZmQ5YmUxMDEyNTljZjAwNDE3YzZmIiwiY29uZmlybWVkIjp0cnVlfX0 -->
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
