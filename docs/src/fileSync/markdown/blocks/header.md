---
fileName: "[header.ts](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/fileSync/markdown/blocks/header.ts)"
componentType: generic
Status: alpha
Platforms: Both
lastReviewed: 2026-12-10
reviewedBy: ""
Author:
  - deadman
whereUsed: []
---
# mdHeader

---

<!-- id:functionDescription -->
Renders the documentation header with properties, notes, and bugs
<!-- /id:functionDescription -->
<!-- odm:description-hash:bbd8dd4ef0f594665a29e93b5da7a7848b1a725781f271212d7275a656d5db3a -->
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
<!-- id:propsTable.docProps -->
<tr>
<!-- id:propsTable.docProps.name -->
<td style="vertical-align: middle;"><code>docProps</code></td>
<!-- /id:propsTable.docProps.name -->
<!-- id:propsTable.docProps.type -->
<td style="vertical-align: middle; text-align: center;"><code>DocProps | SourceYamlProps</code></td>
<!-- /id:propsTable.docProps.type -->
<!-- id:propsTable.docProps.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.docProps.req -->
<!-- id:propsTable.docProps.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.docProps.default -->
<!-- id:propsTable.docProps.desciption -->
<td style="vertical-align: middle;">The generated document properties.</td>
<!-- /id:propsTable.docProps.desciption -->
</tr>
<!-- /id:propsTable.docProps -->
<!-- id:propsTable.props -->
<tr>
<!-- id:propsTable.props.name -->
<td style="vertical-align: middle;"><code>props</code></td>
<!-- /id:propsTable.props.name -->
<!-- id:propsTable.props.type -->
<td style="vertical-align: middle; text-align: center;"><code>PropsTable | PropsTable[]</code></td>
<!-- /id:propsTable.props.type -->
<!-- id:propsTable.props.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.props.req -->
<!-- id:propsTable.props.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.props.default -->
<!-- id:propsTable.props.desciption -->
<td style="vertical-align: middle;">The property tables to render.</td>
<!-- /id:propsTable.props.desciption -->
</tr>
<!-- /id:propsTable.props -->
<!-- id:propsTable.notes -->
<tr>
<!-- id:propsTable.notes.name -->
<td style="vertical-align: middle;"><code>notes</code></td>
<!-- /id:propsTable.notes.name -->
<!-- id:propsTable.notes.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.notes.type -->
<!-- id:propsTable.notes.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.notes.req -->
<!-- id:propsTable.notes.default -->
<td style="vertical-align: middle; text-align: center;"><code>"{{notes}}"</code></td>
<!-- /id:propsTable.notes.default -->
<!-- id:propsTable.notes.desciption -->
<td style="vertical-align: middle;">The notes content or template placeholder.</td>
<!-- /id:propsTable.notes.desciption -->
</tr>
<!-- /id:propsTable.notes -->
<!-- id:propsTable.bugList -->
<tr>
<!-- id:propsTable.bugList.name -->
<td style="vertical-align: middle;"><code>bugList</code></td>
<!-- /id:propsTable.bugList.name -->
<!-- id:propsTable.bugList.type -->
<td style="vertical-align: middle; text-align: center;"><code>Bug[] | undefined</code></td>
<!-- /id:propsTable.bugList.type -->
<!-- id:propsTable.bugList.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.bugList.req -->
<!-- id:propsTable.bugList.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.bugList.default -->
<!-- id:propsTable.bugList.desciption -->
<td style="vertical-align: middle;">The optional bugs to render.</td>
<!-- /id:propsTable.bugList.desciption -->
</tr>
<!-- /id:propsTable.bugList -->
<!-- id:propsTable.existingYaml -->
<tr>
<!-- id:propsTable.existingYaml.name -->
<td style="vertical-align: middle;"><code>existingYaml</code></td>
<!-- /id:propsTable.existingYaml.name -->
<!-- id:propsTable.existingYaml.type -->
<td style="vertical-align: middle; text-align: center;"><code>Document<Alias, boolean> | Document<Scalar<unknown>, boolean> | Document<YAMLMap<unknown, unknown>, boolean> | Document<YAMLSeq<unknown>, boolean> | undefined</code></td>
<!-- /id:propsTable.existingYaml.type -->
<!-- id:propsTable.existingYaml.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.existingYaml.req -->
<!-- id:propsTable.existingYaml.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.existingYaml.default -->
<!-- id:propsTable.existingYaml.desciption -->
<td style="vertical-align: middle;">The existing YAML document to update, if any.</td>
<!-- /id:propsTable.existingYaml.desciption -->
</tr>
<!-- /id:propsTable.existingYaml -->
<!-- id:propsTable.lineEnding -->
<tr>
<!-- id:propsTable.lineEnding.name -->
<td style="vertical-align: middle;"><code>lineEnding</code></td>
<!-- /id:propsTable.lineEnding.name -->
<!-- id:propsTable.lineEnding.type -->
<td style="vertical-align: middle; text-align: center;"><code>"\n" | "\r\n"</code></td>
<!-- /id:propsTable.lineEnding.type -->
<!-- id:propsTable.lineEnding.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.lineEnding.req -->
<!-- id:propsTable.lineEnding.default -->
<td style="vertical-align: middle; text-align: center;"><code>"\n"</code></td>
<!-- /id:propsTable.lineEnding.default -->
<!-- id:propsTable.lineEnding.desciption -->
<td style="vertical-align: middle;">The line ending to use when updating YAML.</td>
<!-- /id:propsTable.lineEnding.desciption -->
</tr>
<!-- /id:propsTable.lineEnding -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->

### Returns: string

<!-- /id:returns -->
<!-- id:function-returnDetails -->

The rendered Markdown header.

<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:f8b972cac1a2f7f80dd3bd44656a40768fbb689591cf16e29647ee129ec2bf9c -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
// docProps: DocProps | SourceYamlProps (required) - The generated document properties.
// props: PropsTable | PropsTable[] (required) - The property tables to render.
// notes: string (optional; default: "{{notes}}") - The notes content or template placeholder.
// bugList: Bug[] | undefined (optional) - The optional bugs to render.
// existingYaml: Document<Alias, boolean> | Document<Scalar<unknown>, boolean> | Document<YAMLMap<unknown, unknown>, boolean> | Document<YAMLSeq<unknown>, boolean> | undefined (optional) - The existing YAML document to update, if any.
// lineEnding: "\n" | "\r\n" (optional; default: "\n") - The line ending to use when updating YAML.
const result = mdHeader(docProps, props, notes, bugList, existingYaml, lineEnding);
// result: string
```
<!-- /id:example -->
<!-- odm:example-hash:f19cd58c913c0b6b532b802d6982aca196a94386ed9c79d7c3eda5fc2df605c0 -->

### Side effects

<!-- id:function-sideEffects -->

Needs review. Observed calls: `(Array.isArray(props) ? props : [props])
    .map(renderPropsSection)
    .join`, `(Array.isArray(props) ? props : [props])
    .map`, `Array.isArray`, ``[
    mdYAMLHeader(docProps, existingYaml, lineEnding),
    propTables,
    notes ? `\n${notes}` : "",
    mdBugs(bugList),
  ].join``, `mdYAMLHeader`, `mdBugs`.

<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:368826529386dffce9af5e9e51139ac01c5c2f7f39303701b187c844eb09553e -->

### Failure behavior

<!-- id:function-failureBehavior -->

Needs review.

<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->

Needs review. Observed imports: `..`.

<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:74353a23927130c274a26d06edc07e639d3745e3d2df0bb3e39460579389083f -->

### Bugs
<!-- odm:function-bugs:083124585eb36fdf5194004f91249a005fa1b861ebf250c958ad70c5521aacc9 -->
- [ ] The optional bugs to render.
<!-- /odm:function-bugs -->


---
<br>
<br>

## Bugs

---

<!-- id:bugs -->

<!-- /id:bugs -->
<!-- component-type:generic -->

<!-- odm:generated-baseline:eyJbXCJtZEhlYWRlclwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjYwZDkyY2U4NDQ4NjkwYjkzNGFjOTNjY2NhMjUyYzk0ZDRlNjQxMjZkOTU5YjhkODc5N2ZiOGM1ZGJmNTcyNDEiLCJzZWxlY3RlZCI6IjJjODE3YmZjZjJmNzNiM2IxOTMwNzFmZTNmMWZjZGY4Mzg4NzI3ODkwMzdiNWUxYjM3M2ZkZmVkNmNkYTIwMjciLCJjb25maXJtZWQiOnRydWV9LCJbXCJtZEhlYWRlclwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJiYmQ4ZGQ0ZWYwZjU5NDY2NWEyOWU5M2I1ZGE3YTc4NDhiMWE3MjU3ODFmMjcxMjEyZDcyNzVhNjU2ZDVkYjNhIiwic2VsZWN0ZWQiOiJiYmQ4ZGQ0ZWYwZjU5NDY2NWEyOWU5M2I1ZGE3YTc4NDhiMWE3MjU3ODFmMjcxMjEyZDcyNzVhNjU2ZDVkYjNhIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWRIZWFkZXJcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtZEhlYWRlclwiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWRIZWFkZXJcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtZEhlYWRlclwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiJjMzUwMTA3ZTg2NzQwNmIwOWQ2NjlmNjUzNWZmMmM2NDUyYTdmMGE5ODVmNzg4OTMzMmI0NDc3MjM3ZTQ4NGIzIiwic2VsZWN0ZWQiOiJjMzUwMTA3ZTg2NzQwNmIwOWQ2NjlmNjUzNWZmMmM2NDUyYTdmMGE5ODVmNzg4OTMzMmI0NDc3MjM3ZTQ4NGIzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWRIZWFkZXJcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtZEhlYWRlclwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiI1NmY1MzYzZGM4YmU0MmFiOTQxOGNhZTA3MTQ0MmViNjdjMTA0OTk0MWMyNGZjMzNjMzRhZmJiMjM1YzlhZjAzIiwic2VsZWN0ZWQiOiJkYzY1NWNlYzQ5OWY5MDYzNWViMDA2MWQ4ZGRjMjIyNzI3NzUzMTIzOTMwYTdiMTBlZjk5YzNkYjY5YjA3ZWIxIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWRIZWFkZXJcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtZEhlYWRlclwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiJmOGI5NzJjYWMxYTJmN2Y4MGRkM2JkNDQ2NTZhNDA3NjhmYmI2ODk1OTFjZjE2ZTI5NjQ3ZWUxMjllYzJiZjljIiwic2VsZWN0ZWQiOiI0MzIxMjM3OTVlZjIwOWZjMzcwMDJkYmI2OWEyMWQ1YTZjNmIwNDNlZTFhYWNlMjA1ODVhZDRkNjE3MzU1ZjkzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWRIZWFkZXJcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtZEhlYWRlclwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJmMTljZDU4YzkxM2MwYjZiNTMyYjgwMmQ2OTgyYWNhMTk2YTk0Mzg2ZWQ5Yzc5ZDdjM2VkYTVmYzJkZjYwNWMwIiwic2VsZWN0ZWQiOiJmMTljZDU4YzkxM2MwYjZiNTMyYjgwMmQ2OTgyYWNhMTk2YTk0Mzg2ZWQ5Yzc5ZDdjM2VkYTVmYzJkZjYwNWMwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWRIZWFkZXJcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtZEhlYWRlclwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMzY4ODI2NTI5Mzg2ZGZmY2U5YWY1ZTllNTExMzlhYzAxYzVjMmY3ZjM5MzAzNzAxYjE4N2M4NDRlYjA5NTUzZSIsInNlbGVjdGVkIjoiNGMwZGI4YTZlNTZkODFlMjRkYzI2YjdiNTAwN2Y0MTBjOWE0N2I2ZTU3Nzg0YzE0ZTY2YTI1OWEzZGZiMmMxOSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1kSGVhZGVyXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1kSGVhZGVyXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiNTFlMzcwNTVmM2UwZTk2NjNhYmFjODUxNTQ0YzhiYjViNWZkY2U1MmE1MTU4MTYwNzYwYmI4YzRlYzBjNGEyZCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1kSGVhZGVyXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtZEhlYWRlclwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNzQzNTNhMjM5MjcxMzBjMjc0YTI2ZDA2ZWRjMDdlNjM5ZDM3NDVlM2QyZGYwYmIzZTM5NDYwNTc5Mzg5MDgzZiIsInNlbGVjdGVkIjoiMDM1ZjUyMmU4MDU4YjQ2N2Q5MTczYjk0ZDdlOWZiNDVhOTYwZjE4OWQzOThlNGMyMTJkMGM5ZTczODJiN2I2ZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1kSGVhZGVyXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNjY3NWYwOWQ0ODBiMDhkZDcyZmY5MmNlZTdlMGQyZmZiMzE4YTM4NzJmNzY5ZjQ1NTlmNTA5NTczMmYyNDBiOSIsInNlbGVjdGVkIjoiNjY3NWYwOWQ0ODBiMDhkZDcyZmY5MmNlZTdlMGQyZmZiMzE4YTM4NzJmNzY5ZjQ1NTlmNTA5NTczMmYyNDBiOSIsImNvbmZpcm1lZCI6dHJ1ZX19 -->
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
