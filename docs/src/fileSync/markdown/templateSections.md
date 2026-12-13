---
fileName: "[templateSections.ts](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/fileSync/markdown/templateSections.ts)"
componentType: generic
Status: alpha
Platforms: Both
lastReviewed: 2026-12-08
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
# markdownEvents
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
<!-- id:propsTable.markdown -->
<tr>
<!-- id:propsTable.markdown.name -->
<td style="vertical-align: middle;"><code>markdown</code></td>
<!-- /id:propsTable.markdown.name -->
<!-- id:propsTable.markdown.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.markdown.type -->
<!-- id:propsTable.markdown.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.markdown.req -->
<!-- id:propsTable.markdown.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.markdown.default -->
<!-- id:propsTable.markdown.desciption -->
<td style="vertical-align: middle;">The Markdown content to parse.</td>
<!-- /id:propsTable.markdown.desciption -->
</tr>
<!-- /id:propsTable.markdown -->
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
const result = markdownEvents(markdown);
// result: Event[]
```
<!-- /id:example -->
<!-- odm:example-hash:008e396664d12bf9e1fc13a521f08ba20c25298dc18662e8dfd7853b0db704a6 -->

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


# maskMarkdownRanges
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
<!-- id:propsTable.markdown -->
<tr>
<!-- id:propsTable.markdown.name -->
<td style="vertical-align: middle;"><code>markdown</code></td>
<!-- /id:propsTable.markdown.name -->
<!-- id:propsTable.markdown.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.markdown.type -->
<!-- id:propsTable.markdown.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.markdown.req -->
<!-- id:propsTable.markdown.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.markdown.default -->
<!-- id:propsTable.markdown.desciption -->
<td style="vertical-align: middle;">The Markdown content.</td>
<!-- /id:propsTable.markdown.desciption -->
</tr>
<!-- /id:propsTable.markdown -->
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
const result = maskMarkdownRanges(markdown, ranges, preserveColumns);
// result: string
```
<!-- /id:example -->
<!-- odm:example-hash:34d6baac24d6bf753f3174b969e95de7dcfb0f67471e3998f35fec4e8c18aec1 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `ranges.every`, `Math.max`, `parts.push`, `markdown.slice`, `markdown
          .slice(next, end)
          .replace`, `markdown
          .slice`, `parts.join`, `result.slice`, `result.slice(start, end).replace`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:8e92a77ac7f5c060f88fa363a4c3a7665314ee355d7ef621f1216922a1f9571f -->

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
<!-- id:propsTable.markdown -->
<tr>
<!-- id:propsTable.markdown.name -->
<td style="vertical-align: middle;"><code>markdown</code></td>
<!-- /id:propsTable.markdown.name -->
<!-- id:propsTable.markdown.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.markdown.type -->
<!-- id:propsTable.markdown.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.markdown.req -->
<!-- id:propsTable.markdown.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.markdown.default -->
<!-- id:propsTable.markdown.desciption -->
<td style="vertical-align: middle;">The Markdown content.</td>
<!-- /id:propsTable.markdown.desciption -->
</tr>
<!-- /id:propsTable.markdown -->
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
const result = maskObsidianComments(markdown, preserveColumns);
// result: string
```
<!-- /id:example -->
<!-- odm:example-hash:e81da5c0aee936c3f142c53aa09f92ec55fa5d82d01ad1f914ab9f31b0229e3d -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `markdown.includes`, `markdownEvents(markdown)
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
    .sort`, `markdownEvents(markdown)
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
    .map`, `markdownEvents(markdown)
    .filter`, `markdownEvents`, `markdown.indexOf`, `Math.max`, `markdown.lastIndexOf`, `/^[ \t]*(?:>[ \t]*)*$/.test`, `markdown.slice`, `markdown.slice(start).search`, `ranges.push`, `maskMarkdownRanges`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:57b5f65f3b582bd32ae5b17959925ceff7c16e4310d4ce757582661781690647 -->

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


# maskMarkdownExamples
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
<!-- id:propsTable.markdown -->
<tr>
<!-- id:propsTable.markdown.name -->
<td style="vertical-align: middle;"><code>markdown</code></td>
<!-- /id:propsTable.markdown.name -->
<!-- id:propsTable.markdown.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.markdown.type -->
<!-- id:propsTable.markdown.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.markdown.req -->
<!-- id:propsTable.markdown.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.markdown.default -->
<!-- id:propsTable.markdown.desciption -->
<td style="vertical-align: middle;">The Markdown content.</td>
<!-- /id:propsTable.markdown.desciption -->
</tr>
<!-- /id:propsTable.markdown -->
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
const result = maskMarkdownExamples(markdown);
// result: string
```
<!-- /id:example -->
<!-- odm:example-hash:5c8c51abcf991055f5008de2ebb1bc95d150cd71b2274672dc86a5419c5a0725 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `maskObsidianComments`, `markdownEvents(masked)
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
    .map`, `markdownEvents(masked)
    .filter`, `markdownEvents`, `maskMarkdownRanges`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:cf221ef94a6371f22959c3db3b45bc6869e2619a5a77bbb81dcac4584b2ac7f2 -->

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


# markdownHtmlComments
---
<!-- id:functionDescription -->
Finds Markdown HTML comments outside code and other protected constructs.
<!-- /id:functionDescription -->
<!-- odm:description-hash:5f9e215daed93be816e757445f1d5e06f7516ecdd24c57f6892cc3c05d1c9c34 -->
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
<!-- id:propsTable.markdown -->
<tr>
<!-- id:propsTable.markdown.name -->
<td style="vertical-align: middle;"><code>markdown</code></td>
<!-- /id:propsTable.markdown.name -->
<!-- id:propsTable.markdown.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.markdown.type -->
<!-- id:propsTable.markdown.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.markdown.req -->
<!-- id:propsTable.markdown.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.markdown.default -->
<!-- id:propsTable.markdown.desciption -->
<td style="vertical-align: middle;">The Markdown content.</td>
<!-- /id:propsTable.markdown.desciption -->
</tr>
<!-- /id:propsTable.markdown -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: { start: number; end: number; }[]
<!-- /id:returns -->
<!-- id:function-returnDetails -->
Comment offsets in the original content.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:e72f05f7a59f4bbba5b52059e2c2268db380b78eb23b26f0820a7a5188963575 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
const result = markdownHtmlComments(markdown);
// result: { start: number; end: number; }[]
```
<!-- /id:example -->
<!-- odm:example-hash:e3c251fc0e070d301cdaa6d91c2a6df61e4f705849c9a455db160e097aa44078 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `markdown.includes`, `maskObsidianComments`, `markdownEvents`, `masked.slice(offset, token.start.offset).replace`, `masked.slice`, `masked.slice(offset).replace`, `parseFragment`, `nodes.pop`, `CODE_ELEMENTS.has`, `comments.push`, `nodes.push`, `comments.sort`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:77b12ea6aa24076ad8bc8834d5c6baee582f37ddb5f35323a8103d27edaddc2d -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `parse5`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:f4f013b76a9df68bfc36307bf31bb2f8f6b57ee84ba7e224653c688d63d3aa98 -->



---
<br>
<br>


# parseMarkedSections
---
<!-- id:functionDescription -->
Parses and validates named template section markers.
<!-- /id:functionDescription -->
<!-- odm:description-hash:3e51316f7c6393bb9a1fc75b583a952a85b6b2f3a3a4410d03f54661506b5716 -->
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
<!-- id:propsTable.markdown -->
<tr>
<!-- id:propsTable.markdown.name -->
<td style="vertical-align: middle;"><code>markdown</code></td>
<!-- /id:propsTable.markdown.name -->
<!-- id:propsTable.markdown.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.markdown.type -->
<!-- id:propsTable.markdown.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.markdown.req -->
<!-- id:propsTable.markdown.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.markdown.default -->
<!-- id:propsTable.markdown.desciption -->
<td style="vertical-align: middle;">The Markdown content.</td>
<!-- /id:propsTable.markdown.desciption -->
</tr>
<!-- /id:propsTable.markdown -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: MarkedSection[]
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The marked sections and their content offsets.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:3ded762d9280ce7509f5058a7065a18d80ae3650a6e7be2a5e3777f58da094e9 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
const result = parseMarkedSections(markdown);
// result: MarkedSection[]
```
<!-- /id:example -->
<!-- odm:example-hash:a27c2bb67738f9c0e2f656fc8149e5c0042084db456d6496c6b3dcee71ed51f8 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `markdown.includes`, `markdownHtmlComments`, `SECTION_MARKER_PATTERN.exec`, `markdown.slice`, `markers.push`, `markers.sort`, `stack.pop`, `sections.push`, `seen.has`, `seen.add`, `stack.push`, `sections.sort`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:90c289c1842f7b3525f988b147fe5f6872d537b36fadf110bae8e078121a2ca9 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `parse5`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:f4f013b76a9df68bfc36307bf31bb2f8f6b57ee84ba7e224653c688d63d3aa98 -->



---
<br>
<br>


# parseTemplateSections
---
<!-- id:functionDescription -->
Splits Markdown into heading-based template sections.
<!-- /id:functionDescription -->
<!-- odm:description-hash:553dd1f09511b532016e2c8ee03504d15750d1cf415daa76b17d79c706514a2f -->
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
<!-- id:propsTable.markdown -->
<tr>
<!-- id:propsTable.markdown.name -->
<td style="vertical-align: middle;"><code>markdown</code></td>
<!-- /id:propsTable.markdown.name -->
<!-- id:propsTable.markdown.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.markdown.type -->
<!-- id:propsTable.markdown.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.markdown.req -->
<!-- id:propsTable.markdown.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.markdown.default -->
<!-- id:propsTable.markdown.desciption -->
<td style="vertical-align: middle;">The Markdown content.</td>
<!-- /id:propsTable.markdown.desciption -->
</tr>
<!-- /id:propsTable.markdown -->
<!-- id:propsTable.includeContainerHeadings -->
<tr>
<!-- id:propsTable.includeContainerHeadings.name -->
<td style="vertical-align: middle;"><code>includeContainerHeadings</code></td>
<!-- /id:propsTable.includeContainerHeadings.name -->
<!-- id:propsTable.includeContainerHeadings.type -->
<td style="vertical-align: middle; text-align: center;"><code>boolean</code></td>
<!-- /id:propsTable.includeContainerHeadings.type -->
<!-- id:propsTable.includeContainerHeadings.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.includeContainerHeadings.req -->
<!-- id:propsTable.includeContainerHeadings.default -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.includeContainerHeadings.default -->
<!-- id:propsTable.includeContainerHeadings.desciption -->
<td style="vertical-align: middle;">Whether to include headings inside containers.</td>
<!-- /id:propsTable.includeContainerHeadings.desciption -->
</tr>
<!-- /id:propsTable.includeContainerHeadings -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: TemplateSection[]
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The sections with heading paths, offsets, and ambiguity flags.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:2f3825c5d1c78be19eaa79afc1bd51d75bef7bf70ed97b916960e54ee9d8250b -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
const result = parseTemplateSections(markdown, includeContainerHeadings);
// result: TemplateSection[]
```
<!-- /id:example -->
<!-- odm:example-hash:58510911886110981da479abbc02ed02eb17ef599ee94f46f4b99bd89b0ec89c -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `maskObsidianComments`, `masked.includes`, `maskMarkdownRanges`, `markdownEvents(masked)
          .filter(
            ([event, token]) => event === "enter" && token.type === "mathFlow",
          )
          .map`, `markdownEvents(masked)
          .filter`, `markdownEvents`, `parser.parse`, `markdown.matchAll`, `Number`, `token.tag.slice`, `stack.pop`, `JSON.stringify`, `counts.get`, `counts.set`, `stack.push`, `lineBreaks.next`, `sections.push`, `stack.map`, `markdown.slice`, `section.path.some`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:58fe64d570c39a28de2dbb0ccd64fafffa432d5ced47e82500fec78435b63fca -->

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


# createTemplateBaseline
---
<!-- id:functionDescription -->
Creates a hashed baseline of a component template's sections.
<!-- /id:functionDescription -->
<!-- odm:description-hash:13d213cc14e7f08b7517031d9db4f484a8856ab7c5247ef16cec9b07e74f13ea -->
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
<!-- id:propsTable.componentType -->
<tr>
<!-- id:propsTable.componentType.name -->
<td style="vertical-align: middle;"><code>componentType</code></td>
<!-- /id:propsTable.componentType.name -->
<!-- id:propsTable.componentType.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.componentType.type -->
<!-- id:propsTable.componentType.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.componentType.req -->
<!-- id:propsTable.componentType.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.componentType.default -->
<!-- id:propsTable.componentType.desciption -->
<td style="vertical-align: middle;">The component kind associated with the template.</td>
<!-- /id:propsTable.componentType.desciption -->
</tr>
<!-- /id:propsTable.componentType -->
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
<td style="vertical-align: middle;">The template Markdown.</td>
<!-- /id:propsTable.template.desciption -->
</tr>
<!-- /id:propsTable.template -->
<!-- id:propsTable.parsedSections -->
<tr>
<!-- id:propsTable.parsedSections.name -->
<td style="vertical-align: middle;"><code>parsedSections</code></td>
<!-- /id:propsTable.parsedSections.name -->
<!-- id:propsTable.parsedSections.type -->
<td style="vertical-align: middle; text-align: center;"><code>TemplateSection[] | undefined</code></td>
<!-- /id:propsTable.parsedSections.type -->
<!-- id:propsTable.parsedSections.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.parsedSections.req -->
<!-- id:propsTable.parsedSections.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.parsedSections.default -->
<!-- id:propsTable.parsedSections.desciption -->
<td style="vertical-align: middle;">The pre-parsed template sections, if available.</td>
<!-- /id:propsTable.parsedSections.desciption -->
</tr>
<!-- /id:propsTable.parsedSections -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: TemplateBaseline
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The template baseline.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:bc16921b15ea2fba9e471e2c32ad1dae5e0aa0acece75de73a192b79f73b28de -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
const result = createTemplateBaseline(componentType, template, parsedSections);
// result: TemplateBaseline
```
<!-- /id:example -->
<!-- odm:example-hash:abcad11d09102dae269d64e4e1b65659e8c042c3421a4400ac0c2b116b5d9ff3 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `(parsedSections ?? parseTemplateSections(template)).map`, `parseTemplateSections`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:8119d8b937b5ee31954088c7bcb49623de331ca7e682daf4a278f4b7577f7c91 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `node:crypto`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:1714e31c3fe71c66b8addf0a41b2f93a95d67a54d0c3c8011d55e182e78e46cd -->



---
<br>
<br>


# readTemplateBaseline
---
<!-- id:functionDescription -->
Reads and removes template baseline metadata from a document header.
<!-- /id:functionDescription -->
<!-- odm:description-hash:e506ce5e12d620a065b09775c2d3a84ac3ae08b64f96029ec983a718aadfcbf0 -->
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
<!-- id:propsTable.header -->
<tr>
<!-- id:propsTable.header.name -->
<td style="vertical-align: middle;"><code>header</code></td>
<!-- /id:propsTable.header.name -->
<!-- id:propsTable.header.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.header.type -->
<!-- id:propsTable.header.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.header.req -->
<!-- id:propsTable.header.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.header.default -->
<!-- id:propsTable.header.desciption -->
<td style="vertical-align: middle;">The Markdown header.</td>
<!-- /id:propsTable.header.desciption -->
</tr>
<!-- /id:propsTable.header -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: { header: string; baseline?: TemplateBaseline; }
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The header without baseline metadata and the decoded baseline, if present.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:88cd45f53caf71e0e33f9925a8fbfa0938fac539257c3c720aa3f53af2624db0 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
const result = readTemplateBaseline(header);
// result: { header: string; baseline?: TemplateBaseline; }
```
<!-- /id:example -->
<!-- odm:example-hash:7783b3a3c1adbd81b04bac63465cbf7041a0e32879600b9f4394844983998602 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `BASELINE_PATTERN.exec`, `decodeMetadata`, `isTemplateBaseline`, `header.slice`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:b59fd2932e555cff27fed454224d0e720819ea58bfb48754f37389c988cd0c65 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review. Observed throw messages: `Duplicate template baseline metadata.`, `Invalid template baseline metadata.`.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:a0b171499b7fb3356c085466db8ab50ed44ad959a036524affb639a61f96ccdd -->

### Environment

<!-- id:function-environment -->
Needs review. Observed runtime references: `Buffer`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:8f0d8d70ca49a32778742f8cc5a249408ca5e0fe400754b49068df67a28b3308 -->



---
<br>
<br>


# addTemplateBaseline
---
<!-- id:functionDescription -->
Appends encoded template baseline metadata to a document header.
<!-- /id:functionDescription -->
<!-- odm:description-hash:7f466c9c4c444eadf289eb4b7f8021b23d4dd8941f757ef9eeb9b65bf2a52f2c -->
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
<!-- id:propsTable.header -->
<tr>
<!-- id:propsTable.header.name -->
<td style="vertical-align: middle;"><code>header</code></td>
<!-- /id:propsTable.header.name -->
<!-- id:propsTable.header.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.header.type -->
<!-- id:propsTable.header.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.header.req -->
<!-- id:propsTable.header.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.header.default -->
<!-- id:propsTable.header.desciption -->
<td style="vertical-align: middle;">The Markdown header.</td>
<!-- /id:propsTable.header.desciption -->
</tr>
<!-- /id:propsTable.header -->
<!-- id:propsTable.version -->
<tr>
<!-- id:propsTable.version.name -->
<td style="vertical-align: middle;"><code>version</code></td>
<!-- /id:propsTable.version.name -->
<!-- id:propsTable.version.type -->
<td style="vertical-align: middle; text-align: center;"><code>1</code></td>
<!-- /id:propsTable.version.type -->
<!-- id:propsTable.version.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.version.req -->
<!-- id:propsTable.version.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.version.default -->
<!-- id:propsTable.version.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.version.desciption -->
</tr>
<!-- /id:propsTable.version -->
<!-- id:propsTable.componentType -->
<tr>
<!-- id:propsTable.componentType.name -->
<td style="vertical-align: middle;"><code>componentType</code></td>
<!-- /id:propsTable.componentType.name -->
<!-- id:propsTable.componentType.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.componentType.type -->
<!-- id:propsTable.componentType.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.componentType.req -->
<!-- id:propsTable.componentType.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.componentType.default -->
<!-- id:propsTable.componentType.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.componentType.desciption -->
</tr>
<!-- /id:propsTable.componentType -->
<!-- id:propsTable.sections -->
<tr>
<!-- id:propsTable.sections.name -->
<td style="vertical-align: middle;"><code>sections</code></td>
<!-- /id:propsTable.sections.name -->
<!-- id:propsTable.sections.type -->
<td style="vertical-align: middle; text-align: center;"><code>BaselineSection[]</code></td>
<!-- /id:propsTable.sections.type -->
<!-- id:propsTable.sections.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.sections.req -->
<!-- id:propsTable.sections.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.sections.default -->
<!-- id:propsTable.sections.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.sections.desciption -->
</tr>
<!-- /id:propsTable.sections -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: string
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The header with baseline metadata.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:00f21b516b60b72d9e3da87a4bd2de4cf78f336fdff45493b225942b6a285e64 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
const result = addTemplateBaseline(header, baseline);
// result: string
```
<!-- /id:example -->
<!-- odm:example-hash:f7533c084d0aea0a0b341a0c9352e89f99968f2a145401c8d954675155e7a235 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `encodeMetadata`, `header.slice`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:aecfa9df1a18bd5431b11c53e2ccae57dc56bbc7d26bb512c4b0bbd221e4677b -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed runtime references: `Buffer`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:8f0d8d70ca49a32778742f8cc5a249408ca5e0fe400754b49068df67a28b3308 -->



---
<br>
<br>

<!-- component-type:generic -->

<!-- odm:generated-baseline:eyJbXCJtYXJrZG93bkV2ZW50c1wiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjFhY2JkZTc3YjM2NWU5MmZjZjE2ZTkwMWFhM2FkOGU0ZDE2NmU3MjE5NjlhZTExYzI3MmZhYTM0Y2VmZThjNGEiLCJzZWxlY3RlZCI6IjFhY2JkZTc3YjM2NWU5MmZjZjE2ZTkwMWFhM2FkOGU0ZDE2NmU3MjE5NjlhZTExYzI3MmZhYTM0Y2VmZThjNGEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXJrZG93bkV2ZW50c1wiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlN2M4MGE4NmViMWU3YzE2ZTM2ZDcyMjYwNWVkNmU0Zjk0YmE5Nzg3Y2YzN2I3Y2Y4OGE3NjZkMDBjMWFhMWQ2Iiwic2VsZWN0ZWQiOiJlN2M4MGE4NmViMWU3YzE2ZTM2ZDcyMjYwNWVkNmU0Zjk0YmE5Nzg3Y2YzN2I3Y2Y4OGE3NjZkMDBjMWFhMWQ2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWFya2Rvd25FdmVudHNcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXJrZG93bkV2ZW50c1wiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWFya2Rvd25FdmVudHNcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXJrZG93bkV2ZW50c1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI2YzExN2I0ZGU1ZTliZjMzYWQyMjRiNTc0MDk2OGE2NDIwZjg0MTRkYzU1N2I4ZDBhZDljNDkzYjg2Y2E1ZTc4Iiwic2VsZWN0ZWQiOiI2YzExN2I0ZGU1ZTliZjMzYWQyMjRiNTc0MDk2OGE2NDIwZjg0MTRkYzU1N2I4ZDBhZDljNDkzYjg2Y2E1ZTc4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWFya2Rvd25FdmVudHNcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXJrZG93bkV2ZW50c1wiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIxYzc5ZWUyMDI4YmFkZGY1ODNmNmJmMzg2OTJlOTFhYWE0ODYxNTgyZTMwY2RjMDJhODBjN2JhYTBmMGYyYmQ5Iiwic2VsZWN0ZWQiOiIxYzc5ZWUyMDI4YmFkZGY1ODNmNmJmMzg2OTJlOTFhYWE0ODYxNTgyZTMwY2RjMDJhODBjN2JhYTBmMGYyYmQ5IiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWFya2Rvd25FdmVudHNcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXJrZG93bkV2ZW50c1wiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3YzJjOGI4ODc3ZWMzMmY5ODhiMzYxZWVkMjk5OWJkMjg1NzI4YTE4MzhjNWNhYzk0MjUwYmFkMmVmNmNiMjE4Iiwic2VsZWN0ZWQiOiI3YzJjOGI4ODc3ZWMzMmY5ODhiMzYxZWVkMjk5OWJkMjg1NzI4YTE4MzhjNWNhYzk0MjUwYmFkMmVmNmNiMjE4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWFya2Rvd25FdmVudHNcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXJrZG93bkV2ZW50c1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMDhlMzk2NjY0ZDEyYmY5ZTFmYzEzYTUyMWYwOGJhMjBjMjUyOThkYzE4NjYyZThkZmQ3ODUzYjBkYjcwNGE2Iiwic2VsZWN0ZWQiOiIwMDhlMzk2NjY0ZDEyYmY5ZTFmYzEzYTUyMWYwOGJhMjBjMjUyOThkYzE4NjYyZThkZmQ3ODUzYjBkYjcwNGE2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWFya2Rvd25FdmVudHNcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXJrZG93bkV2ZW50c1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiZmI0OTQ1ZmI3ODg3ZjIwNDE4MTMyYWVjMTQ0ZGYxMDM5YjYwNjA4ODk1MWI5ZGZkMzliNzZmZDE0NDVlOTUxYSIsInNlbGVjdGVkIjoiZmI0OTQ1ZmI3ODg3ZjIwNDE4MTMyYWVjMTQ0ZGYxMDM5YjYwNjA4ODk1MWI5ZGZkMzliNzZmZDE0NDVlOTUxYSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hcmtkb3duRXZlbnRzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hcmtkb3duRXZlbnRzXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hcmtkb3duRXZlbnRzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXJrZG93bkV2ZW50c1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYzgwNmQ2YzBhZGNkM2E4NTY1MjFhODUzZjEyZWIzMTZhMDVjNmNiYmQ3Yzc4YzdiZjMyZWUwZDIwYTk5MjVmMyIsInNlbGVjdGVkIjoiYzgwNmQ2YzBhZGNkM2E4NTY1MjFhODUzZjEyZWIzMTZhMDVjNmNiYmQ3Yzc4YzdiZjMyZWUwZDIwYTk5MjVmMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hcmtkb3duRXZlbnRzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsInNlbGVjdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hc2tPYnNpZGlhbkNvbW1lbnRzXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiNWZkYzhiZTBmMjc1NWY3YWFhMmMyZDQ3MDk3MGNmZDE0MzMwZjRiMDU3ZGU3YjQ4YjgwMmRlNjk4MzczYTRmNCIsInNlbGVjdGVkIjoiNWZkYzhiZTBmMjc1NWY3YWFhMmMyZDQ3MDk3MGNmZDE0MzMwZjRiMDU3ZGU3YjQ4YjgwMmRlNjk4MzczYTRmNCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hc2tPYnNpZGlhbkNvbW1lbnRzXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjY5ZTRmMTM2ODZkNTAxMzc3YjU1NzViYzQwZjE2ODE3NzdhOTkwNjMzOTQ0YzFjNDEwMTBjN2FjNzBmOGE3NWMiLCJzZWxlY3RlZCI6IjY5ZTRmMTM2ODZkNTAxMzc3YjU1NzViYzQwZjE2ODE3NzdhOTkwNjMzOTQ0YzFjNDEwMTBjN2FjNzBmOGE3NWMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXNrT2JzaWRpYW5Db21tZW50c1wiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hc2tPYnNpZGlhbkNvbW1lbnRzXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXNrT2JzaWRpYW5Db21tZW50c1wiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hc2tPYnNpZGlhbkNvbW1lbnRzXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijg0ZGZiYTlhYjg4NWIyNDhiNDQ2YzAxYTdjN2I0NTgxY2RmMDRmNWFkMmYzZDRlMGMxYzZjZjdlOTA2NDY2Y2UiLCJzZWxlY3RlZCI6Ijg0ZGZiYTlhYjg4NWIyNDhiNDQ2YzAxYTdjN2I0NTgxY2RmMDRmNWFkMmYzZDRlMGMxYzZjZjdlOTA2NDY2Y2UiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXNrT2JzaWRpYW5Db21tZW50c1wiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hc2tPYnNpZGlhbkNvbW1lbnRzXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjU2ZjUzNjNkYzhiZTQyYWI5NDE4Y2FlMDcxNDQyZWI2N2MxMDQ5OTQxYzI0ZmMzM2MzNGFmYmIyMzVjOWFmMDMiLCJzZWxlY3RlZCI6IjU2ZjUzNjNkYzhiZTQyYWI5NDE4Y2FlMDcxNDQyZWI2N2MxMDQ5OTQxYzI0ZmMzM2MzNGFmYmIyMzVjOWFmMDMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXNrT2JzaWRpYW5Db21tZW50c1wiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hc2tPYnNpZGlhbkNvbW1lbnRzXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6IjYxOTJiY2Y1ODdmMGRjNjFjYzM1ZTBhZjFmZDI3ZmFmZWU3MDI3MjU4MTkyMGIzODdkMzM0YWZhY2ZlYjI2MjAiLCJzZWxlY3RlZCI6IjYxOTJiY2Y1ODdmMGRjNjFjYzM1ZTBhZjFmZDI3ZmFmZWU3MDI3MjU4MTkyMGIzODdkMzM0YWZhY2ZlYjI2MjAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXNrT2JzaWRpYW5Db21tZW50c1wiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hc2tPYnNpZGlhbkNvbW1lbnRzXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6ImU4MWRhNWMwYWVlOTM2YzNmMTQyYzUzYWEwOWY5MmVjNTVmYTVkODJkMDFhZDFmOTE0YWI5ZjMxYjAyMjllM2QiLCJzZWxlY3RlZCI6ImU4MWRhNWMwYWVlOTM2YzNmMTQyYzUzYWEwOWY5MmVjNTVmYTVkODJkMDFhZDFmOTE0YWI5ZjMxYjAyMjllM2QiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXNrT2JzaWRpYW5Db21tZW50c1wiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hc2tPYnNpZGlhbkNvbW1lbnRzXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiI1N2I1ZjY1ZjNiNTgyYmQzMmFlNWIxNzk1OTkyNWNlZmY3YzE2ZTQzMTBkNGNlNzU3NTgyNjYxNzgxNjkwNjQ3Iiwic2VsZWN0ZWQiOiI1N2I1ZjY1ZjNiNTgyYmQzMmFlNWIxNzk1OTkyNWNlZmY3YzE2ZTQzMTBkNGNlNzU3NTgyNjYxNzgxNjkwNjQ3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWFza09ic2lkaWFuQ29tbWVudHNcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWFza09ic2lkaWFuQ29tbWVudHNcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWFza09ic2lkaWFuQ29tbWVudHNcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hc2tPYnNpZGlhbkNvbW1lbnRzXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWFza09ic2lkaWFuQ29tbWVudHNcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4Iiwic2VsZWN0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWFza01hcmtkb3duRXhhbXBsZXNcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiI5ZGU4NTk3NGNkZTRhMTMzNmM1ZmRkMTFhNDY5ODM4ZTE5YTI4MzMyNGNhNTZhZWQ2NDIyZTQ2ZGE0YTA4MDM3Iiwic2VsZWN0ZWQiOiI5ZGU4NTk3NGNkZTRhMTMzNmM1ZmRkMTFhNDY5ODM4ZTE5YTI4MzMyNGNhNTZhZWQ2NDIyZTQ2ZGE0YTA4MDM3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWFza01hcmtkb3duRXhhbXBsZXNcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiYjMyM2MzZDk1NTgzYWJkOTY5ZjlmYWE5NDNmMTljYjhkYmUzMjRkZjc2N2VmMzllMWEyM2JhNDA5ZTRkMTE4NiIsInNlbGVjdGVkIjoiYjMyM2MzZDk1NTgzYWJkOTY5ZjlmYWE5NDNmMTljYjhkYmUzMjRkZjc2N2VmMzllMWEyM2JhNDA5ZTRkMTE4NiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hc2tNYXJrZG93bkV4YW1wbGVzXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWFza01hcmtkb3duRXhhbXBsZXNcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hc2tNYXJrZG93bkV4YW1wbGVzXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWFza01hcmtkb3duRXhhbXBsZXNcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNTVjOWI1ZjE0YjM1OTA0MTU2OGFkZjljZGYxMTg3MTczNDAyOWM3NTFiZWNkMzc1NWRiZWU3MjEzMjBiMzQ4OCIsInNlbGVjdGVkIjoiNTVjOWI1ZjE0YjM1OTA0MTU2OGFkZjljZGYxMTg3MTczNDAyOWM3NTFiZWNkMzc1NWRiZWU3MjEzMjBiMzQ4OCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hc2tNYXJrZG93bkV4YW1wbGVzXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWFza01hcmtkb3duRXhhbXBsZXNcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiNTZmNTM2M2RjOGJlNDJhYjk0MThjYWUwNzE0NDJlYjY3YzEwNDk5NDFjMjRmYzMzYzM0YWZiYjIzNWM5YWYwMyIsInNlbGVjdGVkIjoiNTZmNTM2M2RjOGJlNDJhYjk0MThjYWUwNzE0NDJlYjY3YzEwNDk5NDFjMjRmYzMzYzM0YWZiYjIzNWM5YWYwMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hc2tNYXJrZG93bkV4YW1wbGVzXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWFza01hcmtkb3duRXhhbXBsZXNcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiZGQ1MTY0NWE1YzM5MmM4NWFkYTVhMGJiYmI2ZGU1MjhhN2ZkODY3NWY0MzRhYjJiYjA0NTRjOWQ2YWUwZjEzYSIsInNlbGVjdGVkIjoiZGQ1MTY0NWE1YzM5MmM4NWFkYTVhMGJiYmI2ZGU1MjhhN2ZkODY3NWY0MzRhYjJiYjA0NTRjOWQ2YWUwZjEzYSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hc2tNYXJrZG93bkV4YW1wbGVzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWFza01hcmtkb3duRXhhbXBsZXNcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiNWM4YzUxYWJjZjk5MTA1NWY1MDA4ZGUyZWJiMWJjOTVkMTUwY2Q3MWIyMjc0NjcyZGM4NmE1NDE5YzVhMDcyNSIsInNlbGVjdGVkIjoiNWM4YzUxYWJjZjk5MTA1NWY1MDA4ZGUyZWJiMWJjOTVkMTUwY2Q3MWIyMjc0NjcyZGM4NmE1NDE5YzVhMDcyNSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hc2tNYXJrZG93bkV4YW1wbGVzXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWFza01hcmtkb3duRXhhbXBsZXNcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6ImNmMjIxZWY5NGE2MzcxZjIyOTU5YzNkYjNiNDViYzY4NjllMjYxOWE1YTc3YmJiODFkY2FjNDU4NGIyYWM3ZjIiLCJzZWxlY3RlZCI6ImNmMjIxZWY5NGE2MzcxZjIyOTU5YzNkYjNiNDViYzY4NjllMjYxOWE1YTc3YmJiODFkY2FjNDU4NGIyYWM3ZjIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXNrTWFya2Rvd25FeGFtcGxlc1wiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXNrTWFya2Rvd25FeGFtcGxlc1wiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXNrTWFya2Rvd25FeGFtcGxlc1wiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWFza01hcmtkb3duRXhhbXBsZXNcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXNrTWFya2Rvd25FeGFtcGxlc1wiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJzZWxlY3RlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwYXJzZU1hcmtlZFNlY3Rpb25zXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiMmQyYmViOWU1NTkzOWFhYWE3MzYxZGFiY2FhOTc2NzAyYThlNjYwZjY4YTE4ODRhYzI0MmQ4ZjJhMTZkY2M3ZSIsInNlbGVjdGVkIjoiMmQyYmViOWU1NTkzOWFhYWE3MzYxZGFiY2FhOTc2NzAyYThlNjYwZjY4YTE4ODRhYzI0MmQ4ZjJhMTZkY2M3ZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInBhcnNlTWFya2VkU2VjdGlvbnNcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiM2U1MTMxNmY3YzYzOTNiYjlhMWZjNzViNTgzYTk1MmE4NWI2YjJmM2EzYTQ0MTBkMDNmNTQ2NjE1MDZiNTcxNiIsInNlbGVjdGVkIjoiM2U1MTMxNmY3YzYzOTNiYjlhMWZjNzViNTgzYTk1MmE4NWI2YjJmM2EzYTQ0MTBkMDNmNTQ2NjE1MDZiNTcxNiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInBhcnNlTWFya2VkU2VjdGlvbnNcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwYXJzZU1hcmtlZFNlY3Rpb25zXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwYXJzZU1hcmtlZFNlY3Rpb25zXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicGFyc2VNYXJrZWRTZWN0aW9uc1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI1NWM5YjVmMTRiMzU5MDQxNTY4YWRmOWNkZjExODcxNzM0MDI5Yzc1MWJlY2QzNzU1ZGJlZTcyMTMyMGIzNDg4Iiwic2VsZWN0ZWQiOiI1NWM5YjVmMTRiMzU5MDQxNTY4YWRmOWNkZjExODcxNzM0MDI5Yzc1MWJlY2QzNzU1ZGJlZTcyMTMyMGIzNDg4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicGFyc2VNYXJrZWRTZWN0aW9uc1wiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInBhcnNlTWFya2VkU2VjdGlvbnNcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiYzQ3N2E2M2Y3MTk5MDNhNGFmMDZlMWE5MDhiNDgxZDc0ZWFmZWQ3ZDEzNzQ5NDljNTBiYmQ2N2UzMTljOGU5YyIsInNlbGVjdGVkIjoiYzQ3N2E2M2Y3MTk5MDNhNGFmMDZlMWE5MDhiNDgxZDc0ZWFmZWQ3ZDEzNzQ5NDljNTBiYmQ2N2UzMTljOGU5YyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInBhcnNlTWFya2VkU2VjdGlvbnNcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwYXJzZU1hcmtlZFNlY3Rpb25zXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6IjNkZWQ3NjJkOTI4MGNlNzUwOWY1MDU4YTcwNjVhMThkODBhZTM2NTBhNmU3YmUyYTVlMzc3N2Y1OGRhMDk0ZTkiLCJzZWxlY3RlZCI6IjNkZWQ3NjJkOTI4MGNlNzUwOWY1MDU4YTcwNjVhMThkODBhZTM2NTBhNmU3YmUyYTVlMzc3N2Y1OGRhMDk0ZTkiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwYXJzZU1hcmtlZFNlY3Rpb25zXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicGFyc2VNYXJrZWRTZWN0aW9uc1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJhMjdjMmJiNjc3MzhmOWMwZTJmNjU2ZmM4MTQ5ZTVjMDA0MjA4NGRiNDU2ZDY0OTZjNmIzZGNlZTcxZWQ1MWY4Iiwic2VsZWN0ZWQiOiJhMjdjMmJiNjc3MzhmOWMwZTJmNjU2ZmM4MTQ5ZTVjMDA0MjA4NGRiNDU2ZDY0OTZjNmIzZGNlZTcxZWQ1MWY4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicGFyc2VNYXJrZWRTZWN0aW9uc1wiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInBhcnNlTWFya2VkU2VjdGlvbnNcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjkwYzI4OWMxODQyZjdiMzUyNWY5ODhiMTQ3ZmU1ZjY4NzJkNTM3YjM2ZmFkZjExMGJhZThlMDc4MTIxYTJjYTkiLCJzZWxlY3RlZCI6IjkwYzI4OWMxODQyZjdiMzUyNWY5ODhiMTQ3ZmU1ZjY4NzJkNTM3YjM2ZmFkZjExMGJhZThlMDc4MTIxYTJjYTkiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwYXJzZU1hcmtlZFNlY3Rpb25zXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInBhcnNlTWFya2VkU2VjdGlvbnNcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicGFyc2VNYXJrZWRTZWN0aW9uc1wiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicGFyc2VNYXJrZWRTZWN0aW9uc1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiZjRmMDEzYjc2YTlkZjY4YmZjMzYzMDdiZjMxYmIyZjhmNmI1N2VlODRiYTdlMjI0NjUzYzY4OGQ2M2QzYWE5OCIsInNlbGVjdGVkIjoiZjRmMDEzYjc2YTlkZjY4YmZjMzYzMDdiZjMxYmIyZjhmNmI1N2VlODRiYTdlMjI0NjUzYzY4OGQ2M2QzYWE5OCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInBhcnNlTWFya2VkU2VjdGlvbnNcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4Iiwic2VsZWN0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicGFyc2VUZW1wbGF0ZVNlY3Rpb25zXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiOTE0ZjZhODNmZGJjNzhlODIyMGExNTBmMDhlZTBkM2QxYjI1MWVmYTIwMTMzMTI5MzU2NmQxYmFjZjlmY2JmNSIsInNlbGVjdGVkIjoiOTE0ZjZhODNmZGJjNzhlODIyMGExNTBmMDhlZTBkM2QxYjI1MWVmYTIwMTMzMTI5MzU2NmQxYmFjZjlmY2JmNSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInBhcnNlVGVtcGxhdGVTZWN0aW9uc1wiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiI1NTNkZDFmMDk1MTFiNTMyMDE2ZTJjOGVlMDM1MDRkMTU3NTBkMWNmNDE1ZGFhNzZiMTdkNzljNzA2NTE0YTJmIiwic2VsZWN0ZWQiOiI1NTNkZDFmMDk1MTFiNTMyMDE2ZTJjOGVlMDM1MDRkMTU3NTBkMWNmNDE1ZGFhNzZiMTdkNzljNzA2NTE0YTJmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicGFyc2VUZW1wbGF0ZVNlY3Rpb25zXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicGFyc2VUZW1wbGF0ZVNlY3Rpb25zXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwYXJzZVRlbXBsYXRlU2VjdGlvbnNcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwYXJzZVRlbXBsYXRlU2VjdGlvbnNcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiZWRlZTFhY2FlNTJmMDZiMTRhYTUyMGE0MTc0NjdhZDU3MDEwYmE4YzQ3NzAyODExZjZlN2Q4NjdlZTE2YzJlZSIsInNlbGVjdGVkIjoiZWRlZTFhY2FlNTJmMDZiMTRhYTUyMGE0MTc0NjdhZDU3MDEwYmE4YzQ3NzAyODExZjZlN2Q4NjdlZTE2YzJlZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInBhcnNlVGVtcGxhdGVTZWN0aW9uc1wiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInBhcnNlVGVtcGxhdGVTZWN0aW9uc1wiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiJkMWJjYzM0MDQ5ODU4ZGIzMDA4ZDkzYzAwNDE1ZDFhOGRjMjNkM2M4NzY4NGI4OWUxYjdlNjE4OTNjMDFlNTgyIiwic2VsZWN0ZWQiOiJkMWJjYzM0MDQ5ODU4ZGIzMDA4ZDkzYzAwNDE1ZDFhOGRjMjNkM2M4NzY4NGI4OWUxYjdlNjE4OTNjMDFlNTgyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicGFyc2VUZW1wbGF0ZVNlY3Rpb25zXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicGFyc2VUZW1wbGF0ZVNlY3Rpb25zXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6IjJmMzgyNWM1ZDFjNzhiZTE5ZWFhNzlhZmMxYmQ1MWQ3NWJlZjdiZjcwZWQ5N2I5MTY5NjBlNTRlZTlkODI1MGIiLCJzZWxlY3RlZCI6IjJmMzgyNWM1ZDFjNzhiZTE5ZWFhNzlhZmMxYmQ1MWQ3NWJlZjdiZjcwZWQ5N2I5MTY5NjBlNTRlZTlkODI1MGIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwYXJzZVRlbXBsYXRlU2VjdGlvbnNcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwYXJzZVRlbXBsYXRlU2VjdGlvbnNcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiNTg1MTA5MTE4ODYxMTA5ODFkYTQ3OWFiYmMwMmVkMDJlYjE3ZWY1OTllZTk0ZjQ2ZjRiOTliZDg5YjBlYzg5YyIsInNlbGVjdGVkIjoiNTg1MTA5MTE4ODYxMTA5ODFkYTQ3OWFiYmMwMmVkMDJlYjE3ZWY1OTllZTk0ZjQ2ZjRiOTliZDg5YjBlYzg5YyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInBhcnNlVGVtcGxhdGVTZWN0aW9uc1wiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInBhcnNlVGVtcGxhdGVTZWN0aW9uc1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiNThmZTY0ZDU3MGMzOWEyOGRlMmRiYjBjY2Q2NGZhZmZmYTQzMmQ1Y2VkNDdlODI1MDBmZWM3ODQzNWI2M2ZjYSIsInNlbGVjdGVkIjoiNThmZTY0ZDU3MGMzOWEyOGRlMmRiYjBjY2Q2NGZhZmZmYTQzMmQ1Y2VkNDdlODI1MDBmZWM3ODQzNWI2M2ZjYSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInBhcnNlVGVtcGxhdGVTZWN0aW9uc1wiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwYXJzZVRlbXBsYXRlU2VjdGlvbnNcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicGFyc2VUZW1wbGF0ZVNlY3Rpb25zXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwYXJzZVRlbXBsYXRlU2VjdGlvbnNcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwYXJzZVRlbXBsYXRlU2VjdGlvbnNcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4Iiwic2VsZWN0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY3JlYXRlVGVtcGxhdGVCYXNlbGluZVwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6ImUwZTA2ZTg1M2MxM2U4ODg0MmI1MGYyNjBiNDFmNmJjN2VkMjk1YzQ0NDc3ZjNmZWIyMWYxNjU5ZmVmMTk2MzciLCJzZWxlY3RlZCI6ImUwZTA2ZTg1M2MxM2U4ODg0MmI1MGYyNjBiNDFmNmJjN2VkMjk1YzQ0NDc3ZjNmZWIyMWYxNjU5ZmVmMTk2MzciLCJjb25maXJtZWQiOnRydWV9LCJbXCJjcmVhdGVUZW1wbGF0ZUJhc2VsaW5lXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjEzZDIxM2NjMTRlN2YwOGI3NTE3MDMxZDlkYjRmNDg0YTg4NTZhYjdjNTI0N2VmMTZjZWM5YjA3ZTc0ZjEzZWEiLCJzZWxlY3RlZCI6IjEzZDIxM2NjMTRlN2YwOGI3NTE3MDMxZDlkYjRmNDg0YTg4NTZhYjdjNTI0N2VmMTZjZWM5YjA3ZTc0ZjEzZWEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjcmVhdGVUZW1wbGF0ZUJhc2VsaW5lXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY3JlYXRlVGVtcGxhdGVCYXNlbGluZVwiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY3JlYXRlVGVtcGxhdGVCYXNlbGluZVwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNyZWF0ZVRlbXBsYXRlQmFzZWxpbmVcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiZTdmNzA0ODdiNmI5YmFiMjU0MjA3YTRmNTYxMWI4MDY0N2U5NTc1MDkyN2NjZTA1ZmE5ODYxMzM0NjEyOWU5MSIsInNlbGVjdGVkIjoiZTdmNzA0ODdiNmI5YmFiMjU0MjA3YTRmNTYxMWI4MDY0N2U5NTc1MDkyN2NjZTA1ZmE5ODYxMzM0NjEyOWU5MSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNyZWF0ZVRlbXBsYXRlQmFzZWxpbmVcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjcmVhdGVUZW1wbGF0ZUJhc2VsaW5lXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjI3NjlkMzQ4NzRjYTBkMzM0Y2JhNTBmNDkzYTAzYzM5NTUxMjIzNGJhYTQwMzllNzZlMjdkMDRkZDlmM2ZiNjAiLCJzZWxlY3RlZCI6IjI3NjlkMzQ4NzRjYTBkMzM0Y2JhNTBmNDkzYTAzYzM5NTUxMjIzNGJhYTQwMzllNzZlMjdkMDRkZDlmM2ZiNjAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjcmVhdGVUZW1wbGF0ZUJhc2VsaW5lXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY3JlYXRlVGVtcGxhdGVCYXNlbGluZVwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiJiYzE2OTIxYjE1ZWEyZmJhOWU0NzFlMmMzMmFkMWRhZTVlMGFhMGFjZWNlNzVkZTczYTE5MmI3OWY3M2IyOGRlIiwic2VsZWN0ZWQiOiJiYzE2OTIxYjE1ZWEyZmJhOWU0NzFlMmMzMmFkMWRhZTVlMGFhMGFjZWNlNzVkZTczYTE5MmI3OWY3M2IyOGRlIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY3JlYXRlVGVtcGxhdGVCYXNlbGluZVwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNyZWF0ZVRlbXBsYXRlQmFzZWxpbmVcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiYWJjYWQxMWQwOTEwMmRhZTI2OWQ2NGU0ZTFiNjU2NTllOGMwNDJjMzQyMWE0NDAwYWMwYzJiMTE2YjVkOWZmMyIsInNlbGVjdGVkIjoiYWJjYWQxMWQwOTEwMmRhZTI2OWQ2NGU0ZTFiNjU2NTllOGMwNDJjMzQyMWE0NDAwYWMwYzJiMTE2YjVkOWZmMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNyZWF0ZVRlbXBsYXRlQmFzZWxpbmVcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjcmVhdGVUZW1wbGF0ZUJhc2VsaW5lXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiI4MTE5ZDhiOTM3YjVlZTMxOTU0MDg4YzdiY2I0OTYyM2RlMzMxY2E3ZTY4MmRhZjRhMjc4ZjRiNzU3N2Y3YzkxIiwic2VsZWN0ZWQiOiI4MTE5ZDhiOTM3YjVlZTMxOTU0MDg4YzdiY2I0OTYyM2RlMzMxY2E3ZTY4MmRhZjRhMjc4ZjRiNzU3N2Y3YzkxIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY3JlYXRlVGVtcGxhdGVCYXNlbGluZVwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjcmVhdGVUZW1wbGF0ZUJhc2VsaW5lXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNyZWF0ZVRlbXBsYXRlQmFzZWxpbmVcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNyZWF0ZVRlbXBsYXRlQmFzZWxpbmVcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjE3MTRlMzFjM2ZlNzFjNjZiOGFkZGYwYTQxYjJmOTNhOTVkNjdhNTRkMGMzYzgwMTFkNTVlMTgyZTc4ZTQ2Y2QiLCJzZWxlY3RlZCI6IjE3MTRlMzFjM2ZlNzFjNjZiOGFkZGYwYTQxYjJmOTNhOTVkNjdhNTRkMGMzYzgwMTFkNTVlMTgyZTc4ZTQ2Y2QiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjcmVhdGVUZW1wbGF0ZUJhc2VsaW5lXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsInNlbGVjdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlYWRUZW1wbGF0ZUJhc2VsaW5lXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiMzRhNjdiNzgxZTcyN2ViYzIyYjI2MmI1MGE0YjJhMDVjMDFlODY4MmY2MjcwZmY2MmIyYzAyZmU2YTZlMzc4NSIsInNlbGVjdGVkIjoiMzRhNjdiNzgxZTcyN2ViYzIyYjI2MmI1MGE0YjJhMDVjMDFlODY4MmY2MjcwZmY2MmIyYzAyZmU2YTZlMzc4NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlYWRUZW1wbGF0ZUJhc2VsaW5lXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImU1MDZjZTVlMTJkNjIwYTA2NWIwOTc3NWMyZDNhODRhYzNhZTA4YjY0Zjk2MDI5ZWM5ODNhNzE4YWFkZmNiZjAiLCJzZWxlY3RlZCI6ImU1MDZjZTVlMTJkNjIwYTA2NWIwOTc3NWMyZDNhODRhYzNhZTA4YjY0Zjk2MDI5ZWM5ODNhNzE4YWFkZmNiZjAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWFkVGVtcGxhdGVCYXNlbGluZVwiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlYWRUZW1wbGF0ZUJhc2VsaW5lXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWFkVGVtcGxhdGVCYXNlbGluZVwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlYWRUZW1wbGF0ZUJhc2VsaW5lXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6IjVmMmU4MTRjMzk2ZDQwNGNmN2U2MDEyYTBiNGVhNjljYjhjNjZiMjJhYmQzMjkwNzg2ZWI5MTEzOTIyYTZiM2UiLCJzZWxlY3RlZCI6IjVmMmU4MTRjMzk2ZDQwNGNmN2U2MDEyYTBiNGVhNjljYjhjNjZiMjJhYmQzMjkwNzg2ZWI5MTEzOTIyYTZiM2UiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWFkVGVtcGxhdGVCYXNlbGluZVwiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlYWRUZW1wbGF0ZUJhc2VsaW5lXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjY5Mjk3MDA2ZDFmYmNhOGZkYzc5YmM4YjE5NGFlYWY0MTQ3YmQyMWYwZmE3MWE2ZjgwZGE3ODNlZjVjZTg2NWUiLCJzZWxlY3RlZCI6IjY5Mjk3MDA2ZDFmYmNhOGZkYzc5YmM4YjE5NGFlYWY0MTQ3YmQyMWYwZmE3MWE2ZjgwZGE3ODNlZjVjZTg2NWUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWFkVGVtcGxhdGVCYXNlbGluZVwiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlYWRUZW1wbGF0ZUJhc2VsaW5lXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijg4Y2Q0NWY1M2NhZjcxZTBlMzNmOTkyNWE4ZmJmYTA5MzhmYWM1MzkyNTdjM2M3MjBhYTNmNTNhZjI2MjRkYjAiLCJzZWxlY3RlZCI6Ijg4Y2Q0NWY1M2NhZjcxZTBlMzNmOTkyNWE4ZmJmYTA5MzhmYWM1MzkyNTdjM2M3MjBhYTNmNTNhZjI2MjRkYjAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWFkVGVtcGxhdGVCYXNlbGluZVwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlYWRUZW1wbGF0ZUJhc2VsaW5lXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc3ODNiM2EzYzFhZGJkODFiMDRiYWM2MzQ2NWNiZjcwNDFhMGUzMjg3OTYwMGI5ZjQzOTQ4NDQ5ODM5OTg2MDIiLCJzZWxlY3RlZCI6Ijc3ODNiM2EzYzFhZGJkODFiMDRiYWM2MzQ2NWNiZjcwNDFhMGUzMjg3OTYwMGI5ZjQzOTQ4NDQ5ODM5OTg2MDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWFkVGVtcGxhdGVCYXNlbGluZVwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlYWRUZW1wbGF0ZUJhc2VsaW5lXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJiNTlmZDI5MzJlNTU1Y2ZmMjdmZWQ0NTQyMjRkMGU3MjA4MTllYTU4YmZiNDg3NTRmMzczODljOTg4Y2QwYzY1Iiwic2VsZWN0ZWQiOiJiNTlmZDI5MzJlNTU1Y2ZmMjdmZWQ0NTQyMjRkMGU3MjA4MTllYTU4YmZiNDg3NTRmMzczODljOTg4Y2QwYzY1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVhZFRlbXBsYXRlQmFzZWxpbmVcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVhZFRlbXBsYXRlQmFzZWxpbmVcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJhMGIxNzE0OTliN2ZiMzM1NmMwODU0NjZkYjhhYjUwZWQ0NGFkOTU5YTAzNjUyNGFmZmI2MzlhNjFmOTZjY2RkIiwic2VsZWN0ZWQiOiJhMGIxNzE0OTliN2ZiMzM1NmMwODU0NjZkYjhhYjUwZWQ0NGFkOTU5YTAzNjUyNGFmZmI2MzlhNjFmOTZjY2RkIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVhZFRlbXBsYXRlQmFzZWxpbmVcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlYWRUZW1wbGF0ZUJhc2VsaW5lXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI4ZjBkOGQ3MGNhNDlhMzI3Nzg3NDJmOGNjNWEyNDk0MDhjYTVlMGZlNDAwNzU0YjQ5MDY4ZGY2N2EyOGIzMzA4Iiwic2VsZWN0ZWQiOiI4ZjBkOGQ3MGNhNDlhMzI3Nzg3NDJmOGNjNWEyNDk0MDhjYTVlMGZlNDAwNzU0YjQ5MDY4ZGY2N2EyOGIzMzA4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVhZFRlbXBsYXRlQmFzZWxpbmVcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4Iiwic2VsZWN0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYWRkVGVtcGxhdGVCYXNlbGluZVwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6ImQ2ODQyMzFlOWM3NjM0NWNhZjg1ZjkzM2EyYzFjNjA0NjVkMjU3Mjk4MDFhNDlkZGU4MzJkNmU1N2FlMThlYzgiLCJzZWxlY3RlZCI6ImQ2ODQyMzFlOWM3NjM0NWNhZjg1ZjkzM2EyYzFjNjA0NjVkMjU3Mjk4MDFhNDlkZGU4MzJkNmU1N2FlMThlYzgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJhZGRUZW1wbGF0ZUJhc2VsaW5lXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjdmNDY2YzljNGM0NDRlYWRmMjg5ZWI0YjdmODAyMWIyM2Q0ZGQ4OTQxZjc1N2VmOWVlYjliNjViZjJhNTJmMmMiLCJzZWxlY3RlZCI6IjdmNDY2YzljNGM0NDRlYWRmMjg5ZWI0YjdmODAyMWIyM2Q0ZGQ4OTQxZjc1N2VmOWVlYjliNjViZjJhNTJmMmMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJhZGRUZW1wbGF0ZUJhc2VsaW5lXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYWRkVGVtcGxhdGVCYXNlbGluZVwiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYWRkVGVtcGxhdGVCYXNlbGluZVwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImFkZFRlbXBsYXRlQmFzZWxpbmVcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNDcxNTkxYWQzYWYyYmQ0NmNlODMyNTJiZDIwOWU2MDY0NjczOGYzYWU5ODcwYTk5NjRmZTgyM2I5NzliYTRmYyIsInNlbGVjdGVkIjoiNDcxNTkxYWQzYWYyYmQ0NmNlODMyNTJiZDIwOWU2MDY0NjczOGYzYWU5ODcwYTk5NjRmZTgyM2I5NzliYTRmYyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImFkZFRlbXBsYXRlQmFzZWxpbmVcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJhZGRUZW1wbGF0ZUJhc2VsaW5lXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjU2ZjUzNjNkYzhiZTQyYWI5NDE4Y2FlMDcxNDQyZWI2N2MxMDQ5OTQxYzI0ZmMzM2MzNGFmYmIyMzVjOWFmMDMiLCJzZWxlY3RlZCI6IjU2ZjUzNjNkYzhiZTQyYWI5NDE4Y2FlMDcxNDQyZWI2N2MxMDQ5OTQxYzI0ZmMzM2MzNGFmYmIyMzVjOWFmMDMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJhZGRUZW1wbGF0ZUJhc2VsaW5lXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYWRkVGVtcGxhdGVCYXNlbGluZVwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMGYyMWI1MTZiNjBiNzJkOWUzZGE4N2E0YmQyZGU0Y2Y3OGYzMzZmZGZmNDU0OTNiMjI1OTQyYjZhMjg1ZTY0Iiwic2VsZWN0ZWQiOiIwMGYyMWI1MTZiNjBiNzJkOWUzZGE4N2E0YmQyZGU0Y2Y3OGYzMzZmZGZmNDU0OTNiMjI1OTQyYjZhMjg1ZTY0IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYWRkVGVtcGxhdGVCYXNlbGluZVwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImFkZFRlbXBsYXRlQmFzZWxpbmVcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiZjc1MzNjMDg0ZDBhZWEwYTBiMzQxYTBjOTM1MmU4OWY5OTk2OGYyYTE0NTQwMWM4ZDk1NDY3NTE1NWU3YTIzNSIsInNlbGVjdGVkIjoiZjc1MzNjMDg0ZDBhZWEwYTBiMzQxYTBjOTM1MmU4OWY5OTk2OGYyYTE0NTQwMWM4ZDk1NDY3NTE1NWU3YTIzNSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImFkZFRlbXBsYXRlQmFzZWxpbmVcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJhZGRUZW1wbGF0ZUJhc2VsaW5lXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJhZWNmYTlkZjFhMThiZDU0MzFiMTFjNTNlMmNjYWU1N2RjNTZiYmM3ZDI2YmI1MTJjNGIwYmJkMjIxZTQ2NzdiIiwic2VsZWN0ZWQiOiJhZWNmYTlkZjFhMThiZDU0MzFiMTFjNTNlMmNjYWU1N2RjNTZiYmM3ZDI2YmI1MTJjNGIwYmJkMjIxZTQ2NzdiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYWRkVGVtcGxhdGVCYXNlbGluZVwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJhZGRUZW1wbGF0ZUJhc2VsaW5lXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImFkZFRlbXBsYXRlQmFzZWxpbmVcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImFkZFRlbXBsYXRlQmFzZWxpbmVcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjhmMGQ4ZDcwY2E0OWEzMjc3ODc0MmY4Y2M1YTI0OTQwOGNhNWUwZmU0MDA3NTRiNDkwNjhkZjY3YTI4YjMzMDgiLCJzZWxlY3RlZCI6IjhmMGQ4ZDcwY2E0OWEzMjc3ODc0MmY4Y2M1YTI0OTQwOGNhNWUwZmU0MDA3NTRiNDkwNjhkZjY3YTI4YjMzMDgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJhZGRUZW1wbGF0ZUJhc2VsaW5lXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNjY3NWYwOWQ0ODBiMDhkZDcyZmY5MmNlZTdlMGQyZmZiMzE4YTM4NzJmNzY5ZjQ1NTlmNTA5NTczMmYyNDBiOSIsInNlbGVjdGVkIjoiNjY3NWYwOWQ0ODBiMDhkZDcyZmY5MmNlZTdlMGQyZmZiMzE4YTM4NzJmNzY5ZjQ1NTlmNTA5NTczMmYyNDBiOSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hcmtkb3duSHRtbENvbW1lbnRzXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiYTcwNDU0OGI2ODE3YmQ1Y2I5ZWU0MTQzM2ZiYWU4YWVhODg3Yzg4NDUyMDk0OGE2NDBmZmRjNDlkOGM5YzU3YSIsInNlbGVjdGVkIjoiYTcwNDU0OGI2ODE3YmQ1Y2I5ZWU0MTQzM2ZiYWU4YWVhODg3Yzg4NDUyMDk0OGE2NDBmZmRjNDlkOGM5YzU3YSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hcmtkb3duSHRtbENvbW1lbnRzXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjVmOWUyMTVkYWVkOTNiZTgxNmU3NTc0NDVmMWQ1ZTA2Zjc1MTZlY2RkMjRjNTdmNjg5MmNjM2MwNWQxYzljMzQiLCJzZWxlY3RlZCI6IjVmOWUyMTVkYWVkOTNiZTgxNmU3NTc0NDVmMWQ1ZTA2Zjc1MTZlY2RkMjRjNTdmNjg5MmNjM2MwNWQxYzljMzQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXJrZG93bkh0bWxDb21tZW50c1wiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hcmtkb3duSHRtbENvbW1lbnRzXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXJrZG93bkh0bWxDb21tZW50c1wiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hcmtkb3duSHRtbENvbW1lbnRzXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6IjU1YzliNWYxNGIzNTkwNDE1NjhhZGY5Y2RmMTE4NzE3MzQwMjljNzUxYmVjZDM3NTVkYmVlNzIxMzIwYjM0ODgiLCJzZWxlY3RlZCI6IjU1YzliNWYxNGIzNTkwNDE1NjhhZGY5Y2RmMTE4NzE3MzQwMjljNzUxYmVjZDM3NTVkYmVlNzIxMzIwYjM0ODgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXJrZG93bkh0bWxDb21tZW50c1wiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hcmtkb3duSHRtbENvbW1lbnRzXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6ImZiYjM4YTg5OTlhNjhjZTNiOGZhNTExNjUzN2M3Mzk0MWNkODNmMzIwNjlhZDY2MTllYzgxYTJjMTFmYmVjN2IiLCJzZWxlY3RlZCI6ImZiYjM4YTg5OTlhNjhjZTNiOGZhNTExNjUzN2M3Mzk0MWNkODNmMzIwNjlhZDY2MTllYzgxYTJjMTFmYmVjN2IiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXJrZG93bkh0bWxDb21tZW50c1wiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hcmtkb3duSHRtbENvbW1lbnRzXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6ImU3MmYwNWY3YTU5ZjRiYmJhNWI1MjA1OWUyYzIyNjhkYjM4MGI3OGViMjNiMjZmMDgyMGE3YTUxODg5NjM1NzUiLCJzZWxlY3RlZCI6ImU3MmYwNWY3YTU5ZjRiYmJhNWI1MjA1OWUyYzIyNjhkYjM4MGI3OGViMjNiMjZmMDgyMGE3YTUxODg5NjM1NzUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXJrZG93bkh0bWxDb21tZW50c1wiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hcmtkb3duSHRtbENvbW1lbnRzXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6ImUzYzI1MWZjMGUwNzBkMzAxY2RhYTZkOTFjMmE2ZGY2MWU0ZjcwNTg0OWM5YTQ1NWRiMTYwZTA5N2FhNDQwNzgiLCJzZWxlY3RlZCI6ImUzYzI1MWZjMGUwNzBkMzAxY2RhYTZkOTFjMmE2ZGY2MWU0ZjcwNTg0OWM5YTQ1NWRiMTYwZTA5N2FhNDQwNzgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXJrZG93bkh0bWxDb21tZW50c1wiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hcmtkb3duSHRtbENvbW1lbnRzXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiI3N2IxMmVhNmFhMjQwNzZhZDhiYzg4MzRkNWM2YmFlZTU4MmYzN2RkYjVmMzUzMjNhODEwM2QyN2VkYWRkYzJkIiwic2VsZWN0ZWQiOiI3N2IxMmVhNmFhMjQwNzZhZDhiYzg4MzRkNWM2YmFlZTU4MmYzN2RkYjVmMzUzMjNhODEwM2QyN2VkYWRkYzJkIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWFya2Rvd25IdG1sQ29tbWVudHNcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWFya2Rvd25IdG1sQ29tbWVudHNcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWFya2Rvd25IdG1sQ29tbWVudHNcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hcmtkb3duSHRtbENvbW1lbnRzXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJmNGYwMTNiNzZhOWRmNjhiZmMzNjMwN2JmMzFiYjJmOGY2YjU3ZWU4NGJhN2UyMjQ2NTNjNjg4ZDYzZDNhYTk4Iiwic2VsZWN0ZWQiOiJmNGYwMTNiNzZhOWRmNjhiZmMzNjMwN2JmMzFiYjJmOGY2YjU3ZWU4NGJhN2UyMjQ2NTNjNjg4ZDYzZDNhYTk4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWFya2Rvd25IdG1sQ29tbWVudHNcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4Iiwic2VsZWN0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWFza01hcmtkb3duUmFuZ2VzXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiZjJjMzM3YjVjOTllODRkYTVmOGQ2ODU4YTMzY2ZjNDg5MTJhMjZmYTI2MTUwMjliMjA4MDQ1OGZhNTkwMGNjZSIsInNlbGVjdGVkIjoiZjJjMzM3YjVjOTllODRkYTVmOGQ2ODU4YTMzY2ZjNDg5MTJhMjZmYTI2MTUwMjliMjA4MDQ1OGZhNTkwMGNjZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hc2tNYXJrZG93blJhbmdlc1wiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiI1OTViY2UzYzk5NTEyZTI4YzVhMWMyYzM2ZGI4MzU3YzgzYzBlNjhiMjJmMDY3OGE3M2RjMmY5ZTNkODczOTM1Iiwic2VsZWN0ZWQiOiI1OTViY2UzYzk5NTEyZTI4YzVhMWMyYzM2ZGI4MzU3YzgzYzBlNjhiMjJmMDY3OGE3M2RjMmY5ZTNkODczOTM1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWFza01hcmtkb3duUmFuZ2VzXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWFza01hcmtkb3duUmFuZ2VzXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXNrTWFya2Rvd25SYW5nZXNcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXNrTWFya2Rvd25SYW5nZXNcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiMGY5OGQ4MDUxNGQ0OTRhN2EyNTU4OTczYzQ1MzFlNDAzMjliNWUxYmIyNTQyMjkzOWY5M2ZkZDMxMTBmMjdlYyIsInNlbGVjdGVkIjoiMGY5OGQ4MDUxNGQ0OTRhN2EyNTU4OTczYzQ1MzFlNDAzMjliNWUxYmIyNTQyMjkzOWY5M2ZkZDMxMTBmMjdlYyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hc2tNYXJrZG93blJhbmdlc1wiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hc2tNYXJrZG93blJhbmdlc1wiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiI1NmY1MzYzZGM4YmU0MmFiOTQxOGNhZTA3MTQ0MmViNjdjMTA0OTk0MWMyNGZjMzNjMzRhZmJiMjM1YzlhZjAzIiwic2VsZWN0ZWQiOiI1NmY1MzYzZGM4YmU0MmFiOTQxOGNhZTA3MTQ0MmViNjdjMTA0OTk0MWMyNGZjMzNjMzRhZmJiMjM1YzlhZjAzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWFza01hcmtkb3duUmFuZ2VzXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWFza01hcmtkb3duUmFuZ2VzXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6ImViYzVhMjM0NDVlYTBjYWZhOWI5MjM2MzYyYTYwZTI3MmJmYjgxNzY3Y2QyMWE0OTU5Y2ZlMjc5NzgwZTJhOGMiLCJzZWxlY3RlZCI6ImViYzVhMjM0NDVlYTBjYWZhOWI5MjM2MzYyYTYwZTI3MmJmYjgxNzY3Y2QyMWE0OTU5Y2ZlMjc5NzgwZTJhOGMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXNrTWFya2Rvd25SYW5nZXNcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXNrTWFya2Rvd25SYW5nZXNcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMzRkNmJhYWMyNGQ2YmY3NTNmMzE3NGI5NjllOTVkZTdkY2ZiMGY2NzQ3MWUzOTk4ZjM1ZmVjNGU4YzE4YWVjMSIsInNlbGVjdGVkIjoiMzRkNmJhYWMyNGQ2YmY3NTNmMzE3NGI5NjllOTVkZTdkY2ZiMGY2NzQ3MWUzOTk4ZjM1ZmVjNGU4YzE4YWVjMSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hc2tNYXJrZG93blJhbmdlc1wiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hc2tNYXJrZG93blJhbmdlc1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiOGU5MmE3N2FjN2Y1YzA2MGY4OGZhMzYzYTRjM2E3NjY1MzE0ZWUzNTVkN2VmNjIxZjEyMTY5MjJhMWY5NTcxZiIsInNlbGVjdGVkIjoiOGU5MmE3N2FjN2Y1YzA2MGY4OGZhMzYzYTRjM2E3NjY1MzE0ZWUzNTVkN2VmNjIxZjEyMTY5MjJhMWY5NTcxZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hc2tNYXJrZG93blJhbmdlc1wiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXNrTWFya2Rvd25SYW5nZXNcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWFza01hcmtkb3duUmFuZ2VzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXNrTWFya2Rvd25SYW5nZXNcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjJkNzk4MjdjOThhNzQzMDVkZjFmNGZjNjA4ZDMxNmQzNDRhNWE5OGIwZWQ3MjFiZTRkMDBiMTliOTJjMWU2MTQiLCJzZWxlY3RlZCI6IjJkNzk4MjdjOThhNzQzMDVkZjFmNGZjNjA4ZDMxNmQzNDRhNWE5OGIwZWQ3MjFiZTRkMDBiMTliOTJjMWU2MTQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXNrTWFya2Rvd25SYW5nZXNcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4Iiwic2VsZWN0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4IiwiY29uZmlybWVkIjp0cnVlfX0 -->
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
