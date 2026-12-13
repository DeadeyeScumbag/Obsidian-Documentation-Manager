---
fileName: "[propTables.ts](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/fileSync/markdown/blocks/propTables.ts)"
componentType: generic
Status: alpha
Platforms: Both
lastReviewed: 2026-12-08
reviewedBy: ""
Author:
  - deadman
whereUsed:
  - "[bugDashboard](src/views/bugDashboard.md)"
  - "[crud](src/fileSync/markdown/crud.md)"
  - "[functionBugSections](src/fileSync/markdown/functionBugSections.md)"
  - "[generatedCollisions](src/fileSync/markdown/generatedCollisions.md)"
---
# getFunctionSections
---
<!-- id:functionDescription -->
Finds generated function sections while masking editable blocks.
<!-- /id:functionDescription -->
<!-- odm:description-hash:0930326f1a136a1ab5c2c92b5582450bb638e5fa28384ec8d0c7a5022175e767 -->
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
### Returns: { name: string; content: string; start: number; end: number; }[]
<!-- /id:returns -->
<!-- id:function-returnDetails -->
Function names and section contents.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:8ec7bbb0565940f061ccc3e19d4fd84c1574bc755586c02a07efd782516a020c -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
const result = getFunctionSections(markdown);
// result: { name: string; content: string; start: number; end: number; }[]
```
<!-- /id:example -->
<!-- odm:example-hash:9bbb5df892d10975bd632d6508eff29c6972b4cb93e20e6276c5f7438cd807b9 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `markdown.replace`, `structure.matchAll`, `endHeading.exec`, `headings.map`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:d870a967bcb2f5d5f9614a99d3878d33557f3c02a6fd42dbfbdfb8b0eea0a5a5 -->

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


# getUniqueFunctionSections
---
<!-- id:functionDescription -->
Indexes function sections, marking duplicate names as ambiguous.
<!-- /id:functionDescription -->
<!-- odm:description-hash:64486dfbfa271bb3f2fb9d0cce065582d61a954f7294d8df8bbf74bbeb64d341 -->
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
### Returns: Map&lt;string, { name: string; content: string; start: number; end: number; } | undefined&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
Sections keyed by name, or undefined for duplicate names.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:df13a844348462607ceb5a13b71ca6bac253ce17dc0fe85b732142587582f772 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
const result = getUniqueFunctionSections(markdown);
// result: Map<string, { name: string; content: string; start: number; end: number; } | undefined>
```
<!-- /id:example -->
<!-- odm:example-hash:f429eeb693b12a88bee824c7369ff7f02418dc5d66461596b0eb45988bcaf097 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `getFunctionSections`, `sections.set`, `sections.has`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:366526554b8df8af8cd6f286b455a7666f6de6f25b0ca50e11d7cacc638f8255 -->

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


# prepareFunctionSections
---
<!-- id:functionDescription -->
Preserves excluded function sections and restores sections that become active again.
<!-- /id:functionDescription -->
<!-- odm:description-hash:7148461b71b021f4f3d55c94c3f448e8e53574711e5d6aa23c3976d594ad7e41 -->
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
<td style="vertical-align: middle;">The existing document header.</td>
<!-- /id:propsTable.markdown.desciption -->
</tr>
<!-- /id:propsTable.markdown -->
<!-- id:propsTable.propTables -->
<tr>
<!-- id:propsTable.propTables.name -->
<td style="vertical-align: middle;"><code>propTables</code></td>
<!-- /id:propsTable.propTables.name -->
<!-- id:propsTable.propTables.type -->
<td style="vertical-align: middle; text-align: center;"><code>PropsTable[]</code></td>
<!-- /id:propsTable.propTables.type -->
<!-- id:propsTable.propTables.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.propTables.req -->
<!-- id:propsTable.propTables.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.propTables.default -->
<!-- id:propsTable.propTables.desciption -->
<td style="vertical-align: middle;">The currently selected function tables.</td>
<!-- /id:propsTable.propTables.desciption -->
</tr>
<!-- /id:propsTable.propTables -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: { header: string; sections: string; hidden: string; }
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The cleaned header, sections available for merging, and hidden-section metadata.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:95f131208c8abfde5247e7c6e4703fcd136629176dac6ef4fb152d2404b8737f -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
const result = prepareFunctionSections(markdown, propTables);
// result: { header: string; sections: string; hidden: string; }
```
<!-- /id:example -->
<!-- odm:example-hash:4c821c9fe859ba23de6672ee68e50c1c4af73b568a219ba28e1cda0ef56ede66 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `markdown.matchAll`, `decodeMetadata`, `Array.isArray`, `parsed.every`, `retained.set`, `markdown.replace`, `getFunctionSections`, `propTables.map`, `sections.map`, `[...retained].filter`, `active.has`, `retained.delete`, `[header, ...restored.map(([, content]) => content)].join`, `restored.map`, `encodeMetadata`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:50ca2d182508bc20542abbb07f5eda1d03e27bb75a2421eae4280b7b21527de3 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review. Observed throw messages: `Duplicate excluded-function metadata.`, `Invalid excluded-function metadata.`.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:f55148cfd0f44ed14bea2acc70ba967bc22a563559a650f726daf206065331f4 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed runtime references: `Buffer`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:8f0d8d70ca49a32778742f8cc5a249408ca5e0fe400754b49068df67a28b3308 -->



---
<br>
<br>


# mergePropDescriptions
---
<!-- id:functionDescription -->
Preserves existing examples and fills empty generated property descriptions.
<!-- /id:functionDescription -->
<!-- odm:description-hash:5c458edd5783211b7cc407969ff05e06fcace0a41ab6ac707c4cb4f7f84bbfee -->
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
<!-- id:propsTable.propTables -->
<tr>
<!-- id:propsTable.propTables.name -->
<td style="vertical-align: middle;"><code>propTables</code></td>
<!-- /id:propsTable.propTables.name -->
<!-- id:propsTable.propTables.type -->
<td style="vertical-align: middle; text-align: center;"><code>PropsTable[]</code></td>
<!-- /id:propsTable.propTables.type -->
<!-- id:propsTable.propTables.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.propTables.req -->
<!-- id:propsTable.propTables.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.propTables.default -->
<!-- id:propsTable.propTables.desciption -->
<td style="vertical-align: middle;">The generated function tables.</td>
<!-- /id:propsTable.propTables.desciption -->
</tr>
<!-- /id:propsTable.propTables -->
<!-- id:propsTable.existingDescriptions -->
<tr>
<!-- id:propsTable.existingDescriptions.name -->
<td style="vertical-align: middle;"><code>existingDescriptions</code></td>
<!-- /id:propsTable.existingDescriptions.name -->
<!-- id:propsTable.existingDescriptions.type -->
<td style="vertical-align: middle; text-align: center;"><code>Map<string, Map<string, string>></code></td>
<!-- /id:propsTable.existingDescriptions.type -->
<!-- id:propsTable.existingDescriptions.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.existingDescriptions.req -->
<!-- id:propsTable.existingDescriptions.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.existingDescriptions.default -->
<!-- id:propsTable.existingDescriptions.desciption -->
<td style="vertical-align: middle;">Existing descriptions keyed by function and property.</td>
<!-- /id:propsTable.existingDescriptions.desciption -->
</tr>
<!-- /id:propsTable.existingDescriptions -->
<!-- id:propsTable.existingMarkdown -->
<tr>
<!-- id:propsTable.existingMarkdown.name -->
<td style="vertical-align: middle;"><code>existingMarkdown</code></td>
<!-- /id:propsTable.existingMarkdown.name -->
<!-- id:propsTable.existingMarkdown.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.existingMarkdown.type -->
<!-- id:propsTable.existingMarkdown.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.existingMarkdown.req -->
<!-- id:propsTable.existingMarkdown.default -->
<td style="vertical-align: middle; text-align: center;"><code>""</code></td>
<!-- /id:propsTable.existingMarkdown.default -->
<!-- id:propsTable.existingMarkdown.desciption -->
<td style="vertical-align: middle;">The existing Markdown containing function examples.</td>
<!-- /id:propsTable.existingMarkdown.desciption -->
</tr>
<!-- /id:propsTable.existingMarkdown -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: PropsTable[]
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The merged function tables.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:039827c6027de7bf32d8300b177d4d5578d76cc268c0111d8febf0980b16b60b -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
const result = mergePropDescriptions(propTables, existingDescriptions, existingMarkdown);
// result: PropsTable[]
```
<!-- /id:example -->
<!-- odm:example-hash:8a8cfbb82ed71164df4552a75f4c522ca0f90e2d508ad12b80d0d9b6be4537aa -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `getFunctionSections`, `extractIdBlock`, `examples.set`, `sections.set`, `propTables.map`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:218cd5f2b1f8191885e681af5d77a9237b231915d0a00e8bb7d4cbdcfd1b97b0 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `./idBlocks`, `../functionDetails`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:d5d64924f184f524dfe640b08889ab6e586e882cdc883b43584954d3b0c388f6 -->



---
<br>
<br>


# extractExistingPropDescriptions
---
<!-- id:functionDescription -->
Extracts nonempty property descriptions from marked function tables.
<!-- /id:functionDescription -->
<!-- odm:description-hash:e739fdc33acd34bb46deb04b4bd3d0ce78af225809758a5c46a836956fffa391 -->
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
<td style="vertical-align: middle;">The existing Markdown content.</td>
<!-- /id:propsTable.markdown.desciption -->
</tr>
<!-- /id:propsTable.markdown -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Map&lt;string, Map&lt;string, string&gt;&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
Descriptions keyed by function and property name.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:e896ffdd34d12274e8230fdeb561a10a7fcdd707ed1a24676881f13f74be093c -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
const result = extractExistingPropDescriptions(markdown);
// result: Map<string, Map<string, string>>
```
<!-- /id:example -->
<!-- odm:example-hash:2c9ebcbd63f289384b6136f186850aa2ff1f257d6f860fc4b73d141e7e3111b7 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `getFunctionSections`, `section.content.indexOf`, `section.content
      .slice(tableStart, tableEnd)
      .matchAll`, `section.content
      .slice`, `description.trim`, `properties.set`, `descriptions.set`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:7ff7869a39efc8b9197f1c858975c57c0ebffed3203a358318011e2dda6418fa -->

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


# propToTableRow
---
<!-- id:functionDescription -->
Converts a property definition into a documentation table row.
<!-- /id:functionDescription -->
<!-- odm:description-hash:dc7606fdf4f313f497c212f9ccad2519f78fe0b225fdb3b700bf5ad14295b224 -->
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
<!-- id:propsTable.prop -->
<tr>
<!-- id:propsTable.prop.name -->
<td style="vertical-align: middle;"><code>prop</code></td>
<!-- /id:propsTable.prop.name -->
<!-- id:propsTable.prop.type -->
<td style="vertical-align: middle; text-align: center;"><code>PropDefinition</code></td>
<!-- /id:propsTable.prop.type -->
<!-- id:propsTable.prop.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.prop.req -->
<!-- id:propsTable.prop.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.prop.default -->
<!-- id:propsTable.prop.desciption -->
<td style="vertical-align: middle;">The property definition.</td>
<!-- /id:propsTable.prop.desciption -->
</tr>
<!-- /id:propsTable.prop -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: TableRow
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The formatted table row.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:ff2fbee9612ff410e0e70a87dc80ad6abf84035b29ae4482d21588d44c983b3e -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
const result = propToTableRow(prop);
// result: TableRow
```
<!-- /id:example -->
<!-- odm:example-hash:cd102a63e6e5ac32cd2cfc9cc630730c7fc35a1f93adb588edca135aa36a0896 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `createLeftCell`, `mdCode`, `createCenteredCell`, `String`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:adf380a254315ed4ba453999e0ccdd0676482c1d9a216bc53767c8f2ee7f2d39 -->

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



---
<br>
<br>


# metaToPropTable
---
<!-- id:functionDescription -->
Converts function metadata into a property table and section content.
<!-- /id:functionDescription -->
<!-- odm:description-hash:391af9913a5576945f93e9048106476b1f16f9ae75a4bbf7e8fde7b3b39f1311 -->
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
<!-- id:propsTable.meta -->
<tr>
<!-- id:propsTable.meta.name -->
<td style="vertical-align: middle;"><code>meta</code></td>
<!-- /id:propsTable.meta.name -->
<!-- id:propsTable.meta.type -->
<td style="vertical-align: middle; text-align: center;"><code>FunctionMetaData</code></td>
<!-- /id:propsTable.meta.type -->
<!-- id:propsTable.meta.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.meta.req -->
<!-- id:propsTable.meta.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.meta.default -->
<!-- id:propsTable.meta.desciption -->
<td style="vertical-align: middle;">The function metadata.</td>
<!-- /id:propsTable.meta.desciption -->
</tr>
<!-- /id:propsTable.meta -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: PropsTable
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The documentation table definition.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:3a8978d7c9507e3e2e648068bf519f98193c12d062fd65632afeb0dfc0654717 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
const result = metaToPropTable(meta);
// result: PropsTable
```
<!-- /id:example -->
<!-- odm:example-hash:cb9d70efb155cdc00973a7d55741053d6c20386813018d5650e11a7e607c5230 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `meta.arguments.flatMap`, `meta.arguments.some`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:21cca99738ed655321cb8e5563dae6b6c5f34bda83900ca2be3b85a48a3641f3 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `../../../types`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:f2db1361181112c1c2bd1f3f0b05443bc016572857a5fa39a7a9a790aa807e8b -->



---
<br>
<br>


# mdPropsTable
---
<!-- id:functionDescription -->
Renders a function's properties, inherited types, return type, and example.
<!-- /id:functionDescription -->
<!-- odm:description-hash:ef03e68bada6e794d054095639f0254d82288068da4f005de1dee75cac8b6ec2 -->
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
<!-- id:propsTable.tableDef -->
<tr>
<!-- id:propsTable.tableDef.name -->
<td style="vertical-align: middle;"><code>tableDef</code></td>
<!-- /id:propsTable.tableDef.name -->
<!-- id:propsTable.tableDef.type -->
<td style="vertical-align: middle; text-align: center;"><code>Table</code></td>
<!-- /id:propsTable.tableDef.type -->
<!-- id:propsTable.tableDef.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.tableDef.req -->
<!-- id:propsTable.tableDef.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.tableDef.default -->
<!-- id:propsTable.tableDef.desciption -->
<td style="vertical-align: middle;">The property table to render.</td>
<!-- /id:propsTable.tableDef.desciption -->
</tr>
<!-- /id:propsTable.tableDef -->
<!-- id:propsTable.intersection -->
<tr>
<!-- id:propsTable.intersection.name -->
<td style="vertical-align: middle;"><code>intersection</code></td>
<!-- /id:propsTable.intersection.name -->
<!-- id:propsTable.intersection.type -->
<td style="vertical-align: middle; text-align: center;"><code>string | undefined</code></td>
<!-- /id:propsTable.intersection.type -->
<!-- id:propsTable.intersection.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.intersection.req -->
<!-- id:propsTable.intersection.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.intersection.default -->
<!-- id:propsTable.intersection.desciption -->
<td style="vertical-align: middle;">The optional inherited type text.</td>
<!-- /id:propsTable.intersection.desciption -->
</tr>
<!-- /id:propsTable.intersection -->
<!-- id:propsTable.returnType -->
<tr>
<!-- id:propsTable.returnType.name -->
<td style="vertical-align: middle;"><code>returnType</code></td>
<!-- /id:propsTable.returnType.name -->
<!-- id:propsTable.returnType.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.returnType.type -->
<!-- id:propsTable.returnType.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.returnType.req -->
<!-- id:propsTable.returnType.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.returnType.default -->
<!-- id:propsTable.returnType.desciption -->
<td style="vertical-align: middle;">The function return type.</td>
<!-- /id:propsTable.returnType.desciption -->
</tr>
<!-- /id:propsTable.returnType -->
<!-- id:propsTable.example -->
<tr>
<!-- id:propsTable.example.name -->
<td style="vertical-align: middle;"><code>example</code></td>
<!-- /id:propsTable.example.name -->
<!-- id:propsTable.example.type -->
<td style="vertical-align: middle; text-align: center;"><code>string | undefined</code></td>
<!-- /id:propsTable.example.type -->
<!-- id:propsTable.example.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.example.req -->
<!-- id:propsTable.example.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.example.default -->
<!-- id:propsTable.example.desciption -->
<td style="vertical-align: middle;">The optional Markdown usage example.</td>
<!-- /id:propsTable.example.desciption -->
</tr>
<!-- /id:propsTable.example -->
<!-- id:propsTable.exampleBaseline -->
<tr>
<!-- id:propsTable.exampleBaseline.name -->
<td style="vertical-align: middle;"><code>exampleBaseline</code></td>
<!-- /id:propsTable.exampleBaseline.name -->
<!-- id:propsTable.exampleBaseline.type -->
<td style="vertical-align: middle; text-align: center;"><code>string | undefined</code></td>
<!-- /id:propsTable.exampleBaseline.type -->
<!-- id:propsTable.exampleBaseline.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.exampleBaseline.req -->
<!-- id:propsTable.exampleBaseline.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.exampleBaseline.default -->
<!-- id:propsTable.exampleBaseline.desciption -->
<td style="vertical-align: middle;">The generated example used to identify edits.</td>
<!-- /id:propsTable.exampleBaseline.desciption -->
</tr>
<!-- /id:propsTable.exampleBaseline -->
<!-- id:propsTable.hasArguments -->
<tr>
<!-- id:propsTable.hasArguments.name -->
<td style="vertical-align: middle;"><code>hasArguments</code></td>
<!-- /id:propsTable.hasArguments.name -->
<!-- id:propsTable.hasArguments.type -->
<td style="vertical-align: middle; text-align: center;"><code>boolean | undefined</code></td>
<!-- /id:propsTable.hasArguments.type -->
<!-- id:propsTable.hasArguments.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.hasArguments.req -->
<!-- id:propsTable.hasArguments.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.hasArguments.default -->
<!-- id:propsTable.hasArguments.desciption -->
<td style="vertical-align: middle;">Indicates if the function has arguments.</td>
<!-- /id:propsTable.hasArguments.desciption -->
</tr>
<!-- /id:propsTable.hasArguments -->
<!-- id:propsTable.argumentsHeading -->
<tr>
<!-- id:propsTable.argumentsHeading.name -->
<td style="vertical-align: middle;"><code>argumentsHeading</code></td>
<!-- /id:propsTable.argumentsHeading.name -->
<!-- id:propsTable.argumentsHeading.type -->
<td style="vertical-align: middle; text-align: center;"><code>"Properties" | "Arguments" | undefined</code></td>
<!-- /id:propsTable.argumentsHeading.type -->
<!-- id:propsTable.argumentsHeading.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.argumentsHeading.req -->
<!-- id:propsTable.argumentsHeading.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.argumentsHeading.default -->
<!-- id:propsTable.argumentsHeading.desciption -->
<td style="vertical-align: middle;">The heading to use for the arguments section, either "Properties" or "Arguments".</td>
<!-- /id:propsTable.argumentsHeading.desciption -->
</tr>
<!-- /id:propsTable.argumentsHeading -->
<!-- id:propsTable.returnDetails -->
<tr>
<!-- id:propsTable.returnDetails.name -->
<td style="vertical-align: middle;"><code>returnDetails</code></td>
<!-- /id:propsTable.returnDetails.name -->
<!-- id:propsTable.returnDetails.type -->
<td style="vertical-align: middle; text-align: center;"><code>string | undefined</code></td>
<!-- /id:propsTable.returnDetails.type -->
<!-- id:propsTable.returnDetails.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.returnDetails.req -->
<!-- id:propsTable.returnDetails.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.returnDetails.default -->
<!-- id:propsTable.returnDetails.desciption -->
<td style="vertical-align: middle;">The optional return description.</td>
<!-- /id:propsTable.returnDetails.desciption -->
</tr>
<!-- /id:propsTable.returnDetails -->
<!-- id:propsTable.returnDetailsBaseline -->
<tr>
<!-- id:propsTable.returnDetailsBaseline.name -->
<td style="vertical-align: middle;"><code>returnDetailsBaseline</code></td>
<!-- /id:propsTable.returnDetailsBaseline.name -->
<!-- id:propsTable.returnDetailsBaseline.type -->
<td style="vertical-align: middle; text-align: center;"><code>string | undefined</code></td>
<!-- /id:propsTable.returnDetailsBaseline.type -->
<!-- id:propsTable.returnDetailsBaseline.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.returnDetailsBaseline.req -->
<!-- id:propsTable.returnDetailsBaseline.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.returnDetailsBaseline.default -->
<!-- id:propsTable.returnDetailsBaseline.desciption -->
<td style="vertical-align: middle;">The generated return description used to identify edits.</td>
<!-- /id:propsTable.returnDetailsBaseline.desciption -->
</tr>
<!-- /id:propsTable.returnDetailsBaseline -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: string
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The marked Markdown properties section.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:ec0f163183c7fb4981ab3f8785b813162341fdb2815de6458ae3cbfcd52ee890 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
const result = mdPropsTable(tableDef, intersection, returnType, example, exampleBaseline, hasArguments, argumentsHeading, returnDetails, returnDetailsBaseline);
// result: string
```
<!-- /id:example -->
<!-- odm:example-hash:3865f3f0e1a497b71f561e83058ed847ab23844e5acdd8f7a676ffb6f428e780 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `mdHeading`, `mdIDMarker`, `mdTable`, `returnType
    .replace(/</g, "&lt;")
    .replace`, `returnType
    .replace`, `renderFunctionDetail`, `detailHash`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:5387cb2bf1ddbbe84a3a8f2117dd8461f94ef2a52c782543836ca19020e3cf63 -->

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



---
<br>
<br>


# renderPropsSection
---
<!-- id:functionDescription -->
Renders a complete function documentation section.
<!-- /id:functionDescription -->
<!-- odm:description-hash:d8c38308dc7a464ab8a596ff34a3657b0d046bf14f00bfb2d08be82956aa9465 -->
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
<!-- id:propsTable.props -->
<tr>
<!-- id:propsTable.props.name -->
<td style="vertical-align: middle;"><code>props</code></td>
<!-- /id:propsTable.props.name -->
<!-- id:propsTable.props.type -->
<td style="vertical-align: middle; text-align: center;"><code>PropsTable</code></td>
<!-- /id:propsTable.props.type -->
<!-- id:propsTable.props.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.props.req -->
<!-- id:propsTable.props.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.props.default -->
<!-- id:propsTable.props.desciption -->
<td style="vertical-align: middle;">The function's table, description, example, and notes.</td>
<!-- /id:propsTable.props.desciption -->
</tr>
<!-- /id:propsTable.props -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: string
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The marked Markdown function section.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:a0f5a83868c8801ea62d4ae3473e019dc9240263a02ebd9f98546b09d59cb924 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
const result = renderPropsSection(props);
// result: string
```
<!-- /id:example -->
<!-- odm:example-hash:93b2c6ada3c33558af49b5be7c381af9ceb47f53f8127b8b574c2085cdf5dc0e -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `mdIDMarker`, `detailHash`, `mdPropsTable`, ``props.notes?.map((note) => `- ${note}`).join``, `props.notes?.map`, `mdHeading`, `FUNCTION_DETAIL_KEYS.filter((key) => key !== "returnDetails")
        .map((key) =>
          renderFunctionDetail(
            key,
            details[key],
            props.detailsBaseline?.[key] ?? details[key],
          ),
        )
        .join`, `FUNCTION_DETAIL_KEYS.filter((key) => key !== "returnDetails")
        .map`, `FUNCTION_DETAIL_KEYS.filter`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:06d9dbba8a2d959cb62b650b9b9e39b95023d0ff2db12658bab05437aa194f5e -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `..`, `../../../config`, `../functionDetails`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:bd2e02bdb60d71cfcd809eb99f0b74c837a636f75fadda844a09a6a0eb8e9040 -->



---
<br>
<br>

<!-- odm:excluded-functions:W1siaGFzQ29tcGxldGVGdW5jdGlvbkRldGFpbHMiLCIjIGhhc0NvbXBsZXRlRnVuY3Rpb25EZXRhaWxzXG4tLS1cbjwhLS0gaWQ6ZnVuY3Rpb25EZXNjcmlwdGlvbiAtLT5cbkNoZWNrcyB3aGV0aGVyIGFsbCBzZWxlY3RlZCBmdW5jdGlvbnMgaGF2ZSBwb3B1bGF0ZWQgY29udHJhY3QgZGV0YWlscy5cbjwhLS0gL2lkOmZ1bmN0aW9uRGVzY3JpcHRpb24gLS0-XG4jIyBBcmd1bWVudHNcbi0tLVxuPCEtLSBpZDpleHRlbmRzIC0tPlxuXG48IS0tIC9pZDpleHRlbmRzIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlIC0tPlxuPHRhYmxlPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWRlciAtLT5cbjx0cj5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFkZXIubmFtZSAtLT5cbjx0aCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-TmFtZTwvdGg-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmhlYWRlci5uYW1lIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWRlci50eXBlIC0tPlxuPHRoIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPlR5cGU8L3RoPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIudHlwZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFkZXIucmVxdWlyZWQgLS0-XG48dGggc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-UmVxdWlyZWQ8L3RoPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIucmVxdWlyZWQgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuaGVhZGVyLmRlZmF1bHQgLS0-XG48dGggc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-RGVmYXVsdDwvdGg-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmhlYWRlci5kZWZhdWx0IC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWRlci5kZXNjcmlwdGlvbiAtLT5cbjx0aCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-RGVzY3JpcHRpb248L3RoPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIuZGVzY3JpcHRpb24gLS0-XG48L3RyPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIgLS0-XG48IS0tIGlkOnByb3BzVGFibGUudGFibGVzIC0tPlxuPHRyPlxuPCEtLSBpZDpwcm9wc1RhYmxlLnRhYmxlcy5uYW1lIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTtcIj48Y29kZT50YWJsZXM8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUudGFibGVzLm5hbWUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUudGFibGVzLnR5cGUgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-UHJvcHNUYWJsZVtdPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLnRhYmxlcy50eXBlIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLnRhYmxlcy5yZXEgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-dHJ1ZTwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS50YWJsZXMucmVxIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLnRhYmxlcy5kZWZhdWx0IC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPi08L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUudGFibGVzLmRlZmF1bHQgLS0-XG48IS0tIGlkOnByb3BzVGFibGUudGFibGVzLmRlc2NpcHRpb24gLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPlRoZSBnZW5lcmF0ZWQgYW5kIG1lcmdlZCBmdW5jdGlvbiB0YWJsZXMuPC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUudGFibGVzLmRlc2NpcHRpb24gLS0-XG48L3RyPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS50YWJsZXMgLS0-XG48L3RhYmxlPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZSAtLT5cblxuPCEtLSBpZDpyZXR1cm5zIC0tPlxuIyMjIFJldHVybnM6IGJvb2xlYW5cbjwhLS0gL2lkOnJldHVybnMgLS0-XG48IS0tIGlkOmZ1bmN0aW9uLXJldHVybkRldGFpbHMgLS0-XG5XaGV0aGVyIGV2ZXJ5IGZ1bmN0aW9uIGhhcyBhIGNvbXBsZXRlIGNvbnRyYWN0LlxuPCEtLSAvaWQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlscyAtLT5cbjwhLS0gb2RtOmZ1bmN0aW9uLWRldGFpbC1oYXNoOmZ1bmN0aW9uLXJldHVybkRldGFpbHM6ZGE3MjRlYzU4Y2E4MmQyNDgzYWMxNTE1MjNkNjhiNjc3MzNkZTFlYzQ3YjVlNzRjMDgyYmFmNGRmMzk3NzdlZCAtLT5cblxuPCEtLSBpZDpleGFtcGxlIC0tPlxuIyMjIFVzYWdlIGV4YW1wbGVcblxuYGBgdHNcbi8vIFJlcGxhY2UgYXJndW1lbnQgcGxhY2Vob2xkZXJzIHdpdGggdmFsdWVzIGZyb20geW91ciBhcHBsaWNhdGlvbi5cbi8vIHRhYmxlczogUHJvcHNUYWJsZVtdIChyZXF1aXJlZCkgLSBUaGUgZ2VuZXJhdGVkIGFuZCBtZXJnZWQgZnVuY3Rpb24gdGFibGVzLlxuY29uc3QgcmVzdWx0ID0gaGFzQ29tcGxldGVGdW5jdGlvbkRldGFpbHModGFibGVzKTtcbi8vIHJlc3VsdDogYm9vbGVhblxuYGBgXG48IS0tIC9pZDpleGFtcGxlIC0tPlxuPCEtLSBvZG06ZXhhbXBsZS1oYXNoOmUwZjY3MzAyODJhZGY3ZDY2MzE3MTFhODM3ZDNhMTc4MmZiMjkzNjZkNWQ3NmU0ODMwYTM1OTI3Y2I4ZTAxY2QgLS0-XG5cbiMjIyBTaWRlIGVmZmVjdHNcblxuPCEtLSBpZDpmdW5jdGlvbi1zaWRlRWZmZWN0cyAtLT5cbk5lZWRzIHJldmlldy4gT2JzZXJ2ZWQgY2FsbHM6IGB0YWJsZXMuZXZlcnlgLlxuPCEtLSAvaWQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHMgLS0-XG48IS0tIG9kbTpmdW5jdGlvbi1kZXRhaWwtaGFzaDpmdW5jdGlvbi1zaWRlRWZmZWN0czpkNTY3N2Y5ZmRlZjUzY2FmNjI3ZDVmM2VmMzcyNTM5NjU2ZDFjMzkwOWUyZGRhZmUxOWQzZDQzMTYwNjc5YmFjIC0tPlxuXG4jIyMgRmFpbHVyZSBiZWhhdmlvclxuXG48IS0tIGlkOmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvciAtLT5cbk5lZWRzIHJldmlldy5cbjwhLS0gL2lkOmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvciAtLT5cbjwhLS0gb2RtOmZ1bmN0aW9uLWRldGFpbC1oYXNoOmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvcjpjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIC0tPlxuXG4jIyMgRW52aXJvbm1lbnRcblxuPCEtLSBpZDpmdW5jdGlvbi1lbnZpcm9ubWVudCAtLT5cbk5lZWRzIHJldmlldy4gT2JzZXJ2ZWQgaW1wb3J0czogYC4uL2Z1bmN0aW9uRGV0YWlsc2AuXG48IS0tIC9pZDpmdW5jdGlvbi1lbnZpcm9ubWVudCAtLT5cbjwhLS0gb2RtOmZ1bmN0aW9uLWRldGFpbC1oYXNoOmZ1bmN0aW9uLWVudmlyb25tZW50OmQ3N2IzN2ZiODNkMmRjYTkyNmViZjcwMmY1ZDZlNzY3YTg4YzFmNjU1M2Q1NmFjNTAyNDQxMTliMGE3M2ZmOTAgLS0-XG5cblxuLS0tXG48YnI-XG48YnI-XG5cblxuIl1d -->
<!-- component-type:generic -->

<!-- odm:generated-baseline:eyJbXCJnZXRGdW5jdGlvblNlY3Rpb25zXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiYTZiZTUyOGI2MjA3ZmFmNjE1MzA2MWExY2E1OWQzYWRiMzFmZjA4YmExZTQ0YTllZmFiMTFiMGFkZmFiYTQyYyIsInNlbGVjdGVkIjoiYTZiZTUyOGI2MjA3ZmFmNjE1MzA2MWExY2E1OWQzYWRiMzFmZjA4YmExZTQ0YTllZmFiMTFiMGFkZmFiYTQyYyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmN0aW9uU2VjdGlvbnNcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiMDkzMDMyNmYxYTEzNmExYWI1YzJjOTJiNTU4MjQ1MGJiNjM4ZTVmYTI4Mzg0ZWM4ZDBjN2E1MDIyMTc1ZTc2NyIsInNlbGVjdGVkIjoiMDkzMDMyNmYxYTEzNmExYWI1YzJjOTJiNTU4MjQ1MGJiNjM4ZTVmYTI4Mzg0ZWM4ZDBjN2E1MDIyMTc1ZTc2NyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmN0aW9uU2VjdGlvbnNcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jdGlvblNlY3Rpb25zXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jdGlvblNlY3Rpb25zXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY3Rpb25TZWN0aW9uc1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI1NWM5YjVmMTRiMzU5MDQxNTY4YWRmOWNkZjExODcxNzM0MDI5Yzc1MWJlY2QzNzU1ZGJlZTcyMTMyMGIzNDg4Iiwic2VsZWN0ZWQiOiI1NWM5YjVmMTRiMzU5MDQxNTY4YWRmOWNkZjExODcxNzM0MDI5Yzc1MWJlY2QzNzU1ZGJlZTcyMTMyMGIzNDg4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY3Rpb25TZWN0aW9uc1wiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmN0aW9uU2VjdGlvbnNcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiOWRlOTk0MWU5ODI1OGJkOWZmMmY2OWI1ZDA5YTgwN2Y0NzgyNDEyZmZhZGUwMmZmNGY0N2M1MGQ1OThlNDEwYyIsInNlbGVjdGVkIjoiOWRlOTk0MWU5ODI1OGJkOWZmMmY2OWI1ZDA5YTgwN2Y0NzgyNDEyZmZhZGUwMmZmNGY0N2M1MGQ1OThlNDEwYyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmN0aW9uU2VjdGlvbnNcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jdGlvblNlY3Rpb25zXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6IjhlYzdiYmIwNTY1OTQwZjA2MWNjYzNlMTlkNGZkODRjMTU3NGJjNzU1NTg2YzAyYTA3ZWZkNzgyNTE2YTAyMGMiLCJzZWxlY3RlZCI6IjhlYzdiYmIwNTY1OTQwZjA2MWNjYzNlMTlkNGZkODRjMTU3NGJjNzU1NTg2YzAyYTA3ZWZkNzgyNTE2YTAyMGMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jdGlvblNlY3Rpb25zXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY3Rpb25TZWN0aW9uc1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiI5YmJiNWRmODkyZDEwOTc1YmQ2MzJkNjUwOGVmZjI5YzY5NzJiNGNiOTNlMjBlNjI3NmM1Zjc0MzhjZDgwN2I5Iiwic2VsZWN0ZWQiOiI5YmJiNWRmODkyZDEwOTc1YmQ2MzJkNjUwOGVmZjI5YzY5NzJiNGNiOTNlMjBlNjI3NmM1Zjc0MzhjZDgwN2I5IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY3Rpb25TZWN0aW9uc1wiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmN0aW9uU2VjdGlvbnNcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6ImQ4NzBhOTY3YmNiMmY1ZDVmOTYxNGE5OWQzODc4ZDMzNTU3ZjNjMDJhNmZkNDJkYmZiZGZiOGIwZWVhMGE1YTUiLCJzZWxlY3RlZCI6ImQ4NzBhOTY3YmNiMmY1ZDVmOTYxNGE5OWQzODc4ZDMzNTU3ZjNjMDJhNmZkNDJkYmZiZGZiOGIwZWVhMGE1YTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jdGlvblNlY3Rpb25zXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmN0aW9uU2VjdGlvbnNcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY3Rpb25TZWN0aW9uc1wiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY3Rpb25TZWN0aW9uc1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmN0aW9uU2VjdGlvbnNcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4Iiwic2VsZWN0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicHJlcGFyZUZ1bmN0aW9uU2VjdGlvbnNcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiJjZTM3MTg5MDNhZTU4MWMzMWY3MzgyZTVkNWY1MzhmZDRiODlhYTFkNmZmYWY1MTgwYWQyN2ZlMGFjMjIyY2IyIiwic2VsZWN0ZWQiOiJjZTM3MTg5MDNhZTU4MWMzMWY3MzgyZTVkNWY1MzhmZDRiODlhYTFkNmZmYWY1MTgwYWQyN2ZlMGFjMjIyY2IyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicHJlcGFyZUZ1bmN0aW9uU2VjdGlvbnNcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiNzE0ODQ2MWI3MWIwMjFmNGYzZDU1Yzk0YzNmNDQ4ZThlNTM1NzQ3MTFlNWQ2YWEyM2MzOTc2ZDU5NGFkN2U0MSIsInNlbGVjdGVkIjoiNzE0ODQ2MWI3MWIwMjFmNGYzZDU1Yzk0YzNmNDQ4ZThlNTM1NzQ3MTFlNWQ2YWEyM2MzOTc2ZDU5NGFkN2U0MSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInByZXBhcmVGdW5jdGlvblNlY3Rpb25zXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicHJlcGFyZUZ1bmN0aW9uU2VjdGlvbnNcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInByZXBhcmVGdW5jdGlvblNlY3Rpb25zXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicHJlcGFyZUZ1bmN0aW9uU2VjdGlvbnNcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiYWM3ZTBiZjFjZTY4NzEwYTQzZGQ4ZjdjM2M1ZTAwZTMwYjBiNGI3M2EyNDE0NmEyMTZjZWNkNzc2M2E1NmIwMyIsInNlbGVjdGVkIjoiYWM3ZTBiZjFjZTY4NzEwYTQzZGQ4ZjdjM2M1ZTAwZTMwYjBiNGI3M2EyNDE0NmEyMTZjZWNkNzc2M2E1NmIwMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInByZXBhcmVGdW5jdGlvblNlY3Rpb25zXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicHJlcGFyZUZ1bmN0aW9uU2VjdGlvbnNcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiNDFkZThjYjY0M2VlNmZhNWY5NmE0NjQ4ZTBmNWU1N2I4ZTYzYmI1NjIyNTU3ZDJlNWVlMWI5NzU4ZDU4MzJjZCIsInNlbGVjdGVkIjoiNDFkZThjYjY0M2VlNmZhNWY5NmE0NjQ4ZTBmNWU1N2I4ZTYzYmI1NjIyNTU3ZDJlNWVlMWI5NzU4ZDU4MzJjZCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInByZXBhcmVGdW5jdGlvblNlY3Rpb25zXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicHJlcGFyZUZ1bmN0aW9uU2VjdGlvbnNcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiOTVmMTMxMjA4YzhhYmZkZTUyNDdlN2M2ZTQ3MDNmY2QxMzY2MjkxNzZkYWM2ZWY0ZmIxNTJkMjQwNGI4NzM3ZiIsInNlbGVjdGVkIjoiOTVmMTMxMjA4YzhhYmZkZTUyNDdlN2M2ZTQ3MDNmY2QxMzY2MjkxNzZkYWM2ZWY0ZmIxNTJkMjQwNGI4NzM3ZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInByZXBhcmVGdW5jdGlvblNlY3Rpb25zXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicHJlcGFyZUZ1bmN0aW9uU2VjdGlvbnNcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiNGM4MjFjOWZlODU5YmEyM2RlNjY3MmVlNjhlNTBjMWM0YWY3M2I1NjhhMjE5YmEyOGUxY2RhMGVmNTZlZGU2NiIsInNlbGVjdGVkIjoiNGM4MjFjOWZlODU5YmEyM2RlNjY3MmVlNjhlNTBjMWM0YWY3M2I1NjhhMjE5YmEyOGUxY2RhMGVmNTZlZGU2NiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInByZXBhcmVGdW5jdGlvblNlY3Rpb25zXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicHJlcGFyZUZ1bmN0aW9uU2VjdGlvbnNcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjUwY2EyZDE4MjUwOGJjMjA1NDJhYmJiMDdmNWVkYTFkMDNlMjdiYjc1YTI0MjFlYWU0MjgwYjdiMjE1MjdkZTMiLCJzZWxlY3RlZCI6IjUwY2EyZDE4MjUwOGJjMjA1NDJhYmJiMDdmNWVkYTFkMDNlMjdiYjc1YTI0MjFlYWU0MjgwYjdiMjE1MjdkZTMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwcmVwYXJlRnVuY3Rpb25TZWN0aW9uc1wiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwcmVwYXJlRnVuY3Rpb25TZWN0aW9uc1wiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImY1NTE0OGNmZDBmNDRlZDE0YmVhMmFjYzcwYmE5NjdiYzIyYTU2MzU1OWE2NTBmNzI2ZGFmMjA2MDY1MzMxZjQiLCJzZWxlY3RlZCI6ImY1NTE0OGNmZDBmNDRlZDE0YmVhMmFjYzcwYmE5NjdiYzIyYTU2MzU1OWE2NTBmNzI2ZGFmMjA2MDY1MzMxZjQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwcmVwYXJlRnVuY3Rpb25TZWN0aW9uc1wiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicHJlcGFyZUZ1bmN0aW9uU2VjdGlvbnNcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjhmMGQ4ZDcwY2E0OWEzMjc3ODc0MmY4Y2M1YTI0OTQwOGNhNWUwZmU0MDA3NTRiNDkwNjhkZjY3YTI4YjMzMDgiLCJzZWxlY3RlZCI6IjhmMGQ4ZDcwY2E0OWEzMjc3ODc0MmY4Y2M1YTI0OTQwOGNhNWUwZmU0MDA3NTRiNDkwNjhkZjY3YTI4YjMzMDgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwcmVwYXJlRnVuY3Rpb25TZWN0aW9uc1wiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJzZWxlY3RlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtZXJnZVByb3BEZXNjcmlwdGlvbnNcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiI2ZjlhYTY4ODI2Y2I5MjJlMTE1OTVjYzFmYWNjM2UzMWE0NmJmYTYwODE5MzEwMjdiYTM5MWI1NWU1MDA2ZWQxIiwic2VsZWN0ZWQiOiI2ZjlhYTY4ODI2Y2I5MjJlMTE1OTVjYzFmYWNjM2UzMWE0NmJmYTYwODE5MzEwMjdiYTM5MWI1NWU1MDA2ZWQxIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWVyZ2VQcm9wRGVzY3JpcHRpb25zXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjVjNDU4ZWRkNTc4MzIxMWI3Y2M0MDc5NjlmZjA1ZTA2ZmNhY2UwYTQxYWI2YWM3MDdjNGNiNGY3Zjg0YmJmZWUiLCJzZWxlY3RlZCI6IjVjNDU4ZWRkNTc4MzIxMWI3Y2M0MDc5NjlmZjA1ZTA2ZmNhY2UwYTQxYWI2YWM3MDdjNGNiNGY3Zjg0YmJmZWUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtZXJnZVByb3BEZXNjcmlwdGlvbnNcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtZXJnZVByb3BEZXNjcmlwdGlvbnNcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1lcmdlUHJvcERlc2NyaXB0aW9uc1wiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1lcmdlUHJvcERlc2NyaXB0aW9uc1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI2ZjE2YzViNWE4ZTUxMDFhYzk3M2NkYTQ5YTZlOTAwZGIxZGNhYmFjZWI3MzJkNzZkNTFlZDA0ZGM4ZGQ3NThhIiwic2VsZWN0ZWQiOiI2ZjE2YzViNWE4ZTUxMDFhYzk3M2NkYTQ5YTZlOTAwZGIxZGNhYmFjZWI3MzJkNzZkNTFlZDA0ZGM4ZGQ3NThhIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWVyZ2VQcm9wRGVzY3JpcHRpb25zXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWVyZ2VQcm9wRGVzY3JpcHRpb25zXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6ImEzNmVlMmE3N2I2YTkzNmFlYWY3OThkZTQ5MzZkZThhZjc5YmIxNDNmMmY2MzY3OGU4N2EwNThlODJkMDk3MWQiLCJzZWxlY3RlZCI6ImEzNmVlMmE3N2I2YTkzNmFlYWY3OThkZTQ5MzZkZThhZjc5YmIxNDNmMmY2MzY3OGU4N2EwNThlODJkMDk3MWQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtZXJnZVByb3BEZXNjcmlwdGlvbnNcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtZXJnZVByb3BEZXNjcmlwdGlvbnNcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDM5ODI3YzYwMjdkZTdiZjMyZDgzMDBiMTc3ZDRkNTU3OGQ3NmNjMjY4YzAxMTFkOGZlYmYwOTgwYjE2YjYwYiIsInNlbGVjdGVkIjoiMDM5ODI3YzYwMjdkZTdiZjMyZDgzMDBiMTc3ZDRkNTU3OGQ3NmNjMjY4YzAxMTFkOGZlYmYwOTgwYjE2YjYwYiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1lcmdlUHJvcERlc2NyaXB0aW9uc1wiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1lcmdlUHJvcERlc2NyaXB0aW9uc1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiI4YThjZmJiODJlZDcxMTY0ZGY0NTUyYTc1ZjRjNTIyY2EwZjkwZTJkNTA4YWQxMmI4MGQwZDliNmJlNDUzN2FhIiwic2VsZWN0ZWQiOiI4YThjZmJiODJlZDcxMTY0ZGY0NTUyYTc1ZjRjNTIyY2EwZjkwZTJkNTA4YWQxMmI4MGQwZDliNmJlNDUzN2FhIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWVyZ2VQcm9wRGVzY3JpcHRpb25zXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWVyZ2VQcm9wRGVzY3JpcHRpb25zXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIyMThjZDVmMmIxZjgxOTE4ODVlNjgxYWY1ZDc3YTkyMzdiMjMxOTE1ZDBhMDBlOGJiN2Q0Y2JkY2ZkMWI5N2IwIiwic2VsZWN0ZWQiOiIyMThjZDVmMmIxZjgxOTE4ODVlNjgxYWY1ZDc3YTkyMzdiMjMxOTE1ZDBhMDBlOGJiN2Q0Y2JkY2ZkMWI5N2IwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWVyZ2VQcm9wRGVzY3JpcHRpb25zXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1lcmdlUHJvcERlc2NyaXB0aW9uc1wiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtZXJnZVByb3BEZXNjcmlwdGlvbnNcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1lcmdlUHJvcERlc2NyaXB0aW9uc1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiZDVkNjQ5MjRmMTg0ZjUyNGRmZTY0MGIwODg4OWFiNmU1ODZlODgyY2RjODgzYjQzNTg0OTU0ZDNiMGMzODhmNiIsInNlbGVjdGVkIjoiZDVkNjQ5MjRmMTg0ZjUyNGRmZTY0MGIwODg4OWFiNmU1ODZlODgyY2RjODgzYjQzNTg0OTU0ZDNiMGMzODhmNiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1lcmdlUHJvcERlc2NyaXB0aW9uc1wiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJzZWxlY3RlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJleHRyYWN0RXhpc3RpbmdQcm9wRGVzY3JpcHRpb25zXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiZDQ3NTAyMGQzZjlhMzg4NjU3NDFhM2UyOTY0ODA4NGJjZTFkZTllZGM2Y2FlMzI1Y2JiZTU2ZmYzOTNmMDg2YiIsInNlbGVjdGVkIjoiZDQ3NTAyMGQzZjlhMzg4NjU3NDFhM2UyOTY0ODA4NGJjZTFkZTllZGM2Y2FlMzI1Y2JiZTU2ZmYzOTNmMDg2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImV4dHJhY3RFeGlzdGluZ1Byb3BEZXNjcmlwdGlvbnNcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTczOWZkYzMzYWNkMzRiYjQ2ZGViMDRiNGJkM2QwY2U3OGFmMjI1ODA5NzU4YTVjNDZhODM2OTU2ZmZmYTM5MSIsInNlbGVjdGVkIjoiZTczOWZkYzMzYWNkMzRiYjQ2ZGViMDRiNGJkM2QwY2U3OGFmMjI1ODA5NzU4YTVjNDZhODM2OTU2ZmZmYTM5MSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImV4dHJhY3RFeGlzdGluZ1Byb3BEZXNjcmlwdGlvbnNcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJleHRyYWN0RXhpc3RpbmdQcm9wRGVzY3JpcHRpb25zXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJleHRyYWN0RXhpc3RpbmdQcm9wRGVzY3JpcHRpb25zXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZXh0cmFjdEV4aXN0aW5nUHJvcERlc2NyaXB0aW9uc1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiIzNjc2MjM2OTI4NDM0NTY4MDVhOTI4OWNjMTZiYWIwODE0NGU5MjI0Yzk1NWVjNzNhZjc1YmZlZjdjMTRhMTNhIiwic2VsZWN0ZWQiOiIzNjc2MjM2OTI4NDM0NTY4MDVhOTI4OWNjMTZiYWIwODE0NGU5MjI0Yzk1NWVjNzNhZjc1YmZlZjdjMTRhMTNhIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZXh0cmFjdEV4aXN0aW5nUHJvcERlc2NyaXB0aW9uc1wiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImV4dHJhY3RFeGlzdGluZ1Byb3BEZXNjcmlwdGlvbnNcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiOTE2MjdiOTVjODczODQwYmQ0YmY2ODFkMDY0NTAwMjhmNDMyMzA2ZGMzNmU4YTRhZTQzYTQ3ZTBlMWI5MzJkZiIsInNlbGVjdGVkIjoiOTE2MjdiOTVjODczODQwYmQ0YmY2ODFkMDY0NTAwMjhmNDMyMzA2ZGMzNmU4YTRhZTQzYTQ3ZTBlMWI5MzJkZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImV4dHJhY3RFeGlzdGluZ1Byb3BEZXNjcmlwdGlvbnNcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJleHRyYWN0RXhpc3RpbmdQcm9wRGVzY3JpcHRpb25zXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6ImU4OTZmZmRkMzRkMTIyNzRlODIzMGZkZWI1NjFhMTBhN2ZjZGQ3MDdlZDFhMjQ2NzY4ODFmMTNmNzRiZTA5M2MiLCJzZWxlY3RlZCI6ImU4OTZmZmRkMzRkMTIyNzRlODIzMGZkZWI1NjFhMTBhN2ZjZGQ3MDdlZDFhMjQ2NzY4ODFmMTNmNzRiZTA5M2MiLCJjb25maXJtZWQiOnRydWV9LCJbXCJleHRyYWN0RXhpc3RpbmdQcm9wRGVzY3JpcHRpb25zXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZXh0cmFjdEV4aXN0aW5nUHJvcERlc2NyaXB0aW9uc1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIyYzllYmNiZDYzZjI4OTM4NGI2MTM2ZjE4Njg1MGFhMmZmMWYyNTdkNmY4NjBmYzRiNzNkMTQxZTdlMzExMWI3Iiwic2VsZWN0ZWQiOiIyYzllYmNiZDYzZjI4OTM4NGI2MTM2ZjE4Njg1MGFhMmZmMWYyNTdkNmY4NjBmYzRiNzNkMTQxZTdlMzExMWI3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZXh0cmFjdEV4aXN0aW5nUHJvcERlc2NyaXB0aW9uc1wiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImV4dHJhY3RFeGlzdGluZ1Byb3BEZXNjcmlwdGlvbnNcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjdmZjc4NjlhMzllZmM4YjkxOTdmMWM4NTg5NzVjNTdjMGViZmZlZDMyMDNhMzU4MzE4MDExZTJkZGE2NDE4ZmEiLCJzZWxlY3RlZCI6IjdmZjc4NjlhMzllZmM4YjkxOTdmMWM4NTg5NzVjNTdjMGViZmZlZDMyMDNhMzU4MzE4MDExZTJkZGE2NDE4ZmEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJleHRyYWN0RXhpc3RpbmdQcm9wRGVzY3JpcHRpb25zXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImV4dHJhY3RFeGlzdGluZ1Byb3BEZXNjcmlwdGlvbnNcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZXh0cmFjdEV4aXN0aW5nUHJvcERlc2NyaXB0aW9uc1wiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZXh0cmFjdEV4aXN0aW5nUHJvcERlc2NyaXB0aW9uc1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImV4dHJhY3RFeGlzdGluZ1Byb3BEZXNjcmlwdGlvbnNcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4Iiwic2VsZWN0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicHJvcFRvVGFibGVSb3dcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiJjZjAwOTA3ZTIzNzA2YmRhNmViYjM3YWNlYjA5ZjRkODEyMTdkMDU5MGM5YzU5MTMzMGJmMzM0NTlmZDhkMzExIiwic2VsZWN0ZWQiOiJjZjAwOTA3ZTIzNzA2YmRhNmViYjM3YWNlYjA5ZjRkODEyMTdkMDU5MGM5YzU5MTMzMGJmMzM0NTlmZDhkMzExIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicHJvcFRvVGFibGVSb3dcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZGM3NjA2ZmRmNGYzMTNmNDk3YzIxMmY5Y2NhZDI1MTlmNzhmZTBiMjI1ZmRiM2I3MDBiZjVhZDE0Mjk1YjIyNCIsInNlbGVjdGVkIjoiZGM3NjA2ZmRmNGYzMTNmNDk3YzIxMmY5Y2NhZDI1MTlmNzhmZTBiMjI1ZmRiM2I3MDBiZjVhZDE0Mjk1YjIyNCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInByb3BUb1RhYmxlUm93XCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicHJvcFRvVGFibGVSb3dcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInByb3BUb1RhYmxlUm93XCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicHJvcFRvVGFibGVSb3dcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiZWJhODIxN2Y2ZjAxOGQ5NTk4NzRmN2Q0Mzg1NTg4YjQ1ZDBkZTJlYjU3ZTRkNjhiN2NkODY3OTg5N2I3Mjc0ZSIsInNlbGVjdGVkIjoiZWJhODIxN2Y2ZjAxOGQ5NTk4NzRmN2Q0Mzg1NTg4YjQ1ZDBkZTJlYjU3ZTRkNjhiN2NkODY3OTg5N2I3Mjc0ZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInByb3BUb1RhYmxlUm93XCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicHJvcFRvVGFibGVSb3dcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMjMyNjJhYmQzNzVjMGQ0YTM3ZmJkODNiZjA4NDM2MTcwYWIzNjE4NGRmYzFiMWM3NmEzMTU0YTY0MjFiN2E0NiIsInNlbGVjdGVkIjoiMjMyNjJhYmQzNzVjMGQ0YTM3ZmJkODNiZjA4NDM2MTcwYWIzNjE4NGRmYzFiMWM3NmEzMTU0YTY0MjFiN2E0NiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInByb3BUb1RhYmxlUm93XCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicHJvcFRvVGFibGVSb3dcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiZmYyZmJlZTk2MTJmZjQxMGUwZTcwYTg3ZGM4MGFkNmFiZjg0MDM1YjI5YWU0NDgyZDIxNTg4ZDQ0Yzk4M2IzZSIsInNlbGVjdGVkIjoiZmYyZmJlZTk2MTJmZjQxMGUwZTcwYTg3ZGM4MGFkNmFiZjg0MDM1YjI5YWU0NDgyZDIxNTg4ZDQ0Yzk4M2IzZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInByb3BUb1RhYmxlUm93XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicHJvcFRvVGFibGVSb3dcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiY2QxMDJhNjNlNmU1YWMzMmNkMmNmYzljYzYzMDczMGM3ZmMzNWExZjkzYWRiNTg4ZWRjYTEzNWFhMzZhMDg5NiIsInNlbGVjdGVkIjoiY2QxMDJhNjNlNmU1YWMzMmNkMmNmYzljYzYzMDczMGM3ZmMzNWExZjkzYWRiNTg4ZWRjYTEzNWFhMzZhMDg5NiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInByb3BUb1RhYmxlUm93XCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicHJvcFRvVGFibGVSb3dcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6ImFkZjM4MGEyNTQzMTVlZDRiYTQ1Mzk5OWUwY2NkZDA2NzY0ODJjMWQ5YTIxNmJjNTM3NjdjOGYyZWU3ZjJkMzkiLCJzZWxlY3RlZCI6ImFkZjM4MGEyNTQzMTVlZDRiYTQ1Mzk5OWUwY2NkZDA2NzY0ODJjMWQ5YTIxNmJjNTM3NjdjOGYyZWU3ZjJkMzkiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwcm9wVG9UYWJsZVJvd1wiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwcm9wVG9UYWJsZVJvd1wiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwcm9wVG9UYWJsZVJvd1wiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicHJvcFRvVGFibGVSb3dcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6Ijc0MzUzYTIzOTI3MTMwYzI3NGEyNmQwNmVkYzA3ZTYzOWQzNzQ1ZTNkMmRmMGJiM2UzOTQ2MDU3OTM4OTA4M2YiLCJzZWxlY3RlZCI6Ijc0MzUzYTIzOTI3MTMwYzI3NGEyNmQwNmVkYzA3ZTYzOWQzNzQ1ZTNkMmRmMGJiM2UzOTQ2MDU3OTM4OTA4M2YiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwcm9wVG9UYWJsZVJvd1wiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJzZWxlY3RlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtZXRhVG9Qcm9wVGFibGVcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiJjMzFiN2RmZTVhNTMyZDYxZjU3NTM2NjU0MDc2NmM4MjM4N2VhNTU4NTNkNWVjODIzNDhjYmYyYTE5YWE4NGI0Iiwic2VsZWN0ZWQiOiJjMzFiN2RmZTVhNTMyZDYxZjU3NTM2NjU0MDc2NmM4MjM4N2VhNTU4NTNkNWVjODIzNDhjYmYyYTE5YWE4NGI0IiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWV0YVRvUHJvcFRhYmxlXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjM5MWFmOTkxM2E1NTc2OTQ1ZjkzZTkwNDgxMDY0NzZiMWYxNmY5YWU3NWE0YmJmN2U4ZmRlN2IzYjM5ZjEzMTEiLCJzZWxlY3RlZCI6IjM5MWFmOTkxM2E1NTc2OTQ1ZjkzZTkwNDgxMDY0NzZiMWYxNmY5YWU3NWE0YmJmN2U4ZmRlN2IzYjM5ZjEzMTEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtZXRhVG9Qcm9wVGFibGVcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtZXRhVG9Qcm9wVGFibGVcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1ldGFUb1Byb3BUYWJsZVwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1ldGFUb1Byb3BUYWJsZVwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiIxMjBhMmVmMDNlNGI1YmFkNTZlNmFmNmYxOTU3NTU5ODc2NWVmYzEzZWI1YTQzY2EwYzFiN2ZmMTE2NzY0NTlhIiwic2VsZWN0ZWQiOiIxMjBhMmVmMDNlNGI1YmFkNTZlNmFmNmYxOTU3NTU5ODc2NWVmYzEzZWI1YTQzY2EwYzFiN2ZmMTE2NzY0NTlhIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWV0YVRvUHJvcFRhYmxlXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWV0YVRvUHJvcFRhYmxlXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6ImI1ZjRhYWZlZGNhYzIwZjdjODFiN2Y0NWY0MWJhOGYxNTdmYzg4YjMyOTA2ZGE3YTIwODgzYTQ4Y2JkMDNmYzEiLCJzZWxlY3RlZCI6ImI1ZjRhYWZlZGNhYzIwZjdjODFiN2Y0NWY0MWJhOGYxNTdmYzg4YjMyOTA2ZGE3YTIwODgzYTQ4Y2JkMDNmYzEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtZXRhVG9Qcm9wVGFibGVcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtZXRhVG9Qcm9wVGFibGVcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiM2E4OTc4ZDdjOTUwN2UzZTJlNjQ4MDY4YmY1MTlmOTgxOTNjMTJkMDYyZmQ2NTYzMmFmZWIwZGZjMDY1NDcxNyIsInNlbGVjdGVkIjoiM2E4OTc4ZDdjOTUwN2UzZTJlNjQ4MDY4YmY1MTlmOTgxOTNjMTJkMDYyZmQ2NTYzMmFmZWIwZGZjMDY1NDcxNyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1ldGFUb1Byb3BUYWJsZVwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1ldGFUb1Byb3BUYWJsZVwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJjYjlkNzBlZmIxNTVjZGMwMDk3M2E3ZDU1NzQxMDUzZDZjMjAzODY4MTMwMThkNTY1MGUxMWE3ZTYwN2M1MjMwIiwic2VsZWN0ZWQiOiJjYjlkNzBlZmIxNTVjZGMwMDk3M2E3ZDU1NzQxMDUzZDZjMjAzODY4MTMwMThkNTY1MGUxMWE3ZTYwN2M1MjMwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWV0YVRvUHJvcFRhYmxlXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWV0YVRvUHJvcFRhYmxlXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIyMWNjYTk5NzM4ZWQ2NTUzMjFjYjhlNTU2M2RhZTZiNmM1ZjM0YmRhODM5MDBjYTJiZTNiODVhNDhhMzY0MWYzIiwic2VsZWN0ZWQiOiIyMWNjYTk5NzM4ZWQ2NTUzMjFjYjhlNTU2M2RhZTZiNmM1ZjM0YmRhODM5MDBjYTJiZTNiODVhNDhhMzY0MWYzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWV0YVRvUHJvcFRhYmxlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1ldGFUb1Byb3BUYWJsZVwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtZXRhVG9Qcm9wVGFibGVcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1ldGFUb1Byb3BUYWJsZVwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiZjJkYjEzNjExODExMTJjMWMyYmQxZjNmMGIwNTQ0M2JjMDE2NTcyODU3YTVmYTM5YTdhOWE3OTBhYTgwN2U4YiIsInNlbGVjdGVkIjoiZjJkYjEzNjExODExMTJjMWMyYmQxZjNmMGIwNTQ0M2JjMDE2NTcyODU3YTVmYTM5YTdhOWE3OTBhYTgwN2U4YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1ldGFUb1Byb3BUYWJsZVwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJzZWxlY3RlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtZFByb3BzVGFibGVcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiI0NDcxNmQyMGEwYTVkOTQ3MmExM2Y5YzgxYzYxZmQxMGExN2MxNWEwNjkzM2U2ZTY3YjdhYTI5MTg3M2Y0M2M4Iiwic2VsZWN0ZWQiOiI0NDcxNmQyMGEwYTVkOTQ3MmExM2Y5YzgxYzYxZmQxMGExN2MxNWEwNjkzM2U2ZTY3YjdhYTI5MTg3M2Y0M2M4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWRQcm9wc1RhYmxlXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImVmMDNlNjhiYWRhNmU3OTRkMDU0MDk1NjM5ZjAyNTRkODIyODgwNjhkYTRmMDA1ZGUxZGVlNzVjYWM4YjZlYzIiLCJzZWxlY3RlZCI6ImVmMDNlNjhiYWRhNmU3OTRkMDU0MDk1NjM5ZjAyNTRkODIyODgwNjhkYTRmMDA1ZGUxZGVlNzVjYWM4YjZlYzIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtZFByb3BzVGFibGVcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtZFByb3BzVGFibGVcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1kUHJvcHNUYWJsZVwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1kUHJvcHNUYWJsZVwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiJhOTNmNDI2OGYyYmYwN2U5N2NmNDI0NWExYjMzOTk2YTkwNTU3M2YxYTdhYzU2MTg3NTA3NzUwZDNmOTU5OTc5Iiwic2VsZWN0ZWQiOiJhOTNmNDI2OGYyYmYwN2U5N2NmNDI0NWExYjMzOTk2YTkwNTU3M2YxYTdhYzU2MTg3NTA3NzUwZDNmOTU5OTc5IiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWRQcm9wc1RhYmxlXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWRQcm9wc1RhYmxlXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjU2ZjUzNjNkYzhiZTQyYWI5NDE4Y2FlMDcxNDQyZWI2N2MxMDQ5OTQxYzI0ZmMzM2MzNGFmYmIyMzVjOWFmMDMiLCJzZWxlY3RlZCI6IjU2ZjUzNjNkYzhiZTQyYWI5NDE4Y2FlMDcxNDQyZWI2N2MxMDQ5OTQxYzI0ZmMzM2MzNGFmYmIyMzVjOWFmMDMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtZFByb3BzVGFibGVcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtZFByb3BzVGFibGVcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiZWMwZjE2MzE4M2M3ZmI0OTgxYWIzZjg3ODViODEzMTYyMzQxZmRiMjgxNWRlNjQ1OGFlM2NiZmNkNTJlZTg5MCIsInNlbGVjdGVkIjoiZWMwZjE2MzE4M2M3ZmI0OTgxYWIzZjg3ODViODEzMTYyMzQxZmRiMjgxNWRlNjQ1OGFlM2NiZmNkNTJlZTg5MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1kUHJvcHNUYWJsZVwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1kUHJvcHNUYWJsZVwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIzODY1ZjNmMGUxYTQ5N2I3MWY1NjFlODMwNThlZDg0N2FiMjM4NDRlNWFjZGQ4ZjdhNjc2ZmZiNmY0MjhlNzgwIiwic2VsZWN0ZWQiOiIzODY1ZjNmMGUxYTQ5N2I3MWY1NjFlODMwNThlZDg0N2FiMjM4NDRlNWFjZGQ4ZjdhNjc2ZmZiNmY0MjhlNzgwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWRQcm9wc1RhYmxlXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWRQcm9wc1RhYmxlXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiI1Mzg3Y2IyYmYxZGRiYmU4NGEzYThmMjExN2RkODQ2MWY5NGVmMmE1MmM3ODI1NDM4MzZjYTE5MDIwZTNjZjYzIiwic2VsZWN0ZWQiOiI1Mzg3Y2IyYmYxZGRiYmU4NGEzYThmMjExN2RkODQ2MWY5NGVmMmE1MmM3ODI1NDM4MzZjYTE5MDIwZTNjZjYzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWRQcm9wc1RhYmxlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1kUHJvcHNUYWJsZVwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtZFByb3BzVGFibGVcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1kUHJvcHNUYWJsZVwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNzQzNTNhMjM5MjcxMzBjMjc0YTI2ZDA2ZWRjMDdlNjM5ZDM3NDVlM2QyZGYwYmIzZTM5NDYwNTc5Mzg5MDgzZiIsInNlbGVjdGVkIjoiNzQzNTNhMjM5MjcxMzBjMjc0YTI2ZDA2ZWRjMDdlNjM5ZDM3NDVlM2QyZGYwYmIzZTM5NDYwNTc5Mzg5MDgzZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1kUHJvcHNUYWJsZVwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJzZWxlY3RlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW5kZXJQcm9wc1NlY3Rpb25cIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiIyNDVlNTE2MmM5OWVkZmVmMjI1OTBjYjhkOTNmYTAyODliN2MyMDEwZGY3ODBhY2ZmN2U5NGNjZTc5N2YwOTEwIiwic2VsZWN0ZWQiOiIyNDVlNTE2MmM5OWVkZmVmMjI1OTBjYjhkOTNmYTAyODliN2MyMDEwZGY3ODBhY2ZmN2U5NGNjZTc5N2YwOTEwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVuZGVyUHJvcHNTZWN0aW9uXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImQ4YzM4MzA4ZGM3YTQ2NGFiOGE1OTZmZjM0YTM2NTdiMGQwNDZiZjE0ZjAwYmZiMmQwOGJlODI5NTZhYTk0NjUiLCJzZWxlY3RlZCI6ImQ4YzM4MzA4ZGM3YTQ2NGFiOGE1OTZmZjM0YTM2NTdiMGQwNDZiZjE0ZjAwYmZiMmQwOGJlODI5NTZhYTk0NjUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW5kZXJQcm9wc1NlY3Rpb25cIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW5kZXJQcm9wc1NlY3Rpb25cIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbmRlclByb3BzU2VjdGlvblwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbmRlclByb3BzU2VjdGlvblwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI5NWNjYjQ4NWJhZjc3ODQxYWUyZDAyZDk1MTNlZmYwOGNhYTNlMGQ3OGViNWYxOWVhYzBiOGJlODE4YTU0MzRiIiwic2VsZWN0ZWQiOiI5NWNjYjQ4NWJhZjc3ODQxYWUyZDAyZDk1MTNlZmYwOGNhYTNlMGQ3OGViNWYxOWVhYzBiOGJlODE4YTU0MzRiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVuZGVyUHJvcHNTZWN0aW9uXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVuZGVyUHJvcHNTZWN0aW9uXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjU2ZjUzNjNkYzhiZTQyYWI5NDE4Y2FlMDcxNDQyZWI2N2MxMDQ5OTQxYzI0ZmMzM2MzNGFmYmIyMzVjOWFmMDMiLCJzZWxlY3RlZCI6IjU2ZjUzNjNkYzhiZTQyYWI5NDE4Y2FlMDcxNDQyZWI2N2MxMDQ5OTQxYzI0ZmMzM2MzNGFmYmIyMzVjOWFmMDMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW5kZXJQcm9wc1NlY3Rpb25cIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW5kZXJQcm9wc1NlY3Rpb25cIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiYTBmNWE4Mzg2OGM4ODAxZWE2MmQ0YWUzNDczZTAxOWRjOTI0MDI2M2EwMmViZDlmOTg1NDZiMDlkNTljYjkyNCIsInNlbGVjdGVkIjoiYTBmNWE4Mzg2OGM4ODAxZWE2MmQ0YWUzNDczZTAxOWRjOTI0MDI2M2EwMmViZDlmOTg1NDZiMDlkNTljYjkyNCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbmRlclByb3BzU2VjdGlvblwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbmRlclByb3BzU2VjdGlvblwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiI5M2IyYzZhZGEzYzMzNTU4YWY0OWI1YmU3YzM4MWFmOWNlYjQ3ZjUzZjgxMjdiOGI1NzRjMjA4NWNkZjVkYzBlIiwic2VsZWN0ZWQiOiI5M2IyYzZhZGEzYzMzNTU4YWY0OWI1YmU3YzM4MWFmOWNlYjQ3ZjUzZjgxMjdiOGI1NzRjMjA4NWNkZjVkYzBlIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVuZGVyUHJvcHNTZWN0aW9uXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVuZGVyUHJvcHNTZWN0aW9uXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwNmQ5ZGJiYThhMmQ5NTljYjYyYjY1MGI5YjllMzliOTUwMjNkMGZmMmRiMTI2NThiYWIwNTQzN2FhMTk0ZjVlIiwic2VsZWN0ZWQiOiIwNmQ5ZGJiYThhMmQ5NTljYjYyYjY1MGI5YjllMzliOTUwMjNkMGZmMmRiMTI2NThiYWIwNTQzN2FhMTk0ZjVlIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVuZGVyUHJvcHNTZWN0aW9uXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbmRlclByb3BzU2VjdGlvblwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW5kZXJQcm9wc1NlY3Rpb25cIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbmRlclByb3BzU2VjdGlvblwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYmQyZTAyYmRiNjBkNzFjZmNkODA5ZWI5OWYwYjc0YzgzN2E2MzZmNzVmYWRkYTg0NGEwOWE2YTBlYjhlOTA0MCIsInNlbGVjdGVkIjoiYmQyZTAyYmRiNjBkNzFjZmNkODA5ZWI5OWYwYjc0YzgzN2E2MzZmNzVmYWRkYTg0NGEwOWE2YTBlYjhlOTA0MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbmRlclByb3BzU2VjdGlvblwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjY2NzVmMDlkNDgwYjA4ZGQ3MmZmOTJjZWU3ZTBkMmZmYjMxOGEzODcyZjc2OWY0NTU5ZjUwOTU3MzJmMjQwYjkiLCJzZWxlY3RlZCI6IjY2NzVmMDlkNDgwYjA4ZGQ3MmZmOTJjZWU3ZTBkMmZmYjMxOGEzODcyZjc2OWY0NTU5ZjUwOTU3MzJmMjQwYjkiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRVbmlxdWVGdW5jdGlvblNlY3Rpb25zXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiNGFhNzI0ODJhODk0NzZiMzliM2U0MjNhOWM4YWE3NWE1MmYwZTlkZDljMDdjNzUwYmJhNGE1Y2JlODU3MjFmZCIsInNlbGVjdGVkIjoiNGFhNzI0ODJhODk0NzZiMzliM2U0MjNhOWM4YWE3NWE1MmYwZTlkZDljMDdjNzUwYmJhNGE1Y2JlODU3MjFmZCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFVuaXF1ZUZ1bmN0aW9uU2VjdGlvbnNcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiNjQ0ODZkZmJmYTI3MWJiM2YyZmI5ZDBjY2UwNjU1ODJkNjFhOTU0ZjcyOTRkOGRmOGJiZjc0YmJlYjY0ZDM0MSIsInNlbGVjdGVkIjoiNjQ0ODZkZmJmYTI3MWJiM2YyZmI5ZDBjY2UwNjU1ODJkNjFhOTU0ZjcyOTRkOGRmOGJiZjc0YmJlYjY0ZDM0MSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFVuaXF1ZUZ1bmN0aW9uU2VjdGlvbnNcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRVbmlxdWVGdW5jdGlvblNlY3Rpb25zXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRVbmlxdWVGdW5jdGlvblNlY3Rpb25zXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0VW5pcXVlRnVuY3Rpb25TZWN0aW9uc1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI1NWM5YjVmMTRiMzU5MDQxNTY4YWRmOWNkZjExODcxNzM0MDI5Yzc1MWJlY2QzNzU1ZGJlZTcyMTMyMGIzNDg4Iiwic2VsZWN0ZWQiOiI1NWM5YjVmMTRiMzU5MDQxNTY4YWRmOWNkZjExODcxNzM0MDI5Yzc1MWJlY2QzNzU1ZGJlZTcyMTMyMGIzNDg4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0VW5pcXVlRnVuY3Rpb25TZWN0aW9uc1wiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFVuaXF1ZUZ1bmN0aW9uU2VjdGlvbnNcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiYjc2NWUyNWJiOTY5NjkyOWY2YmQ1Njg2NjIxZDkwZjNiNmNkNDhmMmE4MjE3MzczZWJmMTQyODMxY2I3ODM1OCIsInNlbGVjdGVkIjoiYjc2NWUyNWJiOTY5NjkyOWY2YmQ1Njg2NjIxZDkwZjNiNmNkNDhmMmE4MjE3MzczZWJmMTQyODMxY2I3ODM1OCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFVuaXF1ZUZ1bmN0aW9uU2VjdGlvbnNcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRVbmlxdWVGdW5jdGlvblNlY3Rpb25zXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6ImRmMTNhODQ0MzQ4NDYyNjA3Y2ViNWExM2I3MWNhNmJhYzI1M2NlMTdkYzBmZTg1YjczMjE0MjU4NzU4MmY3NzIiLCJzZWxlY3RlZCI6ImRmMTNhODQ0MzQ4NDYyNjA3Y2ViNWExM2I3MWNhNmJhYzI1M2NlMTdkYzBmZTg1YjczMjE0MjU4NzU4MmY3NzIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRVbmlxdWVGdW5jdGlvblNlY3Rpb25zXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0VW5pcXVlRnVuY3Rpb25TZWN0aW9uc1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJmNDI5ZWViNjkzYjEyYTg4YmVlODI0YzczNjlmZjdmMDI0MThkYzVkNjY0NjE1OTZiMGViNDU5ODhiY2FmMDk3Iiwic2VsZWN0ZWQiOiJmNDI5ZWViNjkzYjEyYTg4YmVlODI0YzczNjlmZjdmMDI0MThkYzVkNjY0NjE1OTZiMGViNDU5ODhiY2FmMDk3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0VW5pcXVlRnVuY3Rpb25TZWN0aW9uc1wiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFVuaXF1ZUZ1bmN0aW9uU2VjdGlvbnNcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjM2NjUyNjU1NGI4ZGY4YWY4Y2Q2ZjI4NmI0NTVhNzY2NmY2ZGU2ZjI1YjBjYTUwZTExZDdjYWNjNjM4ZjgyNTUiLCJzZWxlY3RlZCI6IjM2NjUyNjU1NGI4ZGY4YWY4Y2Q2ZjI4NmI0NTVhNzY2NmY2ZGU2ZjI1YjBjYTUwZTExZDdjYWNjNjM4ZjgyNTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRVbmlxdWVGdW5jdGlvblNlY3Rpb25zXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFVuaXF1ZUZ1bmN0aW9uU2VjdGlvbnNcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0VW5pcXVlRnVuY3Rpb25TZWN0aW9uc1wiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0VW5pcXVlRnVuY3Rpb25TZWN0aW9uc1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFVuaXF1ZUZ1bmN0aW9uU2VjdGlvbnNcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4Iiwic2VsZWN0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4IiwiY29uZmlybWVkIjp0cnVlfX0 -->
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
