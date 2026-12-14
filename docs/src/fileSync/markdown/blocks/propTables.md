---
fileName: "[propTables.ts](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/fileSync/markdown/blocks/propTables.ts)"
componentType: generic
Status: alpha
Platforms: Both
lastReviewed: 2026-12-14
reviewedBy: ""
Author:
  - deadman
whereUsed:
  - "[bugDashboard](src/views/bugDashboard.md)"
  - "[crud](src/fileSync/markdown/crud.md)"
  - "[functionBugSections](src/fileSync/markdown/functionBugSections.md)"
  - "[generatedCollisions](src/fileSync/markdown/generatedCollisions.md)"
---
# getFuncSections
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
const result = getFuncSections(md);
// result: { name: string; content: string; start: number; end: number; }[]
```
<!-- /id:example -->
<!-- odm:example-hash:f0f3a80e5788b795e127898f182ebce5654bc0da2542285e1c1240dd7d30dafa -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `md.replace`, `structure.matchAll`, `endHeading.exec`, `headings.map`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:efb25d524e23a2b3b4b2eb73aea83559b982a27d564c1b66ddc8c7ccaf79f732 -->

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


# getUniqueFuncSections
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
const result = getUniqueFuncSections(md);
// result: Map<string, { name: string; content: string; start: number; end: number; } | undefined>
```
<!-- /id:example -->
<!-- odm:example-hash:3393605baae006cb16e26a79291963e839e29fd94aa45fdcaa3628d0d0abe21f -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `getFuncSections`, `sections.set`, `sections.has`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:a4e30297dc0c1b3a1e43aba349be4793468e64379937f7b76e83a744bb23e6b6 -->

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


# prepareFuncSections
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
<td style="vertical-align: middle;">The existing document header.</td>
<!-- /id:propsTable.md.desciption -->
</tr>
<!-- /id:propsTable.md -->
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
const result = prepareFuncSections(md, propTables);
// result: { header: string; sections: string; hidden: string; }
```
<!-- /id:example -->
<!-- odm:example-hash:6106a73fa750cd79d9c482c8997f5a352bd57225d8c0ef5e8a283b457f50e0d5 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `md.matchAll`, `decodeMetadata`, `Array.isArray`, `parsed.every`, `retained.set`, `md.replace`, `getFuncSections`, `propTables.map`, `sections.map`, `[...retained].filter`, `active.has`, `retained.delete`, `[header, ...restored.map(([, content]) => content)].join`, `restored.map`, `encodeMetadata`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:5f70f5b6e91402be4eef6d5e3590442a40630dcf9c143ddf65ce359375fb8b9f -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review. Observed throw messages: `Duplicate excluded-function metadata.`, `Invalid excluded-function metadata.`.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:f55148cfd0f44ed14bea2acc70ba967bc22a563559a650f726daf206065331f4 -->

### Environment

<!-- id:function-environment -->
node
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:545ea538461003efdc8c81c244531b003f6f26cfccf6c0073b3239fdedf49446 -->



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
<!-- id:propsTable.existingMD -->
<tr>
<!-- id:propsTable.existingMD.name -->
<td style="vertical-align: middle;"><code>existingMD</code></td>
<!-- /id:propsTable.existingMD.name -->
<!-- id:propsTable.existingMD.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.existingMD.type -->
<!-- id:propsTable.existingMD.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.existingMD.req -->
<!-- id:propsTable.existingMD.default -->
<td style="vertical-align: middle; text-align: center;"><code>""</code></td>
<!-- /id:propsTable.existingMD.default -->
<!-- id:propsTable.existingMD.desciption -->
<td style="vertical-align: middle;">The existing Markdown containing function examples.</td>
<!-- /id:propsTable.existingMD.desciption -->
</tr>
<!-- /id:propsTable.existingMD -->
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
const result = mergePropDescriptions(propTables, existingDescriptions, existingMD);
// result: PropsTable[]
```
<!-- /id:example -->
<!-- odm:example-hash:2c43dae2bf1d935fa1165736467779a7ab41a178d274af1821fbdde0be22c5f0 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `getFuncSections`, `extractIdBlock`, `examples.set`, `sections.set`, `propTables.map`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:71087a033fa191e28275e618b6fe702f04f2476a3fa54ff48f71ab00d34694eb -->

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
<td style="vertical-align: middle;">The existing Markdown content.</td>
<!-- /id:propsTable.md.desciption -->
</tr>
<!-- /id:propsTable.md -->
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
const result = extractExistingPropDescriptions(md);
// result: Map<string, Map<string, string>>
```
<!-- /id:example -->
<!-- odm:example-hash:9a63da871b7fa2be2f379fc2346a7afbe164331dbff6c5a3c6cc66f2bd9686b4 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `getFuncSections`, `section.content.indexOf`, `section.content
      .slice(tableStart, tableEnd)
      .matchAll`, `section.content
      .slice`, `description.trim`, `props.set`, `descriptions.set`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:5f9b4ae98b2d02ed77518f91bec9cac78c553a6387cf2807e5ae3cbf013ac152 -->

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
node
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:545ea538461003efdc8c81c244531b003f6f26cfccf6c0073b3239fdedf49446 -->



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
node
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:545ea538461003efdc8c81c244531b003f6f26cfccf6c0073b3239fdedf49446 -->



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
    .replace`, `renderFuncDetail`, `detailHash`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:6e6bdb1b4669aae87b2be007f552052cc40acbd918d53ea36fd5cf2d683a73e8 -->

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
Needs review. Observed calls: `mdIDMarker`, `detailHash`, `mdPropsTable`, ``props.notes?.map((note) => `- ${note}`).join``, `props.notes?.map`, `mdHeading`, `FUNC_DETAIL_KEYS.filter((key) => key !== "returnDetails")
        .map((key) =>
          renderFuncDetail(
            key,
            details[key],
            props.detailsBaseline?.[key] ?? details[key],
          ),
        )
        .join`, `FUNC_DETAIL_KEYS.filter((key) => key !== "returnDetails")
        .map`, `FUNC_DETAIL_KEYS.filter`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:b0eb2664b14d6f9a62841cfc2f5a04388fe827f3d9f49f7eebe484b276a353d8 -->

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

<!-- component-type:generic -->

<!-- odm:generated-baseline:eyJbXCJnZXRGdW5jU2VjdGlvbnNcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiIyMTk1NmE2YjJiNzVkMTdlYTA5NzIyMDk0MjhjNTAyNTIzNmYzM2Q4MDg2OTJlZTJkMThmZTQ3ZjRhMmY1ODc0Iiwic2VsZWN0ZWQiOiIyMTk1NmE2YjJiNzVkMTdlYTA5NzIyMDk0MjhjNTAyNTIzNmYzM2Q4MDg2OTJlZTJkMThmZTQ3ZjRhMmY1ODc0IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY1NlY3Rpb25zXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjA5MzAzMjZmMWExMzZhMWFiNWMyYzkyYjU1ODI0NTBiYjYzOGU1ZmEyODM4NGVjOGQwYzdhNTAyMjE3NWU3NjciLCJzZWxlY3RlZCI6IjA5MzAzMjZmMWExMzZhMWFiNWMyYzkyYjU1ODI0NTBiYjYzOGU1ZmEyODM4NGVjOGQwYzdhNTAyMjE3NWU3NjciLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jU2VjdGlvbnNcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jU2VjdGlvbnNcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmNTZWN0aW9uc1wiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmNTZWN0aW9uc1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiJkM2IzODkyYTkyNDM0YWZiNDQxNmYyNTkyOTg1MTc3NzY2MDFjZDEyM2ZlYTBhYjgzMDZjOWMxZDIxOWI0YTQzIiwic2VsZWN0ZWQiOiJkM2IzODkyYTkyNDM0YWZiNDQxNmYyNTkyOTg1MTc3NzY2MDFjZDEyM2ZlYTBhYjgzMDZjOWMxZDIxOWI0YTQzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY1NlY3Rpb25zXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY1NlY3Rpb25zXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjlkZTk5NDFlOTgyNThiZDlmZjJmNjliNWQwOWE4MDdmNDc4MjQxMmZmYWRlMDJmZjRmNDdjNTBkNTk4ZTQxMGMiLCJzZWxlY3RlZCI6IjlkZTk5NDFlOTgyNThiZDlmZjJmNjliNWQwOWE4MDdmNDc4MjQxMmZmYWRlMDJmZjRmNDdjNTBkNTk4ZTQxMGMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jU2VjdGlvbnNcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jU2VjdGlvbnNcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiOGVjN2JiYjA1NjU5NDBmMDYxY2NjM2UxOWQ0ZmQ4NGMxNTc0YmM3NTU1ODZjMDJhMDdlZmQ3ODI1MTZhMDIwYyIsInNlbGVjdGVkIjoiOGVjN2JiYjA1NjU5NDBmMDYxY2NjM2UxOWQ0ZmQ4NGMxNTc0YmM3NTU1ODZjMDJhMDdlZmQ3ODI1MTZhMDIwYyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmNTZWN0aW9uc1wiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmNTZWN0aW9uc1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJmMGYzYTgwZTU3ODhiNzk1ZTEyNzg5OGYxODJlYmNlNTY1NGJjMGRhMjU0MjI4NWUxYzEyNDBkZDdkMzBkYWZhIiwic2VsZWN0ZWQiOiJmMGYzYTgwZTU3ODhiNzk1ZTEyNzg5OGYxODJlYmNlNTY1NGJjMGRhMjU0MjI4NWUxYzEyNDBkZDdkMzBkYWZhIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY1NlY3Rpb25zXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY1NlY3Rpb25zXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJlZmIyNWQ1MjRlMjNhMmIzYjRiMmViNzNhZWE4MzU1OWI5ODJhMjdkNTY0YzFiNjZkZGM4YzdjY2FmNzlmNzMyIiwic2VsZWN0ZWQiOiJlZmIyNWQ1MjRlMjNhMmIzYjRiMmViNzNhZWE4MzU1OWI5ODJhMjdkNTY0YzFiNjZkZGM4YzdjY2FmNzlmNzMyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY1NlY3Rpb25zXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmNTZWN0aW9uc1wiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jU2VjdGlvbnNcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmNTZWN0aW9uc1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNTQ1ZWE1Mzg0NjEwMDNlZmRjOGM4MWMyNDQ1MzFiMDAzZjZmMjZjZmNjZjZjMDA3M2IzMjM5ZmRlZGY0OTQ0NiIsInNlbGVjdGVkIjoiNTQ1ZWE1Mzg0NjEwMDNlZmRjOGM4MWMyNDQ1MzFiMDAzZjZmMjZjZmNjZjZjMDA3M2IzMjM5ZmRlZGY0OTQ0NiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmNTZWN0aW9uc1wiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJzZWxlY3RlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRVbmlxdWVGdW5jU2VjdGlvbnNcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiIzYzgyMGFhNGNlNDViMzA3NTg3ZGEyYzI1ZmI5YWE1N2ZkYzQ2ZDM5ZjYzODAyMjMyN2UyOGE5NWYwMjBkY2NjIiwic2VsZWN0ZWQiOiIzYzgyMGFhNGNlNDViMzA3NTg3ZGEyYzI1ZmI5YWE1N2ZkYzQ2ZDM5ZjYzODAyMjMyN2UyOGE5NWYwMjBkY2NjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0VW5pcXVlRnVuY1NlY3Rpb25zXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjY0NDg2ZGZiZmEyNzFiYjNmMmZiOWQwY2NlMDY1NTgyZDYxYTk1NGY3Mjk0ZDhkZjhiYmY3NGJiZWI2NGQzNDEiLCJzZWxlY3RlZCI6IjY0NDg2ZGZiZmEyNzFiYjNmMmZiOWQwY2NlMDY1NTgyZDYxYTk1NGY3Mjk0ZDhkZjhiYmY3NGJiZWI2NGQzNDEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRVbmlxdWVGdW5jU2VjdGlvbnNcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRVbmlxdWVGdW5jU2VjdGlvbnNcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFVuaXF1ZUZ1bmNTZWN0aW9uc1wiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFVuaXF1ZUZ1bmNTZWN0aW9uc1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiJkM2IzODkyYTkyNDM0YWZiNDQxNmYyNTkyOTg1MTc3NzY2MDFjZDEyM2ZlYTBhYjgzMDZjOWMxZDIxOWI0YTQzIiwic2VsZWN0ZWQiOiJkM2IzODkyYTkyNDM0YWZiNDQxNmYyNTkyOTg1MTc3NzY2MDFjZDEyM2ZlYTBhYjgzMDZjOWMxZDIxOWI0YTQzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0VW5pcXVlRnVuY1NlY3Rpb25zXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0VW5pcXVlRnVuY1NlY3Rpb25zXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6ImI3NjVlMjViYjk2OTY5MjlmNmJkNTY4NjYyMWQ5MGYzYjZjZDQ4ZjJhODIxNzM3M2ViZjE0MjgzMWNiNzgzNTgiLCJzZWxlY3RlZCI6ImI3NjVlMjViYjk2OTY5MjlmNmJkNTY4NjYyMWQ5MGYzYjZjZDQ4ZjJhODIxNzM3M2ViZjE0MjgzMWNiNzgzNTgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRVbmlxdWVGdW5jU2VjdGlvbnNcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRVbmlxdWVGdW5jU2VjdGlvbnNcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiZGYxM2E4NDQzNDg0NjI2MDdjZWI1YTEzYjcxY2E2YmFjMjUzY2UxN2RjMGZlODViNzMyMTQyNTg3NTgyZjc3MiIsInNlbGVjdGVkIjoiZGYxM2E4NDQzNDg0NjI2MDdjZWI1YTEzYjcxY2E2YmFjMjUzY2UxN2RjMGZlODViNzMyMTQyNTg3NTgyZjc3MiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFVuaXF1ZUZ1bmNTZWN0aW9uc1wiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFVuaXF1ZUZ1bmNTZWN0aW9uc1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIzMzkzNjA1YmFhZTAwNmNiMTZlMjZhNzkyOTE5NjNlODM5ZTI5ZmQ5NGFhNDVmZGNhYTM2MjhkMGQwYWJlMjFmIiwic2VsZWN0ZWQiOiIzMzkzNjA1YmFhZTAwNmNiMTZlMjZhNzkyOTE5NjNlODM5ZTI5ZmQ5NGFhNDVmZGNhYTM2MjhkMGQwYWJlMjFmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0VW5pcXVlRnVuY1NlY3Rpb25zXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0VW5pcXVlRnVuY1NlY3Rpb25zXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJhNGUzMDI5N2RjMGMxYjNhMWU0M2FiYTM0OWJlNDc5MzQ2OGU2NDM3OTkzN2Y3Yjc2ZTgzYTc0NGJiMjNlNmI2Iiwic2VsZWN0ZWQiOiJhNGUzMDI5N2RjMGMxYjNhMWU0M2FiYTM0OWJlNDc5MzQ2OGU2NDM3OTkzN2Y3Yjc2ZTgzYTc0NGJiMjNlNmI2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0VW5pcXVlRnVuY1NlY3Rpb25zXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFVuaXF1ZUZ1bmNTZWN0aW9uc1wiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRVbmlxdWVGdW5jU2VjdGlvbnNcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFVuaXF1ZUZ1bmNTZWN0aW9uc1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNTQ1ZWE1Mzg0NjEwMDNlZmRjOGM4MWMyNDQ1MzFiMDAzZjZmMjZjZmNjZjZjMDA3M2IzMjM5ZmRlZGY0OTQ0NiIsInNlbGVjdGVkIjoiNTQ1ZWE1Mzg0NjEwMDNlZmRjOGM4MWMyNDQ1MzFiMDAzZjZmMjZjZmNjZjZjMDA3M2IzMjM5ZmRlZGY0OTQ0NiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFVuaXF1ZUZ1bmNTZWN0aW9uc1wiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJzZWxlY3RlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwcmVwYXJlRnVuY1NlY3Rpb25zXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiYmZiOGNkMDVkZDYzODAwMTcyZjNjNzY5ODc4Y2YyYjlkMDQ4MmY4ZTVlZDdlOWQ5ZWU2OTg0OGM5ZDVmOGQ0OSIsInNlbGVjdGVkIjoiYmZiOGNkMDVkZDYzODAwMTcyZjNjNzY5ODc4Y2YyYjlkMDQ4MmY4ZTVlZDdlOWQ5ZWU2OTg0OGM5ZDVmOGQ0OSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInByZXBhcmVGdW5jU2VjdGlvbnNcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiNzE0ODQ2MWI3MWIwMjFmNGYzZDU1Yzk0YzNmNDQ4ZThlNTM1NzQ3MTFlNWQ2YWEyM2MzOTc2ZDU5NGFkN2U0MSIsInNlbGVjdGVkIjoiNzE0ODQ2MWI3MWIwMjFmNGYzZDU1Yzk0YzNmNDQ4ZThlNTM1NzQ3MTFlNWQ2YWEyM2MzOTc2ZDU5NGFkN2U0MSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInByZXBhcmVGdW5jU2VjdGlvbnNcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwcmVwYXJlRnVuY1NlY3Rpb25zXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwcmVwYXJlRnVuY1NlY3Rpb25zXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicHJlcGFyZUZ1bmNTZWN0aW9uc1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwNDRmZDg5NzgzNDE3ZGEyMzdjNjM5YTM2MDY0OTliYTQxNDFhMTdhYzAyMzlkODdjZjM4NjdjMTMzMmE1YzczIiwic2VsZWN0ZWQiOiIwNDRmZDg5NzgzNDE3ZGEyMzdjNjM5YTM2MDY0OTliYTQxNDFhMTdhYzAyMzlkODdjZjM4NjdjMTMzMmE1YzczIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicHJlcGFyZUZ1bmNTZWN0aW9uc1wiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInByZXBhcmVGdW5jU2VjdGlvbnNcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiNDFkZThjYjY0M2VlNmZhNWY5NmE0NjQ4ZTBmNWU1N2I4ZTYzYmI1NjIyNTU3ZDJlNWVlMWI5NzU4ZDU4MzJjZCIsInNlbGVjdGVkIjoiNDFkZThjYjY0M2VlNmZhNWY5NmE0NjQ4ZTBmNWU1N2I4ZTYzYmI1NjIyNTU3ZDJlNWVlMWI5NzU4ZDU4MzJjZCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInByZXBhcmVGdW5jU2VjdGlvbnNcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwcmVwYXJlRnVuY1NlY3Rpb25zXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijk1ZjEzMTIwOGM4YWJmZGU1MjQ3ZTdjNmU0NzAzZmNkMTM2NjI5MTc2ZGFjNmVmNGZiMTUyZDI0MDRiODczN2YiLCJzZWxlY3RlZCI6Ijk1ZjEzMTIwOGM4YWJmZGU1MjQ3ZTdjNmU0NzAzZmNkMTM2NjI5MTc2ZGFjNmVmNGZiMTUyZDI0MDRiODczN2YiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwcmVwYXJlRnVuY1NlY3Rpb25zXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicHJlcGFyZUZ1bmNTZWN0aW9uc1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiI2MTA2YTczZmE3NTBjZDc5ZDljNDgyYzg5OTdmNWEzNTJiZDU3MjI1ZDhjMGVmNWU4YTI4M2I0NTdmNTBlMGQ1Iiwic2VsZWN0ZWQiOiI2MTA2YTczZmE3NTBjZDc5ZDljNDgyYzg5OTdmNWEzNTJiZDU3MjI1ZDhjMGVmNWU4YTI4M2I0NTdmNTBlMGQ1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicHJlcGFyZUZ1bmNTZWN0aW9uc1wiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInByZXBhcmVGdW5jU2VjdGlvbnNcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjVmNzBmNWI2ZTkxNDAyYmU0ZWVmNmQ1ZTM1OTA0NDJhNDA2MzBkY2Y5YzE0M2RkZjY1Y2UzNTkzNzVmYjhiOWYiLCJzZWxlY3RlZCI6IjVmNzBmNWI2ZTkxNDAyYmU0ZWVmNmQ1ZTM1OTA0NDJhNDA2MzBkY2Y5YzE0M2RkZjY1Y2UzNTkzNzVmYjhiOWYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwcmVwYXJlRnVuY1NlY3Rpb25zXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInByZXBhcmVGdW5jU2VjdGlvbnNcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJmNTUxNDhjZmQwZjQ0ZWQxNGJlYTJhY2M3MGJhOTY3YmMyMmE1NjM1NTlhNjUwZjcyNmRhZjIwNjA2NTMzMWY0Iiwic2VsZWN0ZWQiOiJmNTUxNDhjZmQwZjQ0ZWQxNGJlYTJhY2M3MGJhOTY3YmMyMmE1NjM1NTlhNjUwZjcyNmRhZjIwNjA2NTMzMWY0IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicHJlcGFyZUZ1bmNTZWN0aW9uc1wiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicHJlcGFyZUZ1bmNTZWN0aW9uc1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNTQ1ZWE1Mzg0NjEwMDNlZmRjOGM4MWMyNDQ1MzFiMDAzZjZmMjZjZmNjZjZjMDA3M2IzMjM5ZmRlZGY0OTQ0NiIsInNlbGVjdGVkIjoiNTQ1ZWE1Mzg0NjEwMDNlZmRjOGM4MWMyNDQ1MzFiMDAzZjZmMjZjZmNjZjZjMDA3M2IzMjM5ZmRlZGY0OTQ0NiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInByZXBhcmVGdW5jU2VjdGlvbnNcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI2OTM2ZWQxNzhhNTc5NWI5NmE5OWFiYjJkNWFjMDM3Mjk3NjMwNTViMzAzOWE2NDZlOGU1M2JiYjNkOTlmMzIzIiwic2VsZWN0ZWQiOiI2OTM2ZWQxNzhhNTc5NWI5NmE5OWFiYjJkNWFjMDM3Mjk3NjMwNTViMzAzOWE2NDZlOGU1M2JiYjNkOTlmMzIzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWVyZ2VQcm9wRGVzY3JpcHRpb25zXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiNmY5YWE2ODgyNmNiOTIyZTExNTk1Y2MxZmFjYzNlMzFhNDZiZmE2MDgxOTMxMDI3YmEzOTFiNTVlNTAwNmVkMSIsInNlbGVjdGVkIjoiNmY5YWE2ODgyNmNiOTIyZTExNTk1Y2MxZmFjYzNlMzFhNDZiZmE2MDgxOTMxMDI3YmEzOTFiNTVlNTAwNmVkMSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1lcmdlUHJvcERlc2NyaXB0aW9uc1wiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiI1YzQ1OGVkZDU3ODMyMTFiN2NjNDA3OTY5ZmYwNWUwNmZjYWNlMGE0MWFiNmFjNzA3YzRjYjRmN2Y4NGJiZmVlIiwic2VsZWN0ZWQiOiI1YzQ1OGVkZDU3ODMyMTFiN2NjNDA3OTY5ZmYwNWUwNmZjYWNlMGE0MWFiNmFjNzA3YzRjYjRmN2Y4NGJiZmVlIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWVyZ2VQcm9wRGVzY3JpcHRpb25zXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWVyZ2VQcm9wRGVzY3JpcHRpb25zXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtZXJnZVByb3BEZXNjcmlwdGlvbnNcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtZXJnZVByb3BEZXNjcmlwdGlvbnNcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiMTliZTk3Nzk4NWViOWQ1ZTk3MzY2MGViZmE5NGI1NWU1MThkYzMwY2IxZWU1ZTg3YjBjYTVlYTE4NWRiOGY3NyIsInNlbGVjdGVkIjoiMTliZTk3Nzk4NWViOWQ1ZTk3MzY2MGViZmE5NGI1NWU1MThkYzMwY2IxZWU1ZTg3YjBjYTVlYTE4NWRiOGY3NyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1lcmdlUHJvcERlc2NyaXB0aW9uc1wiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1lcmdlUHJvcERlc2NyaXB0aW9uc1wiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiJhMzZlZTJhNzdiNmE5MzZhZWFmNzk4ZGU0OTM2ZGU4YWY3OWJiMTQzZjJmNjM2NzhlODdhMDU4ZTgyZDA5NzFkIiwic2VsZWN0ZWQiOiJhMzZlZTJhNzdiNmE5MzZhZWFmNzk4ZGU0OTM2ZGU4YWY3OWJiMTQzZjJmNjM2NzhlODdhMDU4ZTgyZDA5NzFkIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWVyZ2VQcm9wRGVzY3JpcHRpb25zXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWVyZ2VQcm9wRGVzY3JpcHRpb25zXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6IjAzOTgyN2M2MDI3ZGU3YmYzMmQ4MzAwYjE3N2Q0ZDU1NzhkNzZjYzI2OGMwMTExZDhmZWJmMDk4MGIxNmI2MGIiLCJzZWxlY3RlZCI6IjAzOTgyN2M2MDI3ZGU3YmYzMmQ4MzAwYjE3N2Q0ZDU1NzhkNzZjYzI2OGMwMTExZDhmZWJmMDk4MGIxNmI2MGIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtZXJnZVByb3BEZXNjcmlwdGlvbnNcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtZXJnZVByb3BEZXNjcmlwdGlvbnNcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMmM0M2RhZTJiZjFkOTM1ZmExMTY1NzM2NDY3Nzc5YTdhYjQxYTE3OGQyNzRhZjE4MjFmYmRkZTBiZTIyYzVmMCIsInNlbGVjdGVkIjoiMmM0M2RhZTJiZjFkOTM1ZmExMTY1NzM2NDY3Nzc5YTdhYjQxYTE3OGQyNzRhZjE4MjFmYmRkZTBiZTIyYzVmMCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1lcmdlUHJvcERlc2NyaXB0aW9uc1wiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1lcmdlUHJvcERlc2NyaXB0aW9uc1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzEwODdhMDMzZmExOTFlMjgyNzVlNjE4YjZmZTcwMmYwNGYyNDc2YTNmYTU0ZmY0OGY3MWFiMDBkMzQ2OTRlYiIsInNlbGVjdGVkIjoiNzEwODdhMDMzZmExOTFlMjgyNzVlNjE4YjZmZTcwMmYwNGYyNDc2YTNmYTU0ZmY0OGY3MWFiMDBkMzQ2OTRlYiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1lcmdlUHJvcERlc2NyaXB0aW9uc1wiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtZXJnZVByb3BEZXNjcmlwdGlvbnNcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWVyZ2VQcm9wRGVzY3JpcHRpb25zXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtZXJnZVByb3BEZXNjcmlwdGlvbnNcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjU0NWVhNTM4NDYxMDAzZWZkYzhjODFjMjQ0NTMxYjAwM2Y2ZjI2Y2ZjY2Y2YzAwNzNiMzIzOWZkZWRmNDk0NDYiLCJzZWxlY3RlZCI6IjU0NWVhNTM4NDYxMDAzZWZkYzhjODFjMjQ0NTMxYjAwM2Y2ZjI2Y2ZjY2Y2YzAwNzNiMzIzOWZkZWRmNDk0NDYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtZXJnZVByb3BEZXNjcmlwdGlvbnNcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI2OTM2ZWQxNzhhNTc5NWI5NmE5OWFiYjJkNWFjMDM3Mjk3NjMwNTViMzAzOWE2NDZlOGU1M2JiYjNkOTlmMzIzIiwic2VsZWN0ZWQiOiI2OTM2ZWQxNzhhNTc5NWI5NmE5OWFiYjJkNWFjMDM3Mjk3NjMwNTViMzAzOWE2NDZlOGU1M2JiYjNkOTlmMzIzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZXh0cmFjdEV4aXN0aW5nUHJvcERlc2NyaXB0aW9uc1wiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6ImQ0NzUwMjBkM2Y5YTM4ODY1NzQxYTNlMjk2NDgwODRiY2UxZGU5ZWRjNmNhZTMyNWNiYmU1NmZmMzkzZjA4NmIiLCJzZWxlY3RlZCI6ImQ0NzUwMjBkM2Y5YTM4ODY1NzQxYTNlMjk2NDgwODRiY2UxZGU5ZWRjNmNhZTMyNWNiYmU1NmZmMzkzZjA4NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJleHRyYWN0RXhpc3RpbmdQcm9wRGVzY3JpcHRpb25zXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImU3MzlmZGMzM2FjZDM0YmI0NmRlYjA0YjRiZDNkMGNlNzhhZjIyNTgwOTc1OGE1YzQ2YTgzNjk1NmZmZmEzOTEiLCJzZWxlY3RlZCI6ImU3MzlmZGMzM2FjZDM0YmI0NmRlYjA0YjRiZDNkMGNlNzhhZjIyNTgwOTc1OGE1YzQ2YTgzNjk1NmZmZmEzOTEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJleHRyYWN0RXhpc3RpbmdQcm9wRGVzY3JpcHRpb25zXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZXh0cmFjdEV4aXN0aW5nUHJvcERlc2NyaXB0aW9uc1wiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZXh0cmFjdEV4aXN0aW5nUHJvcERlc2NyaXB0aW9uc1wiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImV4dHJhY3RFeGlzdGluZ1Byb3BEZXNjcmlwdGlvbnNcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiOGNkODdmY2U3MGExNTUyMDdiMDI0NTI0ODgwOWE3MzJkNmYwOTE2ZWE2ZTE5MjkzNmYxZmFiMTA2NDRhNTA2MCIsInNlbGVjdGVkIjoiOGNkODdmY2U3MGExNTUyMDdiMDI0NTI0ODgwOWE3MzJkNmYwOTE2ZWE2ZTE5MjkzNmYxZmFiMTA2NDRhNTA2MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImV4dHJhY3RFeGlzdGluZ1Byb3BEZXNjcmlwdGlvbnNcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJleHRyYWN0RXhpc3RpbmdQcm9wRGVzY3JpcHRpb25zXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjkxNjI3Yjk1Yzg3Mzg0MGJkNGJmNjgxZDA2NDUwMDI4ZjQzMjMwNmRjMzZlOGE0YWU0M2E0N2UwZTFiOTMyZGYiLCJzZWxlY3RlZCI6IjkxNjI3Yjk1Yzg3Mzg0MGJkNGJmNjgxZDA2NDUwMDI4ZjQzMjMwNmRjMzZlOGE0YWU0M2E0N2UwZTFiOTMyZGYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJleHRyYWN0RXhpc3RpbmdQcm9wRGVzY3JpcHRpb25zXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZXh0cmFjdEV4aXN0aW5nUHJvcERlc2NyaXB0aW9uc1wiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiJlODk2ZmZkZDM0ZDEyMjc0ZTgyMzBmZGViNTYxYTEwYTdmY2RkNzA3ZWQxYTI0Njc2ODgxZjEzZjc0YmUwOTNjIiwic2VsZWN0ZWQiOiJlODk2ZmZkZDM0ZDEyMjc0ZTgyMzBmZGViNTYxYTEwYTdmY2RkNzA3ZWQxYTI0Njc2ODgxZjEzZjc0YmUwOTNjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZXh0cmFjdEV4aXN0aW5nUHJvcERlc2NyaXB0aW9uc1wiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImV4dHJhY3RFeGlzdGluZ1Byb3BEZXNjcmlwdGlvbnNcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiOWE2M2RhODcxYjdmYTJiZTJmMzc5ZmMyMzQ2YTdhZmJlMTY0MzMxZGJmZjZjNWEzYzZjYzY2ZjJiZDk2ODZiNCIsInNlbGVjdGVkIjoiOWE2M2RhODcxYjdmYTJiZTJmMzc5ZmMyMzQ2YTdhZmJlMTY0MzMxZGJmZjZjNWEzYzZjYzY2ZjJiZDk2ODZiNCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImV4dHJhY3RFeGlzdGluZ1Byb3BEZXNjcmlwdGlvbnNcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJleHRyYWN0RXhpc3RpbmdQcm9wRGVzY3JpcHRpb25zXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiI1ZjliNGFlOThiMmQwMmVkNzc1MThmOTFiZWM5Y2FjNzhjNTUzYTYzODdjZjI4MDdlNWFlM2NiZjAxM2FjMTUyIiwic2VsZWN0ZWQiOiI1ZjliNGFlOThiMmQwMmVkNzc1MThmOTFiZWM5Y2FjNzhjNTUzYTYzODdjZjI4MDdlNWFlM2NiZjAxM2FjMTUyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZXh0cmFjdEV4aXN0aW5nUHJvcERlc2NyaXB0aW9uc1wiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJleHRyYWN0RXhpc3RpbmdQcm9wRGVzY3JpcHRpb25zXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImV4dHJhY3RFeGlzdGluZ1Byb3BEZXNjcmlwdGlvbnNcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImV4dHJhY3RFeGlzdGluZ1Byb3BEZXNjcmlwdGlvbnNcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjU0NWVhNTM4NDYxMDAzZWZkYzhjODFjMjQ0NTMxYjAwM2Y2ZjI2Y2ZjY2Y2YzAwNzNiMzIzOWZkZWRmNDk0NDYiLCJzZWxlY3RlZCI6IjU0NWVhNTM4NDYxMDAzZWZkYzhjODFjMjQ0NTMxYjAwM2Y2ZjI2Y2ZjY2Y2YzAwNzNiMzIzOWZkZWRmNDk0NDYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJleHRyYWN0RXhpc3RpbmdQcm9wRGVzY3JpcHRpb25zXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNjkzNmVkMTc4YTU3OTViOTZhOTlhYmIyZDVhYzAzNzI5NzYzMDU1YjMwMzlhNjQ2ZThlNTNiYmIzZDk5ZjMyMyIsInNlbGVjdGVkIjoiNjkzNmVkMTc4YTU3OTViOTZhOTlhYmIyZDVhYzAzNzI5NzYzMDU1YjMwMzlhNjQ2ZThlNTNiYmIzZDk5ZjMyMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInByb3BUb1RhYmxlUm93XCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiY2YwMDkwN2UyMzcwNmJkYTZlYmIzN2FjZWIwOWY0ZDgxMjE3ZDA1OTBjOWM1OTEzMzBiZjMzNDU5ZmQ4ZDMxMSIsInNlbGVjdGVkIjoiY2YwMDkwN2UyMzcwNmJkYTZlYmIzN2FjZWIwOWY0ZDgxMjE3ZDA1OTBjOWM1OTEzMzBiZjMzNDU5ZmQ4ZDMxMSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInByb3BUb1RhYmxlUm93XCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImRjNzYwNmZkZjRmMzEzZjQ5N2MyMTJmOWNjYWQyNTE5Zjc4ZmUwYjIyNWZkYjNiNzAwYmY1YWQxNDI5NWIyMjQiLCJzZWxlY3RlZCI6ImRjNzYwNmZkZjRmMzEzZjQ5N2MyMTJmOWNjYWQyNTE5Zjc4ZmUwYjIyNWZkYjNiNzAwYmY1YWQxNDI5NWIyMjQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwcm9wVG9UYWJsZVJvd1wiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInByb3BUb1RhYmxlUm93XCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwcm9wVG9UYWJsZVJvd1wiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInByb3BUb1RhYmxlUm93XCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6ImViYTgyMTdmNmYwMThkOTU5ODc0ZjdkNDM4NTU4OGI0NWQwZGUyZWI1N2U0ZDY4YjdjZDg2Nzk4OTdiNzI3NGUiLCJzZWxlY3RlZCI6ImViYTgyMTdmNmYwMThkOTU5ODc0ZjdkNDM4NTU4OGI0NWQwZGUyZWI1N2U0ZDY4YjdjZDg2Nzk4OTdiNzI3NGUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwcm9wVG9UYWJsZVJvd1wiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInByb3BUb1RhYmxlUm93XCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjIzMjYyYWJkMzc1YzBkNGEzN2ZiZDgzYmYwODQzNjE3MGFiMzYxODRkZmMxYjFjNzZhMzE1NGE2NDIxYjdhNDYiLCJzZWxlY3RlZCI6IjIzMjYyYWJkMzc1YzBkNGEzN2ZiZDgzYmYwODQzNjE3MGFiMzYxODRkZmMxYjFjNzZhMzE1NGE2NDIxYjdhNDYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwcm9wVG9UYWJsZVJvd1wiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInByb3BUb1RhYmxlUm93XCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6ImZmMmZiZWU5NjEyZmY0MTBlMGU3MGE4N2RjODBhZDZhYmY4NDAzNWIyOWFlNDQ4MmQyMTU4OGQ0NGM5ODNiM2UiLCJzZWxlY3RlZCI6ImZmMmZiZWU5NjEyZmY0MTBlMGU3MGE4N2RjODBhZDZhYmY4NDAzNWIyOWFlNDQ4MmQyMTU4OGQ0NGM5ODNiM2UiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwcm9wVG9UYWJsZVJvd1wiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInByb3BUb1RhYmxlUm93XCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6ImNkMTAyYTYzZTZlNWFjMzJjZDJjZmM5Y2M2MzA3MzBjN2ZjMzVhMWY5M2FkYjU4OGVkY2ExMzVhYTM2YTA4OTYiLCJzZWxlY3RlZCI6ImNkMTAyYTYzZTZlNWFjMzJjZDJjZmM5Y2M2MzA3MzBjN2ZjMzVhMWY5M2FkYjU4OGVkY2ExMzVhYTM2YTA4OTYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwcm9wVG9UYWJsZVJvd1wiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInByb3BUb1RhYmxlUm93XCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJhZGYzODBhMjU0MzE1ZWQ0YmE0NTM5OTllMGNjZGQwNjc2NDgyYzFkOWEyMTZiYzUzNzY3YzhmMmVlN2YyZDM5Iiwic2VsZWN0ZWQiOiJhZGYzODBhMjU0MzE1ZWQ0YmE0NTM5OTllMGNjZGQwNjc2NDgyYzFkOWEyMTZiYzUzNzY3YzhmMmVlN2YyZDM5IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicHJvcFRvVGFibGVSb3dcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicHJvcFRvVGFibGVSb3dcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicHJvcFRvVGFibGVSb3dcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInByb3BUb1RhYmxlUm93XCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI1NDVlYTUzODQ2MTAwM2VmZGM4YzgxYzI0NDUzMWIwMDNmNmYyNmNmY2NmNmMwMDczYjMyMzlmZGVkZjQ5NDQ2Iiwic2VsZWN0ZWQiOiI1NDVlYTUzODQ2MTAwM2VmZGM4YzgxYzI0NDUzMWIwMDNmNmYyNmNmY2NmNmMwMDczYjMyMzlmZGVkZjQ5NDQ2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicHJvcFRvVGFibGVSb3dcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI2OTM2ZWQxNzhhNTc5NWI5NmE5OWFiYjJkNWFjMDM3Mjk3NjMwNTViMzAzOWE2NDZlOGU1M2JiYjNkOTlmMzIzIiwic2VsZWN0ZWQiOiI2OTM2ZWQxNzhhNTc5NWI5NmE5OWFiYjJkNWFjMDM3Mjk3NjMwNTViMzAzOWE2NDZlOGU1M2JiYjNkOTlmMzIzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWV0YVRvUHJvcFRhYmxlXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiYzMxYjdkZmU1YTUzMmQ2MWY1NzUzNjY1NDA3NjZjODIzODdlYTU1ODUzZDVlYzgyMzQ4Y2JmMmExOWFhODRiNCIsInNlbGVjdGVkIjoiYzMxYjdkZmU1YTUzMmQ2MWY1NzUzNjY1NDA3NjZjODIzODdlYTU1ODUzZDVlYzgyMzQ4Y2JmMmExOWFhODRiNCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1ldGFUb1Byb3BUYWJsZVwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiIzOTFhZjk5MTNhNTU3Njk0NWY5M2U5MDQ4MTA2NDc2YjFmMTZmOWFlNzVhNGJiZjdlOGZkZTdiM2IzOWYxMzExIiwic2VsZWN0ZWQiOiIzOTFhZjk5MTNhNTU3Njk0NWY5M2U5MDQ4MTA2NDc2YjFmMTZmOWFlNzVhNGJiZjdlOGZkZTdiM2IzOWYxMzExIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWV0YVRvUHJvcFRhYmxlXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWV0YVRvUHJvcFRhYmxlXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtZXRhVG9Qcm9wVGFibGVcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtZXRhVG9Qcm9wVGFibGVcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiMTIwYTJlZjAzZTRiNWJhZDU2ZTZhZjZmMTk1NzU1OTg3NjVlZmMxM2ViNWE0M2NhMGMxYjdmZjExNjc2NDU5YSIsInNlbGVjdGVkIjoiMTIwYTJlZjAzZTRiNWJhZDU2ZTZhZjZmMTk1NzU1OTg3NjVlZmMxM2ViNWE0M2NhMGMxYjdmZjExNjc2NDU5YSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1ldGFUb1Byb3BUYWJsZVwiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1ldGFUb1Byb3BUYWJsZVwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiJiNWY0YWFmZWRjYWMyMGY3YzgxYjdmNDVmNDFiYThmMTU3ZmM4OGIzMjkwNmRhN2EyMDg4M2E0OGNiZDAzZmMxIiwic2VsZWN0ZWQiOiJiNWY0YWFmZWRjYWMyMGY3YzgxYjdmNDVmNDFiYThmMTU3ZmM4OGIzMjkwNmRhN2EyMDg4M2E0OGNiZDAzZmMxIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWV0YVRvUHJvcFRhYmxlXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWV0YVRvUHJvcFRhYmxlXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6IjNhODk3OGQ3Yzk1MDdlM2UyZTY0ODA2OGJmNTE5Zjk4MTkzYzEyZDA2MmZkNjU2MzJhZmViMGRmYzA2NTQ3MTciLCJzZWxlY3RlZCI6IjNhODk3OGQ3Yzk1MDdlM2UyZTY0ODA2OGJmNTE5Zjk4MTkzYzEyZDA2MmZkNjU2MzJhZmViMGRmYzA2NTQ3MTciLCJjb25maXJtZWQiOnRydWV9LCJbXCJtZXRhVG9Qcm9wVGFibGVcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtZXRhVG9Qcm9wVGFibGVcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiY2I5ZDcwZWZiMTU1Y2RjMDA5NzNhN2Q1NTc0MTA1M2Q2YzIwMzg2ODEzMDE4ZDU2NTBlMTFhN2U2MDdjNTIzMCIsInNlbGVjdGVkIjoiY2I5ZDcwZWZiMTU1Y2RjMDA5NzNhN2Q1NTc0MTA1M2Q2YzIwMzg2ODEzMDE4ZDU2NTBlMTFhN2U2MDdjNTIzMCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1ldGFUb1Byb3BUYWJsZVwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1ldGFUb1Byb3BUYWJsZVwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMjFjY2E5OTczOGVkNjU1MzIxY2I4ZTU1NjNkYWU2YjZjNWYzNGJkYTgzOTAwY2EyYmUzYjg1YTQ4YTM2NDFmMyIsInNlbGVjdGVkIjoiMjFjY2E5OTczOGVkNjU1MzIxY2I4ZTU1NjNkYWU2YjZjNWYzNGJkYTgzOTAwY2EyYmUzYjg1YTQ4YTM2NDFmMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1ldGFUb1Byb3BUYWJsZVwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtZXRhVG9Qcm9wVGFibGVcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWV0YVRvUHJvcFRhYmxlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtZXRhVG9Qcm9wVGFibGVcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjU0NWVhNTM4NDYxMDAzZWZkYzhjODFjMjQ0NTMxYjAwM2Y2ZjI2Y2ZjY2Y2YzAwNzNiMzIzOWZkZWRmNDk0NDYiLCJzZWxlY3RlZCI6IjU0NWVhNTM4NDYxMDAzZWZkYzhjODFjMjQ0NTMxYjAwM2Y2ZjI2Y2ZjY2Y2YzAwNzNiMzIzOWZkZWRmNDk0NDYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtZXRhVG9Qcm9wVGFibGVcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI2OTM2ZWQxNzhhNTc5NWI5NmE5OWFiYjJkNWFjMDM3Mjk3NjMwNTViMzAzOWE2NDZlOGU1M2JiYjNkOTlmMzIzIiwic2VsZWN0ZWQiOiI2OTM2ZWQxNzhhNTc5NWI5NmE5OWFiYjJkNWFjMDM3Mjk3NjMwNTViMzAzOWE2NDZlOGU1M2JiYjNkOTlmMzIzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWRQcm9wc1RhYmxlXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiNDQ3MTZkMjBhMGE1ZDk0NzJhMTNmOWM4MWM2MWZkMTBhMTdjMTVhMDY5MzNlNmU2N2I3YWEyOTE4NzNmNDNjOCIsInNlbGVjdGVkIjoiNDQ3MTZkMjBhMGE1ZDk0NzJhMTNmOWM4MWM2MWZkMTBhMTdjMTVhMDY5MzNlNmU2N2I3YWEyOTE4NzNmNDNjOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1kUHJvcHNUYWJsZVwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlZjAzZTY4YmFkYTZlNzk0ZDA1NDA5NTYzOWYwMjU0ZDgyMjg4MDY4ZGE0ZjAwNWRlMWRlZTc1Y2FjOGI2ZWMyIiwic2VsZWN0ZWQiOiJlZjAzZTY4YmFkYTZlNzk0ZDA1NDA5NTYzOWYwMjU0ZDgyMjg4MDY4ZGE0ZjAwNWRlMWRlZTc1Y2FjOGI2ZWMyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWRQcm9wc1RhYmxlXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWRQcm9wc1RhYmxlXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtZFByb3BzVGFibGVcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtZFByb3BzVGFibGVcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiYTkzZjQyNjhmMmJmMDdlOTdjZjQyNDVhMWIzMzk5NmE5MDU1NzNmMWE3YWM1NjE4NzUwNzc1MGQzZjk1OTk3OSIsInNlbGVjdGVkIjoiYTkzZjQyNjhmMmJmMDdlOTdjZjQyNDVhMWIzMzk5NmE5MDU1NzNmMWE3YWM1NjE4NzUwNzc1MGQzZjk1OTk3OSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1kUHJvcHNUYWJsZVwiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1kUHJvcHNUYWJsZVwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiI1NmY1MzYzZGM4YmU0MmFiOTQxOGNhZTA3MTQ0MmViNjdjMTA0OTk0MWMyNGZjMzNjMzRhZmJiMjM1YzlhZjAzIiwic2VsZWN0ZWQiOiI1NmY1MzYzZGM4YmU0MmFiOTQxOGNhZTA3MTQ0MmViNjdjMTA0OTk0MWMyNGZjMzNjMzRhZmJiMjM1YzlhZjAzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWRQcm9wc1RhYmxlXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWRQcm9wc1RhYmxlXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6ImVjMGYxNjMxODNjN2ZiNDk4MWFiM2Y4Nzg1YjgxMzE2MjM0MWZkYjI4MTVkZTY0NThhZTNjYmZjZDUyZWU4OTAiLCJzZWxlY3RlZCI6ImVjMGYxNjMxODNjN2ZiNDk4MWFiM2Y4Nzg1YjgxMzE2MjM0MWZkYjI4MTVkZTY0NThhZTNjYmZjZDUyZWU4OTAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtZFByb3BzVGFibGVcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtZFByb3BzVGFibGVcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMzg2NWYzZjBlMWE0OTdiNzFmNTYxZTgzMDU4ZWQ4NDdhYjIzODQ0ZTVhY2RkOGY3YTY3NmZmYjZmNDI4ZTc4MCIsInNlbGVjdGVkIjoiMzg2NWYzZjBlMWE0OTdiNzFmNTYxZTgzMDU4ZWQ4NDdhYjIzODQ0ZTVhY2RkOGY3YTY3NmZmYjZmNDI4ZTc4MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1kUHJvcHNUYWJsZVwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1kUHJvcHNUYWJsZVwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiNmU2YmRiMWI0NjY5YWFlODdiMmJlMDA3ZjU1MjA1MmNjNDBhY2JkOTE4ZDUzZWEzNmZkNWNmMmQ2ODNhNzNlOCIsInNlbGVjdGVkIjoiNmU2YmRiMWI0NjY5YWFlODdiMmJlMDA3ZjU1MjA1MmNjNDBhY2JkOTE4ZDUzZWEzNmZkNWNmMmQ2ODNhNzNlOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1kUHJvcHNUYWJsZVwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtZFByb3BzVGFibGVcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWRQcm9wc1RhYmxlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtZFByb3BzVGFibGVcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjU0NWVhNTM4NDYxMDAzZWZkYzhjODFjMjQ0NTMxYjAwM2Y2ZjI2Y2ZjY2Y2YzAwNzNiMzIzOWZkZWRmNDk0NDYiLCJzZWxlY3RlZCI6IjU0NWVhNTM4NDYxMDAzZWZkYzhjODFjMjQ0NTMxYjAwM2Y2ZjI2Y2ZjY2Y2YzAwNzNiMzIzOWZkZWRmNDk0NDYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtZFByb3BzVGFibGVcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI2OTM2ZWQxNzhhNTc5NWI5NmE5OWFiYjJkNWFjMDM3Mjk3NjMwNTViMzAzOWE2NDZlOGU1M2JiYjNkOTlmMzIzIiwic2VsZWN0ZWQiOiI2OTM2ZWQxNzhhNTc5NWI5NmE5OWFiYjJkNWFjMDM3Mjk3NjMwNTViMzAzOWE2NDZlOGU1M2JiYjNkOTlmMzIzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVuZGVyUHJvcHNTZWN0aW9uXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjQ1ZTUxNjJjOTllZGZlZjIyNTkwY2I4ZDkzZmEwMjg5YjdjMjAxMGRmNzgwYWNmZjdlOTRjY2U3OTdmMDkxMCIsInNlbGVjdGVkIjoiMjQ1ZTUxNjJjOTllZGZlZjIyNTkwY2I4ZDkzZmEwMjg5YjdjMjAxMGRmNzgwYWNmZjdlOTRjY2U3OTdmMDkxMCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbmRlclByb3BzU2VjdGlvblwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJkOGMzODMwOGRjN2E0NjRhYjhhNTk2ZmYzNGEzNjU3YjBkMDQ2YmYxNGYwMGJmYjJkMDhiZTgyOTU2YWE5NDY1Iiwic2VsZWN0ZWQiOiJkOGMzODMwOGRjN2E0NjRhYjhhNTk2ZmYzNGEzNjU3YjBkMDQ2YmYxNGYwMGJmYjJkMDhiZTgyOTU2YWE5NDY1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVuZGVyUHJvcHNTZWN0aW9uXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVuZGVyUHJvcHNTZWN0aW9uXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW5kZXJQcm9wc1NlY3Rpb25cIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW5kZXJQcm9wc1NlY3Rpb25cIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiOTVjY2I0ODViYWY3Nzg0MWFlMmQwMmQ5NTEzZWZmMDhjYWEzZTBkNzhlYjVmMTllYWMwYjhiZTgxOGE1NDM0YiIsInNlbGVjdGVkIjoiOTVjY2I0ODViYWY3Nzg0MWFlMmQwMmQ5NTEzZWZmMDhjYWEzZTBkNzhlYjVmMTllYWMwYjhiZTgxOGE1NDM0YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbmRlclByb3BzU2VjdGlvblwiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbmRlclByb3BzU2VjdGlvblwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiI1NmY1MzYzZGM4YmU0MmFiOTQxOGNhZTA3MTQ0MmViNjdjMTA0OTk0MWMyNGZjMzNjMzRhZmJiMjM1YzlhZjAzIiwic2VsZWN0ZWQiOiI1NmY1MzYzZGM4YmU0MmFiOTQxOGNhZTA3MTQ0MmViNjdjMTA0OTk0MWMyNGZjMzNjMzRhZmJiMjM1YzlhZjAzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVuZGVyUHJvcHNTZWN0aW9uXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVuZGVyUHJvcHNTZWN0aW9uXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6ImEwZjVhODM4NjhjODgwMWVhNjJkNGFlMzQ3M2UwMTlkYzkyNDAyNjNhMDJlYmQ5Zjk4NTQ2YjA5ZDU5Y2I5MjQiLCJzZWxlY3RlZCI6ImEwZjVhODM4NjhjODgwMWVhNjJkNGFlMzQ3M2UwMTlkYzkyNDAyNjNhMDJlYmQ5Zjk4NTQ2YjA5ZDU5Y2I5MjQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW5kZXJQcm9wc1NlY3Rpb25cIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW5kZXJQcm9wc1NlY3Rpb25cIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiOTNiMmM2YWRhM2MzMzU1OGFmNDliNWJlN2MzODFhZjljZWI0N2Y1M2Y4MTI3YjhiNTc0YzIwODVjZGY1ZGMwZSIsInNlbGVjdGVkIjoiOTNiMmM2YWRhM2MzMzU1OGFmNDliNWJlN2MzODFhZjljZWI0N2Y1M2Y4MTI3YjhiNTc0YzIwODVjZGY1ZGMwZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbmRlclByb3BzU2VjdGlvblwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbmRlclByb3BzU2VjdGlvblwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiYjBlYjI2NjRiMTRkNmY5YTYyODQxY2ZjMmY1YTA0Mzg4ZmU4MjdmM2Q5ZjQ5ZjdlZWJlNDg0YjI3NmEzNTNkOCIsInNlbGVjdGVkIjoiYjBlYjI2NjRiMTRkNmY5YTYyODQxY2ZjMmY1YTA0Mzg4ZmU4MjdmM2Q5ZjQ5ZjdlZWJlNDg0YjI3NmEzNTNkOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbmRlclByb3BzU2VjdGlvblwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW5kZXJQcm9wc1NlY3Rpb25cIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVuZGVyUHJvcHNTZWN0aW9uXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW5kZXJQcm9wc1NlY3Rpb25cIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImJkMmUwMmJkYjYwZDcxY2ZjZDgwOWViOTlmMGI3NGM4MzdhNjM2Zjc1ZmFkZGE4NDRhMDlhNmEwZWI4ZTkwNDAiLCJzZWxlY3RlZCI6ImJkMmUwMmJkYjYwZDcxY2ZjZDgwOWViOTlmMGI3NGM4MzdhNjM2Zjc1ZmFkZGE4NDRhMDlhNmEwZWI4ZTkwNDAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW5kZXJQcm9wc1NlY3Rpb25cIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJjNDhiMjM1YzljYzU2MzBmZTNlNjdlNTAyMDMwY2IxOGMyMmY3NGE0ZTM5ODdkZDAzYzA0ZjIxNThmNzVkMzUwIiwic2VsZWN0ZWQiOiJjNDhiMjM1YzljYzU2MzBmZTNlNjdlNTAyMDMwY2IxOGMyMmY3NGE0ZTM5ODdkZDAzYzA0ZjIxNThmNzVkMzUwIiwiY29uZmlybWVkIjp0cnVlfX0 -->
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
