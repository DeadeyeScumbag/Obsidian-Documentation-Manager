---
fileName: "[templateSections.ts](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/fileSync/markdown/templateSections.ts)"
componentType: generic
Status: alpha
Platforms: Both
lastReviewed: 2026-12-14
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
# mdHtmlComments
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
const result = mdHtmlComments(md);
// result: { start: number; end: number; }[]
```
<!-- /id:example -->
<!-- odm:example-hash:ba70d2b54c436462d686851fe1d9983b44a4d3ae5b02ff2bbe7dc2b255d60c26 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `md.includes`, `maskObsidianComments`, `mdEvents`, `masked.slice(offset, token.start.offset).replace`, `masked.slice`, `masked.slice(offset).replace`, `parseFragment`, `nodes.pop`, `CODE_ELEMENTS.has`, `comments.push`, `nodes.push`, `comments.sort`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:96feaad88efa855ad281b127af07a47eef3df9c344eb74f4019fdbe186174684 -->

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
const result = parseMarkedSections(md);
// result: MarkedSection[]
```
<!-- /id:example -->
<!-- odm:example-hash:04c013a83c2ae294c66295c3e021603f2b10c8036bdf4976edfb756a4d02d87d -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `md.includes`, `mdHtmlComments`, `SECTION_MARKER_PATTERN.exec`, `md.slice`, `markers.push`, `markers.sort`, `stack.pop`, `sections.push`, `seen.has`, `seen.add`, `stack.push`, `sections.sort`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:a2f08d48e44bb1d32b99c4deef12e4b643d2f256d7c3aed2166676b0461209d6 -->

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
const result = parseTemplateSections(md, includeContainerHeadings);
// result: TemplateSection[]
```
<!-- /id:example -->
<!-- odm:example-hash:29d75ed598041be85779b9c1b0a1a1662cf055e427682bdda86e02cb65d25397 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `maskObsidianComments`, `masked.includes`, `maskMDRanges`, `mdEvents(masked)
          .filter(
            ([event, token]) => event === "enter" && token.type === "mathFlow",
          )
          .map`, `mdEvents(masked)
          .filter`, `mdEvents`, `parser.parse`, `md.matchAll`, `Number`, `token.tag.slice`, `stack.pop`, `JSON.stringify`, `counts.get`, `counts.set`, `stack.push`, `lineBreaks.next`, `sections.push`, `stack.map`, `md.slice`, `section.path.some`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:8a3f06ea901af0148add8387187fef56b0774b71f8b80e01d5e4a91da77e1afc -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
node
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:545ea538461003efdc8c81c244531b003f6f26cfccf6c0073b3239fdedf49446 -->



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

<!-- odm:generated-baseline:eyJbXCJtZEh0bWxDb21tZW50c1wiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6ImQwMTUxMTU1MzUyNGI3NTIzODRhNWQ3ZmM4YTM0MTgxZjllNWZkMjY3ZTQyMDdmNDFiNjNkOWQxNjFiZGZhZjQiLCJzZWxlY3RlZCI6ImQwMTUxMTU1MzUyNGI3NTIzODRhNWQ3ZmM4YTM0MTgxZjllNWZkMjY3ZTQyMDdmNDFiNjNkOWQxNjFiZGZhZjQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtZEh0bWxDb21tZW50c1wiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiI1ZjllMjE1ZGFlZDkzYmU4MTZlNzU3NDQ1ZjFkNWUwNmY3NTE2ZWNkZDI0YzU3ZjY4OTJjYzNjMDVkMWM5YzM0Iiwic2VsZWN0ZWQiOiI1ZjllMjE1ZGFlZDkzYmU4MTZlNzU3NDQ1ZjFkNWUwNmY3NTE2ZWNkZDI0YzU3ZjY4OTJjYzNjMDVkMWM5YzM0IiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWRIdG1sQ29tbWVudHNcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtZEh0bWxDb21tZW50c1wiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWRIdG1sQ29tbWVudHNcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtZEh0bWxDb21tZW50c1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiJkM2IzODkyYTkyNDM0YWZiNDQxNmYyNTkyOTg1MTc3NzY2MDFjZDEyM2ZlYTBhYjgzMDZjOWMxZDIxOWI0YTQzIiwic2VsZWN0ZWQiOiJkM2IzODkyYTkyNDM0YWZiNDQxNmYyNTkyOTg1MTc3NzY2MDFjZDEyM2ZlYTBhYjgzMDZjOWMxZDIxOWI0YTQzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWRIdG1sQ29tbWVudHNcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtZEh0bWxDb21tZW50c1wiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiJmYmIzOGE4OTk5YTY4Y2UzYjhmYTUxMTY1MzdjNzM5NDFjZDgzZjMyMDY5YWQ2NjE5ZWM4MWEyYzExZmJlYzdiIiwic2VsZWN0ZWQiOiJmYmIzOGE4OTk5YTY4Y2UzYjhmYTUxMTY1MzdjNzM5NDFjZDgzZjMyMDY5YWQ2NjE5ZWM4MWEyYzExZmJlYzdiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWRIdG1sQ29tbWVudHNcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtZEh0bWxDb21tZW50c1wiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiJlNzJmMDVmN2E1OWY0YmJiYTViNTIwNTllMmMyMjY4ZGIzODBiNzhlYjIzYjI2ZjA4MjBhN2E1MTg4OTYzNTc1Iiwic2VsZWN0ZWQiOiJlNzJmMDVmN2E1OWY0YmJiYTViNTIwNTllMmMyMjY4ZGIzODBiNzhlYjIzYjI2ZjA4MjBhN2E1MTg4OTYzNTc1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWRIdG1sQ29tbWVudHNcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtZEh0bWxDb21tZW50c1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJiYTcwZDJiNTRjNDM2NDYyZDY4Njg1MWZlMWQ5OTgzYjQ0YTRkM2FlNWIwMmZmMmJiZTdkYzJiMjU1ZDYwYzI2Iiwic2VsZWN0ZWQiOiJiYTcwZDJiNTRjNDM2NDYyZDY4Njg1MWZlMWQ5OTgzYjQ0YTRkM2FlNWIwMmZmMmJiZTdkYzJiMjU1ZDYwYzI2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWRIdG1sQ29tbWVudHNcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtZEh0bWxDb21tZW50c1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiOTZmZWFhZDg4ZWZhODU1YWQyODFiMTI3YWYwN2E0N2VlZjNkZjljMzQ0ZWI3NGY0MDE5ZmRiZTE4NjE3NDY4NCIsInNlbGVjdGVkIjoiOTZmZWFhZDg4ZWZhODU1YWQyODFiMTI3YWYwN2E0N2VlZjNkZjljMzQ0ZWI3NGY0MDE5ZmRiZTE4NjE3NDY4NCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1kSHRtbENvbW1lbnRzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1kSHRtbENvbW1lbnRzXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1kSHRtbENvbW1lbnRzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtZEh0bWxDb21tZW50c1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiZjRmMDEzYjc2YTlkZjY4YmZjMzYzMDdiZjMxYmIyZjhmNmI1N2VlODRiYTdlMjI0NjUzYzY4OGQ2M2QzYWE5OCIsInNlbGVjdGVkIjoiZjRmMDEzYjc2YTlkZjY4YmZjMzYzMDdiZjMxYmIyZjhmNmI1N2VlODRiYTdlMjI0NjUzYzY4OGQ2M2QzYWE5OCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1kSHRtbENvbW1lbnRzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNjkzNmVkMTc4YTU3OTViOTZhOTlhYmIyZDVhYzAzNzI5NzYzMDU1YjMwMzlhNjQ2ZThlNTNiYmIzZDk5ZjMyMyIsInNlbGVjdGVkIjoiNjkzNmVkMTc4YTU3OTViOTZhOTlhYmIyZDVhYzAzNzI5NzYzMDU1YjMwMzlhNjQ2ZThlNTNiYmIzZDk5ZjMyMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInBhcnNlTWFya2VkU2VjdGlvbnNcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiIyZDJiZWI5ZTU1OTM5YWFhYTczNjFkYWJjYWE5NzY3MDJhOGU2NjBmNjhhMTg4NGFjMjQyZDhmMmExNmRjYzdlIiwic2VsZWN0ZWQiOiIyZDJiZWI5ZTU1OTM5YWFhYTczNjFkYWJjYWE5NzY3MDJhOGU2NjBmNjhhMTg4NGFjMjQyZDhmMmExNmRjYzdlIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicGFyc2VNYXJrZWRTZWN0aW9uc1wiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiIzZTUxMzE2ZjdjNjM5M2JiOWExZmM3NWI1ODNhOTUyYTg1YjZiMmYzYTNhNDQxMGQwM2Y1NDY2MTUwNmI1NzE2Iiwic2VsZWN0ZWQiOiIzZTUxMzE2ZjdjNjM5M2JiOWExZmM3NWI1ODNhOTUyYTg1YjZiMmYzYTNhNDQxMGQwM2Y1NDY2MTUwNmI1NzE2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicGFyc2VNYXJrZWRTZWN0aW9uc1wiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInBhcnNlTWFya2VkU2VjdGlvbnNcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInBhcnNlTWFya2VkU2VjdGlvbnNcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwYXJzZU1hcmtlZFNlY3Rpb25zXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6ImQzYjM4OTJhOTI0MzRhZmI0NDE2ZjI1OTI5ODUxNzc3NjYwMWNkMTIzZmVhMGFiODMwNmM5YzFkMjE5YjRhNDMiLCJzZWxlY3RlZCI6ImQzYjM4OTJhOTI0MzRhZmI0NDE2ZjI1OTI5ODUxNzc3NjYwMWNkMTIzZmVhMGFiODMwNmM5YzFkMjE5YjRhNDMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwYXJzZU1hcmtlZFNlY3Rpb25zXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicGFyc2VNYXJrZWRTZWN0aW9uc1wiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiJjNDc3YTYzZjcxOTkwM2E0YWYwNmUxYTkwOGI0ODFkNzRlYWZlZDdkMTM3NDk0OWM1MGJiZDY3ZTMxOWM4ZTljIiwic2VsZWN0ZWQiOiJjNDc3YTYzZjcxOTkwM2E0YWYwNmUxYTkwOGI0ODFkNzRlYWZlZDdkMTM3NDk0OWM1MGJiZDY3ZTMxOWM4ZTljIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicGFyc2VNYXJrZWRTZWN0aW9uc1wiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInBhcnNlTWFya2VkU2VjdGlvbnNcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiM2RlZDc2MmQ5MjgwY2U3NTA5ZjUwNThhNzA2NWExOGQ4MGFlMzY1MGE2ZTdiZTJhNWUzNzc3ZjU4ZGEwOTRlOSIsInNlbGVjdGVkIjoiM2RlZDc2MmQ5MjgwY2U3NTA5ZjUwNThhNzA2NWExOGQ4MGFlMzY1MGE2ZTdiZTJhNWUzNzc3ZjU4ZGEwOTRlOSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInBhcnNlTWFya2VkU2VjdGlvbnNcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwYXJzZU1hcmtlZFNlY3Rpb25zXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjA0YzAxM2E4M2MyYWUyOTRjNjYyOTVjM2UwMjE2MDNmMmIxMGM4MDM2YmRmNDk3NmVkZmI3NTZhNGQwMmQ4N2QiLCJzZWxlY3RlZCI6IjA0YzAxM2E4M2MyYWUyOTRjNjYyOTVjM2UwMjE2MDNmMmIxMGM4MDM2YmRmNDk3NmVkZmI3NTZhNGQwMmQ4N2QiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwYXJzZU1hcmtlZFNlY3Rpb25zXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicGFyc2VNYXJrZWRTZWN0aW9uc1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiYTJmMDhkNDhlNDRiYjFkMzJiOTljNGRlZWYxMmU0YjY0M2QyZjI1NmQ3YzNhZWQyMTY2Njc2YjA0NjEyMDlkNiIsInNlbGVjdGVkIjoiYTJmMDhkNDhlNDRiYjFkMzJiOTljNGRlZWYxMmU0YjY0M2QyZjI1NmQ3YzNhZWQyMTY2Njc2YjA0NjEyMDlkNiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInBhcnNlTWFya2VkU2VjdGlvbnNcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicGFyc2VNYXJrZWRTZWN0aW9uc1wiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwYXJzZU1hcmtlZFNlY3Rpb25zXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwYXJzZU1hcmtlZFNlY3Rpb25zXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJmNGYwMTNiNzZhOWRmNjhiZmMzNjMwN2JmMzFiYjJmOGY2YjU3ZWU4NGJhN2UyMjQ2NTNjNjg4ZDYzZDNhYTk4Iiwic2VsZWN0ZWQiOiJmNGYwMTNiNzZhOWRmNjhiZmMzNjMwN2JmMzFiYjJmOGY2YjU3ZWU4NGJhN2UyMjQ2NTNjNjg4ZDYzZDNhYTk4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicGFyc2VNYXJrZWRTZWN0aW9uc1wiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJzZWxlY3RlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwYXJzZVRlbXBsYXRlU2VjdGlvbnNcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiI5MTRmNmE4M2ZkYmM3OGU4MjIwYTE1MGYwOGVlMGQzZDFiMjUxZWZhMjAxMzMxMjkzNTY2ZDFiYWNmOWZjYmY1Iiwic2VsZWN0ZWQiOiI5MTRmNmE4M2ZkYmM3OGU4MjIwYTE1MGYwOGVlMGQzZDFiMjUxZWZhMjAxMzMxMjkzNTY2ZDFiYWNmOWZjYmY1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicGFyc2VUZW1wbGF0ZVNlY3Rpb25zXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjU1M2RkMWYwOTUxMWI1MzIwMTZlMmM4ZWUwMzUwNGQxNTc1MGQxY2Y0MTVkYWE3NmIxN2Q3OWM3MDY1MTRhMmYiLCJzZWxlY3RlZCI6IjU1M2RkMWYwOTUxMWI1MzIwMTZlMmM4ZWUwMzUwNGQxNTc1MGQxY2Y0MTVkYWE3NmIxN2Q3OWM3MDY1MTRhMmYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwYXJzZVRlbXBsYXRlU2VjdGlvbnNcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwYXJzZVRlbXBsYXRlU2VjdGlvbnNcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInBhcnNlVGVtcGxhdGVTZWN0aW9uc1wiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInBhcnNlVGVtcGxhdGVTZWN0aW9uc1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiJjYWQ3YzI3YzA4YjNjNDEzOTdhMGNhOTU3YjU4YmIxOTc2ZTMyMTY1ZWUwZGU4ZTNjMTE0NWE0MDE2Zjg2ZTRmIiwic2VsZWN0ZWQiOiJjYWQ3YzI3YzA4YjNjNDEzOTdhMGNhOTU3YjU4YmIxOTc2ZTMyMTY1ZWUwZGU4ZTNjMTE0NWE0MDE2Zjg2ZTRmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicGFyc2VUZW1wbGF0ZVNlY3Rpb25zXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicGFyc2VUZW1wbGF0ZVNlY3Rpb25zXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6ImQxYmNjMzQwNDk4NThkYjMwMDhkOTNjMDA0MTVkMWE4ZGMyM2QzYzg3Njg0Yjg5ZTFiN2U2MTg5M2MwMWU1ODIiLCJzZWxlY3RlZCI6ImQxYmNjMzQwNDk4NThkYjMwMDhkOTNjMDA0MTVkMWE4ZGMyM2QzYzg3Njg0Yjg5ZTFiN2U2MTg5M2MwMWU1ODIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwYXJzZVRlbXBsYXRlU2VjdGlvbnNcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwYXJzZVRlbXBsYXRlU2VjdGlvbnNcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiMmYzODI1YzVkMWM3OGJlMTllYWE3OWFmYzFiZDUxZDc1YmVmN2JmNzBlZDk3YjkxNjk2MGU1NGVlOWQ4MjUwYiIsInNlbGVjdGVkIjoiMmYzODI1YzVkMWM3OGJlMTllYWE3OWFmYzFiZDUxZDc1YmVmN2JmNzBlZDk3YjkxNjk2MGU1NGVlOWQ4MjUwYiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInBhcnNlVGVtcGxhdGVTZWN0aW9uc1wiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInBhcnNlVGVtcGxhdGVTZWN0aW9uc1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIyOWQ3NWVkNTk4MDQxYmU4NTc3OWI5YzFiMGExYTE2NjJjZjA1NWU0Mjc2ODJiZGRhODZlMDJjYjY1ZDI1Mzk3Iiwic2VsZWN0ZWQiOiIyOWQ3NWVkNTk4MDQxYmU4NTc3OWI5YzFiMGExYTE2NjJjZjA1NWU0Mjc2ODJiZGRhODZlMDJjYjY1ZDI1Mzk3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicGFyc2VUZW1wbGF0ZVNlY3Rpb25zXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicGFyc2VUZW1wbGF0ZVNlY3Rpb25zXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiI4YTNmMDZlYTkwMWFmMDE0OGFkZDgzODcxODdmZWY1NmIwNzc0YjcxZjhiODBlMDFkNWU0YTkxZGE3N2UxYWZjIiwic2VsZWN0ZWQiOiI4YTNmMDZlYTkwMWFmMDE0OGFkZDgzODcxODdmZWY1NmIwNzc0YjcxZjhiODBlMDFkNWU0YTkxZGE3N2UxYWZjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicGFyc2VUZW1wbGF0ZVNlY3Rpb25zXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInBhcnNlVGVtcGxhdGVTZWN0aW9uc1wiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwYXJzZVRlbXBsYXRlU2VjdGlvbnNcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInBhcnNlVGVtcGxhdGVTZWN0aW9uc1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNTQ1ZWE1Mzg0NjEwMDNlZmRjOGM4MWMyNDQ1MzFiMDAzZjZmMjZjZmNjZjZjMDA3M2IzMjM5ZmRlZGY0OTQ0NiIsInNlbGVjdGVkIjoiNTQ1ZWE1Mzg0NjEwMDNlZmRjOGM4MWMyNDQ1MzFiMDAzZjZmMjZjZmNjZjZjMDA3M2IzMjM5ZmRlZGY0OTQ0NiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInBhcnNlVGVtcGxhdGVTZWN0aW9uc1wiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJzZWxlY3RlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjcmVhdGVUZW1wbGF0ZUJhc2VsaW5lXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiZTBlMDZlODUzYzEzZTg4ODQyYjUwZjI2MGI0MWY2YmM3ZWQyOTVjNDQ0NzdmM2ZlYjIxZjE2NTlmZWYxOTYzNyIsInNlbGVjdGVkIjoiZTBlMDZlODUzYzEzZTg4ODQyYjUwZjI2MGI0MWY2YmM3ZWQyOTVjNDQ0NzdmM2ZlYjIxZjE2NTlmZWYxOTYzNyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNyZWF0ZVRlbXBsYXRlQmFzZWxpbmVcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiMTNkMjEzY2MxNGU3ZjA4Yjc1MTcwMzFkOWRiNGY0ODRhODg1NmFiN2M1MjQ3ZWYxNmNlYzliMDdlNzRmMTNlYSIsInNlbGVjdGVkIjoiMTNkMjEzY2MxNGU3ZjA4Yjc1MTcwMzFkOWRiNGY0ODRhODg1NmFiN2M1MjQ3ZWYxNmNlYzliMDdlNzRmMTNlYSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNyZWF0ZVRlbXBsYXRlQmFzZWxpbmVcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjcmVhdGVUZW1wbGF0ZUJhc2VsaW5lXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjcmVhdGVUZW1wbGF0ZUJhc2VsaW5lXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY3JlYXRlVGVtcGxhdGVCYXNlbGluZVwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiJlN2Y3MDQ4N2I2YjliYWIyNTQyMDdhNGY1NjExYjgwNjQ3ZTk1NzUwOTI3Y2NlMDVmYTk4NjEzMzQ2MTI5ZTkxIiwic2VsZWN0ZWQiOiJlN2Y3MDQ4N2I2YjliYWIyNTQyMDdhNGY1NjExYjgwNjQ3ZTk1NzUwOTI3Y2NlMDVmYTk4NjEzMzQ2MTI5ZTkxIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY3JlYXRlVGVtcGxhdGVCYXNlbGluZVwiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNyZWF0ZVRlbXBsYXRlQmFzZWxpbmVcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMjc2OWQzNDg3NGNhMGQzMzRjYmE1MGY0OTNhMDNjMzk1NTEyMjM0YmFhNDAzOWU3NmUyN2QwNGRkOWYzZmI2MCIsInNlbGVjdGVkIjoiMjc2OWQzNDg3NGNhMGQzMzRjYmE1MGY0OTNhMDNjMzk1NTEyMjM0YmFhNDAzOWU3NmUyN2QwNGRkOWYzZmI2MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNyZWF0ZVRlbXBsYXRlQmFzZWxpbmVcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjcmVhdGVUZW1wbGF0ZUJhc2VsaW5lXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6ImJjMTY5MjFiMTVlYTJmYmE5ZTQ3MWUyYzMyYWQxZGFlNWUwYWEwYWNlY2U3NWRlNzNhMTkyYjc5ZjczYjI4ZGUiLCJzZWxlY3RlZCI6ImJjMTY5MjFiMTVlYTJmYmE5ZTQ3MWUyYzMyYWQxZGFlNWUwYWEwYWNlY2U3NWRlNzNhMTkyYjc5ZjczYjI4ZGUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjcmVhdGVUZW1wbGF0ZUJhc2VsaW5lXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY3JlYXRlVGVtcGxhdGVCYXNlbGluZVwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJhYmNhZDExZDA5MTAyZGFlMjY5ZDY0ZTRlMWI2NTY1OWU4YzA0MmMzNDIxYTQ0MDBhYzBjMmIxMTZiNWQ5ZmYzIiwic2VsZWN0ZWQiOiJhYmNhZDExZDA5MTAyZGFlMjY5ZDY0ZTRlMWI2NTY1OWU4YzA0MmMzNDIxYTQ0MDBhYzBjMmIxMTZiNWQ5ZmYzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY3JlYXRlVGVtcGxhdGVCYXNlbGluZVwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNyZWF0ZVRlbXBsYXRlQmFzZWxpbmVcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjgxMTlkOGI5MzdiNWVlMzE5NTQwODhjN2JjYjQ5NjIzZGUzMzFjYTdlNjgyZGFmNGEyNzhmNGI3NTc3ZjdjOTEiLCJzZWxlY3RlZCI6IjgxMTlkOGI5MzdiNWVlMzE5NTQwODhjN2JjYjQ5NjIzZGUzMzFjYTdlNjgyZGFmNGEyNzhmNGI3NTc3ZjdjOTEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjcmVhdGVUZW1wbGF0ZUJhc2VsaW5lXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNyZWF0ZVRlbXBsYXRlQmFzZWxpbmVcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY3JlYXRlVGVtcGxhdGVCYXNlbGluZVwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY3JlYXRlVGVtcGxhdGVCYXNlbGluZVwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMTcxNGUzMWMzZmU3MWM2NmI4YWRkZjBhNDFiMmY5M2E5NWQ2N2E1NGQwYzNjODAxMWQ1NWUxODJlNzhlNDZjZCIsInNlbGVjdGVkIjoiMTcxNGUzMWMzZmU3MWM2NmI4YWRkZjBhNDFiMmY5M2E5NWQ2N2E1NGQwYzNjODAxMWQ1NWUxODJlNzhlNDZjZCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNyZWF0ZVRlbXBsYXRlQmFzZWxpbmVcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI2OTM2ZWQxNzhhNTc5NWI5NmE5OWFiYjJkNWFjMDM3Mjk3NjMwNTViMzAzOWE2NDZlOGU1M2JiYjNkOTlmMzIzIiwic2VsZWN0ZWQiOiI2OTM2ZWQxNzhhNTc5NWI5NmE5OWFiYjJkNWFjMDM3Mjk3NjMwNTViMzAzOWE2NDZlOGU1M2JiYjNkOTlmMzIzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVhZFRlbXBsYXRlQmFzZWxpbmVcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiIzNGE2N2I3ODFlNzI3ZWJjMjJiMjYyYjUwYTRiMmEwNWMwMWU4NjgyZjYyNzBmZjYyYjJjMDJmZTZhNmUzNzg1Iiwic2VsZWN0ZWQiOiIzNGE2N2I3ODFlNzI3ZWJjMjJiMjYyYjUwYTRiMmEwNWMwMWU4NjgyZjYyNzBmZjYyYjJjMDJmZTZhNmUzNzg1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVhZFRlbXBsYXRlQmFzZWxpbmVcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTUwNmNlNWUxMmQ2MjBhMDY1YjA5Nzc1YzJkM2E4NGFjM2FlMDhiNjRmOTYwMjllYzk4M2E3MThhYWRmY2JmMCIsInNlbGVjdGVkIjoiZTUwNmNlNWUxMmQ2MjBhMDY1YjA5Nzc1YzJkM2E4NGFjM2FlMDhiNjRmOTYwMjllYzk4M2E3MThhYWRmY2JmMCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlYWRUZW1wbGF0ZUJhc2VsaW5lXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVhZFRlbXBsYXRlQmFzZWxpbmVcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlYWRUZW1wbGF0ZUJhc2VsaW5lXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVhZFRlbXBsYXRlQmFzZWxpbmVcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNWYyZTgxNGMzOTZkNDA0Y2Y3ZTYwMTJhMGI0ZWE2OWNiOGM2NmIyMmFiZDMyOTA3ODZlYjkxMTM5MjJhNmIzZSIsInNlbGVjdGVkIjoiNWYyZTgxNGMzOTZkNDA0Y2Y3ZTYwMTJhMGI0ZWE2OWNiOGM2NmIyMmFiZDMyOTA3ODZlYjkxMTM5MjJhNmIzZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlYWRUZW1wbGF0ZUJhc2VsaW5lXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVhZFRlbXBsYXRlQmFzZWxpbmVcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiNjkyOTcwMDZkMWZiY2E4ZmRjNzliYzhiMTk0YWVhZjQxNDdiZDIxZjBmYTcxYTZmODBkYTc4M2VmNWNlODY1ZSIsInNlbGVjdGVkIjoiNjkyOTcwMDZkMWZiY2E4ZmRjNzliYzhiMTk0YWVhZjQxNDdiZDIxZjBmYTcxYTZmODBkYTc4M2VmNWNlODY1ZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlYWRUZW1wbGF0ZUJhc2VsaW5lXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVhZFRlbXBsYXRlQmFzZWxpbmVcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiODhjZDQ1ZjUzY2FmNzFlMGUzM2Y5OTI1YThmYmZhMDkzOGZhYzUzOTI1N2MzYzcyMGFhM2Y1M2FmMjYyNGRiMCIsInNlbGVjdGVkIjoiODhjZDQ1ZjUzY2FmNzFlMGUzM2Y5OTI1YThmYmZhMDkzOGZhYzUzOTI1N2MzYzcyMGFhM2Y1M2FmMjYyNGRiMCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlYWRUZW1wbGF0ZUJhc2VsaW5lXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVhZFRlbXBsYXRlQmFzZWxpbmVcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzc4M2IzYTNjMWFkYmQ4MWIwNGJhYzYzNDY1Y2JmNzA0MWEwZTMyODc5NjAwYjlmNDM5NDg0NDk4Mzk5ODYwMiIsInNlbGVjdGVkIjoiNzc4M2IzYTNjMWFkYmQ4MWIwNGJhYzYzNDY1Y2JmNzA0MWEwZTMyODc5NjAwYjlmNDM5NDg0NDk4Mzk5ODYwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlYWRUZW1wbGF0ZUJhc2VsaW5lXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVhZFRlbXBsYXRlQmFzZWxpbmVcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6ImI1OWZkMjkzMmU1NTVjZmYyN2ZlZDQ1NDIyNGQwZTcyMDgxOWVhNThiZmI0ODc1NGYzNzM4OWM5ODhjZDBjNjUiLCJzZWxlY3RlZCI6ImI1OWZkMjkzMmU1NTVjZmYyN2ZlZDQ1NDIyNGQwZTcyMDgxOWVhNThiZmI0ODc1NGYzNzM4OWM5ODhjZDBjNjUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWFkVGVtcGxhdGVCYXNlbGluZVwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWFkVGVtcGxhdGVCYXNlbGluZVwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImEwYjE3MTQ5OWI3ZmIzMzU2YzA4NTQ2NmRiOGFiNTBlZDQ0YWQ5NTlhMDM2NTI0YWZmYjYzOWE2MWY5NmNjZGQiLCJzZWxlY3RlZCI6ImEwYjE3MTQ5OWI3ZmIzMzU2YzA4NTQ2NmRiOGFiNTBlZDQ0YWQ5NTlhMDM2NTI0YWZmYjYzOWE2MWY5NmNjZGQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWFkVGVtcGxhdGVCYXNlbGluZVwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVhZFRlbXBsYXRlQmFzZWxpbmVcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjhmMGQ4ZDcwY2E0OWEzMjc3ODc0MmY4Y2M1YTI0OTQwOGNhNWUwZmU0MDA3NTRiNDkwNjhkZjY3YTI4YjMzMDgiLCJzZWxlY3RlZCI6IjhmMGQ4ZDcwY2E0OWEzMjc3ODc0MmY4Y2M1YTI0OTQwOGNhNWUwZmU0MDA3NTRiNDkwNjhkZjY3YTI4YjMzMDgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWFkVGVtcGxhdGVCYXNlbGluZVwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJzZWxlY3RlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJhZGRUZW1wbGF0ZUJhc2VsaW5lXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiZDY4NDIzMWU5Yzc2MzQ1Y2FmODVmOTMzYTJjMWM2MDQ2NWQyNTcyOTgwMWE0OWRkZTgzMmQ2ZTU3YWUxOGVjOCIsInNlbGVjdGVkIjoiZDY4NDIzMWU5Yzc2MzQ1Y2FmODVmOTMzYTJjMWM2MDQ2NWQyNTcyOTgwMWE0OWRkZTgzMmQ2ZTU3YWUxOGVjOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImFkZFRlbXBsYXRlQmFzZWxpbmVcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiN2Y0NjZjOWM0YzQ0NGVhZGYyODllYjRiN2Y4MDIxYjIzZDRkZDg5NDFmNzU3ZWY5ZWViOWI2NWJmMmE1MmYyYyIsInNlbGVjdGVkIjoiN2Y0NjZjOWM0YzQ0NGVhZGYyODllYjRiN2Y4MDIxYjIzZDRkZDg5NDFmNzU3ZWY5ZWViOWI2NWJmMmE1MmYyYyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImFkZFRlbXBsYXRlQmFzZWxpbmVcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJhZGRUZW1wbGF0ZUJhc2VsaW5lXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJhZGRUZW1wbGF0ZUJhc2VsaW5lXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYWRkVGVtcGxhdGVCYXNlbGluZVwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI0NzE1OTFhZDNhZjJiZDQ2Y2U4MzI1MmJkMjA5ZTYwNjQ2NzM4ZjNhZTk4NzBhOTk2NGZlODIzYjk3OWJhNGZjIiwic2VsZWN0ZWQiOiI0NzE1OTFhZDNhZjJiZDQ2Y2U4MzI1MmJkMjA5ZTYwNjQ2NzM4ZjNhZTk4NzBhOTk2NGZlODIzYjk3OWJhNGZjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYWRkVGVtcGxhdGVCYXNlbGluZVwiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImFkZFRlbXBsYXRlQmFzZWxpbmVcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiNTZmNTM2M2RjOGJlNDJhYjk0MThjYWUwNzE0NDJlYjY3YzEwNDk5NDFjMjRmYzMzYzM0YWZiYjIzNWM5YWYwMyIsInNlbGVjdGVkIjoiNTZmNTM2M2RjOGJlNDJhYjk0MThjYWUwNzE0NDJlYjY3YzEwNDk5NDFjMjRmYzMzYzM0YWZiYjIzNWM5YWYwMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImFkZFRlbXBsYXRlQmFzZWxpbmVcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJhZGRUZW1wbGF0ZUJhc2VsaW5lXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6IjAwZjIxYjUxNmI2MGI3MmQ5ZTNkYTg3YTRiZDJkZTRjZjc4ZjMzNmZkZmY0NTQ5M2IyMjU5NDJiNmEyODVlNjQiLCJzZWxlY3RlZCI6IjAwZjIxYjUxNmI2MGI3MmQ5ZTNkYTg3YTRiZDJkZTRjZjc4ZjMzNmZkZmY0NTQ5M2IyMjU5NDJiNmEyODVlNjQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJhZGRUZW1wbGF0ZUJhc2VsaW5lXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYWRkVGVtcGxhdGVCYXNlbGluZVwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJmNzUzM2MwODRkMGFlYTBhMGIzNDFhMGM5MzUyZTg5Zjk5OTY4ZjJhMTQ1NDAxYzhkOTU0Njc1MTU1ZTdhMjM1Iiwic2VsZWN0ZWQiOiJmNzUzM2MwODRkMGFlYTBhMGIzNDFhMGM5MzUyZTg5Zjk5OTY4ZjJhMTQ1NDAxYzhkOTU0Njc1MTU1ZTdhMjM1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYWRkVGVtcGxhdGVCYXNlbGluZVwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImFkZFRlbXBsYXRlQmFzZWxpbmVcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6ImFlY2ZhOWRmMWExOGJkNTQzMWIxMWM1M2UyY2NhZTU3ZGM1NmJiYzdkMjZiYjUxMmM0YjBiYmQyMjFlNDY3N2IiLCJzZWxlY3RlZCI6ImFlY2ZhOWRmMWExOGJkNTQzMWIxMWM1M2UyY2NhZTU3ZGM1NmJiYzdkMjZiYjUxMmM0YjBiYmQyMjFlNDY3N2IiLCJjb25maXJtZWQiOnRydWV9LCJbXCJhZGRUZW1wbGF0ZUJhc2VsaW5lXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImFkZFRlbXBsYXRlQmFzZWxpbmVcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYWRkVGVtcGxhdGVCYXNlbGluZVwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYWRkVGVtcGxhdGVCYXNlbGluZVwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiOGYwZDhkNzBjYTQ5YTMyNzc4NzQyZjhjYzVhMjQ5NDA4Y2E1ZTBmZTQwMDc1NGI0OTA2OGRmNjdhMjhiMzMwOCIsInNlbGVjdGVkIjoiOGYwZDhkNzBjYTQ5YTMyNzc4NzQyZjhjYzVhMjQ5NDA4Y2E1ZTBmZTQwMDc1NGI0OTA2OGRmNjdhMjhiMzMwOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImFkZFRlbXBsYXRlQmFzZWxpbmVcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJjNDhiMjM1YzljYzU2MzBmZTNlNjdlNTAyMDMwY2IxOGMyMmY3NGE0ZTM5ODdkZDAzYzA0ZjIxNThmNzVkMzUwIiwic2VsZWN0ZWQiOiJjNDhiMjM1YzljYzU2MzBmZTNlNjdlNTAyMDMwY2IxOGMyMmY3NGE0ZTM5ODdkZDAzYzA0ZjIxNThmNzVkMzUwIiwiY29uZmlybWVkIjp0cnVlfX0 -->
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
