---
fileName: "[markdownMasking.ts](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/fileSync/markdown/markdownMasking.ts)"
componentType: generic
Status: alpha
Platforms: Both
lastReviewed: 2026-12-13
reviewedBy: ""
Author:
  - deadman
whereUsed:
  - "[obsidianLinkRepair](src/commands/obsidianLinkRepair.md)"
  - "[crud](src/fileSync/markdown/crud.md)"
  - "[documentationLinkParsing](src/fileSync/markdown/documentationLinkParsing.md)"
  - "[healthIssueRanges](src/fileSync/markdown/healthIssueRanges.md)"
  - "[jsDocBugs](src/fileSync/markdown/jsDocBugs.md)"
  - "[obsidianLinks](src/fileSync/markdown/obsidianLinks.md)"
  - "[sharedTemplate](src/fileSync/markdown/sharedTemplate.md)"
  - "[templateBody](src/fileSync/markdown/templateBody.md)"
  - "[templateMerge](src/fileSync/markdown/templateMerge.md)"
---
# mdEvents
---
<!-- id:functionDescription -->
Parses Markdown into micromark events with table and math extensions.
<!-- /id:functionDescription -->
<!-- odm:description-hash:e7c80a86eb1e7c16e36d722605ed6e4f94ba9787cf37b7cf88a766d00c1aa1d6 -->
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
<!-- id:propsTable.md -->
<tr>
<!-- id:propsTable.md.name -->
<td style="vertical-align: middle;"><code>md</code></td>
<!-- /id:propsTable.md.name -->
<!-- id:propsTable.md.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.md.type -->
<!-- id:propsTable.md.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.md.req -->
<!-- id:propsTable.md.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.md.default -->
<!-- id:propsTable.md.desciption -->
<td style="vertical-align: middle;">The Markdown content to parse.</td>
<!-- /id:propsTable.md.desciption -->
</tr>
<!-- /id:propsTable.md -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Event[]
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The parsed events.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:7c2c8b8877ec32f988b361eed2999bd285728a1838c5cac94250bad2ef6cb218 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
const result = mdEvents(md);
// result: Event[]
```
<!-- /id:example -->
<!-- odm:example-hash:4013100bbf0b858f9b3e9962d3cee49a6f1737b91a8d39f8e28e5dc8302e1f20 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `postprocess`, `parse({ extensions: [gfmTable(), math()] })
      .document()
      .write`, `parse({ extensions: [gfmTable(), math()] })
      .document`, `parse`, `gfmTable`, `math`, `preprocess`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:fb4945fb7887f20418132aec144df1039b606088951b9dfd39b76fd1445e951a -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `micromark`, `micromark-extension-gfm-table`, `micromark-extension-math`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:c806d6c0adcd3a856521a853f12eb316a05c6cbbd7c78c7bf32ee0d20a9925f3 -->



---
<br>
<br>


# maskMDRanges
---
<!-- id:functionDescription -->
Masks the specified ranges in the Markdown content, optionally preserving column alignment.
<!-- /id:functionDescription -->
<!-- odm:description-hash:595bce3c99512e28c5a1c2c36db8357c83c0e68b22f0678a73dc2f9e3d873935 -->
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
<!-- id:propsTable.md -->
<tr>
<!-- id:propsTable.md.name -->
<td style="vertical-align: middle;"><code>md</code></td>
<!-- /id:propsTable.md.name -->
<!-- id:propsTable.md.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.md.type -->
<!-- id:propsTable.md.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.md.req -->
<!-- id:propsTable.md.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.md.default -->
<!-- id:propsTable.md.desciption -->
<td style="vertical-align: middle;">The Markdown content.</td>
<!-- /id:propsTable.md.desciption -->
</tr>
<!-- /id:propsTable.md -->
<!-- id:propsTable.ranges -->
<tr>
<!-- id:propsTable.ranges.name -->
<td style="vertical-align: middle;"><code>ranges</code></td>
<!-- /id:propsTable.ranges.name -->
<!-- id:propsTable.ranges.type -->
<td style="vertical-align: middle; text-align: center;"><code>readonly (readonly [number, number])[]</code></td>
<!-- /id:propsTable.ranges.type -->
<!-- id:propsTable.ranges.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.ranges.req -->
<!-- id:propsTable.ranges.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.ranges.default -->
<!-- id:propsTable.ranges.desciption -->
<td style="vertical-align: middle;">The character ranges to mask.</td>
<!-- /id:propsTable.ranges.desciption -->
</tr>
<!-- /id:propsTable.ranges -->
<!-- id:propsTable.preserveColumns -->
<tr>
<!-- id:propsTable.preserveColumns.name -->
<td style="vertical-align: middle;"><code>preserveColumns</code></td>
<!-- /id:propsTable.preserveColumns.name -->
<!-- id:propsTable.preserveColumns.type -->
<td style="vertical-align: middle; text-align: center;"><code>boolean</code></td>
<!-- /id:propsTable.preserveColumns.type -->
<!-- id:propsTable.preserveColumns.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.preserveColumns.req -->
<!-- id:propsTable.preserveColumns.default -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.preserveColumns.default -->
<!-- id:propsTable.preserveColumns.desciption -->
<td style="vertical-align: middle;">Whether masked characters should be replaced with spaces to preserve column alignment.</td>
<!-- /id:propsTable.preserveColumns.desciption -->
</tr>
<!-- /id:propsTable.preserveColumns -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: string
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The Markdown with the specified ranges masked.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:ebc5a23445ea0cafa9b9236362a60e272bfb81767cd21a4959cfe279780e2a8c -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
const result = maskMDRanges(md, ranges, preserveColumns);
// result: string
```
<!-- /id:example -->
<!-- odm:example-hash:0ec379ae96ad984f1e8b3e6be5aecac04d19e6fbd5846989b504624d9fa1fa5a -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `ranges.every`, `Math.max`, `parts.push`, `md.slice`, `md
          .slice(next, end)
          .replace`, `md
          .slice`, `parts.join`, `result.slice`, `result.slice(start, end).replace`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:75ea84b23d152592e22befdb6a5b04fff62f74294c072706f280e12304c45d2c -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `micromark`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:2d79827c98a74305df1f4fc608d316d344a5a98b0ed721be4d00b19b92c1e614 -->



---
<br>
<br>


# maskObsidianComments
---
<!-- id:functionDescription -->
Masks Obsidian comments while leaving protected Markdown constructs intact.
<!-- /id:functionDescription -->
<!-- odm:description-hash:69e4f13686d501377b5575bc40f1681777a990633944c1c41010c7ac70f8a75c -->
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
<!-- id:propsTable.md -->
<tr>
<!-- id:propsTable.md.name -->
<td style="vertical-align: middle;"><code>md</code></td>
<!-- /id:propsTable.md.name -->
<!-- id:propsTable.md.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.md.type -->
<!-- id:propsTable.md.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.md.req -->
<!-- id:propsTable.md.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.md.default -->
<!-- id:propsTable.md.desciption -->
<td style="vertical-align: middle;">The Markdown content.</td>
<!-- /id:propsTable.md.desciption -->
</tr>
<!-- /id:propsTable.md -->
<!-- id:propsTable.preserveColumns -->
<tr>
<!-- id:propsTable.preserveColumns.name -->
<td style="vertical-align: middle;"><code>preserveColumns</code></td>
<!-- /id:propsTable.preserveColumns.name -->
<!-- id:propsTable.preserveColumns.type -->
<td style="vertical-align: middle; text-align: center;"><code>boolean</code></td>
<!-- /id:propsTable.preserveColumns.type -->
<!-- id:propsTable.preserveColumns.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.preserveColumns.req -->
<!-- id:propsTable.preserveColumns.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.preserveColumns.default -->
<!-- id:propsTable.preserveColumns.desciption -->
<td style="vertical-align: middle;">Whether masked characters should be replaced with spaces.</td>
<!-- /id:propsTable.preserveColumns.desciption -->
</tr>
<!-- /id:propsTable.preserveColumns -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: string
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The Markdown with comments masked.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:6192bcf587f0dc61cc35e0af1fd27fafee70272581920b387d334afacfeb2620 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
const result = maskObsidianComments(md, preserveColumns);
// result: string
```
<!-- /id:example -->
<!-- odm:example-hash:7eed6d5fdb8efad701b6e0a7e5985e38f2655875def55f94c2929e9b6d6aea1c -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `md.includes`, `mdEvents(md)
    .filter(
      ([event, token]) =>
        event === "enter" &&
        [
          "codeFenced",
          "codeIndented",
          "codeText",
          "mathFlow",
          "mathText",
          "htmlFlow",
          "htmlText",
          "characterEscape",
          "resource",
          "definition",
        ].includes(token.type),
    )
    .map(([, token]) => [token.start.offset, token.end.offset] as const)
    .sort`, `mdEvents(md)
    .filter(
      ([event, token]) =>
        event === "enter" &&
        [
          "codeFenced",
          "codeIndented",
          "codeText",
          "mathFlow",
          "mathText",
          "htmlFlow",
          "htmlText",
          "characterEscape",
          "resource",
          "definition",
        ].includes(token.type),
    )
    .map`, `mdEvents(md)
    .filter`, `mdEvents`, `md.indexOf`, `Math.max`, `md.lastIndexOf`, `/^[ \t]*(?:>[ \t]*)*$/.test`, `md.slice`, `md.slice(start).search`, `ranges.push`, `maskMDRanges`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:0d944037d4ecedc9f2383716a249f4df7917579ef04233ef8fda55baf3750a51 -->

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


# maskMDExamples
---
<!-- id:functionDescription -->
Masks comments and example-like Markdown constructs while preserving offsets.
<!-- /id:functionDescription -->
<!-- odm:description-hash:b323c3d95583abd969f9faa943f19cb8dbe324df767ef39e1a23ba409e4d1186 -->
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
<!-- id:propsTable.md -->
<tr>
<!-- id:propsTable.md.name -->
<td style="vertical-align: middle;"><code>md</code></td>
<!-- /id:propsTable.md.name -->
<!-- id:propsTable.md.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.md.type -->
<!-- id:propsTable.md.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.md.req -->
<!-- id:propsTable.md.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.md.default -->
<!-- id:propsTable.md.desciption -->
<td style="vertical-align: middle;">The Markdown content.</td>
<!-- /id:propsTable.md.desciption -->
</tr>
<!-- /id:propsTable.md -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: string
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The masked Markdown.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:dd51645a5c392c85ada5a0bbbb6de528a7fd8675f434ab2bb0454c9d6ae0f13a -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
const result = maskMDExamples(md);
// result: string
```
<!-- /id:example -->
<!-- odm:example-hash:0aa7df24b9c029f1b2ca325517d077d8b946a19d7a750dbbbe6097ae29657f01 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `maskObsidianComments`, `mdEvents(masked)
    .filter(
      ([event, token]) =>
        event === "enter" &&
        [
          "codeFenced",
          "codeIndented",
          "codeText",
          "mathFlow",
          "mathText",
          "htmlFlow",
          "htmlText",
          "characterEscape",
        ].includes(token.type),
    )
    .map`, `mdEvents(masked)
    .filter`, `mdEvents`, `maskMDRanges`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:e4667ba3cffc53a82630fb3b56c0c338543dee6cd870cf2a8afc603a9bb301bd -->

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

<!-- odm:excluded-functions:W1sibWFya2Rvd25FdmVudHMiLCIjIG1hcmtkb3duRXZlbnRzXG4tLS1cbjwhLS0gaWQ6ZnVuY3Rpb25EZXNjcmlwdGlvbiAtLT5cblBhcnNlcyBNYXJrZG93biBpbnRvIG1pY3JvbWFyayBldmVudHMgd2l0aCB0YWJsZSBhbmQgbWF0aCBleHRlbnNpb25zLlxuPCEtLSAvaWQ6ZnVuY3Rpb25EZXNjcmlwdGlvbiAtLT5cbjwhLS0gb2RtOmRlc2NyaXB0aW9uLWhhc2g6ZTdjODBhODZlYjFlN2MxNmUzNmQ3MjI2MDVlZDZlNGY5NGJhOTc4N2NmMzdiN2NmODhhNzY2ZDAwYzFhYTFkNiAtLT5cbiMjIEFyZ3VtZW50c1xuLS0tXG48IS0tIGlkOmV4dGVuZHMgLS0-XG5cbjwhLS0gL2lkOmV4dGVuZHMgLS0-XG48IS0tIGlkOnByb3BzVGFibGUgLS0-XG48dGFibGU-XG48IS0tIGlkOnByb3BzVGFibGUuaGVhZGVyIC0tPlxuPHRyPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWRlci5uYW1lIC0tPlxuPHRoIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTtcIj5OYW1lPC90aD5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhZGVyLm5hbWUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuaGVhZGVyLnR5cGUgLS0-XG48dGggc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-VHlwZTwvdGg-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmhlYWRlci50eXBlIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWRlci5yZXF1aXJlZCAtLT5cbjx0aCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj5SZXF1aXJlZDwvdGg-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmhlYWRlci5yZXF1aXJlZCAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFkZXIuZGVmYXVsdCAtLT5cbjx0aCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj5EZWZhdWx0PC90aD5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhZGVyLmRlZmF1bHQgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuaGVhZGVyLmRlc2NyaXB0aW9uIC0tPlxuPHRoIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTtcIj5EZXNjcmlwdGlvbjwvdGg-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmhlYWRlci5kZXNjcmlwdGlvbiAtLT5cbjwvdHI-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmhlYWRlciAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5tYXJrZG93biAtLT5cbjx0cj5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5tYXJrZG93bi5uYW1lIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTtcIj48Y29kZT5tYXJrZG93bjwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5tYXJrZG93bi5uYW1lIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLm1hcmtkb3duLnR5cGUgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-c3RyaW5nPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLm1hcmtkb3duLnR5cGUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUubWFya2Rvd24ucmVxIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPnRydWU8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUubWFya2Rvd24ucmVxIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLm1hcmtkb3duLmRlZmF1bHQgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-LTwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5tYXJrZG93bi5kZWZhdWx0IC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLm1hcmtkb3duLmRlc2NpcHRpb24gLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPlRoZSBNYXJrZG93biBjb250ZW50IHRvIHBhcnNlLjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLm1hcmtkb3duLmRlc2NpcHRpb24gLS0-XG48L3RyPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5tYXJrZG93biAtLT5cbjwvdGFibGU-XG48IS0tIC9pZDpwcm9wc1RhYmxlIC0tPlxuXG48IS0tIGlkOnJldHVybnMgLS0-XG4jIyMgUmV0dXJuczogRXZlbnRbXVxuPCEtLSAvaWQ6cmV0dXJucyAtLT5cbjwhLS0gaWQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlscyAtLT5cblRoZSBwYXJzZWQgZXZlbnRzLlxuPCEtLSAvaWQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlscyAtLT5cbjwhLS0gb2RtOmZ1bmN0aW9uLWRldGFpbC1oYXNoOmZ1bmN0aW9uLXJldHVybkRldGFpbHM6N2MyYzhiODg3N2VjMzJmOTg4YjM2MWVlZDI5OTliZDI4NTcyOGExODM4YzVjYWM5NDI1MGJhZDJlZjZjYjIxOCAtLT5cblxuPCEtLSBpZDpleGFtcGxlIC0tPlxuIyMjIFVzYWdlIGV4YW1wbGVcblxuYGBgdHNcbi8vIFJlcGxhY2UgYXJndW1lbnQgcGxhY2Vob2xkZXJzIHdpdGggdmFsdWVzIGZyb20geW91ciBhcHBsaWNhdGlvbi5cbmNvbnN0IHJlc3VsdCA9IG1hcmtkb3duRXZlbnRzKG1hcmtkb3duKTtcbi8vIHJlc3VsdDogRXZlbnRbXVxuYGBgXG48IS0tIC9pZDpleGFtcGxlIC0tPlxuPCEtLSBvZG06ZXhhbXBsZS1oYXNoOjAwOGUzOTY2NjRkMTJiZjllMWZjMTNhNTIxZjA4YmEyMGMyNTI5OGRjMTg2NjJlOGRmZDc4NTNiMGRiNzA0YTYgLS0-XG5cbiMjIyBTaWRlIGVmZmVjdHNcblxuPCEtLSBpZDpmdW5jdGlvbi1zaWRlRWZmZWN0cyAtLT5cbk5lZWRzIHJldmlldy4gT2JzZXJ2ZWQgY2FsbHM6IGBwb3N0cHJvY2Vzc2AsIGBwYXJzZSh7IGV4dGVuc2lvbnM6IFtnZm1UYWJsZSgpLCBtYXRoKCldIH0pXG4gICAgICAuZG9jdW1lbnQoKVxuICAgICAgLndyaXRlYCwgYHBhcnNlKHsgZXh0ZW5zaW9uczogW2dmbVRhYmxlKCksIG1hdGgoKV0gfSlcbiAgICAgIC5kb2N1bWVudGAsIGBwYXJzZWAsIGBnZm1UYWJsZWAsIGBtYXRoYCwgYHByZXByb2Nlc3NgLlxuPCEtLSAvaWQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHMgLS0-XG48IS0tIG9kbTpmdW5jdGlvbi1kZXRhaWwtaGFzaDpmdW5jdGlvbi1zaWRlRWZmZWN0czpmYjQ5NDVmYjc4ODdmMjA0MTgxMzJhZWMxNDRkZjEwMzliNjA2MDg4OTUxYjlkZmQzOWI3NmZkMTQ0NWU5NTFhIC0tPlxuXG4jIyMgRmFpbHVyZSBiZWhhdmlvclxuXG48IS0tIGlkOmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvciAtLT5cbk5lZWRzIHJldmlldy5cbjwhLS0gL2lkOmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvciAtLT5cbjwhLS0gb2RtOmZ1bmN0aW9uLWRldGFpbC1oYXNoOmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvcjpjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIC0tPlxuXG4jIyMgRW52aXJvbm1lbnRcblxuPCEtLSBpZDpmdW5jdGlvbi1lbnZpcm9ubWVudCAtLT5cbk5lZWRzIHJldmlldy4gT2JzZXJ2ZWQgaW1wb3J0czogYG1pY3JvbWFya2AsIGBtaWNyb21hcmstZXh0ZW5zaW9uLWdmbS10YWJsZWAsIGBtaWNyb21hcmstZXh0ZW5zaW9uLW1hdGhgLlxuPCEtLSAvaWQ6ZnVuY3Rpb24tZW52aXJvbm1lbnQgLS0-XG48IS0tIG9kbTpmdW5jdGlvbi1kZXRhaWwtaGFzaDpmdW5jdGlvbi1lbnZpcm9ubWVudDpjODA2ZDZjMGFkY2QzYTg1NjUyMWE4NTNmMTJlYjMxNmEwNWM2Y2JiZDdjNzhjN2JmMzJlZTBkMjBhOTkyNWYzIC0tPlxuXG4jIyMgQnVnc1xuXG5cbi0tLVxuPGJyPlxuPGJyPlxuXG5cbiJdLFsibWFza01hcmtkb3duUmFuZ2VzIiwiIyBtYXNrTWFya2Rvd25SYW5nZXNcbi0tLVxuPCEtLSBpZDpmdW5jdGlvbkRlc2NyaXB0aW9uIC0tPlxuTWFza3MgdGhlIHNwZWNpZmllZCByYW5nZXMgaW4gdGhlIE1hcmtkb3duIGNvbnRlbnQsIG9wdGlvbmFsbHkgcHJlc2VydmluZyBjb2x1bW4gYWxpZ25tZW50LlxuPCEtLSAvaWQ6ZnVuY3Rpb25EZXNjcmlwdGlvbiAtLT5cbjwhLS0gb2RtOmRlc2NyaXB0aW9uLWhhc2g6NTk1YmNlM2M5OTUxMmUyOGM1YTFjMmMzNmRiODM1N2M4M2MwZTY4YjIyZjA2NzhhNzNkYzJmOWUzZDg3MzkzNSAtLT5cbiMjIEFyZ3VtZW50c1xuLS0tXG48IS0tIGlkOmV4dGVuZHMgLS0-XG5cbjwhLS0gL2lkOmV4dGVuZHMgLS0-XG48IS0tIGlkOnByb3BzVGFibGUgLS0-XG48dGFibGU-XG48IS0tIGlkOnByb3BzVGFibGUuaGVhZGVyIC0tPlxuPHRyPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWRlci5uYW1lIC0tPlxuPHRoIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTtcIj5OYW1lPC90aD5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhZGVyLm5hbWUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuaGVhZGVyLnR5cGUgLS0-XG48dGggc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-VHlwZTwvdGg-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmhlYWRlci50eXBlIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWRlci5yZXF1aXJlZCAtLT5cbjx0aCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj5SZXF1aXJlZDwvdGg-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmhlYWRlci5yZXF1aXJlZCAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFkZXIuZGVmYXVsdCAtLT5cbjx0aCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj5EZWZhdWx0PC90aD5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhZGVyLmRlZmF1bHQgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuaGVhZGVyLmRlc2NyaXB0aW9uIC0tPlxuPHRoIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTtcIj5EZXNjcmlwdGlvbjwvdGg-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmhlYWRlci5kZXNjcmlwdGlvbiAtLT5cbjwvdHI-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmhlYWRlciAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5tYXJrZG93biAtLT5cbjx0cj5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5tYXJrZG93bi5uYW1lIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTtcIj48Y29kZT5tYXJrZG93bjwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5tYXJrZG93bi5uYW1lIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLm1hcmtkb3duLnR5cGUgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-c3RyaW5nPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLm1hcmtkb3duLnR5cGUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUubWFya2Rvd24ucmVxIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPnRydWU8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUubWFya2Rvd24ucmVxIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLm1hcmtkb3duLmRlZmF1bHQgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-LTwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5tYXJrZG93bi5kZWZhdWx0IC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLm1hcmtkb3duLmRlc2NpcHRpb24gLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPlRoZSBNYXJrZG93biBjb250ZW50LjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLm1hcmtkb3duLmRlc2NpcHRpb24gLS0-XG48L3RyPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5tYXJrZG93biAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5yYW5nZXMgLS0-XG48dHI-XG48IS0tIGlkOnByb3BzVGFibGUucmFuZ2VzLm5hbWUgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPjxjb2RlPnJhbmdlczwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5yYW5nZXMubmFtZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5yYW5nZXMudHlwZSAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj48Y29kZT5yZWFkb25seSAocmVhZG9ubHkgW251bWJlciwgbnVtYmVyXSlbXTwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5yYW5nZXMudHlwZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5yYW5nZXMucmVxIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPnRydWU8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUucmFuZ2VzLnJlcSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5yYW5nZXMuZGVmYXVsdCAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj48Y29kZT4tPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLnJhbmdlcy5kZWZhdWx0IC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLnJhbmdlcy5kZXNjaXB0aW9uIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTtcIj5UaGUgY2hhcmFjdGVyIHJhbmdlcyB0byBtYXNrLjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLnJhbmdlcy5kZXNjaXB0aW9uIC0tPlxuPC90cj5cbjwhLS0gL2lkOnByb3BzVGFibGUucmFuZ2VzIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLnByZXNlcnZlQ29sdW1ucyAtLT5cbjx0cj5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5wcmVzZXJ2ZUNvbHVtbnMubmFtZSAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-PGNvZGU-cHJlc2VydmVDb2x1bW5zPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLnByZXNlcnZlQ29sdW1ucy5uYW1lIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLnByZXNlcnZlQ29sdW1ucy50eXBlIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPmJvb2xlYW48L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUucHJlc2VydmVDb2x1bW5zLnR5cGUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUucHJlc2VydmVDb2x1bW5zLnJlcSAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj48Y29kZT5mYWxzZTwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5wcmVzZXJ2ZUNvbHVtbnMucmVxIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLnByZXNlcnZlQ29sdW1ucy5kZWZhdWx0IC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPnRydWU8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUucHJlc2VydmVDb2x1bW5zLmRlZmF1bHQgLS0-XG48IS0tIGlkOnByb3BzVGFibGUucHJlc2VydmVDb2x1bW5zLmRlc2NpcHRpb24gLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPldoZXRoZXIgbWFza2VkIGNoYXJhY3RlcnMgc2hvdWxkIGJlIHJlcGxhY2VkIHdpdGggc3BhY2VzIHRvIHByZXNlcnZlIGNvbHVtbiBhbGlnbm1lbnQuPC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUucHJlc2VydmVDb2x1bW5zLmRlc2NpcHRpb24gLS0-XG48L3RyPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5wcmVzZXJ2ZUNvbHVtbnMgLS0-XG48L3RhYmxlPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZSAtLT5cblxuPCEtLSBpZDpyZXR1cm5zIC0tPlxuIyMjIFJldHVybnM6IHN0cmluZ1xuPCEtLSAvaWQ6cmV0dXJucyAtLT5cbjwhLS0gaWQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlscyAtLT5cblRoZSBNYXJrZG93biB3aXRoIHRoZSBzcGVjaWZpZWQgcmFuZ2VzIG1hc2tlZC5cbjwhLS0gL2lkOmZ1bmN0aW9uLXJldHVybkRldGFpbHMgLS0-XG48IS0tIG9kbTpmdW5jdGlvbi1kZXRhaWwtaGFzaDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzOmViYzVhMjM0NDVlYTBjYWZhOWI5MjM2MzYyYTYwZTI3MmJmYjgxNzY3Y2QyMWE0OTU5Y2ZlMjc5NzgwZTJhOGMgLS0-XG5cbjwhLS0gaWQ6ZXhhbXBsZSAtLT5cbiMjIyBVc2FnZSBleGFtcGxlXG5cbmBgYHRzXG4vLyBSZXBsYWNlIGFyZ3VtZW50IHBsYWNlaG9sZGVycyB3aXRoIHZhbHVlcyBmcm9tIHlvdXIgYXBwbGljYXRpb24uXG5jb25zdCByZXN1bHQgPSBtYXNrTWFya2Rvd25SYW5nZXMobWFya2Rvd24sIHJhbmdlcywgcHJlc2VydmVDb2x1bW5zKTtcbi8vIHJlc3VsdDogc3RyaW5nXG5gYGBcbjwhLS0gL2lkOmV4YW1wbGUgLS0-XG48IS0tIG9kbTpleGFtcGxlLWhhc2g6MzRkNmJhYWMyNGQ2YmY3NTNmMzE3NGI5NjllOTVkZTdkY2ZiMGY2NzQ3MWUzOTk4ZjM1ZmVjNGU4YzE4YWVjMSAtLT5cblxuIyMjIFNpZGUgZWZmZWN0c1xuXG48IS0tIGlkOmZ1bmN0aW9uLXNpZGVFZmZlY3RzIC0tPlxuTmVlZHMgcmV2aWV3LiBPYnNlcnZlZCBjYWxsczogYHJhbmdlcy5ldmVyeWAsIGBNYXRoLm1heGAsIGBwYXJ0cy5wdXNoYCwgYG1hcmtkb3duLnNsaWNlYCwgYG1hcmtkb3duXG4gICAgICAgICAgLnNsaWNlKG5leHQsIGVuZClcbiAgICAgICAgICAucmVwbGFjZWAsIGBtYXJrZG93blxuICAgICAgICAgIC5zbGljZWAsIGBwYXJ0cy5qb2luYCwgYHJlc3VsdC5zbGljZWAsIGByZXN1bHQuc2xpY2Uoc3RhcnQsIGVuZCkucmVwbGFjZWAuXG48IS0tIC9pZDpmdW5jdGlvbi1zaWRlRWZmZWN0cyAtLT5cbjwhLS0gb2RtOmZ1bmN0aW9uLWRldGFpbC1oYXNoOmZ1bmN0aW9uLXNpZGVFZmZlY3RzOjhlOTJhNzdhYzdmNWMwNjBmODhmYTM2M2E0YzNhNzY2NTMxNGVlMzU1ZDdlZjYyMWYxMjE2OTIyYTFmOTU3MWYgLS0-XG5cbiMjIyBGYWlsdXJlIGJlaGF2aW9yXG5cbjwhLS0gaWQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yIC0tPlxuTmVlZHMgcmV2aWV3LlxuPCEtLSAvaWQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yIC0tPlxuPCEtLSBvZG06ZnVuY3Rpb24tZGV0YWlsLWhhc2g6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yOmMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIgLS0-XG5cbiMjIyBFbnZpcm9ubWVudFxuXG48IS0tIGlkOmZ1bmN0aW9uLWVudmlyb25tZW50IC0tPlxuTmVlZHMgcmV2aWV3LiBPYnNlcnZlZCBpbXBvcnRzOiBgbWljcm9tYXJrYC5cbjwhLS0gL2lkOmZ1bmN0aW9uLWVudmlyb25tZW50IC0tPlxuPCEtLSBvZG06ZnVuY3Rpb24tZGV0YWlsLWhhc2g6ZnVuY3Rpb24tZW52aXJvbm1lbnQ6MmQ3OTgyN2M5OGE3NDMwNWRmMWY0ZmM2MDhkMzE2ZDM0NGE1YTk4YjBlZDcyMWJlNGQwMGIxOWI5MmMxZTYxNCAtLT5cblxuIyMjIEJ1Z3NcblxuXG4tLS1cbjxicj5cbjxicj5cblxuXG4iXSxbIm1hc2tNYXJrZG93bkV4YW1wbGVzIiwiIyBtYXNrTWFya2Rvd25FeGFtcGxlc1xuLS0tXG48IS0tIGlkOmZ1bmN0aW9uRGVzY3JpcHRpb24gLS0-XG5NYXNrcyBjb21tZW50cyBhbmQgZXhhbXBsZS1saWtlIE1hcmtkb3duIGNvbnN0cnVjdHMgd2hpbGUgcHJlc2VydmluZyBvZmZzZXRzLlxuPCEtLSAvaWQ6ZnVuY3Rpb25EZXNjcmlwdGlvbiAtLT5cbjwhLS0gb2RtOmRlc2NyaXB0aW9uLWhhc2g6YjMyM2MzZDk1NTgzYWJkOTY5ZjlmYWE5NDNmMTljYjhkYmUzMjRkZjc2N2VmMzllMWEyM2JhNDA5ZTRkMTE4NiAtLT5cbiMjIEFyZ3VtZW50c1xuLS0tXG48IS0tIGlkOmV4dGVuZHMgLS0-XG5cbjwhLS0gL2lkOmV4dGVuZHMgLS0-XG48IS0tIGlkOnByb3BzVGFibGUgLS0-XG48dGFibGU-XG48IS0tIGlkOnByb3BzVGFibGUuaGVhZGVyIC0tPlxuPHRyPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWRlci5uYW1lIC0tPlxuPHRoIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTtcIj5OYW1lPC90aD5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhZGVyLm5hbWUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuaGVhZGVyLnR5cGUgLS0-XG48dGggc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-VHlwZTwvdGg-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmhlYWRlci50eXBlIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWRlci5yZXF1aXJlZCAtLT5cbjx0aCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj5SZXF1aXJlZDwvdGg-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmhlYWRlci5yZXF1aXJlZCAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFkZXIuZGVmYXVsdCAtLT5cbjx0aCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj5EZWZhdWx0PC90aD5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhZGVyLmRlZmF1bHQgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuaGVhZGVyLmRlc2NyaXB0aW9uIC0tPlxuPHRoIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTtcIj5EZXNjcmlwdGlvbjwvdGg-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmhlYWRlci5kZXNjcmlwdGlvbiAtLT5cbjwvdHI-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmhlYWRlciAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5tYXJrZG93biAtLT5cbjx0cj5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5tYXJrZG93bi5uYW1lIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTtcIj48Y29kZT5tYXJrZG93bjwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5tYXJrZG93bi5uYW1lIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLm1hcmtkb3duLnR5cGUgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-c3RyaW5nPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLm1hcmtkb3duLnR5cGUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUubWFya2Rvd24ucmVxIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPnRydWU8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUubWFya2Rvd24ucmVxIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLm1hcmtkb3duLmRlZmF1bHQgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-LTwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5tYXJrZG93bi5kZWZhdWx0IC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLm1hcmtkb3duLmRlc2NpcHRpb24gLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPlRoZSBNYXJrZG93biBjb250ZW50LjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLm1hcmtkb3duLmRlc2NpcHRpb24gLS0-XG48L3RyPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5tYXJrZG93biAtLT5cbjwvdGFibGU-XG48IS0tIC9pZDpwcm9wc1RhYmxlIC0tPlxuXG48IS0tIGlkOnJldHVybnMgLS0-XG4jIyMgUmV0dXJuczogc3RyaW5nXG48IS0tIC9pZDpyZXR1cm5zIC0tPlxuPCEtLSBpZDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzIC0tPlxuVGhlIG1hc2tlZCBNYXJrZG93bi5cbjwhLS0gL2lkOmZ1bmN0aW9uLXJldHVybkRldGFpbHMgLS0-XG48IS0tIG9kbTpmdW5jdGlvbi1kZXRhaWwtaGFzaDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzOmRkNTE2NDVhNWMzOTJjODVhZGE1YTBiYmJiNmRlNTI4YTdmZDg2NzVmNDM0YWIyYmIwNDU0YzlkNmFlMGYxM2EgLS0-XG5cbjwhLS0gaWQ6ZXhhbXBsZSAtLT5cbiMjIyBVc2FnZSBleGFtcGxlXG5cbmBgYHRzXG4vLyBSZXBsYWNlIGFyZ3VtZW50IHBsYWNlaG9sZGVycyB3aXRoIHZhbHVlcyBmcm9tIHlvdXIgYXBwbGljYXRpb24uXG5jb25zdCByZXN1bHQgPSBtYXNrTWFya2Rvd25FeGFtcGxlcyhtYXJrZG93bik7XG4vLyByZXN1bHQ6IHN0cmluZ1xuYGBgXG48IS0tIC9pZDpleGFtcGxlIC0tPlxuPCEtLSBvZG06ZXhhbXBsZS1oYXNoOjVjOGM1MWFiY2Y5OTEwNTVmNTAwOGRlMmViYjFiYzk1ZDE1MGNkNzFiMjI3NDY3MmRjODZhNTQxOWM1YTA3MjUgLS0-XG5cbiMjIyBTaWRlIGVmZmVjdHNcblxuPCEtLSBpZDpmdW5jdGlvbi1zaWRlRWZmZWN0cyAtLT5cbk5lZWRzIHJldmlldy4gT2JzZXJ2ZWQgY2FsbHM6IGBtYXNrT2JzaWRpYW5Db21tZW50c2AsIGBtYXJrZG93bkV2ZW50cyhtYXNrZWQpXG4gICAgLmZpbHRlcihcbiAgICAgIChbZXZlbnQsIHRva2VuXSkgPT5cbiAgICAgICAgZXZlbnQgPT09IFwiZW50ZXJcIiAmJlxuICAgICAgICBbXG4gICAgICAgICAgXCJjb2RlRmVuY2VkXCIsXG4gICAgICAgICAgXCJjb2RlSW5kZW50ZWRcIixcbiAgICAgICAgICBcImNvZGVUZXh0XCIsXG4gICAgICAgICAgXCJtYXRoRmxvd1wiLFxuICAgICAgICAgIFwibWF0aFRleHRcIixcbiAgICAgICAgICBcImh0bWxGbG93XCIsXG4gICAgICAgICAgXCJodG1sVGV4dFwiLFxuICAgICAgICAgIFwiY2hhcmFjdGVyRXNjYXBlXCIsXG4gICAgICAgIF0uaW5jbHVkZXModG9rZW4udHlwZSksXG4gICAgKVxuICAgIC5tYXBgLCBgbWFya2Rvd25FdmVudHMobWFza2VkKVxuICAgIC5maWx0ZXJgLCBgbWFya2Rvd25FdmVudHNgLCBgbWFza01hcmtkb3duUmFuZ2VzYC5cbjwhLS0gL2lkOmZ1bmN0aW9uLXNpZGVFZmZlY3RzIC0tPlxuPCEtLSBvZG06ZnVuY3Rpb24tZGV0YWlsLWhhc2g6ZnVuY3Rpb24tc2lkZUVmZmVjdHM6Y2YyMjFlZjk0YTYzNzFmMjI5NTljM2RiM2I0NWJjNjg2OWUyNjE5YTVhNzdiYmI4MWRjYWM0NTg0YjJhYzdmMiAtLT5cblxuIyMjIEZhaWx1cmUgYmVoYXZpb3JcblxuPCEtLSBpZDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3IgLS0-XG5OZWVkcyByZXZpZXcuXG48IS0tIC9pZDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3IgLS0-XG48IS0tIG9kbTpmdW5jdGlvbi1kZXRhaWwtaGFzaDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3I6YzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiAtLT5cblxuIyMjIEVudmlyb25tZW50XG5cbjwhLS0gaWQ6ZnVuY3Rpb24tZW52aXJvbm1lbnQgLS0-XG5OZWVkcyByZXZpZXcuXG48IS0tIC9pZDpmdW5jdGlvbi1lbnZpcm9ubWVudCAtLT5cbjwhLS0gb2RtOmZ1bmN0aW9uLWRldGFpbC1oYXNoOmZ1bmN0aW9uLWVudmlyb25tZW50OmMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIgLS0-XG5cbiMjIyBCdWdzXG5cblxuLS0tXG48YnI-XG48YnI-XG5cbiJdXQ -->
<!-- component-type:generic -->

<!-- odm:generated-baseline:eyJbXCJtYXJrZG93bkV2ZW50c1wiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjFhY2JkZTc3YjM2NWU5MmZjZjE2ZTkwMWFhM2FkOGU0ZDE2NmU3MjE5NjlhZTExYzI3MmZhYTM0Y2VmZThjNGEiLCJzZWxlY3RlZCI6IjFhY2JkZTc3YjM2NWU5MmZjZjE2ZTkwMWFhM2FkOGU0ZDE2NmU3MjE5NjlhZTExYzI3MmZhYTM0Y2VmZThjNGEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXJrZG93bkV2ZW50c1wiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlN2M4MGE4NmViMWU3YzE2ZTM2ZDcyMjYwNWVkNmU0Zjk0YmE5Nzg3Y2YzN2I3Y2Y4OGE3NjZkMDBjMWFhMWQ2Iiwic2VsZWN0ZWQiOiJlN2M4MGE4NmViMWU3YzE2ZTM2ZDcyMjYwNWVkNmU0Zjk0YmE5Nzg3Y2YzN2I3Y2Y4OGE3NjZkMDBjMWFhMWQ2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWFya2Rvd25FdmVudHNcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXJrZG93bkV2ZW50c1wiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWFya2Rvd25FdmVudHNcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXJrZG93bkV2ZW50c1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI2YzExN2I0ZGU1ZTliZjMzYWQyMjRiNTc0MDk2OGE2NDIwZjg0MTRkYzU1N2I4ZDBhZDljNDkzYjg2Y2E1ZTc4Iiwic2VsZWN0ZWQiOiI2YzExN2I0ZGU1ZTliZjMzYWQyMjRiNTc0MDk2OGE2NDIwZjg0MTRkYzU1N2I4ZDBhZDljNDkzYjg2Y2E1ZTc4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWFya2Rvd25FdmVudHNcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXJrZG93bkV2ZW50c1wiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIxYzc5ZWUyMDI4YmFkZGY1ODNmNmJmMzg2OTJlOTFhYWE0ODYxNTgyZTMwY2RjMDJhODBjN2JhYTBmMGYyYmQ5Iiwic2VsZWN0ZWQiOiIxYzc5ZWUyMDI4YmFkZGY1ODNmNmJmMzg2OTJlOTFhYWE0ODYxNTgyZTMwY2RjMDJhODBjN2JhYTBmMGYyYmQ5IiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWFya2Rvd25FdmVudHNcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXJrZG93bkV2ZW50c1wiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3YzJjOGI4ODc3ZWMzMmY5ODhiMzYxZWVkMjk5OWJkMjg1NzI4YTE4MzhjNWNhYzk0MjUwYmFkMmVmNmNiMjE4Iiwic2VsZWN0ZWQiOiI3YzJjOGI4ODc3ZWMzMmY5ODhiMzYxZWVkMjk5OWJkMjg1NzI4YTE4MzhjNWNhYzk0MjUwYmFkMmVmNmNiMjE4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWFya2Rvd25FdmVudHNcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXJrZG93bkV2ZW50c1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMDhlMzk2NjY0ZDEyYmY5ZTFmYzEzYTUyMWYwOGJhMjBjMjUyOThkYzE4NjYyZThkZmQ3ODUzYjBkYjcwNGE2Iiwic2VsZWN0ZWQiOiIwMDhlMzk2NjY0ZDEyYmY5ZTFmYzEzYTUyMWYwOGJhMjBjMjUyOThkYzE4NjYyZThkZmQ3ODUzYjBkYjcwNGE2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWFya2Rvd25FdmVudHNcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXJrZG93bkV2ZW50c1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiZmI0OTQ1ZmI3ODg3ZjIwNDE4MTMyYWVjMTQ0ZGYxMDM5YjYwNjA4ODk1MWI5ZGZkMzliNzZmZDE0NDVlOTUxYSIsInNlbGVjdGVkIjoiZmI0OTQ1ZmI3ODg3ZjIwNDE4MTMyYWVjMTQ0ZGYxMDM5YjYwNjA4ODk1MWI5ZGZkMzliNzZmZDE0NDVlOTUxYSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hcmtkb3duRXZlbnRzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hcmtkb3duRXZlbnRzXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hcmtkb3duRXZlbnRzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXJrZG93bkV2ZW50c1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYzgwNmQ2YzBhZGNkM2E4NTY1MjFhODUzZjEyZWIzMTZhMDVjNmNiYmQ3Yzc4YzdiZjMyZWUwZDIwYTk5MjVmMyIsInNlbGVjdGVkIjoiYzgwNmQ2YzBhZGNkM2E4NTY1MjFhODUzZjEyZWIzMTZhMDVjNmNiYmQ3Yzc4YzdiZjMyZWUwZDIwYTk5MjVmMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hcmtkb3duRXZlbnRzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsInNlbGVjdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hc2tNYXJrZG93blJhbmdlc1wiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6ImYyYzMzN2I1Yzk5ZTg0ZGE1ZjhkNjg1OGEzM2NmYzQ4OTEyYTI2ZmEyNjE1MDI5YjIwODA0NThmYTU5MDBjY2UiLCJzZWxlY3RlZCI6ImYyYzMzN2I1Yzk5ZTg0ZGE1ZjhkNjg1OGEzM2NmYzQ4OTEyYTI2ZmEyNjE1MDI5YjIwODA0NThmYTU5MDBjY2UiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXNrTWFya2Rvd25SYW5nZXNcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiNTk1YmNlM2M5OTUxMmUyOGM1YTFjMmMzNmRiODM1N2M4M2MwZTY4YjIyZjA2NzhhNzNkYzJmOWUzZDg3MzkzNSIsInNlbGVjdGVkIjoiNTk1YmNlM2M5OTUxMmUyOGM1YTFjMmMzNmRiODM1N2M4M2MwZTY4YjIyZjA2NzhhNzNkYzJmOWUzZDg3MzkzNSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hc2tNYXJrZG93blJhbmdlc1wiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hc2tNYXJrZG93blJhbmdlc1wiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWFza01hcmtkb3duUmFuZ2VzXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWFza01hcmtkb3duUmFuZ2VzXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6IjBmOThkODA1MTRkNDk0YTdhMjU1ODk3M2M0NTMxZTQwMzI5YjVlMWJiMjU0MjI5MzlmOTNmZGQzMTEwZjI3ZWMiLCJzZWxlY3RlZCI6IjBmOThkODA1MTRkNDk0YTdhMjU1ODk3M2M0NTMxZTQwMzI5YjVlMWJiMjU0MjI5MzlmOTNmZGQzMTEwZjI3ZWMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXNrTWFya2Rvd25SYW5nZXNcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXNrTWFya2Rvd25SYW5nZXNcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiNTZmNTM2M2RjOGJlNDJhYjk0MThjYWUwNzE0NDJlYjY3YzEwNDk5NDFjMjRmYzMzYzM0YWZiYjIzNWM5YWYwMyIsInNlbGVjdGVkIjoiNTZmNTM2M2RjOGJlNDJhYjk0MThjYWUwNzE0NDJlYjY3YzEwNDk5NDFjMjRmYzMzYzM0YWZiYjIzNWM5YWYwMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hc2tNYXJrZG93blJhbmdlc1wiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hc2tNYXJrZG93blJhbmdlc1wiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiJlYmM1YTIzNDQ1ZWEwY2FmYTliOTIzNjM2MmE2MGUyNzJiZmI4MTc2N2NkMjFhNDk1OWNmZTI3OTc4MGUyYThjIiwic2VsZWN0ZWQiOiJlYmM1YTIzNDQ1ZWEwY2FmYTliOTIzNjM2MmE2MGUyNzJiZmI4MTc2N2NkMjFhNDk1OWNmZTI3OTc4MGUyYThjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWFza01hcmtkb3duUmFuZ2VzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWFza01hcmtkb3duUmFuZ2VzXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjM0ZDZiYWFjMjRkNmJmNzUzZjMxNzRiOTY5ZTk1ZGU3ZGNmYjBmNjc0NzFlMzk5OGYzNWZlYzRlOGMxOGFlYzEiLCJzZWxlY3RlZCI6IjM0ZDZiYWFjMjRkNmJmNzUzZjMxNzRiOTY5ZTk1ZGU3ZGNmYjBmNjc0NzFlMzk5OGYzNWZlYzRlOGMxOGFlYzEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXNrTWFya2Rvd25SYW5nZXNcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXNrTWFya2Rvd25SYW5nZXNcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjhlOTJhNzdhYzdmNWMwNjBmODhmYTM2M2E0YzNhNzY2NTMxNGVlMzU1ZDdlZjYyMWYxMjE2OTIyYTFmOTU3MWYiLCJzZWxlY3RlZCI6IjhlOTJhNzdhYzdmNWMwNjBmODhmYTM2M2E0YzNhNzY2NTMxNGVlMzU1ZDdlZjYyMWYxMjE2OTIyYTFmOTU3MWYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXNrTWFya2Rvd25SYW5nZXNcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWFza01hcmtkb3duUmFuZ2VzXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hc2tNYXJrZG93blJhbmdlc1wiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWFza01hcmtkb3duUmFuZ2VzXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIyZDc5ODI3Yzk4YTc0MzA1ZGYxZjRmYzYwOGQzMTZkMzQ0YTVhOThiMGVkNzIxYmU0ZDAwYjE5YjkyYzFlNjE0Iiwic2VsZWN0ZWQiOiIyZDc5ODI3Yzk4YTc0MzA1ZGYxZjRmYzYwOGQzMTZkMzQ0YTVhOThiMGVkNzIxYmU0ZDAwYjE5YjkyYzFlNjE0IiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWFza01hcmtkb3duUmFuZ2VzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsInNlbGVjdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hc2tPYnNpZGlhbkNvbW1lbnRzXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiNWZkYzhiZTBmMjc1NWY3YWFhMmMyZDQ3MDk3MGNmZDE0MzMwZjRiMDU3ZGU3YjQ4YjgwMmRlNjk4MzczYTRmNCIsInNlbGVjdGVkIjoiNWZkYzhiZTBmMjc1NWY3YWFhMmMyZDQ3MDk3MGNmZDE0MzMwZjRiMDU3ZGU3YjQ4YjgwMmRlNjk4MzczYTRmNCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hc2tPYnNpZGlhbkNvbW1lbnRzXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjY5ZTRmMTM2ODZkNTAxMzc3YjU1NzViYzQwZjE2ODE3NzdhOTkwNjMzOTQ0YzFjNDEwMTBjN2FjNzBmOGE3NWMiLCJzZWxlY3RlZCI6IjY5ZTRmMTM2ODZkNTAxMzc3YjU1NzViYzQwZjE2ODE3NzdhOTkwNjMzOTQ0YzFjNDEwMTBjN2FjNzBmOGE3NWMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXNrT2JzaWRpYW5Db21tZW50c1wiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hc2tPYnNpZGlhbkNvbW1lbnRzXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXNrT2JzaWRpYW5Db21tZW50c1wiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hc2tPYnNpZGlhbkNvbW1lbnRzXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6ImVmZmNmODg5YzlhMTJlMzA0ODRhMjQzZjRjMDc2MjQxODQwMjYwYmZlYjdlNjcxNzMwOWZmZmE5NjFjZjE0ZDEiLCJzZWxlY3RlZCI6ImVmZmNmODg5YzlhMTJlMzA0ODRhMjQzZjRjMDc2MjQxODQwMjYwYmZlYjdlNjcxNzMwOWZmZmE5NjFjZjE0ZDEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXNrT2JzaWRpYW5Db21tZW50c1wiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hc2tPYnNpZGlhbkNvbW1lbnRzXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjU2ZjUzNjNkYzhiZTQyYWI5NDE4Y2FlMDcxNDQyZWI2N2MxMDQ5OTQxYzI0ZmMzM2MzNGFmYmIyMzVjOWFmMDMiLCJzZWxlY3RlZCI6IjU2ZjUzNjNkYzhiZTQyYWI5NDE4Y2FlMDcxNDQyZWI2N2MxMDQ5OTQxYzI0ZmMzM2MzNGFmYmIyMzVjOWFmMDMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXNrT2JzaWRpYW5Db21tZW50c1wiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hc2tPYnNpZGlhbkNvbW1lbnRzXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6IjYxOTJiY2Y1ODdmMGRjNjFjYzM1ZTBhZjFmZDI3ZmFmZWU3MDI3MjU4MTkyMGIzODdkMzM0YWZhY2ZlYjI2MjAiLCJzZWxlY3RlZCI6IjYxOTJiY2Y1ODdmMGRjNjFjYzM1ZTBhZjFmZDI3ZmFmZWU3MDI3MjU4MTkyMGIzODdkMzM0YWZhY2ZlYjI2MjAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXNrT2JzaWRpYW5Db21tZW50c1wiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hc2tPYnNpZGlhbkNvbW1lbnRzXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjdlZWQ2ZDVmZGI4ZWZhZDcwMWI2ZTBhN2U1OTg1ZTM4ZjI2NTU4NzVkZWY1NWY5NGMyOTI5ZTliNmQ2YWVhMWMiLCJzZWxlY3RlZCI6IjdlZWQ2ZDVmZGI4ZWZhZDcwMWI2ZTBhN2U1OTg1ZTM4ZjI2NTU4NzVkZWY1NWY5NGMyOTI5ZTliNmQ2YWVhMWMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXNrT2JzaWRpYW5Db21tZW50c1wiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hc2tPYnNpZGlhbkNvbW1lbnRzXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwZDk0NDAzN2Q0ZWNlZGM5ZjIzODM3MTZhMjQ5ZjRkZjc5MTc1NzllZjA0MjMzZWY4ZmRhNTViYWYzNzUwYTUxIiwic2VsZWN0ZWQiOiIwZDk0NDAzN2Q0ZWNlZGM5ZjIzODM3MTZhMjQ5ZjRkZjc5MTc1NzllZjA0MjMzZWY4ZmRhNTViYWYzNzUwYTUxIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWFza09ic2lkaWFuQ29tbWVudHNcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWFza09ic2lkaWFuQ29tbWVudHNcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWFza09ic2lkaWFuQ29tbWVudHNcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hc2tPYnNpZGlhbkNvbW1lbnRzXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWFza09ic2lkaWFuQ29tbWVudHNcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4Iiwic2VsZWN0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWFza01hcmtkb3duRXhhbXBsZXNcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiI5ZGU4NTk3NGNkZTRhMTMzNmM1ZmRkMTFhNDY5ODM4ZTE5YTI4MzMyNGNhNTZhZWQ2NDIyZTQ2ZGE0YTA4MDM3Iiwic2VsZWN0ZWQiOiI5ZGU4NTk3NGNkZTRhMTMzNmM1ZmRkMTFhNDY5ODM4ZTE5YTI4MzMyNGNhNTZhZWQ2NDIyZTQ2ZGE0YTA4MDM3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWFza01hcmtkb3duRXhhbXBsZXNcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiYjMyM2MzZDk1NTgzYWJkOTY5ZjlmYWE5NDNmMTljYjhkYmUzMjRkZjc2N2VmMzllMWEyM2JhNDA5ZTRkMTE4NiIsInNlbGVjdGVkIjoiYjMyM2MzZDk1NTgzYWJkOTY5ZjlmYWE5NDNmMTljYjhkYmUzMjRkZjc2N2VmMzllMWEyM2JhNDA5ZTRkMTE4NiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hc2tNYXJrZG93bkV4YW1wbGVzXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWFza01hcmtkb3duRXhhbXBsZXNcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hc2tNYXJrZG93bkV4YW1wbGVzXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWFza01hcmtkb3duRXhhbXBsZXNcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNTVjOWI1ZjE0YjM1OTA0MTU2OGFkZjljZGYxMTg3MTczNDAyOWM3NTFiZWNkMzc1NWRiZWU3MjEzMjBiMzQ4OCIsInNlbGVjdGVkIjoiNTVjOWI1ZjE0YjM1OTA0MTU2OGFkZjljZGYxMTg3MTczNDAyOWM3NTFiZWNkMzc1NWRiZWU3MjEzMjBiMzQ4OCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hc2tNYXJrZG93bkV4YW1wbGVzXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWFza01hcmtkb3duRXhhbXBsZXNcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiNTZmNTM2M2RjOGJlNDJhYjk0MThjYWUwNzE0NDJlYjY3YzEwNDk5NDFjMjRmYzMzYzM0YWZiYjIzNWM5YWYwMyIsInNlbGVjdGVkIjoiNTZmNTM2M2RjOGJlNDJhYjk0MThjYWUwNzE0NDJlYjY3YzEwNDk5NDFjMjRmYzMzYzM0YWZiYjIzNWM5YWYwMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hc2tNYXJrZG93bkV4YW1wbGVzXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWFza01hcmtkb3duRXhhbXBsZXNcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiZGQ1MTY0NWE1YzM5MmM4NWFkYTVhMGJiYmI2ZGU1MjhhN2ZkODY3NWY0MzRhYjJiYjA0NTRjOWQ2YWUwZjEzYSIsInNlbGVjdGVkIjoiZGQ1MTY0NWE1YzM5MmM4NWFkYTVhMGJiYmI2ZGU1MjhhN2ZkODY3NWY0MzRhYjJiYjA0NTRjOWQ2YWUwZjEzYSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hc2tNYXJrZG93bkV4YW1wbGVzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWFza01hcmtkb3duRXhhbXBsZXNcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiNWM4YzUxYWJjZjk5MTA1NWY1MDA4ZGUyZWJiMWJjOTVkMTUwY2Q3MWIyMjc0NjcyZGM4NmE1NDE5YzVhMDcyNSIsInNlbGVjdGVkIjoiNWM4YzUxYWJjZjk5MTA1NWY1MDA4ZGUyZWJiMWJjOTVkMTUwY2Q3MWIyMjc0NjcyZGM4NmE1NDE5YzVhMDcyNSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hc2tNYXJrZG93bkV4YW1wbGVzXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWFza01hcmtkb3duRXhhbXBsZXNcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6ImNmMjIxZWY5NGE2MzcxZjIyOTU5YzNkYjNiNDViYzY4NjllMjYxOWE1YTc3YmJiODFkY2FjNDU4NGIyYWM3ZjIiLCJzZWxlY3RlZCI6ImNmMjIxZWY5NGE2MzcxZjIyOTU5YzNkYjNiNDViYzY4NjllMjYxOWE1YTc3YmJiODFkY2FjNDU4NGIyYWM3ZjIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXNrTWFya2Rvd25FeGFtcGxlc1wiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXNrTWFya2Rvd25FeGFtcGxlc1wiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXNrTWFya2Rvd25FeGFtcGxlc1wiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWFza01hcmtkb3duRXhhbXBsZXNcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXNrTWFya2Rvd25FeGFtcGxlc1wiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjY2NzVmMDlkNDgwYjA4ZGQ3MmZmOTJjZWU3ZTBkMmZmYjMxOGEzODcyZjc2OWY0NTU5ZjUwOTU3MzJmMjQwYjkiLCJzZWxlY3RlZCI6IjY2NzVmMDlkNDgwYjA4ZGQ3MmZmOTJjZWU3ZTBkMmZmYjMxOGEzODcyZjc2OWY0NTU5ZjUwOTU3MzJmMjQwYjkiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtZEV2ZW50c1wiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjQzOGU0OWQ1Y2ExMDljMTBkZDhiYTc4ZDY4MTRlODlmN2NjMTc5MGI0NjhlODEyZGIyMDYzNjEwNmQ5MGY1ZWIiLCJzZWxlY3RlZCI6IjQzOGU0OWQ1Y2ExMDljMTBkZDhiYTc4ZDY4MTRlODlmN2NjMTc5MGI0NjhlODEyZGIyMDYzNjEwNmQ5MGY1ZWIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtZEV2ZW50c1wiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlN2M4MGE4NmViMWU3YzE2ZTM2ZDcyMjYwNWVkNmU0Zjk0YmE5Nzg3Y2YzN2I3Y2Y4OGE3NjZkMDBjMWFhMWQ2Iiwic2VsZWN0ZWQiOiJlN2M4MGE4NmViMWU3YzE2ZTM2ZDcyMjYwNWVkNmU0Zjk0YmE5Nzg3Y2YzN2I3Y2Y4OGE3NjZkMDBjMWFhMWQ2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWRFdmVudHNcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtZEV2ZW50c1wiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWRFdmVudHNcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtZEV2ZW50c1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiJkYmI5NTM0OWJhNGU4MTlkN2ZiZDBmOThhNGI2ODQwMGE3OTczNDY2OWUyYWUzNmM4YjQ3NDJhNDI5MmI1MTk1Iiwic2VsZWN0ZWQiOiJkYmI5NTM0OWJhNGU4MTlkN2ZiZDBmOThhNGI2ODQwMGE3OTczNDY2OWUyYWUzNmM4YjQ3NDJhNDI5MmI1MTk1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWRFdmVudHNcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtZEV2ZW50c1wiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIxYzc5ZWUyMDI4YmFkZGY1ODNmNmJmMzg2OTJlOTFhYWE0ODYxNTgyZTMwY2RjMDJhODBjN2JhYTBmMGYyYmQ5Iiwic2VsZWN0ZWQiOiIxYzc5ZWUyMDI4YmFkZGY1ODNmNmJmMzg2OTJlOTFhYWE0ODYxNTgyZTMwY2RjMDJhODBjN2JhYTBmMGYyYmQ5IiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWRFdmVudHNcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtZEV2ZW50c1wiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3YzJjOGI4ODc3ZWMzMmY5ODhiMzYxZWVkMjk5OWJkMjg1NzI4YTE4MzhjNWNhYzk0MjUwYmFkMmVmNmNiMjE4Iiwic2VsZWN0ZWQiOiI3YzJjOGI4ODc3ZWMzMmY5ODhiMzYxZWVkMjk5OWJkMjg1NzI4YTE4MzhjNWNhYzk0MjUwYmFkMmVmNmNiMjE4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWRFdmVudHNcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtZEV2ZW50c1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiI0MDEzMTAwYmJmMGI4NThmOWIzZTk5NjJkM2NlZTQ5YTZmMTczN2I5MWE4ZDM5ZjhlMjhlNWRjODMwMmUxZjIwIiwic2VsZWN0ZWQiOiI0MDEzMTAwYmJmMGI4NThmOWIzZTk5NjJkM2NlZTQ5YTZmMTczN2I5MWE4ZDM5ZjhlMjhlNWRjODMwMmUxZjIwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWRFdmVudHNcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtZEV2ZW50c1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiZmI0OTQ1ZmI3ODg3ZjIwNDE4MTMyYWVjMTQ0ZGYxMDM5YjYwNjA4ODk1MWI5ZGZkMzliNzZmZDE0NDVlOTUxYSIsInNlbGVjdGVkIjoiZmI0OTQ1ZmI3ODg3ZjIwNDE4MTMyYWVjMTQ0ZGYxMDM5YjYwNjA4ODk1MWI5ZGZkMzliNzZmZDE0NDVlOTUxYSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1kRXZlbnRzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1kRXZlbnRzXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1kRXZlbnRzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtZEV2ZW50c1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYzgwNmQ2YzBhZGNkM2E4NTY1MjFhODUzZjEyZWIzMTZhMDVjNmNiYmQ3Yzc4YzdiZjMyZWUwZDIwYTk5MjVmMyIsInNlbGVjdGVkIjoiYzgwNmQ2YzBhZGNkM2E4NTY1MjFhODUzZjEyZWIzMTZhMDVjNmNiYmQ3Yzc4YzdiZjMyZWUwZDIwYTk5MjVmMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1kRXZlbnRzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsInNlbGVjdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hc2tNRFJhbmdlc1wiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjY2ODJjOTkzODljMjcwZjI3YTY2NTFlMTAwOWRiMjg5YjFlMmQ1YTY5YWIyNWNlMmFhMzBlZGRlMTA2MWI1ZTkiLCJzZWxlY3RlZCI6IjY2ODJjOTkzODljMjcwZjI3YTY2NTFlMTAwOWRiMjg5YjFlMmQ1YTY5YWIyNWNlMmFhMzBlZGRlMTA2MWI1ZTkiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXNrTURSYW5nZXNcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiNTk1YmNlM2M5OTUxMmUyOGM1YTFjMmMzNmRiODM1N2M4M2MwZTY4YjIyZjA2NzhhNzNkYzJmOWUzZDg3MzkzNSIsInNlbGVjdGVkIjoiNTk1YmNlM2M5OTUxMmUyOGM1YTFjMmMzNmRiODM1N2M4M2MwZTY4YjIyZjA2NzhhNzNkYzJmOWUzZDg3MzkzNSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hc2tNRFJhbmdlc1wiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hc2tNRFJhbmdlc1wiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWFza01EUmFuZ2VzXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWFza01EUmFuZ2VzXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc5ZGRjMTgxZWQ2ZDY2MmZhNDNiOTM0ZWJlOTM5NTc1MmQxYmYyZGI4MGM3OWZiMTY0NmMyZDk0ODk5N2VhMTMiLCJzZWxlY3RlZCI6Ijc5ZGRjMTgxZWQ2ZDY2MmZhNDNiOTM0ZWJlOTM5NTc1MmQxYmYyZGI4MGM3OWZiMTY0NmMyZDk0ODk5N2VhMTMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXNrTURSYW5nZXNcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXNrTURSYW5nZXNcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiNTZmNTM2M2RjOGJlNDJhYjk0MThjYWUwNzE0NDJlYjY3YzEwNDk5NDFjMjRmYzMzYzM0YWZiYjIzNWM5YWYwMyIsInNlbGVjdGVkIjoiNTZmNTM2M2RjOGJlNDJhYjk0MThjYWUwNzE0NDJlYjY3YzEwNDk5NDFjMjRmYzMzYzM0YWZiYjIzNWM5YWYwMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hc2tNRFJhbmdlc1wiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hc2tNRFJhbmdlc1wiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiJlYmM1YTIzNDQ1ZWEwY2FmYTliOTIzNjM2MmE2MGUyNzJiZmI4MTc2N2NkMjFhNDk1OWNmZTI3OTc4MGUyYThjIiwic2VsZWN0ZWQiOiJlYmM1YTIzNDQ1ZWEwY2FmYTliOTIzNjM2MmE2MGUyNzJiZmI4MTc2N2NkMjFhNDk1OWNmZTI3OTc4MGUyYThjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWFza01EUmFuZ2VzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWFza01EUmFuZ2VzXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjBlYzM3OWFlOTZhZDk4NGYxZThiM2U2YmU1YWVjYWMwNGQxOWU2ZmJkNTg0Njk4OWI1MDQ2MjRkOWZhMWZhNWEiLCJzZWxlY3RlZCI6IjBlYzM3OWFlOTZhZDk4NGYxZThiM2U2YmU1YWVjYWMwNGQxOWU2ZmJkNTg0Njk4OWI1MDQ2MjRkOWZhMWZhNWEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXNrTURSYW5nZXNcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXNrTURSYW5nZXNcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1ZWE4NGIyM2QxNTI1OTJlMjJiZWZkYjZhNWIwNGZmZjYyZjc0Mjk0YzA3MjcwNmYyODBlMTIzMDRjNDVkMmMiLCJzZWxlY3RlZCI6Ijc1ZWE4NGIyM2QxNTI1OTJlMjJiZWZkYjZhNWIwNGZmZjYyZjc0Mjk0YzA3MjcwNmYyODBlMTIzMDRjNDVkMmMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXNrTURSYW5nZXNcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWFza01EUmFuZ2VzXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hc2tNRFJhbmdlc1wiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWFza01EUmFuZ2VzXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIyZDc5ODI3Yzk4YTc0MzA1ZGYxZjRmYzYwOGQzMTZkMzQ0YTVhOThiMGVkNzIxYmU0ZDAwYjE5YjkyYzFlNjE0Iiwic2VsZWN0ZWQiOiIyZDc5ODI3Yzk4YTc0MzA1ZGYxZjRmYzYwOGQzMTZkMzQ0YTVhOThiMGVkNzIxYmU0ZDAwYjE5YjkyYzFlNjE0IiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWFza01EUmFuZ2VzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsInNlbGVjdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hc2tNREV4YW1wbGVzXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiNWRjNDJmMjhmZTgzNjdmZTI0Y2U2MDY4ZDgyYzg3MTJlZDNmYzQzMzM3MzEzNjc5N2ZlYjliNGQ4M2UzYzU5NSIsInNlbGVjdGVkIjoiNWRjNDJmMjhmZTgzNjdmZTI0Y2U2MDY4ZDgyYzg3MTJlZDNmYzQzMzM3MzEzNjc5N2ZlYjliNGQ4M2UzYzU5NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hc2tNREV4YW1wbGVzXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImIzMjNjM2Q5NTU4M2FiZDk2OWY5ZmFhOTQzZjE5Y2I4ZGJlMzI0ZGY3NjdlZjM5ZTFhMjNiYTQwOWU0ZDExODYiLCJzZWxlY3RlZCI6ImIzMjNjM2Q5NTU4M2FiZDk2OWY5ZmFhOTQzZjE5Y2I4ZGJlMzI0ZGY3NjdlZjM5ZTFhMjNiYTQwOWU0ZDExODYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXNrTURFeGFtcGxlc1wiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hc2tNREV4YW1wbGVzXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXNrTURFeGFtcGxlc1wiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hc2tNREV4YW1wbGVzXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6ImQzYjM4OTJhOTI0MzRhZmI0NDE2ZjI1OTI5ODUxNzc3NjYwMWNkMTIzZmVhMGFiODMwNmM5YzFkMjE5YjRhNDMiLCJzZWxlY3RlZCI6ImQzYjM4OTJhOTI0MzRhZmI0NDE2ZjI1OTI5ODUxNzc3NjYwMWNkMTIzZmVhMGFiODMwNmM5YzFkMjE5YjRhNDMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXNrTURFeGFtcGxlc1wiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hc2tNREV4YW1wbGVzXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjU2ZjUzNjNkYzhiZTQyYWI5NDE4Y2FlMDcxNDQyZWI2N2MxMDQ5OTQxYzI0ZmMzM2MzNGFmYmIyMzVjOWFmMDMiLCJzZWxlY3RlZCI6IjU2ZjUzNjNkYzhiZTQyYWI5NDE4Y2FlMDcxNDQyZWI2N2MxMDQ5OTQxYzI0ZmMzM2MzNGFmYmIyMzVjOWFmMDMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXNrTURFeGFtcGxlc1wiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hc2tNREV4YW1wbGVzXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6ImRkNTE2NDVhNWMzOTJjODVhZGE1YTBiYmJiNmRlNTI4YTdmZDg2NzVmNDM0YWIyYmIwNDU0YzlkNmFlMGYxM2EiLCJzZWxlY3RlZCI6ImRkNTE2NDVhNWMzOTJjODVhZGE1YTBiYmJiNmRlNTI4YTdmZDg2NzVmNDM0YWIyYmIwNDU0YzlkNmFlMGYxM2EiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXNrTURFeGFtcGxlc1wiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hc2tNREV4YW1wbGVzXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjBhYTdkZjI0YjljMDI5ZjFiMmNhMzI1NTE3ZDA3N2Q4Yjk0NmExOWQ3YTc1MGRiYmJlNjA5N2FlMjk2NTdmMDEiLCJzZWxlY3RlZCI6IjBhYTdkZjI0YjljMDI5ZjFiMmNhMzI1NTE3ZDA3N2Q4Yjk0NmExOWQ3YTc1MGRiYmJlNjA5N2FlMjk2NTdmMDEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXNrTURFeGFtcGxlc1wiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hc2tNREV4YW1wbGVzXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJlNDY2N2JhM2NmZmM1M2E4MjYzMGZiM2I1NmMwYzMzODU0M2RlZTZjZDg3MGNmMmE4YWZjNjAzYTliYjMwMWJkIiwic2VsZWN0ZWQiOiJlNDY2N2JhM2NmZmM1M2E4MjYzMGZiM2I1NmMwYzMzODU0M2RlZTZjZDg3MGNmMmE4YWZjNjAzYTliYjMwMWJkIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWFza01ERXhhbXBsZXNcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWFza01ERXhhbXBsZXNcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWFza01ERXhhbXBsZXNcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hc2tNREV4YW1wbGVzXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWFza01ERXhhbXBsZXNcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI2Njc1ZjA5ZDQ4MGIwOGRkNzJmZjkyY2VlN2UwZDJmZmIzMThhMzg3MmY3NjlmNDU1OWY1MDk1NzMyZjI0MGI5Iiwic2VsZWN0ZWQiOiI2Njc1ZjA5ZDQ4MGIwOGRkNzJmZjkyY2VlN2UwZDJmZmIzMThhMzg3MmY3NjlmNDU1OWY1MDk1NzMyZjI0MGI5IiwiY29uZmlybWVkIjp0cnVlfX0 -->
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
