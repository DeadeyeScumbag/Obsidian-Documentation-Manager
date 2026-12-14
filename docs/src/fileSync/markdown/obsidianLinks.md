---
fileName: "[obsidianLinks.ts](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/fileSync/markdown/obsidianLinks.ts)"
componentType: generic
Status: alpha
Platforms: Both
lastReviewed: 2026-12-14
reviewedBy: ""
Author:
  - deadman
whereUsed:
  - "[obsidianLinkRepair](src/commands/obsidianLinkRepair.md)"
  - "[documentationHealth](src/fileSync/markdown/documentationHealth.md)"
  - "[documentationLinkCache](src/fileSync/markdown/documentationLinkCache.md)"
  - "[obsidianLinkUpdates](src/fileSync/markdown/obsidianLinkUpdates.md)"
---
# obsidianAliases
---
<!-- id:functionDescription -->
Reads string aliases from Markdown frontmatter.
<!-- /id:functionDescription -->
<!-- odm:description-hash:80478371baeb186939d4ff789ba80ea05c06c79d86a3f1870768ef96509c04e4 -->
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
<td style="vertical-align: middle;">The Markdown document content.</td>
<!-- /id:propsTable.md.desciption -->
</tr>
<!-- /id:propsTable.md -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: string[]
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The aliases declared in frontmatter.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:2e3df32e7ae4764127aa6b9bfb11d2a964ae90ff44b436ef2e1e10397624f88e -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
const result = obsidianAliases(md);
// result: string[]
```
<!-- /id:example -->
<!-- odm:example-hash:fc471ab8d591b9ad3f6e66e20db07a1b659a386abdb097096b65878a5a727ce7 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `frontmatter`, `YAML.parse`, `Array.isArray`, `aliases.filter`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:858be85d8f436b7c1234678573ec0d342b6bfdaea3990efa2b68ce41e2e4e43f -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `yaml`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:2ab9176310ef1e4b34290f5f702f284ecbe0fb919cfec6c0c11ca7cc9f6a958e -->



---
<br>
<br>


# obsidianTargets
---
<!-- id:functionDescription -->
Finds heading and block targets outside Markdown examples and frontmatter.
<!-- /id:functionDescription -->
<!-- odm:description-hash:adca8e048c8f592b43af8817c4db27d920b0d99e70a9332e8a04abab3e882069 -->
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
<td style="vertical-align: middle;">The Markdown document content.</td>
<!-- /id:propsTable.md.desciption -->
</tr>
<!-- /id:propsTable.md -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: ObsidianTarget[]
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The available Obsidian targets.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:0ceb457cf2052bd323355247f5e5c5b84a5723f94820a45eb05ffbaa393609e5 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
const result = obsidianTargets(md);
// result: ObsidianTarget[]
```
<!-- /id:example -->
<!-- odm:example-hash:e4055cad9f8a7c3eb6083968381004c40985101ece1f649d43578eae1b8965d6 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `frontmatter`, `header.replace`, `md.slice`, `parseTemplateSections(withoutFrontmatter, true)
    .slice(1)
    .map`, `parseTemplateSections(withoutFrontmatter, true)
    .slice`, `parseTemplateSections`, `withoutFrontmatter.includes`, `[
    ...maskMDExamples(withoutFrontmatter).matchAll(
      /(?:^|[ \t])\^([A-Za-z0-9-]+)[ \t]*(?=\r?$)/gm,
    ),
  ].map`, `maskMDExamples(withoutFrontmatter).matchAll`, `maskMDExamples`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:9fb3f20ef22fc8885326502f407ca375b77f039100960acbeb9d2ca1b316f9f4 -->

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


# matchingTargets
---
<!-- id:functionDescription -->
Matches an Obsidian anchor against heading or block targets.
<!-- /id:functionDescription -->
<!-- odm:description-hash:5334e3c85ee815f53d4d79de31f4a6f55720802422b124a909fb6764f073877d -->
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
<!-- id:propsTable.anchor -->
<tr>
<!-- id:propsTable.anchor.name -->
<td style="vertical-align: middle;"><code>anchor</code></td>
<!-- /id:propsTable.anchor.name -->
<!-- id:propsTable.anchor.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.anchor.type -->
<!-- id:propsTable.anchor.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.anchor.req -->
<!-- id:propsTable.anchor.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.anchor.default -->
<!-- id:propsTable.anchor.desciption -->
<td style="vertical-align: middle;">The heading path or block anchor.</td>
<!-- /id:propsTable.anchor.desciption -->
</tr>
<!-- /id:propsTable.anchor -->
<!-- id:propsTable.targets -->
<tr>
<!-- id:propsTable.targets.name -->
<td style="vertical-align: middle;"><code>targets</code></td>
<!-- /id:propsTable.targets.name -->
<!-- id:propsTable.targets.type -->
<td style="vertical-align: middle; text-align: center;"><code>ObsidianTarget[]</code></td>
<!-- /id:propsTable.targets.type -->
<!-- id:propsTable.targets.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.targets.req -->
<!-- id:propsTable.targets.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.targets.default -->
<!-- id:propsTable.targets.desciption -->
<td style="vertical-align: middle;">The targets to search.</td>
<!-- /id:propsTable.targets.desciption -->
</tr>
<!-- /id:propsTable.targets -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: ObsidianTarget[]
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The matching targets.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:da9201ba37c7a7374fd27caab76fde4a4a483b20cd665c60e574be9977e7df07 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
const result = matchingTargets(anchor, targets);
// result: ObsidianTarget[]
```
<!-- /id:example -->
<!-- odm:example-hash:fcd7e1aeef2cf7104fca888d7d3408815922ec8104dda2d6a9f6567faff686fa -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `anchor.startsWith`, `targets.filter`, `anchor.split("#").map`, `anchor.split`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:0ef2097c81ff60cb6809b5f95046fc76b7c3efddfb954e0034541ee137f92050 -->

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


# obsidianLinks
---
<!-- id:functionDescription -->
Finds Markdown and wiki links containing anchors.
<!-- /id:functionDescription -->
<!-- odm:description-hash:0dcc9b45c8baa4771ecb2b1bc7922f58a8407330051ebc4dbf25e1f3ce87f6d0 -->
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
<td style="vertical-align: middle;">The Markdown document content.</td>
<!-- /id:propsTable.md.desciption -->
</tr>
<!-- /id:propsTable.md -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: ObsidianLink[]
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The links and their anchor offsets, ordered by position.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:269b72003711b7cecb0d7c8a899b168eec8106924903862ce975b3260d659463 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
const result = obsidianLinks(md);
// result: ObsidianLink[]
```
<!-- /id:example -->
<!-- odm:example-hash:0a94306b5120b8469bf6b0d3baac3dd1c4f5ccba3beb28083edc995cf1c7a50c -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `md.includes`, `frontmatter`, `maskMDExamples`, `maskObsidianComments`, `mdEvents`, `events
    .filter(
      ([event, token]) =>
        event === "enter" &&
        (token.type === "resource" || token.type === "definition"),
    )
    .map`, `events
    .filter`, `maskMDRanges`, `visibleLinks.matchAll`, `md.slice`, `text.indexOf`, `text.slice`, `target.indexOf`, `links.push`, `target.slice`, `raw.indexOf`, `decodeURIComponent`, `raw.slice`, `console.warn`, `links.sort`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:3a1a7fc2c0f02d9feab9865e45d2b4f32d40b52787bb3d3dc222993892b28eca -->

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


# linkTargetsDoc
---
<!-- id:functionDescription -->
Determines whether a link resolves to a document or requires disambiguation.
<!-- /id:functionDescription -->
<!-- odm:description-hash:7224bb0170a457c10575a524c33735d024f92ff2cf04e63491ce82ade76bedbf -->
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
<!-- id:propsTable.start -->
<tr>
<!-- id:propsTable.start.name -->
<td style="vertical-align: middle;"><code>start</code></td>
<!-- /id:propsTable.start.name -->
<!-- id:propsTable.start.type -->
<td style="vertical-align: middle; text-align: center;"><code>number</code></td>
<!-- /id:propsTable.start.type -->
<!-- id:propsTable.start.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.start.req -->
<!-- id:propsTable.start.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.start.default -->
<!-- id:propsTable.start.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.start.desciption -->
</tr>
<!-- /id:propsTable.start -->
<!-- id:propsTable.end -->
<tr>
<!-- id:propsTable.end.name -->
<td style="vertical-align: middle;"><code>end</code></td>
<!-- /id:propsTable.end.name -->
<!-- id:propsTable.end.type -->
<td style="vertical-align: middle; text-align: center;"><code>number</code></td>
<!-- /id:propsTable.end.type -->
<!-- id:propsTable.end.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.end.req -->
<!-- id:propsTable.end.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.end.default -->
<!-- id:propsTable.end.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.end.desciption -->
</tr>
<!-- /id:propsTable.end -->
<!-- id:propsTable.destination -->
<tr>
<!-- id:propsTable.destination.name -->
<td style="vertical-align: middle;"><code>destination</code></td>
<!-- /id:propsTable.destination.name -->
<!-- id:propsTable.destination.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.destination.type -->
<!-- id:propsTable.destination.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.destination.req -->
<!-- id:propsTable.destination.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.destination.default -->
<!-- id:propsTable.destination.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.destination.desciption -->
</tr>
<!-- /id:propsTable.destination -->
<!-- id:propsTable.anchor -->
<tr>
<!-- id:propsTable.anchor.name -->
<td style="vertical-align: middle;"><code>anchor</code></td>
<!-- /id:propsTable.anchor.name -->
<!-- id:propsTable.anchor.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.anchor.type -->
<!-- id:propsTable.anchor.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.anchor.req -->
<!-- id:propsTable.anchor.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.anchor.default -->
<!-- id:propsTable.anchor.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.anchor.desciption -->
</tr>
<!-- /id:propsTable.anchor -->
<!-- id:propsTable.wiki -->
<tr>
<!-- id:propsTable.wiki.name -->
<td style="vertical-align: middle;"><code>wiki</code></td>
<!-- /id:propsTable.wiki.name -->
<!-- id:propsTable.wiki.type -->
<td style="vertical-align: middle; text-align: center;"><code>boolean</code></td>
<!-- /id:propsTable.wiki.type -->
<!-- id:propsTable.wiki.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.wiki.req -->
<!-- id:propsTable.wiki.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.wiki.default -->
<!-- id:propsTable.wiki.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.wiki.desciption -->
</tr>
<!-- /id:propsTable.wiki -->
<!-- id:propsTable.frontmatter -->
<tr>
<!-- id:propsTable.frontmatter.name -->
<td style="vertical-align: middle;"><code>frontmatter</code></td>
<!-- /id:propsTable.frontmatter.name -->
<!-- id:propsTable.frontmatter.type -->
<td style="vertical-align: middle; text-align: center;"><code>boolean</code></td>
<!-- /id:propsTable.frontmatter.type -->
<!-- id:propsTable.frontmatter.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.frontmatter.req -->
<!-- id:propsTable.frontmatter.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.frontmatter.default -->
<!-- id:propsTable.frontmatter.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.frontmatter.desciption -->
</tr>
<!-- /id:propsTable.frontmatter -->
<!-- id:propsTable.sourcePath -->
<tr>
<!-- id:propsTable.sourcePath.name -->
<td style="vertical-align: middle;"><code>sourcePath</code></td>
<!-- /id:propsTable.sourcePath.name -->
<!-- id:propsTable.sourcePath.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.sourcePath.type -->
<!-- id:propsTable.sourcePath.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.sourcePath.req -->
<!-- id:propsTable.sourcePath.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.sourcePath.default -->
<!-- id:propsTable.sourcePath.desciption -->
<td style="vertical-align: middle;">The path of the document containing the link.</td>
<!-- /id:propsTable.sourcePath.desciption -->
</tr>
<!-- /id:propsTable.sourcePath -->
<!-- id:propsTable.targetPath -->
<tr>
<!-- id:propsTable.targetPath.name -->
<td style="vertical-align: middle;"><code>targetPath</code></td>
<!-- /id:propsTable.targetPath.name -->
<!-- id:propsTable.targetPath.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.targetPath.type -->
<!-- id:propsTable.targetPath.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.targetPath.req -->
<!-- id:propsTable.targetPath.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.targetPath.default -->
<!-- id:propsTable.targetPath.desciption -->
<td style="vertical-align: middle;">The candidate destination document.</td>
<!-- /id:propsTable.targetPath.desciption -->
</tr>
<!-- /id:propsTable.targetPath -->
<!-- id:propsTable.vaultRoot -->
<tr>
<!-- id:propsTable.vaultRoot.name -->
<td style="vertical-align: middle;"><code>vaultRoot</code></td>
<!-- /id:propsTable.vaultRoot.name -->
<!-- id:propsTable.vaultRoot.type -->
<td style="vertical-align: middle; text-align: center;"><code>string | undefined</code></td>
<!-- /id:propsTable.vaultRoot.type -->
<!-- id:propsTable.vaultRoot.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.vaultRoot.req -->
<!-- id:propsTable.vaultRoot.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.vaultRoot.default -->
<!-- id:propsTable.vaultRoot.desciption -->
<td style="vertical-align: middle;">The optional vault root for wiki paths.</td>
<!-- /id:propsTable.vaultRoot.desciption -->
</tr>
<!-- /id:propsTable.vaultRoot -->
<!-- id:propsTable.aliases -->
<tr>
<!-- id:propsTable.aliases.name -->
<td style="vertical-align: middle;"><code>aliases</code></td>
<!-- /id:propsTable.aliases.name -->
<!-- id:propsTable.aliases.type -->
<td style="vertical-align: middle; text-align: center;"><code>readonly string[]</code></td>
<!-- /id:propsTable.aliases.type -->
<!-- id:propsTable.aliases.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.aliases.req -->
<!-- id:propsTable.aliases.default -->
<td style="vertical-align: middle; text-align: center;"><code>[]</code></td>
<!-- /id:propsTable.aliases.default -->
<!-- id:propsTable.aliases.desciption -->
<td style="vertical-align: middle;">The destination document's aliases.</td>
<!-- /id:propsTable.aliases.desciption -->
</tr>
<!-- /id:propsTable.aliases -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: "yes" | "no" | "ambiguous"
<!-- /id:returns -->
<!-- id:function-returnDetails -->
Whether the target matches, does not match, or is ambiguous.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:fd8e9fdb22c44fdef04a2676e353699f8df7b940dd11800cf288bf179533a5a0 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
const result = linkTargetsDoc(link, sourcePath, targetPath, vaultRoot, aliases);
// result: "yes" | "no" | "ambiguous"
```
<!-- /id:example -->
<!-- odm:example-hash:ea47b7685c7fa50d823138bb976a4b4229a205879a8f6a8e2af8f844b6432b44 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `/^[A-Za-z][A-Za-z0-9+.-]*:/.test`, `targetPath.replace`, `destination.replace`, `destination.startsWith`, `path.resolve`, `path.dirname`, `destination.includes`, `path.basename`, `destinationWithoutExtension.toLowerCase`, `aliases.some`, `base.toLowerCase`, `targetWithoutExtension
      .split(path.sep)
      .join("/")
      .toLowerCase()
      .endsWith`, `targetWithoutExtension
      .split(path.sep)
      .join("/")
      .toLowerCase`, `targetWithoutExtension
      .split(path.sep)
      .join`, `targetWithoutExtension
      .split`, `lowered.replace`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:61f5fa1dda2d651e5fb28240350c20386e18a8e674ead55bc1de373d91b25e65 -->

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


# replaceObsidianLinks
---
<!-- id:functionDescription -->
Replaces selected link anchors while preserving their surrounding Markdown.
<!-- /id:functionDescription -->
<!-- odm:description-hash:dfb1dbe026ac0f400fc8bb14ccce1d9634dd8988b6f276a62ea065c8efa4c810 -->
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
<td style="vertical-align: middle;">The Markdown document content.</td>
<!-- /id:propsTable.md.desciption -->
</tr>
<!-- /id:propsTable.md -->
<!-- id:propsTable.replacements -->
<tr>
<!-- id:propsTable.replacements.name -->
<td style="vertical-align: middle;"><code>replacements</code></td>
<!-- /id:propsTable.replacements.name -->
<!-- id:propsTable.replacements.type -->
<td style="vertical-align: middle; text-align: center;"><code>{ link: ObsidianLink; target: ObsidianTarget; }[]</code></td>
<!-- /id:propsTable.replacements.type -->
<!-- id:propsTable.replacements.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.replacements.req -->
<!-- id:propsTable.replacements.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.replacements.default -->
<!-- id:propsTable.replacements.desciption -->
<td style="vertical-align: middle;">The links and replacement targets.</td>
<!-- /id:propsTable.replacements.desciption -->
</tr>
<!-- /id:propsTable.replacements -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: string
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The Markdown with updated anchors.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:e372ec41ce84271109fede86138536fb6efedfaeb3ef04898ac1f307a4345748 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
const result = replaceObsidianLinks(md, replacements);
// result: string
```
<!-- /id:example -->
<!-- odm:example-hash:a826ba87f82ca177564d4639158dc7559e909dcdb5cd21fd19623206cbe91d2a -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `[...replacements].sort`, `target.parts.join`, `encodeURIComponent`, `anchor.split("#").map(encodeURIComponent).join`, `anchor.split("#").map`, `anchor.split`, `result.slice`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:c29a026be1ba80f8949c8a582dc6b6653b9b39f5393d888d4144a48cd0cf70e9 -->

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

<!-- component-type:generic -->

<!-- odm:generated-baseline:eyJbXCJvYnNpZGlhbkFsaWFzZXNcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiI0OThlMDg5MjU0YWYwMjBlMmE5MDk4ZWFlNjBjZjI3ZDI4YWIyZGIzMDMyOTJjOWM5N2M1MmFkNjQ3MzI1MTNiIiwic2VsZWN0ZWQiOiI0OThlMDg5MjU0YWYwMjBlMmE5MDk4ZWFlNjBjZjI3ZDI4YWIyZGIzMDMyOTJjOWM5N2M1MmFkNjQ3MzI1MTNiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wib2JzaWRpYW5BbGlhc2VzXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjgwNDc4MzcxYmFlYjE4NjkzOWQ0ZmY3ODliYTgwZWEwNWMwNmM3OWQ4NmEzZjE4NzA3NjhlZjk2NTA5YzA0ZTQiLCJzZWxlY3RlZCI6IjgwNDc4MzcxYmFlYjE4NjkzOWQ0ZmY3ODliYTgwZWEwNWMwNmM3OWQ4NmEzZjE4NzA3NjhlZjk2NTA5YzA0ZTQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvYnNpZGlhbkFsaWFzZXNcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvYnNpZGlhbkFsaWFzZXNcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9ic2lkaWFuQWxpYXNlc1wiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9ic2lkaWFuQWxpYXNlc1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI0YTIwMTUxMWNlZTJiY2QxN2YyNTc0ODI1ZGVkZWJmYTgyMTk1NTk0OWViYmJhM2JhOGI2NmVmYWY4NjU1ODQ4Iiwic2VsZWN0ZWQiOiI0YTIwMTUxMWNlZTJiY2QxN2YyNTc0ODI1ZGVkZWJmYTgyMTk1NTk0OWViYmJhM2JhOGI2NmVmYWY4NjU1ODQ4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wib2JzaWRpYW5BbGlhc2VzXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wib2JzaWRpYW5BbGlhc2VzXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6ImRkYjRiZTRkMmUyNDhhZmRmMzc5ZTRiYjlhZjRmYjYyYjAyM2NlZTU0YWRhZjE2ODZiNTE2MTVmMDg1ZTk5ODMiLCJzZWxlY3RlZCI6ImRkYjRiZTRkMmUyNDhhZmRmMzc5ZTRiYjlhZjRmYjYyYjAyM2NlZTU0YWRhZjE2ODZiNTE2MTVmMDg1ZTk5ODMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvYnNpZGlhbkFsaWFzZXNcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvYnNpZGlhbkFsaWFzZXNcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiMmUzZGYzMmU3YWU0NzY0MTI3YWE2YjliZmIxMWQyYTk2NGFlOTBmZjQ0YjQzNmVmMmUxZTEwMzk3NjI0Zjg4ZSIsInNlbGVjdGVkIjoiMmUzZGYzMmU3YWU0NzY0MTI3YWE2YjliZmIxMWQyYTk2NGFlOTBmZjQ0YjQzNmVmMmUxZTEwMzk3NjI0Zjg4ZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9ic2lkaWFuQWxpYXNlc1wiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9ic2lkaWFuQWxpYXNlc1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJmYzQ3MWFiOGQ1OTFiOWFkM2Y2ZTY2ZTIwZGIwN2ExYjY1OWEzODZhYmRiMDk3MDk2YjY1ODc4YTVhNzI3Y2U3Iiwic2VsZWN0ZWQiOiJmYzQ3MWFiOGQ1OTFiOWFkM2Y2ZTY2ZTIwZGIwN2ExYjY1OWEzODZhYmRiMDk3MDk2YjY1ODc4YTVhNzI3Y2U3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wib2JzaWRpYW5BbGlhc2VzXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wib2JzaWRpYW5BbGlhc2VzXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiI4NThiZTg1ZDhmNDM2YjdjMTIzNDY3ODU3M2VjMGQzNDJiNmJmZGFlYTM5OTBlZmEyYjY4Y2U0MWUyZTRlNDNmIiwic2VsZWN0ZWQiOiI4NThiZTg1ZDhmNDM2YjdjMTIzNDY3ODU3M2VjMGQzNDJiNmJmZGFlYTM5OTBlZmEyYjY4Y2U0MWUyZTRlNDNmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wib2JzaWRpYW5BbGlhc2VzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9ic2lkaWFuQWxpYXNlc1wiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvYnNpZGlhbkFsaWFzZXNcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9ic2lkaWFuQWxpYXNlc1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMmFiOTE3NjMxMGVmMWU0YjM0MjkwZjVmNzAyZjI4NGVjYmUwZmI5MTljZmVjNmMwYzExY2E3Y2M5ZjZhOTU4ZSIsInNlbGVjdGVkIjoiMmFiOTE3NjMxMGVmMWU0YjM0MjkwZjVmNzAyZjI4NGVjYmUwZmI5MTljZmVjNmMwYzExY2E3Y2M5ZjZhOTU4ZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9ic2lkaWFuQWxpYXNlc1wiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJzZWxlY3RlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvYnNpZGlhblRhcmdldHNcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiI4OGMwOWJiMjQ0MWE5YjczY2E3NGU5MTY3YmYzN2Y5NzEwMTNiZDBhNzgzYjkxMWQ5MWJjMDdkMTAyODJiM2JiIiwic2VsZWN0ZWQiOiI4OGMwOWJiMjQ0MWE5YjczY2E3NGU5MTY3YmYzN2Y5NzEwMTNiZDBhNzgzYjkxMWQ5MWJjMDdkMTAyODJiM2JiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wib2JzaWRpYW5UYXJnZXRzXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImFkY2E4ZTA0OGM4ZjU5MmI0M2FmODgxN2M0ZGIyN2Q5MjBiMGQ5OWU3MGE5MzMyZThhMDRhYmFiM2U4ODIwNjkiLCJzZWxlY3RlZCI6ImFkY2E4ZTA0OGM4ZjU5MmI0M2FmODgxN2M0ZGIyN2Q5MjBiMGQ5OWU3MGE5MzMyZThhMDRhYmFiM2U4ODIwNjkiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvYnNpZGlhblRhcmdldHNcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvYnNpZGlhblRhcmdldHNcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9ic2lkaWFuVGFyZ2V0c1wiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9ic2lkaWFuVGFyZ2V0c1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI0YTIwMTUxMWNlZTJiY2QxN2YyNTc0ODI1ZGVkZWJmYTgyMTk1NTk0OWViYmJhM2JhOGI2NmVmYWY4NjU1ODQ4Iiwic2VsZWN0ZWQiOiI0YTIwMTUxMWNlZTJiY2QxN2YyNTc0ODI1ZGVkZWJmYTgyMTk1NTk0OWViYmJhM2JhOGI2NmVmYWY4NjU1ODQ4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wib2JzaWRpYW5UYXJnZXRzXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wib2JzaWRpYW5UYXJnZXRzXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6ImRkZGY4ZGUzYjY1Y2RkOWRlM2M3Mjc2NDlkMTcwODJkMTY4ZjYwMWMwMTNlYmUwNWE1ODQwODQxMjZlZDU5NzYiLCJzZWxlY3RlZCI6ImRkZGY4ZGUzYjY1Y2RkOWRlM2M3Mjc2NDlkMTcwODJkMTY4ZjYwMWMwMTNlYmUwNWE1ODQwODQxMjZlZDU5NzYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvYnNpZGlhblRhcmdldHNcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvYnNpZGlhblRhcmdldHNcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiMGNlYjQ1N2NmMjA1MmJkMzIzMzU1MjQ3ZjVlNWM1Yjg0YTU3MjNmOTQ4MjBhNDVlYjA1ZmZiYWEzOTM2MDllNSIsInNlbGVjdGVkIjoiMGNlYjQ1N2NmMjA1MmJkMzIzMzU1MjQ3ZjVlNWM1Yjg0YTU3MjNmOTQ4MjBhNDVlYjA1ZmZiYWEzOTM2MDllNSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9ic2lkaWFuVGFyZ2V0c1wiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9ic2lkaWFuVGFyZ2V0c1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJlNDA1NWNhZDlmOGE3YzNlYjYwODM5NjgzODEwMDRjNDA5ODUxMDFlY2UxZjY0OWQ0MzU3OGVhZTFiODk2NWQ2Iiwic2VsZWN0ZWQiOiJlNDA1NWNhZDlmOGE3YzNlYjYwODM5NjgzODEwMDRjNDA5ODUxMDFlY2UxZjY0OWQ0MzU3OGVhZTFiODk2NWQ2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wib2JzaWRpYW5UYXJnZXRzXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wib2JzaWRpYW5UYXJnZXRzXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiI5ZmIzZjIwZWYyMmZjODg4NTMyNjUwMmY0MDdjYTM3NWI3N2YwMzkxMDA5NjBhY2JlYjlkMmNhMWIzMTZmOWY0Iiwic2VsZWN0ZWQiOiI5ZmIzZjIwZWYyMmZjODg4NTMyNjUwMmY0MDdjYTM3NWI3N2YwMzkxMDA5NjBhY2JlYjlkMmNhMWIzMTZmOWY0IiwiY29uZmlybWVkIjp0cnVlfSwiW1wib2JzaWRpYW5UYXJnZXRzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9ic2lkaWFuVGFyZ2V0c1wiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvYnNpZGlhblRhcmdldHNcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9ic2lkaWFuVGFyZ2V0c1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjViZWQ5NGU5YzU5ODY1MzczMjNlMmYzYTgyYmExMzM1MmZjZGQyM2E0ZGY0MzZiYmM5MTRhODQ5M2IwODkzOCIsInNlbGVjdGVkIjoiMjViZWQ5NGU5YzU5ODY1MzczMjNlMmYzYTgyYmExMzM1MmZjZGQyM2E0ZGY0MzZiYmM5MTRhODQ5M2IwODkzOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9ic2lkaWFuVGFyZ2V0c1wiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJzZWxlY3RlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXRjaGluZ1RhcmdldHNcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiJhOWE4MjM5NjY0NWNlMDg1OTZiNGIwOWRiNTE3NzE5ODVjNWExMGUxYjNlMGJjNzQ4MGY2NmFlZDVjMmE2MmMzIiwic2VsZWN0ZWQiOiJhOWE4MjM5NjY0NWNlMDg1OTZiNGIwOWRiNTE3NzE5ODVjNWExMGUxYjNlMGJjNzQ4MGY2NmFlZDVjMmE2MmMzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWF0Y2hpbmdUYXJnZXRzXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjUzMzRlM2M4NWVlODE1ZjUzZDRkNzlkZTMxZjRhNmY1NTcyMDgwMjQyMmIxMjRhOTA5ZmI2NzY0ZjA3Mzg3N2QiLCJzZWxlY3RlZCI6IjUzMzRlM2M4NWVlODE1ZjUzZDRkNzlkZTMxZjRhNmY1NTcyMDgwMjQyMmIxMjRhOTA5ZmI2NzY0ZjA3Mzg3N2QiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXRjaGluZ1RhcmdldHNcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXRjaGluZ1RhcmdldHNcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hdGNoaW5nVGFyZ2V0c1wiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hdGNoaW5nVGFyZ2V0c1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI0N2E3NDkxZTI0YjVlODI1YzFjYjZlNTc2YmY5NzYyYjk5MzI1ZTM1YTQ1MGQ3ZDBlMjZhNTQyZTBiMjIxYmU2Iiwic2VsZWN0ZWQiOiI0N2E3NDkxZTI0YjVlODI1YzFjYjZlNTc2YmY5NzYyYjk5MzI1ZTM1YTQ1MGQ3ZDBlMjZhNTQyZTBiMjIxYmU2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWF0Y2hpbmdUYXJnZXRzXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWF0Y2hpbmdUYXJnZXRzXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6ImRkZGY4ZGUzYjY1Y2RkOWRlM2M3Mjc2NDlkMTcwODJkMTY4ZjYwMWMwMTNlYmUwNWE1ODQwODQxMjZlZDU5NzYiLCJzZWxlY3RlZCI6ImRkZGY4ZGUzYjY1Y2RkOWRlM2M3Mjc2NDlkMTcwODJkMTY4ZjYwMWMwMTNlYmUwNWE1ODQwODQxMjZlZDU5NzYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXRjaGluZ1RhcmdldHNcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXRjaGluZ1RhcmdldHNcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiZGE5MjAxYmEzN2M3YTczNzRmZDI3Y2FhYjc2ZmRlNGE0YTQ4M2IyMGNkNjY1YzYwZTU3NGJlOTk3N2U3ZGYwNyIsInNlbGVjdGVkIjoiZGE5MjAxYmEzN2M3YTczNzRmZDI3Y2FhYjc2ZmRlNGE0YTQ4M2IyMGNkNjY1YzYwZTU3NGJlOTk3N2U3ZGYwNyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hdGNoaW5nVGFyZ2V0c1wiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hdGNoaW5nVGFyZ2V0c1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJmY2Q3ZTFhZWVmMmNmNzEwNGZjYTg4OGQ3ZDM0MDg4MTU5MjJlYzgxMDRkZGEyZDZhOWY2NTY3ZmFmZjY4NmZhIiwic2VsZWN0ZWQiOiJmY2Q3ZTFhZWVmMmNmNzEwNGZjYTg4OGQ3ZDM0MDg4MTU5MjJlYzgxMDRkZGEyZDZhOWY2NTY3ZmFmZjY4NmZhIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWF0Y2hpbmdUYXJnZXRzXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWF0Y2hpbmdUYXJnZXRzXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwZWYyMDk3YzgxZmY2MGNiNjgwOWI1Zjk1MDQ2ZmM3NmI3YzNlZmRkZmI5NTRlMDAzNDU0MWVlMTM3ZjkyMDUwIiwic2VsZWN0ZWQiOiIwZWYyMDk3YzgxZmY2MGNiNjgwOWI1Zjk1MDQ2ZmM3NmI3YzNlZmRkZmI5NTRlMDAzNDU0MWVlMTM3ZjkyMDUwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWF0Y2hpbmdUYXJnZXRzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hdGNoaW5nVGFyZ2V0c1wiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXRjaGluZ1RhcmdldHNcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hdGNoaW5nVGFyZ2V0c1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNTQ1ZWE1Mzg0NjEwMDNlZmRjOGM4MWMyNDQ1MzFiMDAzZjZmMjZjZmNjZjZjMDA3M2IzMjM5ZmRlZGY0OTQ0NiIsInNlbGVjdGVkIjoiNTQ1ZWE1Mzg0NjEwMDNlZmRjOGM4MWMyNDQ1MzFiMDAzZjZmMjZjZmNjZjZjMDA3M2IzMjM5ZmRlZGY0OTQ0NiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hdGNoaW5nVGFyZ2V0c1wiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJzZWxlY3RlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvYnNpZGlhbkxpbmtzXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiZTViNTc3Mjk2Yzk1NWM3Yzk4YWRjZWZiODkyMjFkMDAzMjE1NjcxZWVhMWM2N2U4MjUzODY5ZTEwNTgyNWE0NSIsInNlbGVjdGVkIjoiZTViNTc3Mjk2Yzk1NWM3Yzk4YWRjZWZiODkyMjFkMDAzMjE1NjcxZWVhMWM2N2U4MjUzODY5ZTEwNTgyNWE0NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9ic2lkaWFuTGlua3NcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiMGRjYzliNDVjOGJhYTQ3NzFlY2IyYjFiYzc5MjJmNThhODQwNzMzMDA1MWViYzRkYmYyNWUxZjNjZTg3ZjZkMCIsInNlbGVjdGVkIjoiMGRjYzliNDVjOGJhYTQ3NzFlY2IyYjFiYzc5MjJmNThhODQwNzMzMDA1MWViYzRkYmYyNWUxZjNjZTg3ZjZkMCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9ic2lkaWFuTGlua3NcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvYnNpZGlhbkxpbmtzXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvYnNpZGlhbkxpbmtzXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wib2JzaWRpYW5MaW5rc1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI0YTIwMTUxMWNlZTJiY2QxN2YyNTc0ODI1ZGVkZWJmYTgyMTk1NTk0OWViYmJhM2JhOGI2NmVmYWY4NjU1ODQ4Iiwic2VsZWN0ZWQiOiI0YTIwMTUxMWNlZTJiY2QxN2YyNTc0ODI1ZGVkZWJmYTgyMTk1NTk0OWViYmJhM2JhOGI2NmVmYWY4NjU1ODQ4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wib2JzaWRpYW5MaW5rc1wiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9ic2lkaWFuTGlua3NcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiNGQwNjdiNDY5YThiMzk3YjZhN2RiN2FmNDYyNjE5ZjdhZTE4NGFkZmVjNmFmZWVkNmZhMWEwYjU4NWRmMTZmOSIsInNlbGVjdGVkIjoiNGQwNjdiNDY5YThiMzk3YjZhN2RiN2FmNDYyNjE5ZjdhZTE4NGFkZmVjNmFmZWVkNmZhMWEwYjU4NWRmMTZmOSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9ic2lkaWFuTGlua3NcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvYnNpZGlhbkxpbmtzXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6IjI2OWI3MjAwMzcxMWI3Y2VjYjBkN2M4YTg5OWIxNjhlZWM4MTA2OTI0OTAzODYyY2U5NzViMzI2MGQ2NTk0NjMiLCJzZWxlY3RlZCI6IjI2OWI3MjAwMzcxMWI3Y2VjYjBkN2M4YTg5OWIxNjhlZWM4MTA2OTI0OTAzODYyY2U5NzViMzI2MGQ2NTk0NjMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvYnNpZGlhbkxpbmtzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wib2JzaWRpYW5MaW5rc1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwYTk0MzA2YjUxMjBiODQ2OWJmNmIwZDNiYWFjM2RkMWM0ZjVjY2JhM2JlYjI4MDgzZWRjOTk1Y2YxYzdhNTBjIiwic2VsZWN0ZWQiOiIwYTk0MzA2YjUxMjBiODQ2OWJmNmIwZDNiYWFjM2RkMWM0ZjVjY2JhM2JlYjI4MDgzZWRjOTk1Y2YxYzdhNTBjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wib2JzaWRpYW5MaW5rc1wiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9ic2lkaWFuTGlua3NcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjNhMWE3ZmMyYzBmMDJkOWZlYWI5ODY1ZTQ1ZDJiNGYzMmQ0MGI1Mjc4N2JiM2QzZGMyMjI5OTM4OTJiMjhlY2EiLCJzZWxlY3RlZCI6IjNhMWE3ZmMyYzBmMDJkOWZlYWI5ODY1ZTQ1ZDJiNGYzMmQ0MGI1Mjc4N2JiM2QzZGMyMjI5OTM4OTJiMjhlY2EiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvYnNpZGlhbkxpbmtzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9ic2lkaWFuTGlua3NcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wib2JzaWRpYW5MaW5rc1wiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wib2JzaWRpYW5MaW5rc1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNTQ1ZWE1Mzg0NjEwMDNlZmRjOGM4MWMyNDQ1MzFiMDAzZjZmMjZjZmNjZjZjMDA3M2IzMjM5ZmRlZGY0OTQ0NiIsInNlbGVjdGVkIjoiNTQ1ZWE1Mzg0NjEwMDNlZmRjOGM4MWMyNDQ1MzFiMDAzZjZmMjZjZmNjZjZjMDA3M2IzMjM5ZmRlZGY0OTQ0NiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9ic2lkaWFuTGlua3NcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI2OTM2ZWQxNzhhNTc5NWI5NmE5OWFiYjJkNWFjMDM3Mjk3NjMwNTViMzAzOWE2NDZlOGU1M2JiYjNkOTlmMzIzIiwic2VsZWN0ZWQiOiI2OTM2ZWQxNzhhNTc5NWI5NmE5OWFiYjJkNWFjMDM3Mjk3NjMwNTViMzAzOWE2NDZlOGU1M2JiYjNkOTlmMzIzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibGlua1RhcmdldHNEb2NcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiJmN2ZlN2Y1NWUyNDVkMTNmMDIzYTYzMGU3OTIxNjJlYWYzODc2MzVmOWM3YzE1NjhmNmY1YzE5MzMwYTgxYmE4Iiwic2VsZWN0ZWQiOiJmN2ZlN2Y1NWUyNDVkMTNmMDIzYTYzMGU3OTIxNjJlYWYzODc2MzVmOWM3YzE1NjhmNmY1YzE5MzMwYTgxYmE4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wibGlua1RhcmdldHNEb2NcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiNzIyNGJiMDE3MGE0NTdjMTA1NzVhNTI0YzMzNzM1ZDAyNGY5MmZmMmNmMDRlNjM0OTFjZTgyYWRlNzZiZWRiZiIsInNlbGVjdGVkIjoiNzIyNGJiMDE3MGE0NTdjMTA1NzVhNTI0YzMzNzM1ZDAyNGY5MmZmMmNmMDRlNjM0OTFjZTgyYWRlNzZiZWRiZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImxpbmtUYXJnZXRzRG9jXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wibGlua1RhcmdldHNEb2NcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImxpbmtUYXJnZXRzRG9jXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibGlua1RhcmdldHNEb2NcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiYjM0YzYwZDg5Yzk3ODViYTRiNjI1ZmFmMzQwNzE3NWJjZmM4YzFkZWVhY2Q2ZWU5ODAwNTRlNjc3ZmMyZjc0NCIsInNlbGVjdGVkIjoiYjM0YzYwZDg5Yzk3ODViYTRiNjI1ZmFmMzQwNzE3NWJjZmM4YzFkZWVhY2Q2ZWU5ODAwNTRlNjc3ZmMyZjc0NCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImxpbmtUYXJnZXRzRG9jXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibGlua1RhcmdldHNEb2NcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiNTA3MmY2YzIyZGYyMjhmZDJjNTVjNWEwMjRiZmY4NzYwNGEyNTI5ZWRhZDUxZDE0YjIwMWQ2ODExZjBkNmZlMiIsInNlbGVjdGVkIjoiNTA3MmY2YzIyZGYyMjhmZDJjNTVjNWEwMjRiZmY4NzYwNGEyNTI5ZWRhZDUxZDE0YjIwMWQ2ODExZjBkNmZlMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImxpbmtUYXJnZXRzRG9jXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibGlua1RhcmdldHNEb2NcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiZmQ4ZTlmZGIyMmM0NGZkZWYwNGEyNjc2ZTM1MzY5OWY4ZGY3Yjk0MGRkMTE4MDBjZjI4OGJmMTc5NTMzYTVhMCIsInNlbGVjdGVkIjoiZmQ4ZTlmZGIyMmM0NGZkZWYwNGEyNjc2ZTM1MzY5OWY4ZGY3Yjk0MGRkMTE4MDBjZjI4OGJmMTc5NTMzYTVhMCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImxpbmtUYXJnZXRzRG9jXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibGlua1RhcmdldHNEb2NcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiZWE0N2I3Njg1YzdmYTUwZDgyMzEzOGJiOTc2YTRiNDIyOWEyMDU4NzlhOGY2YThlMmFmOGY4NDRiNjQzMmI0NCIsInNlbGVjdGVkIjoiZWE0N2I3Njg1YzdmYTUwZDgyMzEzOGJiOTc2YTRiNDIyOWEyMDU4NzlhOGY2YThlMmFmOGY4NDRiNjQzMmI0NCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImxpbmtUYXJnZXRzRG9jXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibGlua1RhcmdldHNEb2NcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjYxZjVmYTFkZGEyZDY1MWU1ZmIyODI0MDM1MGMyMDM4NmUxOGE4ZTY3NGVhZDU1YmMxZGUzNzNkOTFiMjVlNjUiLCJzZWxlY3RlZCI6IjYxZjVmYTFkZGEyZDY1MWU1ZmIyODI0MDM1MGMyMDM4NmUxOGE4ZTY3NGVhZDU1YmMxZGUzNzNkOTFiMjVlNjUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJsaW5rVGFyZ2V0c0RvY1wiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJsaW5rVGFyZ2V0c0RvY1wiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJsaW5rVGFyZ2V0c0RvY1wiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibGlua1RhcmdldHNEb2NcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjU0NWVhNTM4NDYxMDAzZWZkYzhjODFjMjQ0NTMxYjAwM2Y2ZjI2Y2ZjY2Y2YzAwNzNiMzIzOWZkZWRmNDk0NDYiLCJzZWxlY3RlZCI6IjU0NWVhNTM4NDYxMDAzZWZkYzhjODFjMjQ0NTMxYjAwM2Y2ZjI2Y2ZjY2Y2YzAwNzNiMzIzOWZkZWRmNDk0NDYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJsaW5rVGFyZ2V0c0RvY1wiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJzZWxlY3RlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXBsYWNlT2JzaWRpYW5MaW5rc1wiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6Ijc5MzZhYWY5NDg4YjM2YmUyOWJkOTcwMzMzYzZkMTQzZWYxZDQyNzI3NGZhMjg0MTdjODIzMDY3OGZmMzk2ZjEiLCJzZWxlY3RlZCI6Ijc5MzZhYWY5NDg4YjM2YmUyOWJkOTcwMzMzYzZkMTQzZWYxZDQyNzI3NGZhMjg0MTdjODIzMDY3OGZmMzk2ZjEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXBsYWNlT2JzaWRpYW5MaW5rc1wiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJkZmIxZGJlMDI2YWMwZjQwMGZjOGJiMTRjY2NlMWQ5NjM0ZGQ4OTg4YjZmMjc2YTYyZWEwNjVjOGVmYTRjODEwIiwic2VsZWN0ZWQiOiJkZmIxZGJlMDI2YWMwZjQwMGZjOGJiMTRjY2NlMWQ5NjM0ZGQ4OTg4YjZmMjc2YTYyZWEwNjVjOGVmYTRjODEwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVwbGFjZU9ic2lkaWFuTGlua3NcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXBsYWNlT2JzaWRpYW5MaW5rc1wiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVwbGFjZU9ic2lkaWFuTGlua3NcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXBsYWNlT2JzaWRpYW5MaW5rc1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI1ZDQxYmNlYWEwYjZlMGEwZmIwYWY3MDYxMTc1ODg5ODNmN2IwYzljMzlmZTA1Y2ZiZDA4OWI3MWI0ZDdmZDA1Iiwic2VsZWN0ZWQiOiI1ZDQxYmNlYWEwYjZlMGEwZmIwYWY3MDYxMTc1ODg5ODNmN2IwYzljMzlmZTA1Y2ZiZDA4OWI3MWI0ZDdmZDA1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVwbGFjZU9ic2lkaWFuTGlua3NcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXBsYWNlT2JzaWRpYW5MaW5rc1wiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiI1NmY1MzYzZGM4YmU0MmFiOTQxOGNhZTA3MTQ0MmViNjdjMTA0OTk0MWMyNGZjMzNjMzRhZmJiMjM1YzlhZjAzIiwic2VsZWN0ZWQiOiI1NmY1MzYzZGM4YmU0MmFiOTQxOGNhZTA3MTQ0MmViNjdjMTA0OTk0MWMyNGZjMzNjMzRhZmJiMjM1YzlhZjAzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVwbGFjZU9ic2lkaWFuTGlua3NcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXBsYWNlT2JzaWRpYW5MaW5rc1wiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiJlMzcyZWM0MWNlODQyNzExMDlmZWRlODYxMzg1MzZmYjZlZmVkZmFlYjNlZjA0ODk4YWMxZjMwN2E0MzQ1NzQ4Iiwic2VsZWN0ZWQiOiJlMzcyZWM0MWNlODQyNzExMDlmZWRlODYxMzg1MzZmYjZlZmVkZmFlYjNlZjA0ODk4YWMxZjMwN2E0MzQ1NzQ4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVwbGFjZU9ic2lkaWFuTGlua3NcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXBsYWNlT2JzaWRpYW5MaW5rc1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJhODI2YmE4N2Y4MmNhMTc3NTY0ZDQ2MzkxNThkYzc1NTllOTA5ZGNkYjVjZDIxZmQxOTYyMzIwNmNiZTkxZDJhIiwic2VsZWN0ZWQiOiJhODI2YmE4N2Y4MmNhMTc3NTY0ZDQ2MzkxNThkYzc1NTllOTA5ZGNkYjVjZDIxZmQxOTYyMzIwNmNiZTkxZDJhIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVwbGFjZU9ic2lkaWFuTGlua3NcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXBsYWNlT2JzaWRpYW5MaW5rc1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiYzI5YTAyNmJlMWJhODBmODk0OWM4YTU4MmRjNmI2NjUzYjliMzlmNTM5M2Q4ODhkNDE0NGE0OGNkMGNmNzBlOSIsInNlbGVjdGVkIjoiYzI5YTAyNmJlMWJhODBmODk0OWM4YTU4MmRjNmI2NjUzYjliMzlmNTM5M2Q4ODhkNDE0NGE0OGNkMGNmNzBlOSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlcGxhY2VPYnNpZGlhbkxpbmtzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlcGxhY2VPYnNpZGlhbkxpbmtzXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlcGxhY2VPYnNpZGlhbkxpbmtzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXBsYWNlT2JzaWRpYW5MaW5rc1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNTQ1ZWE1Mzg0NjEwMDNlZmRjOGM4MWMyNDQ1MzFiMDAzZjZmMjZjZmNjZjZjMDA3M2IzMjM5ZmRlZGY0OTQ0NiIsInNlbGVjdGVkIjoiNTQ1ZWE1Mzg0NjEwMDNlZmRjOGM4MWMyNDQ1MzFiMDAzZjZmMjZjZmNjZjZjMDA3M2IzMjM5ZmRlZGY0OTQ0NiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlcGxhY2VPYnNpZGlhbkxpbmtzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYzQ4YjIzNWM5Y2M1NjMwZmUzZTY3ZTUwMjAzMGNiMThjMjJmNzRhNGUzOTg3ZGQwM2MwNGYyMTU4Zjc1ZDM1MCIsInNlbGVjdGVkIjoiYzQ4YjIzNWM5Y2M1NjMwZmUzZTY3ZTUwMjAzMGNiMThjMjJmNzRhNGUzOTg3ZGQwM2MwNGYyMTU4Zjc1ZDM1MCIsImNvbmZpcm1lZCI6dHJ1ZX19 -->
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
