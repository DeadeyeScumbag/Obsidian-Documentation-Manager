---
fileName: "[templateBody.ts](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/fileSync/markdown/templateBody.ts)"
componentType: generic
Status: alpha
Platforms: Both
lastReviewed: 2026-12-08
reviewedBy: ""
Author:
  - deadman
whereUsed:
  - "[templateMerge](src/fileSync/markdown/templateMerge.md)"
---
# mergeTemplateSections
---
<!-- id:functionDescription -->
Merges marked user content from an existing body into a template.
<!-- /id:functionDescription -->
<!-- odm:description-hash:992989b2f7bbca8846613746063908e28656896a0353b1f9f3e21aea5294ce7a -->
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
<!-- id:propsTable.existingBody -->
<tr>
<!-- id:propsTable.existingBody.name -->
<td style="vertical-align: middle;"><code>existingBody</code></td>
<!-- /id:propsTable.existingBody.name -->
<!-- id:propsTable.existingBody.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.existingBody.type -->
<!-- id:propsTable.existingBody.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.existingBody.req -->
<!-- id:propsTable.existingBody.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.existingBody.default -->
<!-- id:propsTable.existingBody.desciption -->
<td style="vertical-align: middle;">The existing document body.</td>
<!-- /id:propsTable.existingBody.desciption -->
</tr>
<!-- /id:propsTable.existingBody -->
<!-- id:propsTable.template -->
<tr>
<!-- id:propsTable.template.name -->
<td style="vertical-align: middle;"><code>template</code></td>
<!-- /id:propsTable.template.name -->
<!-- id:propsTable.template.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.template.type -->
<!-- id:propsTable.template.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.template.req -->
<!-- id:propsTable.template.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.template.default -->
<!-- id:propsTable.template.desciption -->
<td style="vertical-align: middle;">The new template body.</td>
<!-- /id:propsTable.template.desciption -->
</tr>
<!-- /id:propsTable.template -->
<!-- id:propsTable.editedRanges -->
<tr>
<!-- id:propsTable.editedRanges.name -->
<td style="vertical-align: middle;"><code>editedRanges</code></td>
<!-- /id:propsTable.editedRanges.name -->
<!-- id:propsTable.editedRanges.type -->
<td style="vertical-align: middle; text-align: center;"><code>readonly { start: number; end: number; }[]</code></td>
<!-- /id:propsTable.editedRanges.type -->
<!-- id:propsTable.editedRanges.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.editedRanges.req -->
<!-- id:propsTable.editedRanges.default -->
<td style="vertical-align: middle; text-align: center;"><code>[]</code></td>
<!-- /id:propsTable.editedRanges.default -->
<!-- id:propsTable.editedRanges.desciption -->
<td style="vertical-align: middle;">Ranges explicitly edited in the conflict resolver.</td>
<!-- /id:propsTable.editedRanges.desciption -->
</tr>
<!-- /id:propsTable.editedRanges -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: string
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The template with matching marked content preserved.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:130411e603f2d99832aa778dff38b8b16df5552b986d2bc7685c3767bd14d168 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
// existingBody: string (required) - The existing document body.
// template: string (required) - The new template body.
// editedRanges: readonly { start: number; end: number; }[] (optional; default: []) - Ranges explicitly edited in the conflict resolver.
const result = mergeTemplateSections(existingBody, template, editedRanges);
// result: string
```
<!-- /id:example -->
<!-- odm:example-hash:2659ec44f8366a4c721ddd7ece8d4e8653b37b67dd76e71a8e64239ba8f15320 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `parseMarkedSections`, `preservedSections.set`, `existingBody.slice`, `quotePrefix`, `editedRanges.some`, `preservedSections.get`, `template.slice`, `moveMarkedContent`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:28d513905ba5bedc462cb49c7514fb8ab893994916c4de00b3349e3847ae7473 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `./templateSections`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:25bed94e9c5986537323e2f3a82ba13352fcdd23a4df436bbc914a8493b08938 -->


---
<br>
<br>

## Bugs
---
<!-- id:bugs -->

<!-- /id:bugs -->
<!-- odm:excluded-functions:W1sidXBkYXRlQ29tcG9uZW50VGVtcGxhdGUiLCIjIHVwZGF0ZUNvbXBvbmVudFRlbXBsYXRlXG4tLS1cbjwhLS0gaWQ6ZnVuY3Rpb25EZXNjcmlwdGlvbiAtLT5cblJlcGxhY2VzIGEgZG9jdW1lbnQncyB0ZW1wbGF0ZSBib2R5IHdoaWxlIHByZXNlcnZpbmcgbWFya2VkIGNvbnRlbnQuXG48IS0tIC9pZDpmdW5jdGlvbkRlc2NyaXB0aW9uIC0tPlxuIyMgQXJndW1lbnRzXG4tLS1cbjwhLS0gaWQ6ZXh0ZW5kcyAtLT5cblxuPCEtLSAvaWQ6ZXh0ZW5kcyAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZSAtLT5cbjx0YWJsZT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFkZXIgLS0-XG48dHI-XG48IS0tIGlkOnByb3BzVGFibGUuaGVhZGVyLm5hbWUgLS0-XG48dGggc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPk5hbWU8L3RoPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIubmFtZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFkZXIudHlwZSAtLT5cbjx0aCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj5UeXBlPC90aD5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhZGVyLnR5cGUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuaGVhZGVyLnJlcXVpcmVkIC0tPlxuPHRoIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPlJlcXVpcmVkPC90aD5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhZGVyLnJlcXVpcmVkIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWRlci5kZWZhdWx0IC0tPlxuPHRoIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPkRlZmF1bHQ8L3RoPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIuZGVmYXVsdCAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFkZXIuZGVzY3JpcHRpb24gLS0-XG48dGggc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPkRlc2NyaXB0aW9uPC90aD5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhZGVyLmRlc2NyaXB0aW9uIC0tPlxuPC90cj5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhZGVyIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLm1hcmtkb3duIC0tPlxuPHRyPlxuPCEtLSBpZDpwcm9wc1RhYmxlLm1hcmtkb3duLm5hbWUgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPjxjb2RlPm1hcmtkb3duPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLm1hcmtkb3duLm5hbWUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUubWFya2Rvd24udHlwZSAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj48Y29kZT5zdHJpbmc8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUubWFya2Rvd24udHlwZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5tYXJrZG93bi5yZXEgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-dHJ1ZTwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5tYXJrZG93bi5yZXEgLS0-XG48IS0tIGlkOnByb3BzVGFibGUubWFya2Rvd24uZGVmYXVsdCAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj48Y29kZT4tPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLm1hcmtkb3duLmRlZmF1bHQgLS0-XG48IS0tIGlkOnByb3BzVGFibGUubWFya2Rvd24uZGVzY2lwdGlvbiAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-VGhlIGV4aXN0aW5nIE1hcmtkb3duIGRvY3VtZW50LjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLm1hcmtkb3duLmRlc2NpcHRpb24gLS0-XG48L3RyPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5tYXJrZG93biAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5ib2R5TWFya2VyIC0tPlxuPHRyPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmJvZHlNYXJrZXIubmFtZSAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-PGNvZGU-Ym9keU1hcmtlcjwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5ib2R5TWFya2VyLm5hbWUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuYm9keU1hcmtlci50eXBlIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPnN0cmluZzwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5ib2R5TWFya2VyLnR5cGUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuYm9keU1hcmtlci5yZXEgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-dHJ1ZTwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5ib2R5TWFya2VyLnJlcSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5ib2R5TWFya2VyLmRlZmF1bHQgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-LTwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5ib2R5TWFya2VyLmRlZmF1bHQgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuYm9keU1hcmtlci5kZXNjaXB0aW9uIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTtcIj5UaGUgbWFya2VyIHNlcGFyYXRpbmcgdGhlIGhlYWRlciBhbmQgYm9keS48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5ib2R5TWFya2VyLmRlc2NpcHRpb24gLS0-XG48L3RyPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5ib2R5TWFya2VyIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmNvbXBvbmVudFR5cGUgLS0-XG48dHI-XG48IS0tIGlkOnByb3BzVGFibGUuY29tcG9uZW50VHlwZS5uYW1lIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTtcIj48Y29kZT5jb21wb25lbnRUeXBlPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmNvbXBvbmVudFR5cGUubmFtZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5jb21wb25lbnRUeXBlLnR5cGUgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-c3RyaW5nPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmNvbXBvbmVudFR5cGUudHlwZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5jb21wb25lbnRUeXBlLnJlcSAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj48Y29kZT50cnVlPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmNvbXBvbmVudFR5cGUucmVxIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmNvbXBvbmVudFR5cGUuZGVmYXVsdCAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj48Y29kZT4tPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmNvbXBvbmVudFR5cGUuZGVmYXVsdCAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5jb21wb25lbnRUeXBlLmRlc2NpcHRpb24gLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPlRoZSBjb21wb25lbnQga2luZCB0byByZWNvcmQuPC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUuY29tcG9uZW50VHlwZS5kZXNjaXB0aW9uIC0tPlxuPC90cj5cbjwhLS0gL2lkOnByb3BzVGFibGUuY29tcG9uZW50VHlwZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS50ZW1wbGF0ZSAtLT5cbjx0cj5cbjwhLS0gaWQ6cHJvcHNUYWJsZS50ZW1wbGF0ZS5uYW1lIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTtcIj48Y29kZT50ZW1wbGF0ZTwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS50ZW1wbGF0ZS5uYW1lIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLnRlbXBsYXRlLnR5cGUgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-c3RyaW5nPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLnRlbXBsYXRlLnR5cGUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUudGVtcGxhdGUucmVxIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPnRydWU8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUudGVtcGxhdGUucmVxIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLnRlbXBsYXRlLmRlZmF1bHQgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-LTwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS50ZW1wbGF0ZS5kZWZhdWx0IC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLnRlbXBsYXRlLmRlc2NpcHRpb24gLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPlRoZSByZXBsYWNlbWVudCB0ZW1wbGF0ZSBib2R5LjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLnRlbXBsYXRlLmRlc2NpcHRpb24gLS0-XG48L3RyPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS50ZW1wbGF0ZSAtLT5cbjwvdGFibGU-XG48IS0tIC9pZDpwcm9wc1RhYmxlIC0tPlxuXG48IS0tIGlkOnJldHVybnMgLS0-XG4jIyMgUmV0dXJuczogc3RyaW5nXG48IS0tIC9pZDpyZXR1cm5zIC0tPlxuPCEtLSBpZDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzIC0tPlxuVGhlIHVwZGF0ZWQgTWFya2Rvd24gZG9jdW1lbnQuXG48IS0tIC9pZDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzIC0tPlxuPCEtLSBvZG06ZnVuY3Rpb24tZGV0YWlsLWhhc2g6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsczo4ZTVlYmE3NjllN2JjNmYxOWY4MzEyYTBmOTI0NzU3NjhiNDc5YjA1NjA0ZDM3MjUzM2JhZGY3NzgwZGMwODVhIC0tPlxuXG48IS0tIGlkOmV4YW1wbGUgLS0-XG4jIyMgVXNhZ2UgZXhhbXBsZVxuXG5gYGB0c1xuLy8gUmVwbGFjZSBhcmd1bWVudCBwbGFjZWhvbGRlcnMgd2l0aCB2YWx1ZXMgZnJvbSB5b3VyIGFwcGxpY2F0aW9uLlxuLy8gbWFya2Rvd246IHN0cmluZyAocmVxdWlyZWQpIC0gVGhlIGV4aXN0aW5nIE1hcmtkb3duIGRvY3VtZW50LlxuLy8gYm9keU1hcmtlcjogc3RyaW5nIChyZXF1aXJlZCkgLSBUaGUgbWFya2VyIHNlcGFyYXRpbmcgdGhlIGhlYWRlciBhbmQgYm9keS5cbi8vIGNvbXBvbmVudFR5cGU6IHN0cmluZyAocmVxdWlyZWQpIC0gVGhlIGNvbXBvbmVudCBraW5kIHRvIHJlY29yZC5cbi8vIHRlbXBsYXRlOiBzdHJpbmcgKHJlcXVpcmVkKSAtIFRoZSByZXBsYWNlbWVudCB0ZW1wbGF0ZSBib2R5LlxuY29uc3QgcmVzdWx0ID0gdXBkYXRlQ29tcG9uZW50VGVtcGxhdGUobWFya2Rvd24sIGJvZHlNYXJrZXIsIGNvbXBvbmVudFR5cGUsIHRlbXBsYXRlKTtcbi8vIHJlc3VsdDogc3RyaW5nXG5gYGBcbjwhLS0gL2lkOmV4YW1wbGUgLS0-XG48IS0tIG9kbTpleGFtcGxlLWhhc2g6ZWE2ZTQ2MjhmY2QxYjIxMDBiMWViOWQ2NWRhOGYxN2E5OGQ0Yjc5YTZmZDgzNmFkMWM1MjcyODExNDhmNWJhMiAtLT5cblxuIyMjIFNpZGUgZWZmZWN0c1xuXG48IS0tIGlkOmZ1bmN0aW9uLXNpZGVFZmZlY3RzIC0tPlxuTmVlZHMgcmV2aWV3LiBPYnNlcnZlZCBjYWxsczogYG1hcmtkb3duLmluZGV4T2ZgLCBgbWFya2Rvd24uc2xpY2VgLCBgdHlwZU1hcmtlci50ZXN0YCwgYGhlYWRlci5yZXBsYWNlYCwgYGhlYWRlci50cmltRW5kYCwgYG1lcmdlVGVtcGxhdGVTZWN0aW9uc2AuXG48IS0tIC9pZDpmdW5jdGlvbi1zaWRlRWZmZWN0cyAtLT5cbjwhLS0gb2RtOmZ1bmN0aW9uLWRldGFpbC1oYXNoOmZ1bmN0aW9uLXNpZGVFZmZlY3RzOjJkMmZkZWExMmYxNDcwNDBjMTZiMjBjY2QzMmRiZGVkZmQ5MTEyOTE0Yjg5NGRjMmVhNWFiMDI5NTM3MTBkMGYgLS0-XG5cbiMjIyBGYWlsdXJlIGJlaGF2aW9yXG5cbjwhLS0gaWQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yIC0tPlxuTmVlZHMgcmV2aWV3LiBPYnNlcnZlZCB0aHJvdyBtZXNzYWdlczogYFRoZSBNYXJrZG93biBkb2N1bWVudCBoYXMgbm8gZG9jdW1lbnRhdGlvbiBib2R5IG1hcmtlci5gLlxuPCEtLSAvaWQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yIC0tPlxuPCEtLSBvZG06ZnVuY3Rpb24tZGV0YWlsLWhhc2g6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yOjg5YTVlOGM0N2RjYjM2MjA2MDI0NzM2MWZlODNlMmQyNDZmNTFlNmE1MDNmNjQ4YTQ1ODZjODY5NjNkNDE2ZjUgLS0-XG5cbiMjIyBFbnZpcm9ubWVudFxuXG48IS0tIGlkOmZ1bmN0aW9uLWVudmlyb25tZW50IC0tPlxuTmVlZHMgcmV2aWV3LlxuPCEtLSAvaWQ6ZnVuY3Rpb24tZW52aXJvbm1lbnQgLS0-XG48IS0tIG9kbTpmdW5jdGlvbi1kZXRhaWwtaGFzaDpmdW5jdGlvbi1lbnZpcm9ubWVudDpjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIC0tPlxuXG5cbi0tLVxuPGJyPlxuPGJyPlxuXG4iXV0 -->
<!-- component-type:generic -->

<!-- odm:generated-baseline:eyJbXCJtZXJnZVRlbXBsYXRlU2VjdGlvbnNcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiI2ZWNlZTVlYTFhMGJmYjJjYmEwMTUwYjQzMjdjNWQ1ODRiNjVkZmQxMzhmZmMzMDMxYWVjYzQ4NTYzMWM0NmFhIiwic2VsZWN0ZWQiOiI2ZWNlZTVlYTFhMGJmYjJjYmEwMTUwYjQzMjdjNWQ1ODRiNjVkZmQxMzhmZmMzMDMxYWVjYzQ4NTYzMWM0NmFhIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWVyZ2VUZW1wbGF0ZVNlY3Rpb25zXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6Ijk5Mjk4OWIyZjdiYmNhODg0NjYxMzc0NjA2MzkwOGUyODY1Njg5NmEwMzUzYjFmOWYzZTIxYWVhNTI5NGNlN2EiLCJzZWxlY3RlZCI6Ijk5Mjk4OWIyZjdiYmNhODg0NjYxMzc0NjA2MzkwOGUyODY1Njg5NmEwMzUzYjFmOWYzZTIxYWVhNTI5NGNlN2EiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtZXJnZVRlbXBsYXRlU2VjdGlvbnNcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtZXJnZVRlbXBsYXRlU2VjdGlvbnNcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1lcmdlVGVtcGxhdGVTZWN0aW9uc1wiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1lcmdlVGVtcGxhdGVTZWN0aW9uc1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI5YWI5MTIxNjhkZjRkNzY5YWZlYTQwZWFlMmFhMDY4ZTMzZTE2ZmQwOTZmMzFjYzk3NjJiMjJhNmRjM2ZmYTc4Iiwic2VsZWN0ZWQiOiI5YWI5MTIxNjhkZjRkNzY5YWZlYTQwZWFlMmFhMDY4ZTMzZTE2ZmQwOTZmMzFjYzk3NjJiMjJhNmRjM2ZmYTc4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWVyZ2VUZW1wbGF0ZVNlY3Rpb25zXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWVyZ2VUZW1wbGF0ZVNlY3Rpb25zXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjU2ZjUzNjNkYzhiZTQyYWI5NDE4Y2FlMDcxNDQyZWI2N2MxMDQ5OTQxYzI0ZmMzM2MzNGFmYmIyMzVjOWFmMDMiLCJzZWxlY3RlZCI6IjU2ZjUzNjNkYzhiZTQyYWI5NDE4Y2FlMDcxNDQyZWI2N2MxMDQ5OTQxYzI0ZmMzM2MzNGFmYmIyMzVjOWFmMDMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtZXJnZVRlbXBsYXRlU2VjdGlvbnNcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtZXJnZVRlbXBsYXRlU2VjdGlvbnNcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiMTMwNDExZTYwM2YyZDk5ODMyYWE3NzhkZmYzOGI4YjE2ZGY1NTUyYjk4NmQyYmM3Njg1YzM3NjdiZDE0ZDE2OCIsInNlbGVjdGVkIjoiMTMwNDExZTYwM2YyZDk5ODMyYWE3NzhkZmYzOGI4YjE2ZGY1NTUyYjk4NmQyYmM3Njg1YzM3NjdiZDE0ZDE2OCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1lcmdlVGVtcGxhdGVTZWN0aW9uc1wiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1lcmdlVGVtcGxhdGVTZWN0aW9uc1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIyNjU5ZWM0NGY4MzY2YTRjNzIxZGRkN2VjZThkNGU4NjUzYjM3YjY3ZGQ3NmU3MWE4ZTY0MjM5YmE4ZjE1MzIwIiwic2VsZWN0ZWQiOiIyNjU5ZWM0NGY4MzY2YTRjNzIxZGRkN2VjZThkNGU4NjUzYjM3YjY3ZGQ3NmU3MWE4ZTY0MjM5YmE4ZjE1MzIwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWVyZ2VUZW1wbGF0ZVNlY3Rpb25zXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWVyZ2VUZW1wbGF0ZVNlY3Rpb25zXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIyOGQ1MTM5MDViYTViZWRjNDYyY2I0OWM3NTE0ZmI4YWI4OTM5OTQ5MTZjNGRlMDBiMzM0OWUzODQ3YWU3NDczIiwic2VsZWN0ZWQiOiIyOGQ1MTM5MDViYTViZWRjNDYyY2I0OWM3NTE0ZmI4YWI4OTM5OTQ5MTZjNGRlMDBiMzM0OWUzODQ3YWU3NDczIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWVyZ2VUZW1wbGF0ZVNlY3Rpb25zXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1lcmdlVGVtcGxhdGVTZWN0aW9uc1wiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtZXJnZVRlbXBsYXRlU2VjdGlvbnNcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1lcmdlVGVtcGxhdGVTZWN0aW9uc1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjViZWQ5NGU5YzU5ODY1MzczMjNlMmYzYTgyYmExMzM1MmZjZGQyM2E0ZGY0MzZiYmM5MTRhODQ5M2IwODkzOCIsInNlbGVjdGVkIjoiMjViZWQ5NGU5YzU5ODY1MzczMjNlMmYzYTgyYmExMzM1MmZjZGQyM2E0ZGY0MzZiYmM5MTRhODQ5M2IwODkzOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1lcmdlVGVtcGxhdGVTZWN0aW9uc1wiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6Ijk3ZmEyODJhNDU5NDYwOGZiMGM0OGVjMDc5NzJmMjVlNjRlMDljODFiYWVmZDliZTEwMTI1OWNmMDA0MTdjNmYiLCJzZWxlY3RlZCI6Ijk3ZmEyODJhNDU5NDYwOGZiMGM0OGVjMDc5NzJmMjVlNjRlMDljODFiYWVmZDliZTEwMTI1OWNmMDA0MTdjNmYiLCJjb25maXJtZWQiOnRydWV9fQ -->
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
