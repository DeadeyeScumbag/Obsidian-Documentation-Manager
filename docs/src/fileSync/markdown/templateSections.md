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
  - "[documentationHealth](src/fileSync/markdown/documentationHealth.md)"
  - "[healthIssueRanges](src/fileSync/markdown/healthIssueRanges.md)"
  - "[obsidianLinks](src/fileSync/markdown/obsidianLinks.md)"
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
// markdown: string (required) - The Markdown content to parse.
const result = markdownEvents(markdown);
// result: Event[]
```
<!-- /id:example -->
<!-- odm:example-hash:7d9475a3e85011a769d3267cef975d472952caae485976fff4b4680a37cc1eef -->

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
// markdown: string (required) - The Markdown content.
// preserveColumns: boolean (required) - Whether masked characters should be replaced with spaces.
const result = maskObsidianComments(markdown, preserveColumns);
// result: string
```
<!-- /id:example -->
<!-- odm:example-hash:ebaadab36019a9ee34b24fddd6f6ee372752ef69ca1cf74824bfc6fa76dc273b -->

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
    .filter`, `markdownEvents`, `markdown.indexOf`, `Math.max`, `markdown.lastIndexOf`, `/^[ \t]*(?:>[ \t]*)*$/.test`, `markdown.slice`, `markdown.slice(start).search`, `ranges.push`, `ranges.reverse`, `result.slice`, `result.slice(start, end).replace`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:37d147cb613be136f9b16267735f1e368c37108cf12ab67582a909e77f00fcf1 -->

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
// markdown: string (required) - The Markdown content.
const result = maskMarkdownExamples(markdown);
// result: string
```
<!-- /id:example -->
<!-- odm:example-hash:b3672b433f959bf834661b5ec8d04e26b928163bd1aecd8660fbbcd527acaa1d -->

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
    .filter`, `markdownEvents`, `ranges.reverse`, `masked.slice`, `masked.slice(start, end).replace`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:86020dfda583dab8aa900b2e8bf7d4aa579dad485e638f6145365e58c1031c61 -->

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
// markdown: string (required) - The Markdown content.
const result = parseMarkedSections(markdown);
// result: MarkedSection[]
```
<!-- /id:example -->
<!-- odm:example-hash:d9cdcb671a49cb4c4e3562c9a0eac8e54983ccfc382ea8009154e92002dc26a8 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `markdown.includes`, `maskObsidianComments`, `markdownEvents`, `masked.slice(offset, token.start.offset).replace`, `masked.slice`, `masked.slice(offset).replace`, `visit`, `parseFragment`, `markers.sort`, `stack.pop`, `sections.push`, `seen.has`, `seen.add`, `stack.push`, `sections.sort`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:c29eeb5a246c05f3f7e7cbe380785caedbc3822b07d744228e899147e60edd7f -->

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
// markdown: string (required) - The Markdown content.
// includeContainerHeadings: boolean (optional; default: false) - Whether to include headings inside containers.
const result = parseTemplateSections(markdown, includeContainerHeadings);
// result: TemplateSection[]
```
<!-- /id:example -->
<!-- odm:example-hash:fb2d9d3b257cf3a813034df5cedf4aafed3a682118786f7e4e93f05dfb98b723 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `lineOffsets`, `maskObsidianComments`, `markdownEvents(masked)
    .filter(([event, token]) => event === "enter" && token.type === "mathFlow")
    .map`, `markdownEvents(masked)
    .filter`, `markdownEvents`, `mathBlocks.reverse`, `masked.slice`, `masked.slice(start, end).replace`, `parser.parse`, `Number`, `token.tag.slice`, `stack.pop`, `JSON.stringify`, `counts.get`, `counts.set`, `stack.push`, `sections.push`, `stack.map`, `markdown.slice`, `section.path.some`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:40aeb108a3ba640bd9846f546b92226c66a7470d39040f15995270a90e28999a -->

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
// componentType: string (required) - The component kind associated with the template.
// template: string (required) - The template Markdown.
const result = createTemplateBaseline(componentType, template);
// result: TemplateBaseline
```
<!-- /id:example -->
<!-- odm:example-hash:39a56fec72e723c0fb36e85f5a933b57eb8e1602a575ae6afc19e02a88ed2e74 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `parseTemplateSections(template).map`, `parseTemplateSections`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:73a379d288595e07bfda62787aaefc741daf2234ff9c147666f30a7b6220f5cf -->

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
// header: string (required) - The Markdown header.
const result = readTemplateBaseline(header);
// result: { header: string; baseline?: TemplateBaseline; }
```
<!-- /id:example -->
<!-- odm:example-hash:49b53afe803fc6e616e6597669449d9180547c4e4ca5d393287bc5476487b6c4 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `header.matchAll`, `/^[A-Za-z0-9_-]+$/.test`, `JSON.parse`, `Buffer.from(encoded, "base64url").toString`, `Buffer.from`, `isTemplateBaseline`, `header.replace`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:0a9d77e0ba12fb2dd9c0f385fe1d2a73f9b0615837f8862a9b66a7070c9f27b2 -->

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
// header: string (required) - The Markdown header.
// baseline: TemplateBaseline (required) - The baseline to encode.
const result = addTemplateBaseline(header, baseline);
// result: string
```
<!-- /id:example -->
<!-- odm:example-hash:96a3b509ce32ccb494c26647cf352e8ea4d08d59955bb26d3e5d32fb230b1cfa -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `Buffer.from(JSON.stringify(baseline)).toString`, `Buffer.from`, `JSON.stringify`, `header.trimEnd`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:15551bed270d65f2d5dd69a583cab46397b0396a0d42bebf0974e3babd6c612c -->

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

## Bugs
---
<!-- id:bugs -->

<!-- /id:bugs -->
<!-- component-type:generic -->

<!-- odm:generated-baseline:eyJbXCJtYXJrZG93bkV2ZW50c1wiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjFhY2JkZTc3YjM2NWU5MmZjZjE2ZTkwMWFhM2FkOGU0ZDE2NmU3MjE5NjlhZTExYzI3MmZhYTM0Y2VmZThjNGEiLCJzZWxlY3RlZCI6IjFhY2JkZTc3YjM2NWU5MmZjZjE2ZTkwMWFhM2FkOGU0ZDE2NmU3MjE5NjlhZTExYzI3MmZhYTM0Y2VmZThjNGEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXJrZG93bkV2ZW50c1wiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlN2M4MGE4NmViMWU3YzE2ZTM2ZDcyMjYwNWVkNmU0Zjk0YmE5Nzg3Y2YzN2I3Y2Y4OGE3NjZkMDBjMWFhMWQ2Iiwic2VsZWN0ZWQiOiJlN2M4MGE4NmViMWU3YzE2ZTM2ZDcyMjYwNWVkNmU0Zjk0YmE5Nzg3Y2YzN2I3Y2Y4OGE3NjZkMDBjMWFhMWQ2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWFya2Rvd25FdmVudHNcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXJrZG93bkV2ZW50c1wiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWFya2Rvd25FdmVudHNcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXJrZG93bkV2ZW50c1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI2YzExN2I0ZGU1ZTliZjMzYWQyMjRiNTc0MDk2OGE2NDIwZjg0MTRkYzU1N2I4ZDBhZDljNDkzYjg2Y2E1ZTc4Iiwic2VsZWN0ZWQiOiI2YzExN2I0ZGU1ZTliZjMzYWQyMjRiNTc0MDk2OGE2NDIwZjg0MTRkYzU1N2I4ZDBhZDljNDkzYjg2Y2E1ZTc4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWFya2Rvd25FdmVudHNcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXJrZG93bkV2ZW50c1wiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIxYzc5ZWUyMDI4YmFkZGY1ODNmNmJmMzg2OTJlOTFhYWE0ODYxNTgyZTMwY2RjMDJhODBjN2JhYTBmMGYyYmQ5Iiwic2VsZWN0ZWQiOiIxYzc5ZWUyMDI4YmFkZGY1ODNmNmJmMzg2OTJlOTFhYWE0ODYxNTgyZTMwY2RjMDJhODBjN2JhYTBmMGYyYmQ5IiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWFya2Rvd25FdmVudHNcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXJrZG93bkV2ZW50c1wiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3YzJjOGI4ODc3ZWMzMmY5ODhiMzYxZWVkMjk5OWJkMjg1NzI4YTE4MzhjNWNhYzk0MjUwYmFkMmVmNmNiMjE4Iiwic2VsZWN0ZWQiOiI3YzJjOGI4ODc3ZWMzMmY5ODhiMzYxZWVkMjk5OWJkMjg1NzI4YTE4MzhjNWNhYzk0MjUwYmFkMmVmNmNiMjE4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWFya2Rvd25FdmVudHNcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXJrZG93bkV2ZW50c1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3ZDk0NzVhM2U4NTAxMWE3NjlkMzI2N2NlZjk3NWQ0NzI5NTJjYWFlNDg1OTc2ZmZmNGI0NjgwYTM3Y2MxZWVmIiwic2VsZWN0ZWQiOiI3ZDk0NzVhM2U4NTAxMWE3NjlkMzI2N2NlZjk3NWQ0NzI5NTJjYWFlNDg1OTc2ZmZmNGI0NjgwYTM3Y2MxZWVmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWFya2Rvd25FdmVudHNcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXJrZG93bkV2ZW50c1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiZmI0OTQ1ZmI3ODg3ZjIwNDE4MTMyYWVjMTQ0ZGYxMDM5YjYwNjA4ODk1MWI5ZGZkMzliNzZmZDE0NDVlOTUxYSIsInNlbGVjdGVkIjoiZmI0OTQ1ZmI3ODg3ZjIwNDE4MTMyYWVjMTQ0ZGYxMDM5YjYwNjA4ODk1MWI5ZGZkMzliNzZmZDE0NDVlOTUxYSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hcmtkb3duRXZlbnRzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hcmtkb3duRXZlbnRzXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hcmtkb3duRXZlbnRzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXJrZG93bkV2ZW50c1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYzgwNmQ2YzBhZGNkM2E4NTY1MjFhODUzZjEyZWIzMTZhMDVjNmNiYmQ3Yzc4YzdiZjMyZWUwZDIwYTk5MjVmMyIsInNlbGVjdGVkIjoiYzgwNmQ2YzBhZGNkM2E4NTY1MjFhODUzZjEyZWIzMTZhMDVjNmNiYmQ3Yzc4YzdiZjMyZWUwZDIwYTk5MjVmMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hcmtkb3duRXZlbnRzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiY2MzMmQ5ODBiOTc1NmE2NWI3MzFhYjRjYTI0ZTk0YjM4Zjk5N2YzNGM0ODNiODlmZDFhOTFjOGVjYjA3ODMwMyIsInNlbGVjdGVkIjoiY2MzMmQ5ODBiOTc1NmE2NWI3MzFhYjRjYTI0ZTk0YjM4Zjk5N2YzNGM0ODNiODlmZDFhOTFjOGVjYjA3ODMwMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hc2tPYnNpZGlhbkNvbW1lbnRzXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiNWZkYzhiZTBmMjc1NWY3YWFhMmMyZDQ3MDk3MGNmZDE0MzMwZjRiMDU3ZGU3YjQ4YjgwMmRlNjk4MzczYTRmNCIsInNlbGVjdGVkIjoiNWZkYzhiZTBmMjc1NWY3YWFhMmMyZDQ3MDk3MGNmZDE0MzMwZjRiMDU3ZGU3YjQ4YjgwMmRlNjk4MzczYTRmNCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hc2tPYnNpZGlhbkNvbW1lbnRzXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjY5ZTRmMTM2ODZkNTAxMzc3YjU1NzViYzQwZjE2ODE3NzdhOTkwNjMzOTQ0YzFjNDEwMTBjN2FjNzBmOGE3NWMiLCJzZWxlY3RlZCI6IjY5ZTRmMTM2ODZkNTAxMzc3YjU1NzViYzQwZjE2ODE3NzdhOTkwNjMzOTQ0YzFjNDEwMTBjN2FjNzBmOGE3NWMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXNrT2JzaWRpYW5Db21tZW50c1wiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hc2tPYnNpZGlhbkNvbW1lbnRzXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXNrT2JzaWRpYW5Db21tZW50c1wiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hc2tPYnNpZGlhbkNvbW1lbnRzXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijg0ZGZiYTlhYjg4NWIyNDhiNDQ2YzAxYTdjN2I0NTgxY2RmMDRmNWFkMmYzZDRlMGMxYzZjZjdlOTA2NDY2Y2UiLCJzZWxlY3RlZCI6Ijg0ZGZiYTlhYjg4NWIyNDhiNDQ2YzAxYTdjN2I0NTgxY2RmMDRmNWFkMmYzZDRlMGMxYzZjZjdlOTA2NDY2Y2UiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXNrT2JzaWRpYW5Db21tZW50c1wiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hc2tPYnNpZGlhbkNvbW1lbnRzXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjU2ZjUzNjNkYzhiZTQyYWI5NDE4Y2FlMDcxNDQyZWI2N2MxMDQ5OTQxYzI0ZmMzM2MzNGFmYmIyMzVjOWFmMDMiLCJzZWxlY3RlZCI6IjU2ZjUzNjNkYzhiZTQyYWI5NDE4Y2FlMDcxNDQyZWI2N2MxMDQ5OTQxYzI0ZmMzM2MzNGFmYmIyMzVjOWFmMDMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXNrT2JzaWRpYW5Db21tZW50c1wiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hc2tPYnNpZGlhbkNvbW1lbnRzXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6IjYxOTJiY2Y1ODdmMGRjNjFjYzM1ZTBhZjFmZDI3ZmFmZWU3MDI3MjU4MTkyMGIzODdkMzM0YWZhY2ZlYjI2MjAiLCJzZWxlY3RlZCI6IjYxOTJiY2Y1ODdmMGRjNjFjYzM1ZTBhZjFmZDI3ZmFmZWU3MDI3MjU4MTkyMGIzODdkMzM0YWZhY2ZlYjI2MjAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXNrT2JzaWRpYW5Db21tZW50c1wiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hc2tPYnNpZGlhbkNvbW1lbnRzXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6ImViYWFkYWIzNjAxOWE5ZWUzNGIyNGZkZGQ2ZjZlZTM3Mjc1MmVmNjljYTFjZjc0ODI0YmZjNmZhNzZkYzI3M2IiLCJzZWxlY3RlZCI6ImViYWFkYWIzNjAxOWE5ZWUzNGIyNGZkZGQ2ZjZlZTM3Mjc1MmVmNjljYTFjZjc0ODI0YmZjNmZhNzZkYzI3M2IiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXNrT2JzaWRpYW5Db21tZW50c1wiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hc2tPYnNpZGlhbkNvbW1lbnRzXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIzN2QxNDdjYjYxM2JlMTM2ZjliMTYyNjc3MzVmMWUzNjhjMzcxMDhjZjEyYWI2NzU4MmE5MDllNzdmMDBmY2YxIiwic2VsZWN0ZWQiOiIzN2QxNDdjYjYxM2JlMTM2ZjliMTYyNjc3MzVmMWUzNjhjMzcxMDhjZjEyYWI2NzU4MmE5MDllNzdmMDBmY2YxIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWFza09ic2lkaWFuQ29tbWVudHNcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWFza09ic2lkaWFuQ29tbWVudHNcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWFza09ic2lkaWFuQ29tbWVudHNcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hc2tPYnNpZGlhbkNvbW1lbnRzXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWFza09ic2lkaWFuQ29tbWVudHNcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJjYzMyZDk4MGI5NzU2YTY1YjczMWFiNGNhMjRlOTRiMzhmOTk3ZjM0YzQ4M2I4OWZkMWE5MWM4ZWNiMDc4MzAzIiwic2VsZWN0ZWQiOiJjYzMyZDk4MGI5NzU2YTY1YjczMWFiNGNhMjRlOTRiMzhmOTk3ZjM0YzQ4M2I4OWZkMWE5MWM4ZWNiMDc4MzAzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWFza01hcmtkb3duRXhhbXBsZXNcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiI5ZGU4NTk3NGNkZTRhMTMzNmM1ZmRkMTFhNDY5ODM4ZTE5YTI4MzMyNGNhNTZhZWQ2NDIyZTQ2ZGE0YTA4MDM3Iiwic2VsZWN0ZWQiOiI5ZGU4NTk3NGNkZTRhMTMzNmM1ZmRkMTFhNDY5ODM4ZTE5YTI4MzMyNGNhNTZhZWQ2NDIyZTQ2ZGE0YTA4MDM3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWFza01hcmtkb3duRXhhbXBsZXNcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiYjMyM2MzZDk1NTgzYWJkOTY5ZjlmYWE5NDNmMTljYjhkYmUzMjRkZjc2N2VmMzllMWEyM2JhNDA5ZTRkMTE4NiIsInNlbGVjdGVkIjoiYjMyM2MzZDk1NTgzYWJkOTY5ZjlmYWE5NDNmMTljYjhkYmUzMjRkZjc2N2VmMzllMWEyM2JhNDA5ZTRkMTE4NiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hc2tNYXJrZG93bkV4YW1wbGVzXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWFza01hcmtkb3duRXhhbXBsZXNcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hc2tNYXJrZG93bkV4YW1wbGVzXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWFza01hcmtkb3duRXhhbXBsZXNcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNTVjOWI1ZjE0YjM1OTA0MTU2OGFkZjljZGYxMTg3MTczNDAyOWM3NTFiZWNkMzc1NWRiZWU3MjEzMjBiMzQ4OCIsInNlbGVjdGVkIjoiNTVjOWI1ZjE0YjM1OTA0MTU2OGFkZjljZGYxMTg3MTczNDAyOWM3NTFiZWNkMzc1NWRiZWU3MjEzMjBiMzQ4OCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hc2tNYXJrZG93bkV4YW1wbGVzXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWFza01hcmtkb3duRXhhbXBsZXNcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiNTZmNTM2M2RjOGJlNDJhYjk0MThjYWUwNzE0NDJlYjY3YzEwNDk5NDFjMjRmYzMzYzM0YWZiYjIzNWM5YWYwMyIsInNlbGVjdGVkIjoiNTZmNTM2M2RjOGJlNDJhYjk0MThjYWUwNzE0NDJlYjY3YzEwNDk5NDFjMjRmYzMzYzM0YWZiYjIzNWM5YWYwMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hc2tNYXJrZG93bkV4YW1wbGVzXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWFza01hcmtkb3duRXhhbXBsZXNcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiZGQ1MTY0NWE1YzM5MmM4NWFkYTVhMGJiYmI2ZGU1MjhhN2ZkODY3NWY0MzRhYjJiYjA0NTRjOWQ2YWUwZjEzYSIsInNlbGVjdGVkIjoiZGQ1MTY0NWE1YzM5MmM4NWFkYTVhMGJiYmI2ZGU1MjhhN2ZkODY3NWY0MzRhYjJiYjA0NTRjOWQ2YWUwZjEzYSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hc2tNYXJrZG93bkV4YW1wbGVzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWFza01hcmtkb3duRXhhbXBsZXNcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiYjM2NzJiNDMzZjk1OWJmODM0NjYxYjVlYzhkMDRlMjZiOTI4MTYzYmQxYWVjZDg2NjBmYmJjZDUyN2FjYWExZCIsInNlbGVjdGVkIjoiYjM2NzJiNDMzZjk1OWJmODM0NjYxYjVlYzhkMDRlMjZiOTI4MTYzYmQxYWVjZDg2NjBmYmJjZDUyN2FjYWExZCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hc2tNYXJrZG93bkV4YW1wbGVzXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWFza01hcmtkb3duRXhhbXBsZXNcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6Ijg2MDIwZGZkYTU4M2RhYjhhYTkwMGIyZThiZjdkNGFhNTc5ZGFkNDg1ZTYzOGY2MTQ1MzY1ZTU4YzEwMzFjNjEiLCJzZWxlY3RlZCI6Ijg2MDIwZGZkYTU4M2RhYjhhYTkwMGIyZThiZjdkNGFhNTc5ZGFkNDg1ZTYzOGY2MTQ1MzY1ZTU4YzEwMzFjNjEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXNrTWFya2Rvd25FeGFtcGxlc1wiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXNrTWFya2Rvd25FeGFtcGxlc1wiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXNrTWFya2Rvd25FeGFtcGxlc1wiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWFza01hcmtkb3duRXhhbXBsZXNcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXNrTWFya2Rvd25FeGFtcGxlc1wiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImNjMzJkOTgwYjk3NTZhNjViNzMxYWI0Y2EyNGU5NGIzOGY5OTdmMzRjNDgzYjg5ZmQxYTkxYzhlY2IwNzgzMDMiLCJzZWxlY3RlZCI6ImNjMzJkOTgwYjk3NTZhNjViNzMxYWI0Y2EyNGU5NGIzOGY5OTdmMzRjNDgzYjg5ZmQxYTkxYzhlY2IwNzgzMDMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwYXJzZU1hcmtlZFNlY3Rpb25zXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiMmQyYmViOWU1NTkzOWFhYWE3MzYxZGFiY2FhOTc2NzAyYThlNjYwZjY4YTE4ODRhYzI0MmQ4ZjJhMTZkY2M3ZSIsInNlbGVjdGVkIjoiMmQyYmViOWU1NTkzOWFhYWE3MzYxZGFiY2FhOTc2NzAyYThlNjYwZjY4YTE4ODRhYzI0MmQ4ZjJhMTZkY2M3ZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInBhcnNlTWFya2VkU2VjdGlvbnNcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiM2U1MTMxNmY3YzYzOTNiYjlhMWZjNzViNTgzYTk1MmE4NWI2YjJmM2EzYTQ0MTBkMDNmNTQ2NjE1MDZiNTcxNiIsInNlbGVjdGVkIjoiM2U1MTMxNmY3YzYzOTNiYjlhMWZjNzViNTgzYTk1MmE4NWI2YjJmM2EzYTQ0MTBkMDNmNTQ2NjE1MDZiNTcxNiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInBhcnNlTWFya2VkU2VjdGlvbnNcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwYXJzZU1hcmtlZFNlY3Rpb25zXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwYXJzZU1hcmtlZFNlY3Rpb25zXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicGFyc2VNYXJrZWRTZWN0aW9uc1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI1NWM5YjVmMTRiMzU5MDQxNTY4YWRmOWNkZjExODcxNzM0MDI5Yzc1MWJlY2QzNzU1ZGJlZTcyMTMyMGIzNDg4Iiwic2VsZWN0ZWQiOiI1NWM5YjVmMTRiMzU5MDQxNTY4YWRmOWNkZjExODcxNzM0MDI5Yzc1MWJlY2QzNzU1ZGJlZTcyMTMyMGIzNDg4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicGFyc2VNYXJrZWRTZWN0aW9uc1wiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInBhcnNlTWFya2VkU2VjdGlvbnNcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiYzQ3N2E2M2Y3MTk5MDNhNGFmMDZlMWE5MDhiNDgxZDc0ZWFmZWQ3ZDEzNzQ5NDljNTBiYmQ2N2UzMTljOGU5YyIsInNlbGVjdGVkIjoiYzQ3N2E2M2Y3MTk5MDNhNGFmMDZlMWE5MDhiNDgxZDc0ZWFmZWQ3ZDEzNzQ5NDljNTBiYmQ2N2UzMTljOGU5YyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInBhcnNlTWFya2VkU2VjdGlvbnNcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwYXJzZU1hcmtlZFNlY3Rpb25zXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6IjNkZWQ3NjJkOTI4MGNlNzUwOWY1MDU4YTcwNjVhMThkODBhZTM2NTBhNmU3YmUyYTVlMzc3N2Y1OGRhMDk0ZTkiLCJzZWxlY3RlZCI6IjNkZWQ3NjJkOTI4MGNlNzUwOWY1MDU4YTcwNjVhMThkODBhZTM2NTBhNmU3YmUyYTVlMzc3N2Y1OGRhMDk0ZTkiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwYXJzZU1hcmtlZFNlY3Rpb25zXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicGFyc2VNYXJrZWRTZWN0aW9uc1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJkOWNkY2I2NzFhNDljYjRjNGUzNTYyYzlhMGVhYzhlNTQ5ODNjY2ZjMzgyZWE4MDA5MTU0ZTkyMDAyZGMyNmE4Iiwic2VsZWN0ZWQiOiJkOWNkY2I2NzFhNDljYjRjNGUzNTYyYzlhMGVhYzhlNTQ5ODNjY2ZjMzgyZWE4MDA5MTU0ZTkyMDAyZGMyNmE4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicGFyc2VNYXJrZWRTZWN0aW9uc1wiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInBhcnNlTWFya2VkU2VjdGlvbnNcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6ImMyOWVlYjVhMjQ2YzA1ZjNmN2U3Y2JlMzgwNzg1Y2FlZGJjMzgyMmIwN2Q3NDQyMjhlODk5MTQ3ZTYwZWRkN2YiLCJzZWxlY3RlZCI6ImMyOWVlYjVhMjQ2YzA1ZjNmN2U3Y2JlMzgwNzg1Y2FlZGJjMzgyMmIwN2Q3NDQyMjhlODk5MTQ3ZTYwZWRkN2YiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwYXJzZU1hcmtlZFNlY3Rpb25zXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInBhcnNlTWFya2VkU2VjdGlvbnNcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicGFyc2VNYXJrZWRTZWN0aW9uc1wiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicGFyc2VNYXJrZWRTZWN0aW9uc1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiZjRmMDEzYjc2YTlkZjY4YmZjMzYzMDdiZjMxYmIyZjhmNmI1N2VlODRiYTdlMjI0NjUzYzY4OGQ2M2QzYWE5OCIsInNlbGVjdGVkIjoiZjRmMDEzYjc2YTlkZjY4YmZjMzYzMDdiZjMxYmIyZjhmNmI1N2VlODRiYTdlMjI0NjUzYzY4OGQ2M2QzYWE5OCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInBhcnNlTWFya2VkU2VjdGlvbnNcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJjYzMyZDk4MGI5NzU2YTY1YjczMWFiNGNhMjRlOTRiMzhmOTk3ZjM0YzQ4M2I4OWZkMWE5MWM4ZWNiMDc4MzAzIiwic2VsZWN0ZWQiOiJjYzMyZDk4MGI5NzU2YTY1YjczMWFiNGNhMjRlOTRiMzhmOTk3ZjM0YzQ4M2I4OWZkMWE5MWM4ZWNiMDc4MzAzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicGFyc2VUZW1wbGF0ZVNlY3Rpb25zXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiOTE0ZjZhODNmZGJjNzhlODIyMGExNTBmMDhlZTBkM2QxYjI1MWVmYTIwMTMzMTI5MzU2NmQxYmFjZjlmY2JmNSIsInNlbGVjdGVkIjoiOTE0ZjZhODNmZGJjNzhlODIyMGExNTBmMDhlZTBkM2QxYjI1MWVmYTIwMTMzMTI5MzU2NmQxYmFjZjlmY2JmNSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInBhcnNlVGVtcGxhdGVTZWN0aW9uc1wiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiI1NTNkZDFmMDk1MTFiNTMyMDE2ZTJjOGVlMDM1MDRkMTU3NTBkMWNmNDE1ZGFhNzZiMTdkNzljNzA2NTE0YTJmIiwic2VsZWN0ZWQiOiI1NTNkZDFmMDk1MTFiNTMyMDE2ZTJjOGVlMDM1MDRkMTU3NTBkMWNmNDE1ZGFhNzZiMTdkNzljNzA2NTE0YTJmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicGFyc2VUZW1wbGF0ZVNlY3Rpb25zXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicGFyc2VUZW1wbGF0ZVNlY3Rpb25zXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwYXJzZVRlbXBsYXRlU2VjdGlvbnNcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwYXJzZVRlbXBsYXRlU2VjdGlvbnNcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiZWRlZTFhY2FlNTJmMDZiMTRhYTUyMGE0MTc0NjdhZDU3MDEwYmE4YzQ3NzAyODExZjZlN2Q4NjdlZTE2YzJlZSIsInNlbGVjdGVkIjoiZWRlZTFhY2FlNTJmMDZiMTRhYTUyMGE0MTc0NjdhZDU3MDEwYmE4YzQ3NzAyODExZjZlN2Q4NjdlZTE2YzJlZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInBhcnNlVGVtcGxhdGVTZWN0aW9uc1wiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInBhcnNlVGVtcGxhdGVTZWN0aW9uc1wiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiJkMWJjYzM0MDQ5ODU4ZGIzMDA4ZDkzYzAwNDE1ZDFhOGRjMjNkM2M4NzY4NGI4OWUxYjdlNjE4OTNjMDFlNTgyIiwic2VsZWN0ZWQiOiJkMWJjYzM0MDQ5ODU4ZGIzMDA4ZDkzYzAwNDE1ZDFhOGRjMjNkM2M4NzY4NGI4OWUxYjdlNjE4OTNjMDFlNTgyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicGFyc2VUZW1wbGF0ZVNlY3Rpb25zXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicGFyc2VUZW1wbGF0ZVNlY3Rpb25zXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6IjJmMzgyNWM1ZDFjNzhiZTE5ZWFhNzlhZmMxYmQ1MWQ3NWJlZjdiZjcwZWQ5N2I5MTY5NjBlNTRlZTlkODI1MGIiLCJzZWxlY3RlZCI6IjJmMzgyNWM1ZDFjNzhiZTE5ZWFhNzlhZmMxYmQ1MWQ3NWJlZjdiZjcwZWQ5N2I5MTY5NjBlNTRlZTlkODI1MGIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwYXJzZVRlbXBsYXRlU2VjdGlvbnNcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwYXJzZVRlbXBsYXRlU2VjdGlvbnNcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiZmIyZDlkM2IyNTdjZjNhODEzMDM0ZGY1Y2VkZjRhYWZlZDNhNjgyMTE4Nzg2ZjdlNGU5M2YwNWRmYjk4YjcyMyIsInNlbGVjdGVkIjoiZmIyZDlkM2IyNTdjZjNhODEzMDM0ZGY1Y2VkZjRhYWZlZDNhNjgyMTE4Nzg2ZjdlNGU5M2YwNWRmYjk4YjcyMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInBhcnNlVGVtcGxhdGVTZWN0aW9uc1wiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInBhcnNlVGVtcGxhdGVTZWN0aW9uc1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiNDBhZWIxMDhhM2JhNjQwYmQ5ODQ2ZjU0NmI5MjIyNmM2NmE3NDcwZDM5MDQwZjE1OTk1MjcwYTkwZTI4OTk5YSIsInNlbGVjdGVkIjoiNDBhZWIxMDhhM2JhNjQwYmQ5ODQ2ZjU0NmI5MjIyNmM2NmE3NDcwZDM5MDQwZjE1OTk1MjcwYTkwZTI4OTk5YSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInBhcnNlVGVtcGxhdGVTZWN0aW9uc1wiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwYXJzZVRlbXBsYXRlU2VjdGlvbnNcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicGFyc2VUZW1wbGF0ZVNlY3Rpb25zXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwYXJzZVRlbXBsYXRlU2VjdGlvbnNcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwYXJzZVRlbXBsYXRlU2VjdGlvbnNcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJjYzMyZDk4MGI5NzU2YTY1YjczMWFiNGNhMjRlOTRiMzhmOTk3ZjM0YzQ4M2I4OWZkMWE5MWM4ZWNiMDc4MzAzIiwic2VsZWN0ZWQiOiJjYzMyZDk4MGI5NzU2YTY1YjczMWFiNGNhMjRlOTRiMzhmOTk3ZjM0YzQ4M2I4OWZkMWE5MWM4ZWNiMDc4MzAzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY3JlYXRlVGVtcGxhdGVCYXNlbGluZVwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6ImUwZTA2ZTg1M2MxM2U4ODg0MmI1MGYyNjBiNDFmNmJjN2VkMjk1YzQ0NDc3ZjNmZWIyMWYxNjU5ZmVmMTk2MzciLCJzZWxlY3RlZCI6ImUwZTA2ZTg1M2MxM2U4ODg0MmI1MGYyNjBiNDFmNmJjN2VkMjk1YzQ0NDc3ZjNmZWIyMWYxNjU5ZmVmMTk2MzciLCJjb25maXJtZWQiOnRydWV9LCJbXCJjcmVhdGVUZW1wbGF0ZUJhc2VsaW5lXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjEzZDIxM2NjMTRlN2YwOGI3NTE3MDMxZDlkYjRmNDg0YTg4NTZhYjdjNTI0N2VmMTZjZWM5YjA3ZTc0ZjEzZWEiLCJzZWxlY3RlZCI6IjEzZDIxM2NjMTRlN2YwOGI3NTE3MDMxZDlkYjRmNDg0YTg4NTZhYjdjNTI0N2VmMTZjZWM5YjA3ZTc0ZjEzZWEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjcmVhdGVUZW1wbGF0ZUJhc2VsaW5lXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY3JlYXRlVGVtcGxhdGVCYXNlbGluZVwiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY3JlYXRlVGVtcGxhdGVCYXNlbGluZVwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNyZWF0ZVRlbXBsYXRlQmFzZWxpbmVcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiM2Y5OTkzMGQyMjMzZmU3NWM0NmVlMTMyNzcwMmY5MDUwNTE5OGYwZTU5NWI4ODZhNmZkYTdmYjQ0ZDU4YjdjOCIsInNlbGVjdGVkIjoiM2Y5OTkzMGQyMjMzZmU3NWM0NmVlMTMyNzcwMmY5MDUwNTE5OGYwZTU5NWI4ODZhNmZkYTdmYjQ0ZDU4YjdjOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNyZWF0ZVRlbXBsYXRlQmFzZWxpbmVcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjcmVhdGVUZW1wbGF0ZUJhc2VsaW5lXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjI3NjlkMzQ4NzRjYTBkMzM0Y2JhNTBmNDkzYTAzYzM5NTUxMjIzNGJhYTQwMzllNzZlMjdkMDRkZDlmM2ZiNjAiLCJzZWxlY3RlZCI6IjI3NjlkMzQ4NzRjYTBkMzM0Y2JhNTBmNDkzYTAzYzM5NTUxMjIzNGJhYTQwMzllNzZlMjdkMDRkZDlmM2ZiNjAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjcmVhdGVUZW1wbGF0ZUJhc2VsaW5lXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY3JlYXRlVGVtcGxhdGVCYXNlbGluZVwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiJiYzE2OTIxYjE1ZWEyZmJhOWU0NzFlMmMzMmFkMWRhZTVlMGFhMGFjZWNlNzVkZTczYTE5MmI3OWY3M2IyOGRlIiwic2VsZWN0ZWQiOiJiYzE2OTIxYjE1ZWEyZmJhOWU0NzFlMmMzMmFkMWRhZTVlMGFhMGFjZWNlNzVkZTczYTE5MmI3OWY3M2IyOGRlIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY3JlYXRlVGVtcGxhdGVCYXNlbGluZVwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNyZWF0ZVRlbXBsYXRlQmFzZWxpbmVcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMzlhNTZmZWM3MmU3MjNjMGZiMzZlODVmNWE5MzNiNTdlYjhlMTYwMmE1NzVhZTZhZmMxOWUwMmE4OGVkMmU3NCIsInNlbGVjdGVkIjoiMzlhNTZmZWM3MmU3MjNjMGZiMzZlODVmNWE5MzNiNTdlYjhlMTYwMmE1NzVhZTZhZmMxOWUwMmE4OGVkMmU3NCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNyZWF0ZVRlbXBsYXRlQmFzZWxpbmVcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjcmVhdGVUZW1wbGF0ZUJhc2VsaW5lXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiI3M2EzNzlkMjg4NTk1ZTA3YmZkYTYyNzg3YWFlZmM3NDFkYWYyMjM0ZmY5YzE0NzY2NmYzMGE3YjYyMjBmNWNmIiwic2VsZWN0ZWQiOiI3M2EzNzlkMjg4NTk1ZTA3YmZkYTYyNzg3YWFlZmM3NDFkYWYyMjM0ZmY5YzE0NzY2NmYzMGE3YjYyMjBmNWNmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY3JlYXRlVGVtcGxhdGVCYXNlbGluZVwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjcmVhdGVUZW1wbGF0ZUJhc2VsaW5lXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNyZWF0ZVRlbXBsYXRlQmFzZWxpbmVcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNyZWF0ZVRlbXBsYXRlQmFzZWxpbmVcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjE3MTRlMzFjM2ZlNzFjNjZiOGFkZGYwYTQxYjJmOTNhOTVkNjdhNTRkMGMzYzgwMTFkNTVlMTgyZTc4ZTQ2Y2QiLCJzZWxlY3RlZCI6IjE3MTRlMzFjM2ZlNzFjNjZiOGFkZGYwYTQxYjJmOTNhOTVkNjdhNTRkMGMzYzgwMTFkNTVlMTgyZTc4ZTQ2Y2QiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjcmVhdGVUZW1wbGF0ZUJhc2VsaW5lXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiY2MzMmQ5ODBiOTc1NmE2NWI3MzFhYjRjYTI0ZTk0YjM4Zjk5N2YzNGM0ODNiODlmZDFhOTFjOGVjYjA3ODMwMyIsInNlbGVjdGVkIjoiY2MzMmQ5ODBiOTc1NmE2NWI3MzFhYjRjYTI0ZTk0YjM4Zjk5N2YzNGM0ODNiODlmZDFhOTFjOGVjYjA3ODMwMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlYWRUZW1wbGF0ZUJhc2VsaW5lXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiMzRhNjdiNzgxZTcyN2ViYzIyYjI2MmI1MGE0YjJhMDVjMDFlODY4MmY2MjcwZmY2MmIyYzAyZmU2YTZlMzc4NSIsInNlbGVjdGVkIjoiMzRhNjdiNzgxZTcyN2ViYzIyYjI2MmI1MGE0YjJhMDVjMDFlODY4MmY2MjcwZmY2MmIyYzAyZmU2YTZlMzc4NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlYWRUZW1wbGF0ZUJhc2VsaW5lXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImU1MDZjZTVlMTJkNjIwYTA2NWIwOTc3NWMyZDNhODRhYzNhZTA4YjY0Zjk2MDI5ZWM5ODNhNzE4YWFkZmNiZjAiLCJzZWxlY3RlZCI6ImU1MDZjZTVlMTJkNjIwYTA2NWIwOTc3NWMyZDNhODRhYzNhZTA4YjY0Zjk2MDI5ZWM5ODNhNzE4YWFkZmNiZjAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWFkVGVtcGxhdGVCYXNlbGluZVwiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlYWRUZW1wbGF0ZUJhc2VsaW5lXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWFkVGVtcGxhdGVCYXNlbGluZVwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlYWRUZW1wbGF0ZUJhc2VsaW5lXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6IjVmMmU4MTRjMzk2ZDQwNGNmN2U2MDEyYTBiNGVhNjljYjhjNjZiMjJhYmQzMjkwNzg2ZWI5MTEzOTIyYTZiM2UiLCJzZWxlY3RlZCI6IjVmMmU4MTRjMzk2ZDQwNGNmN2U2MDEyYTBiNGVhNjljYjhjNjZiMjJhYmQzMjkwNzg2ZWI5MTEzOTIyYTZiM2UiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWFkVGVtcGxhdGVCYXNlbGluZVwiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlYWRUZW1wbGF0ZUJhc2VsaW5lXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjY5Mjk3MDA2ZDFmYmNhOGZkYzc5YmM4YjE5NGFlYWY0MTQ3YmQyMWYwZmE3MWE2ZjgwZGE3ODNlZjVjZTg2NWUiLCJzZWxlY3RlZCI6IjY5Mjk3MDA2ZDFmYmNhOGZkYzc5YmM4YjE5NGFlYWY0MTQ3YmQyMWYwZmE3MWE2ZjgwZGE3ODNlZjVjZTg2NWUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWFkVGVtcGxhdGVCYXNlbGluZVwiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlYWRUZW1wbGF0ZUJhc2VsaW5lXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijg4Y2Q0NWY1M2NhZjcxZTBlMzNmOTkyNWE4ZmJmYTA5MzhmYWM1MzkyNTdjM2M3MjBhYTNmNTNhZjI2MjRkYjAiLCJzZWxlY3RlZCI6Ijg4Y2Q0NWY1M2NhZjcxZTBlMzNmOTkyNWE4ZmJmYTA5MzhmYWM1MzkyNTdjM2M3MjBhYTNmNTNhZjI2MjRkYjAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWFkVGVtcGxhdGVCYXNlbGluZVwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlYWRUZW1wbGF0ZUJhc2VsaW5lXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjQ5YjUzYWZlODAzZmM2ZTYxNmU2NTk3NjY5NDQ5ZDkxODA1NDdjNGU0Y2E1ZDM5MzI4N2JjNTQ3NjQ4N2I2YzQiLCJzZWxlY3RlZCI6IjQ5YjUzYWZlODAzZmM2ZTYxNmU2NTk3NjY5NDQ5ZDkxODA1NDdjNGU0Y2E1ZDM5MzI4N2JjNTQ3NjQ4N2I2YzQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWFkVGVtcGxhdGVCYXNlbGluZVwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlYWRUZW1wbGF0ZUJhc2VsaW5lXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwYTlkNzdlMGJhMTJmYjJkZDljMGYzODVmZTFkMmE3M2Y5YjA2MTU4MzdmODg2MmE5YjY2YTcwNzBjOWYyN2IyIiwic2VsZWN0ZWQiOiIwYTlkNzdlMGJhMTJmYjJkZDljMGYzODVmZTFkMmE3M2Y5YjA2MTU4MzdmODg2MmE5YjY2YTcwNzBjOWYyN2IyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVhZFRlbXBsYXRlQmFzZWxpbmVcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVhZFRlbXBsYXRlQmFzZWxpbmVcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJhMGIxNzE0OTliN2ZiMzM1NmMwODU0NjZkYjhhYjUwZWQ0NGFkOTU5YTAzNjUyNGFmZmI2MzlhNjFmOTZjY2RkIiwic2VsZWN0ZWQiOiJhMGIxNzE0OTliN2ZiMzM1NmMwODU0NjZkYjhhYjUwZWQ0NGFkOTU5YTAzNjUyNGFmZmI2MzlhNjFmOTZjY2RkIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVhZFRlbXBsYXRlQmFzZWxpbmVcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlYWRUZW1wbGF0ZUJhc2VsaW5lXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI4ZjBkOGQ3MGNhNDlhMzI3Nzg3NDJmOGNjNWEyNDk0MDhjYTVlMGZlNDAwNzU0YjQ5MDY4ZGY2N2EyOGIzMzA4Iiwic2VsZWN0ZWQiOiI4ZjBkOGQ3MGNhNDlhMzI3Nzg3NDJmOGNjNWEyNDk0MDhjYTVlMGZlNDAwNzU0YjQ5MDY4ZGY2N2EyOGIzMzA4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVhZFRlbXBsYXRlQmFzZWxpbmVcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJjYzMyZDk4MGI5NzU2YTY1YjczMWFiNGNhMjRlOTRiMzhmOTk3ZjM0YzQ4M2I4OWZkMWE5MWM4ZWNiMDc4MzAzIiwic2VsZWN0ZWQiOiJjYzMyZDk4MGI5NzU2YTY1YjczMWFiNGNhMjRlOTRiMzhmOTk3ZjM0YzQ4M2I4OWZkMWE5MWM4ZWNiMDc4MzAzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYWRkVGVtcGxhdGVCYXNlbGluZVwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6ImQ2ODQyMzFlOWM3NjM0NWNhZjg1ZjkzM2EyYzFjNjA0NjVkMjU3Mjk4MDFhNDlkZGU4MzJkNmU1N2FlMThlYzgiLCJzZWxlY3RlZCI6ImQ2ODQyMzFlOWM3NjM0NWNhZjg1ZjkzM2EyYzFjNjA0NjVkMjU3Mjk4MDFhNDlkZGU4MzJkNmU1N2FlMThlYzgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJhZGRUZW1wbGF0ZUJhc2VsaW5lXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjdmNDY2YzljNGM0NDRlYWRmMjg5ZWI0YjdmODAyMWIyM2Q0ZGQ4OTQxZjc1N2VmOWVlYjliNjViZjJhNTJmMmMiLCJzZWxlY3RlZCI6IjdmNDY2YzljNGM0NDRlYWRmMjg5ZWI0YjdmODAyMWIyM2Q0ZGQ4OTQxZjc1N2VmOWVlYjliNjViZjJhNTJmMmMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJhZGRUZW1wbGF0ZUJhc2VsaW5lXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYWRkVGVtcGxhdGVCYXNlbGluZVwiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYWRkVGVtcGxhdGVCYXNlbGluZVwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImFkZFRlbXBsYXRlQmFzZWxpbmVcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNDcxNTkxYWQzYWYyYmQ0NmNlODMyNTJiZDIwOWU2MDY0NjczOGYzYWU5ODcwYTk5NjRmZTgyM2I5NzliYTRmYyIsInNlbGVjdGVkIjoiNDcxNTkxYWQzYWYyYmQ0NmNlODMyNTJiZDIwOWU2MDY0NjczOGYzYWU5ODcwYTk5NjRmZTgyM2I5NzliYTRmYyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImFkZFRlbXBsYXRlQmFzZWxpbmVcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJhZGRUZW1wbGF0ZUJhc2VsaW5lXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjU2ZjUzNjNkYzhiZTQyYWI5NDE4Y2FlMDcxNDQyZWI2N2MxMDQ5OTQxYzI0ZmMzM2MzNGFmYmIyMzVjOWFmMDMiLCJzZWxlY3RlZCI6IjU2ZjUzNjNkYzhiZTQyYWI5NDE4Y2FlMDcxNDQyZWI2N2MxMDQ5OTQxYzI0ZmMzM2MzNGFmYmIyMzVjOWFmMDMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJhZGRUZW1wbGF0ZUJhc2VsaW5lXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYWRkVGVtcGxhdGVCYXNlbGluZVwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMGYyMWI1MTZiNjBiNzJkOWUzZGE4N2E0YmQyZGU0Y2Y3OGYzMzZmZGZmNDU0OTNiMjI1OTQyYjZhMjg1ZTY0Iiwic2VsZWN0ZWQiOiIwMGYyMWI1MTZiNjBiNzJkOWUzZGE4N2E0YmQyZGU0Y2Y3OGYzMzZmZGZmNDU0OTNiMjI1OTQyYjZhMjg1ZTY0IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYWRkVGVtcGxhdGVCYXNlbGluZVwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImFkZFRlbXBsYXRlQmFzZWxpbmVcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiOTZhM2I1MDljZTMyY2NiNDk0YzI2NjQ3Y2YzNTJlOGVhNGQwOGQ1OTk1NWJiMjZkM2U1ZDMyZmIyMzBiMWNmYSIsInNlbGVjdGVkIjoiOTZhM2I1MDljZTMyY2NiNDk0YzI2NjQ3Y2YzNTJlOGVhNGQwOGQ1OTk1NWJiMjZkM2U1ZDMyZmIyMzBiMWNmYSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImFkZFRlbXBsYXRlQmFzZWxpbmVcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJhZGRUZW1wbGF0ZUJhc2VsaW5lXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIxNTU1MWJlZDI3MGQ2NWYyZDVkZDY5YTU4M2NhYjQ2Mzk3YjAzOTZhMGQ0MmJlYmYwOTc0ZTNiYWJkNmM2MTJjIiwic2VsZWN0ZWQiOiIxNTU1MWJlZDI3MGQ2NWYyZDVkZDY5YTU4M2NhYjQ2Mzk3YjAzOTZhMGQ0MmJlYmYwOTc0ZTNiYWJkNmM2MTJjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYWRkVGVtcGxhdGVCYXNlbGluZVwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJhZGRUZW1wbGF0ZUJhc2VsaW5lXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImFkZFRlbXBsYXRlQmFzZWxpbmVcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImFkZFRlbXBsYXRlQmFzZWxpbmVcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjhmMGQ4ZDcwY2E0OWEzMjc3ODc0MmY4Y2M1YTI0OTQwOGNhNWUwZmU0MDA3NTRiNDkwNjhkZjY3YTI4YjMzMDgiLCJzZWxlY3RlZCI6IjhmMGQ4ZDcwY2E0OWEzMjc3ODc0MmY4Y2M1YTI0OTQwOGNhNWUwZmU0MDA3NTRiNDkwNjhkZjY3YTI4YjMzMDgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJhZGRUZW1wbGF0ZUJhc2VsaW5lXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiOTdmYTI4MmE0NTk0NjA4ZmIwYzQ4ZWMwNzk3MmYyNWU2NGUwOWM4MWJhZWZkOWJlMTAxMjU5Y2YwMDQxN2M2ZiIsInNlbGVjdGVkIjoiOTdmYTI4MmE0NTk0NjA4ZmIwYzQ4ZWMwNzk3MmYyNWU2NGUwOWM4MWJhZWZkOWJlMTAxMjU5Y2YwMDQxN2M2ZiIsImNvbmZpcm1lZCI6dHJ1ZX19 -->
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
