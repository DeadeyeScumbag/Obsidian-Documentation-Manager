---
fileName: "[obsidianLinks.ts](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/fileSync/markdown/obsidianLinks.ts)"
componentType: generic
Status: alpha
Platforms: Both
lastReviewed: 2026-12-08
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
<td style="vertical-align: middle;">The Markdown document content.</td>
<!-- /id:propsTable.markdown.desciption -->
</tr>
<!-- /id:propsTable.markdown -->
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
const result = obsidianAliases(markdown);
// result: string[]
```
<!-- /id:example -->
<!-- odm:example-hash:6ba5675c3e1be14c6fb4e958a3a981ef775837fc7296f543f8eaf132bb2b1d80 -->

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
<td style="vertical-align: middle;">The Markdown document content.</td>
<!-- /id:propsTable.markdown.desciption -->
</tr>
<!-- /id:propsTable.markdown -->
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
const result = obsidianTargets(markdown);
// result: ObsidianTarget[]
```
<!-- /id:example -->
<!-- odm:example-hash:03c2cad8ee3e444d52435f58644236956ce94e1b1a0ed2c3c4bedcf4807abcf7 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `frontmatter`, `header.replace`, `markdown.slice`, `parseTemplateSections(withoutFrontmatter, true)
    .slice(1)
    .map`, `parseTemplateSections(withoutFrontmatter, true)
    .slice`, `parseTemplateSections`, `withoutFrontmatter.includes`, `[
    ...maskMarkdownExamples(withoutFrontmatter).matchAll(
      /(?:^|[ \t])\^([A-Za-z0-9-]+)[ \t]*(?=\r?$)/gm,
    ),
  ].map`, `maskMarkdownExamples(withoutFrontmatter).matchAll`, `maskMarkdownExamples`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:0e2ebe35b11dbf08107b93faa86188a4a4e039940d2d6a0e387e3f6aa0ca606d -->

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
Needs review.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->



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
<td style="vertical-align: middle;">The Markdown document content.</td>
<!-- /id:propsTable.markdown.desciption -->
</tr>
<!-- /id:propsTable.markdown -->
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
const result = obsidianLinks(markdown);
// result: ObsidianLink[]
```
<!-- /id:example -->
<!-- odm:example-hash:55311240e86db48615f96a74aa243dcc7b2c17b2cf1a1444780ee0bc426a4afd -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `markdown.includes`, `frontmatter`, `maskMarkdownExamples`, `maskObsidianComments`, `markdownEvents`, `events
    .filter(
      ([event, token]) =>
        event === "enter" &&
        (token.type === "resource" || token.type === "definition"),
    )
    .map`, `events
    .filter`, `maskMarkdownRanges`, `visibleLinks.matchAll`, `markdown.slice`, `text.indexOf`, `text.slice`, `target.indexOf`, `links.push`, `target.slice`, `raw.indexOf`, `decodeURIComponent`, `raw.slice`, `console.warn`, `links.sort`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:60203563073e3ea803052cb8320a89be9203b5b67bf8c596588b532ef19dbf8a -->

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
### Returns: "ambiguous" | "yes" | "no"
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
// result: "ambiguous" | "yes" | "no"
```
<!-- /id:example -->
<!-- odm:example-hash:88f96071c5e7e6796010228ecb31c86173ad9f1e3a1cdcd10ad6f22b584a9636 -->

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
Needs review. Observed imports: `node:path`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:fd3b9254f6b190dbb6ed8e9979a9a3f290df78aded74faf5fc4089792b5552b8 -->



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
<td style="vertical-align: middle;">The Markdown document content.</td>
<!-- /id:propsTable.markdown.desciption -->
</tr>
<!-- /id:propsTable.markdown -->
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
const result = replaceObsidianLinks(markdown, replacements);
// result: string
```
<!-- /id:example -->
<!-- odm:example-hash:ea24cdb5d6008ae07ae1bb650a99a5bc6ba2a19b26910cf9ccaeb6ecb80be924 -->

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
Needs review.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->



---
<br>
<br>

<!-- odm:excluded-functions:W1sibGlua1RhcmdldHNEb2N1bWVudCIsIiMgbGlua1RhcmdldHNEb2N1bWVudFxuLS0tXG48IS0tIGlkOmZ1bmN0aW9uRGVzY3JpcHRpb24gLS0-XG5EZXRlcm1pbmVzIHdoZXRoZXIgYSBsaW5rIHJlc29sdmVzIHRvIGEgZG9jdW1lbnQgb3IgcmVxdWlyZXMgZGlzYW1iaWd1YXRpb24uXG48IS0tIC9pZDpmdW5jdGlvbkRlc2NyaXB0aW9uIC0tPlxuPCEtLSBvZG06ZGVzY3JpcHRpb24taGFzaDo3MjI0YmIwMTcwYTQ1N2MxMDU3NWE1MjRjMzM3MzVkMDI0ZjkyZmYyY2YwNGU2MzQ5MWNlODJhZGU3NmJlZGJmIC0tPlxuIyMgUHJvcGVydGllc1xuLS0tXG48IS0tIGlkOmV4dGVuZHMgLS0-XG5cbjwhLS0gL2lkOmV4dGVuZHMgLS0-XG48IS0tIGlkOnByb3BzVGFibGUgLS0-XG48dGFibGU-XG48IS0tIGlkOnByb3BzVGFibGUuaGVhZGVyIC0tPlxuPHRyPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWRlci5uYW1lIC0tPlxuPHRoIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTtcIj5OYW1lPC90aD5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhZGVyLm5hbWUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuaGVhZGVyLnR5cGUgLS0-XG48dGggc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-VHlwZTwvdGg-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmhlYWRlci50eXBlIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWRlci5yZXF1aXJlZCAtLT5cbjx0aCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj5SZXF1aXJlZDwvdGg-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmhlYWRlci5yZXF1aXJlZCAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFkZXIuZGVmYXVsdCAtLT5cbjx0aCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj5EZWZhdWx0PC90aD5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhZGVyLmRlZmF1bHQgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuaGVhZGVyLmRlc2NyaXB0aW9uIC0tPlxuPHRoIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTtcIj5EZXNjcmlwdGlvbjwvdGg-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmhlYWRlci5kZXNjcmlwdGlvbiAtLT5cbjwvdHI-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmhlYWRlciAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5zdGFydCAtLT5cbjx0cj5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5zdGFydC5uYW1lIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTtcIj48Y29kZT5zdGFydDwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5zdGFydC5uYW1lIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLnN0YXJ0LnR5cGUgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-bnVtYmVyPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLnN0YXJ0LnR5cGUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuc3RhcnQucmVxIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPnRydWU8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUuc3RhcnQucmVxIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLnN0YXJ0LmRlZmF1bHQgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-LTwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5zdGFydC5kZWZhdWx0IC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLnN0YXJ0LmRlc2NpcHRpb24gLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLnN0YXJ0LmRlc2NpcHRpb24gLS0-XG48L3RyPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5zdGFydCAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5lbmQgLS0-XG48dHI-XG48IS0tIGlkOnByb3BzVGFibGUuZW5kLm5hbWUgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPjxjb2RlPmVuZDwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5lbmQubmFtZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5lbmQudHlwZSAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj48Y29kZT5udW1iZXI8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUuZW5kLnR5cGUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuZW5kLnJlcSAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj48Y29kZT50cnVlPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmVuZC5yZXEgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuZW5kLmRlZmF1bHQgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-LTwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5lbmQuZGVmYXVsdCAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5lbmQuZGVzY2lwdGlvbiAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUuZW5kLmRlc2NpcHRpb24gLS0-XG48L3RyPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5lbmQgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuZGVzdGluYXRpb24gLS0-XG48dHI-XG48IS0tIGlkOnByb3BzVGFibGUuZGVzdGluYXRpb24ubmFtZSAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-PGNvZGU-ZGVzdGluYXRpb248L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUuZGVzdGluYXRpb24ubmFtZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5kZXN0aW5hdGlvbi50eXBlIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPnN0cmluZzwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5kZXN0aW5hdGlvbi50eXBlIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmRlc3RpbmF0aW9uLnJlcSAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj48Y29kZT50cnVlPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmRlc3RpbmF0aW9uLnJlcSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5kZXN0aW5hdGlvbi5kZWZhdWx0IC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPi08L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUuZGVzdGluYXRpb24uZGVmYXVsdCAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5kZXN0aW5hdGlvbi5kZXNjaXB0aW9uIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTtcIj48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5kZXN0aW5hdGlvbi5kZXNjaXB0aW9uIC0tPlxuPC90cj5cbjwhLS0gL2lkOnByb3BzVGFibGUuZGVzdGluYXRpb24gLS0-XG48IS0tIGlkOnByb3BzVGFibGUuYW5jaG9yIC0tPlxuPHRyPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmFuY2hvci5uYW1lIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTtcIj48Y29kZT5hbmNob3I8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUuYW5jaG9yLm5hbWUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuYW5jaG9yLnR5cGUgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-c3RyaW5nPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmFuY2hvci50eXBlIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmFuY2hvci5yZXEgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-dHJ1ZTwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5hbmNob3IucmVxIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmFuY2hvci5kZWZhdWx0IC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPi08L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUuYW5jaG9yLmRlZmF1bHQgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuYW5jaG9yLmRlc2NpcHRpb24gLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmFuY2hvci5kZXNjaXB0aW9uIC0tPlxuPC90cj5cbjwhLS0gL2lkOnByb3BzVGFibGUuYW5jaG9yIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLndpa2kgLS0-XG48dHI-XG48IS0tIGlkOnByb3BzVGFibGUud2lraS5uYW1lIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTtcIj48Y29kZT53aWtpPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLndpa2kubmFtZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS53aWtpLnR5cGUgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-Ym9vbGVhbjwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS53aWtpLnR5cGUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUud2lraS5yZXEgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-dHJ1ZTwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS53aWtpLnJlcSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS53aWtpLmRlZmF1bHQgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-LTwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS53aWtpLmRlZmF1bHQgLS0-XG48IS0tIGlkOnByb3BzVGFibGUud2lraS5kZXNjaXB0aW9uIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTtcIj48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS53aWtpLmRlc2NpcHRpb24gLS0-XG48L3RyPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS53aWtpIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmZyb250bWF0dGVyIC0tPlxuPHRyPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmZyb250bWF0dGVyLm5hbWUgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPjxjb2RlPmZyb250bWF0dGVyPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmZyb250bWF0dGVyLm5hbWUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuZnJvbnRtYXR0ZXIudHlwZSAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj48Y29kZT5ib29sZWFuPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmZyb250bWF0dGVyLnR5cGUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuZnJvbnRtYXR0ZXIucmVxIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPnRydWU8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUuZnJvbnRtYXR0ZXIucmVxIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmZyb250bWF0dGVyLmRlZmF1bHQgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-LTwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5mcm9udG1hdHRlci5kZWZhdWx0IC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmZyb250bWF0dGVyLmRlc2NpcHRpb24gLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmZyb250bWF0dGVyLmRlc2NpcHRpb24gLS0-XG48L3RyPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5mcm9udG1hdHRlciAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5zb3VyY2VQYXRoIC0tPlxuPHRyPlxuPCEtLSBpZDpwcm9wc1RhYmxlLnNvdXJjZVBhdGgubmFtZSAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-PGNvZGU-c291cmNlUGF0aDwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5zb3VyY2VQYXRoLm5hbWUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuc291cmNlUGF0aC50eXBlIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPnN0cmluZzwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5zb3VyY2VQYXRoLnR5cGUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuc291cmNlUGF0aC5yZXEgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-dHJ1ZTwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5zb3VyY2VQYXRoLnJlcSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5zb3VyY2VQYXRoLmRlZmF1bHQgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-LTwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5zb3VyY2VQYXRoLmRlZmF1bHQgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuc291cmNlUGF0aC5kZXNjaXB0aW9uIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTtcIj5UaGUgcGF0aCBvZiB0aGUgZG9jdW1lbnQgY29udGFpbmluZyB0aGUgbGluay48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5zb3VyY2VQYXRoLmRlc2NpcHRpb24gLS0-XG48L3RyPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5zb3VyY2VQYXRoIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLnRhcmdldFBhdGggLS0-XG48dHI-XG48IS0tIGlkOnByb3BzVGFibGUudGFyZ2V0UGF0aC5uYW1lIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTtcIj48Y29kZT50YXJnZXRQYXRoPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLnRhcmdldFBhdGgubmFtZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS50YXJnZXRQYXRoLnR5cGUgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-c3RyaW5nPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLnRhcmdldFBhdGgudHlwZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS50YXJnZXRQYXRoLnJlcSAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj48Y29kZT50cnVlPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLnRhcmdldFBhdGgucmVxIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLnRhcmdldFBhdGguZGVmYXVsdCAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj48Y29kZT4tPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLnRhcmdldFBhdGguZGVmYXVsdCAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS50YXJnZXRQYXRoLmRlc2NpcHRpb24gLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPlRoZSBjYW5kaWRhdGUgZGVzdGluYXRpb24gZG9jdW1lbnQuPC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUudGFyZ2V0UGF0aC5kZXNjaXB0aW9uIC0tPlxuPC90cj5cbjwhLS0gL2lkOnByb3BzVGFibGUudGFyZ2V0UGF0aCAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS52YXVsdFJvb3QgLS0-XG48dHI-XG48IS0tIGlkOnByb3BzVGFibGUudmF1bHRSb290Lm5hbWUgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPjxjb2RlPnZhdWx0Um9vdDwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS52YXVsdFJvb3QubmFtZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS52YXVsdFJvb3QudHlwZSAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj48Y29kZT5zdHJpbmcgfCB1bmRlZmluZWQ8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUudmF1bHRSb290LnR5cGUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUudmF1bHRSb290LnJlcSAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj48Y29kZT50cnVlPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLnZhdWx0Um9vdC5yZXEgLS0-XG48IS0tIGlkOnByb3BzVGFibGUudmF1bHRSb290LmRlZmF1bHQgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-LTwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS52YXVsdFJvb3QuZGVmYXVsdCAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS52YXVsdFJvb3QuZGVzY2lwdGlvbiAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-VGhlIG9wdGlvbmFsIHZhdWx0IHJvb3QgZm9yIHdpa2kgcGF0aHMuPC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUudmF1bHRSb290LmRlc2NpcHRpb24gLS0-XG48L3RyPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS52YXVsdFJvb3QgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuYWxpYXNlcyAtLT5cbjx0cj5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5hbGlhc2VzLm5hbWUgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPjxjb2RlPmFsaWFzZXM8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUuYWxpYXNlcy5uYW1lIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmFsaWFzZXMudHlwZSAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj48Y29kZT5yZWFkb25seSBzdHJpbmdbXTwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5hbGlhc2VzLnR5cGUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuYWxpYXNlcy5yZXEgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-ZmFsc2U8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUuYWxpYXNlcy5yZXEgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuYWxpYXNlcy5kZWZhdWx0IC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPltdPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmFsaWFzZXMuZGVmYXVsdCAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5hbGlhc2VzLmRlc2NpcHRpb24gLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPlRoZSBkZXN0aW5hdGlvbiBkb2N1bWVudCdzIGFsaWFzZXMuPC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUuYWxpYXNlcy5kZXNjaXB0aW9uIC0tPlxuPC90cj5cbjwhLS0gL2lkOnByb3BzVGFibGUuYWxpYXNlcyAtLT5cbjwvdGFibGU-XG48IS0tIC9pZDpwcm9wc1RhYmxlIC0tPlxuXG48IS0tIGlkOnJldHVybnMgLS0-XG4jIyMgUmV0dXJuczogXCJ5ZXNcIiB8IFwibm9cIiB8IFwiYW1iaWd1b3VzXCJcbjwhLS0gL2lkOnJldHVybnMgLS0-XG48IS0tIGlkOmZ1bmN0aW9uLXJldHVybkRldGFpbHMgLS0-XG5XaGV0aGVyIHRoZSB0YXJnZXQgbWF0Y2hlcywgZG9lcyBub3QgbWF0Y2gsIG9yIGlzIGFtYmlndW91cy5cbjwhLS0gL2lkOmZ1bmN0aW9uLXJldHVybkRldGFpbHMgLS0-XG48IS0tIG9kbTpmdW5jdGlvbi1kZXRhaWwtaGFzaDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzOmZkOGU5ZmRiMjJjNDRmZGVmMDRhMjY3NmUzNTM2OTlmOGRmN2I5NDBkZDExODAwY2YyODhiZjE3OTUzM2E1YTAgLS0-XG5cbjwhLS0gaWQ6ZXhhbXBsZSAtLT5cbiMjIyBVc2FnZSBleGFtcGxlXG5cbmBgYHRzXG4vLyBSZXBsYWNlIGFyZ3VtZW50IHBsYWNlaG9sZGVycyB3aXRoIHZhbHVlcyBmcm9tIHlvdXIgYXBwbGljYXRpb24uXG5jb25zdCByZXN1bHQgPSBsaW5rVGFyZ2V0c0RvY3VtZW50KGxpbmssIHNvdXJjZVBhdGgsIHRhcmdldFBhdGgsIHZhdWx0Um9vdCwgYWxpYXNlcyk7XG4vLyByZXN1bHQ6IFwieWVzXCIgfCBcIm5vXCIgfCBcImFtYmlndW91c1wiXG5gYGBcbjwhLS0gL2lkOmV4YW1wbGUgLS0-XG48IS0tIG9kbTpleGFtcGxlLWhhc2g6NzFlZWNjN2RkY2I3NDZkY2E2ZTZjMGE0MzdlZjU2NDgxNjZkMmFkYTQxZWMzYTliODEwNTBkZjM1YjExMWMzYiAtLT5cblxuIyMjIFNpZGUgZWZmZWN0c1xuXG48IS0tIGlkOmZ1bmN0aW9uLXNpZGVFZmZlY3RzIC0tPlxuTmVlZHMgcmV2aWV3LiBPYnNlcnZlZCBjYWxsczogYC9eW0EtWmEtel1bQS1aYS16MC05Ky4tXSo6Ly50ZXN0YCwgYHRhcmdldFBhdGgucmVwbGFjZWAsIGBkZXN0aW5hdGlvbi5yZXBsYWNlYCwgYGRlc3RpbmF0aW9uLnN0YXJ0c1dpdGhgLCBgcGF0aC5yZXNvbHZlYCwgYHBhdGguZGlybmFtZWAsIGBkZXN0aW5hdGlvbi5pbmNsdWRlc2AsIGBwYXRoLmJhc2VuYW1lYCwgYGRlc3RpbmF0aW9uV2l0aG91dEV4dGVuc2lvbi50b0xvd2VyQ2FzZWAsIGBhbGlhc2VzLnNvbWVgLCBgYmFzZS50b0xvd2VyQ2FzZWAsIGB0YXJnZXRXaXRob3V0RXh0ZW5zaW9uXG4gICAgICAuc3BsaXQocGF0aC5zZXApXG4gICAgICAuam9pbihcIi9cIilcbiAgICAgIC50b0xvd2VyQ2FzZSgpXG4gICAgICAuZW5kc1dpdGhgLCBgdGFyZ2V0V2l0aG91dEV4dGVuc2lvblxuICAgICAgLnNwbGl0KHBhdGguc2VwKVxuICAgICAgLmpvaW4oXCIvXCIpXG4gICAgICAudG9Mb3dlckNhc2VgLCBgdGFyZ2V0V2l0aG91dEV4dGVuc2lvblxuICAgICAgLnNwbGl0KHBhdGguc2VwKVxuICAgICAgLmpvaW5gLCBgdGFyZ2V0V2l0aG91dEV4dGVuc2lvblxuICAgICAgLnNwbGl0YCwgYGxvd2VyZWQucmVwbGFjZWAuXG48IS0tIC9pZDpmdW5jdGlvbi1zaWRlRWZmZWN0cyAtLT5cbjwhLS0gb2RtOmZ1bmN0aW9uLWRldGFpbC1oYXNoOmZ1bmN0aW9uLXNpZGVFZmZlY3RzOjYxZjVmYTFkZGEyZDY1MWU1ZmIyODI0MDM1MGMyMDM4NmUxOGE4ZTY3NGVhZDU1YmMxZGUzNzNkOTFiMjVlNjUgLS0-XG5cbiMjIyBGYWlsdXJlIGJlaGF2aW9yXG5cbjwhLS0gaWQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yIC0tPlxuTmVlZHMgcmV2aWV3LlxuPCEtLSAvaWQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yIC0tPlxuPCEtLSBvZG06ZnVuY3Rpb24tZGV0YWlsLWhhc2g6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yOmMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIgLS0-XG5cbiMjIyBFbnZpcm9ubWVudFxuXG48IS0tIGlkOmZ1bmN0aW9uLWVudmlyb25tZW50IC0tPlxuTmVlZHMgcmV2aWV3LiBPYnNlcnZlZCBpbXBvcnRzOiBgbm9kZTpwYXRoYC5cbjwhLS0gL2lkOmZ1bmN0aW9uLWVudmlyb25tZW50IC0tPlxuPCEtLSBvZG06ZnVuY3Rpb24tZGV0YWlsLWhhc2g6ZnVuY3Rpb24tZW52aXJvbm1lbnQ6ZmQzYjkyNTRmNmIxOTBkYmI2ZWQ4ZTk5NzlhOWEzZjI5MGRmNzhhZGVkNzRmYWY1ZmM0MDg5NzkyYjU1NTJiOCAtLT5cblxuIyMjIEJ1Z3NcblxuXG4tLS1cbjxicj5cbjxicj5cblxuXG4iXV0 -->
<!-- component-type:generic -->

<!-- odm:generated-baseline:eyJbXCJvYnNpZGlhbkFsaWFzZXNcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiI0OThlMDg5MjU0YWYwMjBlMmE5MDk4ZWFlNjBjZjI3ZDI4YWIyZGIzMDMyOTJjOWM5N2M1MmFkNjQ3MzI1MTNiIiwic2VsZWN0ZWQiOiI0OThlMDg5MjU0YWYwMjBlMmE5MDk4ZWFlNjBjZjI3ZDI4YWIyZGIzMDMyOTJjOWM5N2M1MmFkNjQ3MzI1MTNiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wib2JzaWRpYW5BbGlhc2VzXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjgwNDc4MzcxYmFlYjE4NjkzOWQ0ZmY3ODliYTgwZWEwNWMwNmM3OWQ4NmEzZjE4NzA3NjhlZjk2NTA5YzA0ZTQiLCJzZWxlY3RlZCI6IjgwNDc4MzcxYmFlYjE4NjkzOWQ0ZmY3ODliYTgwZWEwNWMwNmM3OWQ4NmEzZjE4NzA3NjhlZjk2NTA5YzA0ZTQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvYnNpZGlhbkFsaWFzZXNcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvYnNpZGlhbkFsaWFzZXNcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9ic2lkaWFuQWxpYXNlc1wiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9ic2lkaWFuQWxpYXNlc1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiJlODc3YjM4MmMyNjA2ZTdjZDFhOWZjZThhMTZiZjY5YTJkZGI3MjhlOTI2MjI3NzBiM2Q4ZDA3NTBhMDgzMTQ3Iiwic2VsZWN0ZWQiOiJlODc3YjM4MmMyNjA2ZTdjZDFhOWZjZThhMTZiZjY5YTJkZGI3MjhlOTI2MjI3NzBiM2Q4ZDA3NTBhMDgzMTQ3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wib2JzaWRpYW5BbGlhc2VzXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wib2JzaWRpYW5BbGlhc2VzXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6ImRkYjRiZTRkMmUyNDhhZmRmMzc5ZTRiYjlhZjRmYjYyYjAyM2NlZTU0YWRhZjE2ODZiNTE2MTVmMDg1ZTk5ODMiLCJzZWxlY3RlZCI6ImRkYjRiZTRkMmUyNDhhZmRmMzc5ZTRiYjlhZjRmYjYyYjAyM2NlZTU0YWRhZjE2ODZiNTE2MTVmMDg1ZTk5ODMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvYnNpZGlhbkFsaWFzZXNcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvYnNpZGlhbkFsaWFzZXNcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiMmUzZGYzMmU3YWU0NzY0MTI3YWE2YjliZmIxMWQyYTk2NGFlOTBmZjQ0YjQzNmVmMmUxZTEwMzk3NjI0Zjg4ZSIsInNlbGVjdGVkIjoiMmUzZGYzMmU3YWU0NzY0MTI3YWE2YjliZmIxMWQyYTk2NGFlOTBmZjQ0YjQzNmVmMmUxZTEwMzk3NjI0Zjg4ZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9ic2lkaWFuQWxpYXNlc1wiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9ic2lkaWFuQWxpYXNlc1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiI2YmE1Njc1YzNlMWJlMTRjNmZiNGU5NThhM2E5ODFlZjc3NTgzN2ZjNzI5NmY1NDNmOGVhZjEzMmJiMmIxZDgwIiwic2VsZWN0ZWQiOiI2YmE1Njc1YzNlMWJlMTRjNmZiNGU5NThhM2E5ODFlZjc3NTgzN2ZjNzI5NmY1NDNmOGVhZjEzMmJiMmIxZDgwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wib2JzaWRpYW5BbGlhc2VzXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wib2JzaWRpYW5BbGlhc2VzXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiI4NThiZTg1ZDhmNDM2YjdjMTIzNDY3ODU3M2VjMGQzNDJiNmJmZGFlYTM5OTBlZmEyYjY4Y2U0MWUyZTRlNDNmIiwic2VsZWN0ZWQiOiI4NThiZTg1ZDhmNDM2YjdjMTIzNDY3ODU3M2VjMGQzNDJiNmJmZGFlYTM5OTBlZmEyYjY4Y2U0MWUyZTRlNDNmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wib2JzaWRpYW5BbGlhc2VzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9ic2lkaWFuQWxpYXNlc1wiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvYnNpZGlhbkFsaWFzZXNcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9ic2lkaWFuQWxpYXNlc1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMmFiOTE3NjMxMGVmMWU0YjM0MjkwZjVmNzAyZjI4NGVjYmUwZmI5MTljZmVjNmMwYzExY2E3Y2M5ZjZhOTU4ZSIsInNlbGVjdGVkIjoiMmFiOTE3NjMxMGVmMWU0YjM0MjkwZjVmNzAyZjI4NGVjYmUwZmI5MTljZmVjNmMwYzExY2E3Y2M5ZjZhOTU4ZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9ic2lkaWFuQWxpYXNlc1wiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJzZWxlY3RlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvYnNpZGlhblRhcmdldHNcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiI4OGMwOWJiMjQ0MWE5YjczY2E3NGU5MTY3YmYzN2Y5NzEwMTNiZDBhNzgzYjkxMWQ5MWJjMDdkMTAyODJiM2JiIiwic2VsZWN0ZWQiOiI4OGMwOWJiMjQ0MWE5YjczY2E3NGU5MTY3YmYzN2Y5NzEwMTNiZDBhNzgzYjkxMWQ5MWJjMDdkMTAyODJiM2JiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wib2JzaWRpYW5UYXJnZXRzXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImFkY2E4ZTA0OGM4ZjU5MmI0M2FmODgxN2M0ZGIyN2Q5MjBiMGQ5OWU3MGE5MzMyZThhMDRhYmFiM2U4ODIwNjkiLCJzZWxlY3RlZCI6ImFkY2E4ZTA0OGM4ZjU5MmI0M2FmODgxN2M0ZGIyN2Q5MjBiMGQ5OWU3MGE5MzMyZThhMDRhYmFiM2U4ODIwNjkiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvYnNpZGlhblRhcmdldHNcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvYnNpZGlhblRhcmdldHNcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9ic2lkaWFuVGFyZ2V0c1wiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9ic2lkaWFuVGFyZ2V0c1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiJlODc3YjM4MmMyNjA2ZTdjZDFhOWZjZThhMTZiZjY5YTJkZGI3MjhlOTI2MjI3NzBiM2Q4ZDA3NTBhMDgzMTQ3Iiwic2VsZWN0ZWQiOiJlODc3YjM4MmMyNjA2ZTdjZDFhOWZjZThhMTZiZjY5YTJkZGI3MjhlOTI2MjI3NzBiM2Q4ZDA3NTBhMDgzMTQ3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wib2JzaWRpYW5UYXJnZXRzXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wib2JzaWRpYW5UYXJnZXRzXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6ImRkZGY4ZGUzYjY1Y2RkOWRlM2M3Mjc2NDlkMTcwODJkMTY4ZjYwMWMwMTNlYmUwNWE1ODQwODQxMjZlZDU5NzYiLCJzZWxlY3RlZCI6ImRkZGY4ZGUzYjY1Y2RkOWRlM2M3Mjc2NDlkMTcwODJkMTY4ZjYwMWMwMTNlYmUwNWE1ODQwODQxMjZlZDU5NzYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvYnNpZGlhblRhcmdldHNcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvYnNpZGlhblRhcmdldHNcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiMGNlYjQ1N2NmMjA1MmJkMzIzMzU1MjQ3ZjVlNWM1Yjg0YTU3MjNmOTQ4MjBhNDVlYjA1ZmZiYWEzOTM2MDllNSIsInNlbGVjdGVkIjoiMGNlYjQ1N2NmMjA1MmJkMzIzMzU1MjQ3ZjVlNWM1Yjg0YTU3MjNmOTQ4MjBhNDVlYjA1ZmZiYWEzOTM2MDllNSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9ic2lkaWFuVGFyZ2V0c1wiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9ic2lkaWFuVGFyZ2V0c1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwM2MyY2FkOGVlM2U0NDRkNTI0MzVmNTg2NDQyMzY5NTZjZTk0ZTFiMWEwZWQyYzNjNGJlZGNmNDgwN2FiY2Y3Iiwic2VsZWN0ZWQiOiIwM2MyY2FkOGVlM2U0NDRkNTI0MzVmNTg2NDQyMzY5NTZjZTk0ZTFiMWEwZWQyYzNjNGJlZGNmNDgwN2FiY2Y3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wib2JzaWRpYW5UYXJnZXRzXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wib2JzaWRpYW5UYXJnZXRzXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwZTJlYmUzNWIxMWRiZjA4MTA3YjkzZmFhODYxODhhNGE0ZTAzOTk0MGQyZDZhMGUzODdlM2Y2YWEwY2E2MDZkIiwic2VsZWN0ZWQiOiIwZTJlYmUzNWIxMWRiZjA4MTA3YjkzZmFhODYxODhhNGE0ZTAzOTk0MGQyZDZhMGUzODdlM2Y2YWEwY2E2MDZkIiwiY29uZmlybWVkIjp0cnVlfSwiW1wib2JzaWRpYW5UYXJnZXRzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9ic2lkaWFuVGFyZ2V0c1wiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvYnNpZGlhblRhcmdldHNcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9ic2lkaWFuVGFyZ2V0c1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjViZWQ5NGU5YzU5ODY1MzczMjNlMmYzYTgyYmExMzM1MmZjZGQyM2E0ZGY0MzZiYmM5MTRhODQ5M2IwODkzOCIsInNlbGVjdGVkIjoiMjViZWQ5NGU5YzU5ODY1MzczMjNlMmYzYTgyYmExMzM1MmZjZGQyM2E0ZGY0MzZiYmM5MTRhODQ5M2IwODkzOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9ic2lkaWFuVGFyZ2V0c1wiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJzZWxlY3RlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXRjaGluZ1RhcmdldHNcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiJhOWE4MjM5NjY0NWNlMDg1OTZiNGIwOWRiNTE3NzE5ODVjNWExMGUxYjNlMGJjNzQ4MGY2NmFlZDVjMmE2MmMzIiwic2VsZWN0ZWQiOiJhOWE4MjM5NjY0NWNlMDg1OTZiNGIwOWRiNTE3NzE5ODVjNWExMGUxYjNlMGJjNzQ4MGY2NmFlZDVjMmE2MmMzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWF0Y2hpbmdUYXJnZXRzXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjUzMzRlM2M4NWVlODE1ZjUzZDRkNzlkZTMxZjRhNmY1NTcyMDgwMjQyMmIxMjRhOTA5ZmI2NzY0ZjA3Mzg3N2QiLCJzZWxlY3RlZCI6IjUzMzRlM2M4NWVlODE1ZjUzZDRkNzlkZTMxZjRhNmY1NTcyMDgwMjQyMmIxMjRhOTA5ZmI2NzY0ZjA3Mzg3N2QiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXRjaGluZ1RhcmdldHNcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXRjaGluZ1RhcmdldHNcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hdGNoaW5nVGFyZ2V0c1wiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hdGNoaW5nVGFyZ2V0c1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI0N2E3NDkxZTI0YjVlODI1YzFjYjZlNTc2YmY5NzYyYjk5MzI1ZTM1YTQ1MGQ3ZDBlMjZhNTQyZTBiMjIxYmU2Iiwic2VsZWN0ZWQiOiI0N2E3NDkxZTI0YjVlODI1YzFjYjZlNTc2YmY5NzYyYjk5MzI1ZTM1YTQ1MGQ3ZDBlMjZhNTQyZTBiMjIxYmU2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWF0Y2hpbmdUYXJnZXRzXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWF0Y2hpbmdUYXJnZXRzXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6ImRkZGY4ZGUzYjY1Y2RkOWRlM2M3Mjc2NDlkMTcwODJkMTY4ZjYwMWMwMTNlYmUwNWE1ODQwODQxMjZlZDU5NzYiLCJzZWxlY3RlZCI6ImRkZGY4ZGUzYjY1Y2RkOWRlM2M3Mjc2NDlkMTcwODJkMTY4ZjYwMWMwMTNlYmUwNWE1ODQwODQxMjZlZDU5NzYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXRjaGluZ1RhcmdldHNcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXRjaGluZ1RhcmdldHNcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiZGE5MjAxYmEzN2M3YTczNzRmZDI3Y2FhYjc2ZmRlNGE0YTQ4M2IyMGNkNjY1YzYwZTU3NGJlOTk3N2U3ZGYwNyIsInNlbGVjdGVkIjoiZGE5MjAxYmEzN2M3YTczNzRmZDI3Y2FhYjc2ZmRlNGE0YTQ4M2IyMGNkNjY1YzYwZTU3NGJlOTk3N2U3ZGYwNyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hdGNoaW5nVGFyZ2V0c1wiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hdGNoaW5nVGFyZ2V0c1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJmY2Q3ZTFhZWVmMmNmNzEwNGZjYTg4OGQ3ZDM0MDg4MTU5MjJlYzgxMDRkZGEyZDZhOWY2NTY3ZmFmZjY4NmZhIiwic2VsZWN0ZWQiOiJmY2Q3ZTFhZWVmMmNmNzEwNGZjYTg4OGQ3ZDM0MDg4MTU5MjJlYzgxMDRkZGEyZDZhOWY2NTY3ZmFmZjY4NmZhIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWF0Y2hpbmdUYXJnZXRzXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWF0Y2hpbmdUYXJnZXRzXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwZWYyMDk3YzgxZmY2MGNiNjgwOWI1Zjk1MDQ2ZmM3NmI3YzNlZmRkZmI5NTRlMDAzNDU0MWVlMTM3ZjkyMDUwIiwic2VsZWN0ZWQiOiIwZWYyMDk3YzgxZmY2MGNiNjgwOWI1Zjk1MDQ2ZmM3NmI3YzNlZmRkZmI5NTRlMDAzNDU0MWVlMTM3ZjkyMDUwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWF0Y2hpbmdUYXJnZXRzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hdGNoaW5nVGFyZ2V0c1wiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXRjaGluZ1RhcmdldHNcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hdGNoaW5nVGFyZ2V0c1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hdGNoaW5nVGFyZ2V0c1wiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJzZWxlY3RlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvYnNpZGlhbkxpbmtzXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiZTViNTc3Mjk2Yzk1NWM3Yzk4YWRjZWZiODkyMjFkMDAzMjE1NjcxZWVhMWM2N2U4MjUzODY5ZTEwNTgyNWE0NSIsInNlbGVjdGVkIjoiZTViNTc3Mjk2Yzk1NWM3Yzk4YWRjZWZiODkyMjFkMDAzMjE1NjcxZWVhMWM2N2U4MjUzODY5ZTEwNTgyNWE0NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9ic2lkaWFuTGlua3NcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiMGRjYzliNDVjOGJhYTQ3NzFlY2IyYjFiYzc5MjJmNThhODQwNzMzMDA1MWViYzRkYmYyNWUxZjNjZTg3ZjZkMCIsInNlbGVjdGVkIjoiMGRjYzliNDVjOGJhYTQ3NzFlY2IyYjFiYzc5MjJmNThhODQwNzMzMDA1MWViYzRkYmYyNWUxZjNjZTg3ZjZkMCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9ic2lkaWFuTGlua3NcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvYnNpZGlhbkxpbmtzXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvYnNpZGlhbkxpbmtzXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wib2JzaWRpYW5MaW5rc1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiJlODc3YjM4MmMyNjA2ZTdjZDFhOWZjZThhMTZiZjY5YTJkZGI3MjhlOTI2MjI3NzBiM2Q4ZDA3NTBhMDgzMTQ3Iiwic2VsZWN0ZWQiOiJlODc3YjM4MmMyNjA2ZTdjZDFhOWZjZThhMTZiZjY5YTJkZGI3MjhlOTI2MjI3NzBiM2Q4ZDA3NTBhMDgzMTQ3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wib2JzaWRpYW5MaW5rc1wiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9ic2lkaWFuTGlua3NcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiNGQwNjdiNDY5YThiMzk3YjZhN2RiN2FmNDYyNjE5ZjdhZTE4NGFkZmVjNmFmZWVkNmZhMWEwYjU4NWRmMTZmOSIsInNlbGVjdGVkIjoiNGQwNjdiNDY5YThiMzk3YjZhN2RiN2FmNDYyNjE5ZjdhZTE4NGFkZmVjNmFmZWVkNmZhMWEwYjU4NWRmMTZmOSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9ic2lkaWFuTGlua3NcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvYnNpZGlhbkxpbmtzXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6IjI2OWI3MjAwMzcxMWI3Y2VjYjBkN2M4YTg5OWIxNjhlZWM4MTA2OTI0OTAzODYyY2U5NzViMzI2MGQ2NTk0NjMiLCJzZWxlY3RlZCI6IjI2OWI3MjAwMzcxMWI3Y2VjYjBkN2M4YTg5OWIxNjhlZWM4MTA2OTI0OTAzODYyY2U5NzViMzI2MGQ2NTk0NjMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvYnNpZGlhbkxpbmtzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wib2JzaWRpYW5MaW5rc1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiI1NTMxMTI0MGU4NmRiNDg2MTVmOTZhNzRhYTI0M2RjYzdiMmMxN2IyY2YxYTE0NDQ3ODBlZTBiYzQyNmE0YWZkIiwic2VsZWN0ZWQiOiI1NTMxMTI0MGU4NmRiNDg2MTVmOTZhNzRhYTI0M2RjYzdiMmMxN2IyY2YxYTE0NDQ3ODBlZTBiYzQyNmE0YWZkIiwiY29uZmlybWVkIjp0cnVlfSwiW1wib2JzaWRpYW5MaW5rc1wiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9ic2lkaWFuTGlua3NcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjYwMjAzNTYzMDczZTNlYTgwMzA1MmNiODMyMGE4OWJlOTIwM2I1YjY3YmY4YzU5NjU4OGI1MzJlZjE5ZGJmOGEiLCJzZWxlY3RlZCI6IjYwMjAzNTYzMDczZTNlYTgwMzA1MmNiODMyMGE4OWJlOTIwM2I1YjY3YmY4YzU5NjU4OGI1MzJlZjE5ZGJmOGEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvYnNpZGlhbkxpbmtzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9ic2lkaWFuTGlua3NcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wib2JzaWRpYW5MaW5rc1wiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wib2JzaWRpYW5MaW5rc1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjViZWQ5NGU5YzU5ODY1MzczMjNlMmYzYTgyYmExMzM1MmZjZGQyM2E0ZGY0MzZiYmM5MTRhODQ5M2IwODkzOCIsInNlbGVjdGVkIjoiMjViZWQ5NGU5YzU5ODY1MzczMjNlMmYzYTgyYmExMzM1MmZjZGQyM2E0ZGY0MzZiYmM5MTRhODQ5M2IwODkzOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9ic2lkaWFuTGlua3NcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4Iiwic2VsZWN0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wibGlua1RhcmdldHNEb2N1bWVudFwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6ImMyNjY2ZDk0Y2NmZWMxYWYyZThjN2EwM2YyNTIyMTJiOWVmMGQ5NDI5NGI3ZjU4ZDE4ZGUxZTc0NGI0ZDU1OWEiLCJzZWxlY3RlZCI6ImMyNjY2ZDk0Y2NmZWMxYWYyZThjN2EwM2YyNTIyMTJiOWVmMGQ5NDI5NGI3ZjU4ZDE4ZGUxZTc0NGI0ZDU1OWEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJsaW5rVGFyZ2V0c0RvY3VtZW50XCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjcyMjRiYjAxNzBhNDU3YzEwNTc1YTUyNGMzMzczNWQwMjRmOTJmZjJjZjA0ZTYzNDkxY2U4MmFkZTc2YmVkYmYiLCJzZWxlY3RlZCI6IjcyMjRiYjAxNzBhNDU3YzEwNTc1YTUyNGMzMzczNWQwMjRmOTJmZjJjZjA0ZTYzNDkxY2U4MmFkZTc2YmVkYmYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJsaW5rVGFyZ2V0c0RvY3VtZW50XCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wibGlua1RhcmdldHNEb2N1bWVudFwiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wibGlua1RhcmdldHNEb2N1bWVudFwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImxpbmtUYXJnZXRzRG9jdW1lbnRcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiYjM0YzYwZDg5Yzk3ODViYTRiNjI1ZmFmMzQwNzE3NWJjZmM4YzFkZWVhY2Q2ZWU5ODAwNTRlNjc3ZmMyZjc0NCIsInNlbGVjdGVkIjoiYjM0YzYwZDg5Yzk3ODViYTRiNjI1ZmFmMzQwNzE3NWJjZmM4YzFkZWVhY2Q2ZWU5ODAwNTRlNjc3ZmMyZjc0NCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImxpbmtUYXJnZXRzRG9jdW1lbnRcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJsaW5rVGFyZ2V0c0RvY3VtZW50XCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjUwNzJmNmMyMmRmMjI4ZmQyYzU1YzVhMDI0YmZmODc2MDRhMjUyOWVkYWQ1MWQxNGIyMDFkNjgxMWYwZDZmZTIiLCJzZWxlY3RlZCI6IjUwNzJmNmMyMmRmMjI4ZmQyYzU1YzVhMDI0YmZmODc2MDRhMjUyOWVkYWQ1MWQxNGIyMDFkNjgxMWYwZDZmZTIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJsaW5rVGFyZ2V0c0RvY3VtZW50XCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibGlua1RhcmdldHNEb2N1bWVudFwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiJmZDhlOWZkYjIyYzQ0ZmRlZjA0YTI2NzZlMzUzNjk5ZjhkZjdiOTQwZGQxMTgwMGNmMjg4YmYxNzk1MzNhNWEwIiwic2VsZWN0ZWQiOiJmZDhlOWZkYjIyYzQ0ZmRlZjA0YTI2NzZlMzUzNjk5ZjhkZjdiOTQwZGQxMTgwMGNmMjg4YmYxNzk1MzNhNWEwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibGlua1RhcmdldHNEb2N1bWVudFwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImxpbmtUYXJnZXRzRG9jdW1lbnRcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzFlZWNjN2RkY2I3NDZkY2E2ZTZjMGE0MzdlZjU2NDgxNjZkMmFkYTQxZWMzYTliODEwNTBkZjM1YjExMWMzYiIsInNlbGVjdGVkIjoiNzFlZWNjN2RkY2I3NDZkY2E2ZTZjMGE0MzdlZjU2NDgxNjZkMmFkYTQxZWMzYTliODEwNTBkZjM1YjExMWMzYiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImxpbmtUYXJnZXRzRG9jdW1lbnRcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJsaW5rVGFyZ2V0c0RvY3VtZW50XCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiI2MWY1ZmExZGRhMmQ2NTFlNWZiMjgyNDAzNTBjMjAzODZlMThhOGU2NzRlYWQ1NWJjMWRlMzczZDkxYjI1ZTY1Iiwic2VsZWN0ZWQiOiI2MWY1ZmExZGRhMmQ2NTFlNWZiMjgyNDAzNTBjMjAzODZlMThhOGU2NzRlYWQ1NWJjMWRlMzczZDkxYjI1ZTY1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wibGlua1RhcmdldHNEb2N1bWVudFwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJsaW5rVGFyZ2V0c0RvY3VtZW50XCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImxpbmtUYXJnZXRzRG9jdW1lbnRcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImxpbmtUYXJnZXRzRG9jdW1lbnRcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImZkM2I5MjU0ZjZiMTkwZGJiNmVkOGU5OTc5YTlhM2YyOTBkZjc4YWRlZDc0ZmFmNWZjNDA4OTc5MmI1NTUyYjgiLCJzZWxlY3RlZCI6ImZkM2I5MjU0ZjZiMTkwZGJiNmVkOGU5OTc5YTlhM2YyOTBkZjc4YWRlZDc0ZmFmNWZjNDA4OTc5MmI1NTUyYjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJsaW5rVGFyZ2V0c0RvY3VtZW50XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsInNlbGVjdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlcGxhY2VPYnNpZGlhbkxpbmtzXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiNzkzNmFhZjk0ODhiMzZiZTI5YmQ5NzAzMzNjNmQxNDNlZjFkNDI3Mjc0ZmEyODQxN2M4MjMwNjc4ZmYzOTZmMSIsInNlbGVjdGVkIjoiNzkzNmFhZjk0ODhiMzZiZTI5YmQ5NzAzMzNjNmQxNDNlZjFkNDI3Mjc0ZmEyODQxN2M4MjMwNjc4ZmYzOTZmMSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlcGxhY2VPYnNpZGlhbkxpbmtzXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImRmYjFkYmUwMjZhYzBmNDAwZmM4YmIxNGNjY2UxZDk2MzRkZDg5ODhiNmYyNzZhNjJlYTA2NWM4ZWZhNGM4MTAiLCJzZWxlY3RlZCI6ImRmYjFkYmUwMjZhYzBmNDAwZmM4YmIxNGNjY2UxZDk2MzRkZDg5ODhiNmYyNzZhNjJlYTA2NWM4ZWZhNGM4MTAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXBsYWNlT2JzaWRpYW5MaW5rc1wiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlcGxhY2VPYnNpZGlhbkxpbmtzXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXBsYWNlT2JzaWRpYW5MaW5rc1wiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlcGxhY2VPYnNpZGlhbkxpbmtzXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc5MTc5YzFkMWY0NGVmMmJlMzczNGM4YWRlZDhiMDI2MWUyN2ZjNzAyOTgxMTI5MDk4MTQ1MTAwNTlmOWY4M2MiLCJzZWxlY3RlZCI6Ijc5MTc5YzFkMWY0NGVmMmJlMzczNGM4YWRlZDhiMDI2MWUyN2ZjNzAyOTgxMTI5MDk4MTQ1MTAwNTlmOWY4M2MiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXBsYWNlT2JzaWRpYW5MaW5rc1wiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlcGxhY2VPYnNpZGlhbkxpbmtzXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjU2ZjUzNjNkYzhiZTQyYWI5NDE4Y2FlMDcxNDQyZWI2N2MxMDQ5OTQxYzI0ZmMzM2MzNGFmYmIyMzVjOWFmMDMiLCJzZWxlY3RlZCI6IjU2ZjUzNjNkYzhiZTQyYWI5NDE4Y2FlMDcxNDQyZWI2N2MxMDQ5OTQxYzI0ZmMzM2MzNGFmYmIyMzVjOWFmMDMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXBsYWNlT2JzaWRpYW5MaW5rc1wiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlcGxhY2VPYnNpZGlhbkxpbmtzXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6ImUzNzJlYzQxY2U4NDI3MTEwOWZlZGU4NjEzODUzNmZiNmVmZWRmYWViM2VmMDQ4OThhYzFmMzA3YTQzNDU3NDgiLCJzZWxlY3RlZCI6ImUzNzJlYzQxY2U4NDI3MTEwOWZlZGU4NjEzODUzNmZiNmVmZWRmYWViM2VmMDQ4OThhYzFmMzA3YTQzNDU3NDgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXBsYWNlT2JzaWRpYW5MaW5rc1wiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlcGxhY2VPYnNpZGlhbkxpbmtzXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6ImVhMjRjZGI1ZDYwMDhhZTA3YWUxYmI2NTBhOTlhNWJjNmJhMmExOWIyNjkxMGNmOWNjYWViNmVjYjgwYmU5MjQiLCJzZWxlY3RlZCI6ImVhMjRjZGI1ZDYwMDhhZTA3YWUxYmI2NTBhOTlhNWJjNmJhMmExOWIyNjkxMGNmOWNjYWViNmVjYjgwYmU5MjQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXBsYWNlT2JzaWRpYW5MaW5rc1wiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlcGxhY2VPYnNpZGlhbkxpbmtzXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJjMjlhMDI2YmUxYmE4MGY4OTQ5YzhhNTgyZGM2YjY2NTNiOWIzOWY1MzkzZDg4OGQ0MTQ0YTQ4Y2QwY2Y3MGU5Iiwic2VsZWN0ZWQiOiJjMjlhMDI2YmUxYmE4MGY4OTQ5YzhhNTgyZGM2YjY2NTNiOWIzOWY1MzkzZDg4OGQ0MTQ0YTQ4Y2QwY2Y3MGU5IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVwbGFjZU9ic2lkaWFuTGlua3NcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVwbGFjZU9ic2lkaWFuTGlua3NcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVwbGFjZU9ic2lkaWFuTGlua3NcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlcGxhY2VPYnNpZGlhbkxpbmtzXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVwbGFjZU9ic2lkaWFuTGlua3NcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI2Njc1ZjA5ZDQ4MGIwOGRkNzJmZjkyY2VlN2UwZDJmZmIzMThhMzg3MmY3NjlmNDU1OWY1MDk1NzMyZjI0MGI5Iiwic2VsZWN0ZWQiOiI2Njc1ZjA5ZDQ4MGIwOGRkNzJmZjkyY2VlN2UwZDJmZmIzMThhMzg3MmY3NjlmNDU1OWY1MDk1NzMyZjI0MGI5IiwiY29uZmlybWVkIjp0cnVlfSwiW1wibGlua1RhcmdldHNEb2NcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiJmN2ZlN2Y1NWUyNDVkMTNmMDIzYTYzMGU3OTIxNjJlYWYzODc2MzVmOWM3YzE1NjhmNmY1YzE5MzMwYTgxYmE4Iiwic2VsZWN0ZWQiOiJmN2ZlN2Y1NWUyNDVkMTNmMDIzYTYzMGU3OTIxNjJlYWYzODc2MzVmOWM3YzE1NjhmNmY1YzE5MzMwYTgxYmE4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wibGlua1RhcmdldHNEb2NcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiNzIyNGJiMDE3MGE0NTdjMTA1NzVhNTI0YzMzNzM1ZDAyNGY5MmZmMmNmMDRlNjM0OTFjZTgyYWRlNzZiZWRiZiIsInNlbGVjdGVkIjoiNzIyNGJiMDE3MGE0NTdjMTA1NzVhNTI0YzMzNzM1ZDAyNGY5MmZmMmNmMDRlNjM0OTFjZTgyYWRlNzZiZWRiZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImxpbmtUYXJnZXRzRG9jXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wibGlua1RhcmdldHNEb2NcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImxpbmtUYXJnZXRzRG9jXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibGlua1RhcmdldHNEb2NcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiYjM0YzYwZDg5Yzk3ODViYTRiNjI1ZmFmMzQwNzE3NWJjZmM4YzFkZWVhY2Q2ZWU5ODAwNTRlNjc3ZmMyZjc0NCIsInNlbGVjdGVkIjoiYjM0YzYwZDg5Yzk3ODViYTRiNjI1ZmFmMzQwNzE3NWJjZmM4YzFkZWVhY2Q2ZWU5ODAwNTRlNjc3ZmMyZjc0NCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImxpbmtUYXJnZXRzRG9jXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibGlua1RhcmdldHNEb2NcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMmQzNGFhM2U4MmVjYWMxNzE0ZjY5MDBhZTNhYzdkMzU3OTc4Yzg4MTM5NmFlOTBlNzU2ZGExYjZkNTUxZDFmNCIsInNlbGVjdGVkIjoiMmQzNGFhM2U4MmVjYWMxNzE0ZjY5MDBhZTNhYzdkMzU3OTc4Yzg4MTM5NmFlOTBlNzU2ZGExYjZkNTUxZDFmNCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImxpbmtUYXJnZXRzRG9jXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibGlua1RhcmdldHNEb2NcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiZmQ4ZTlmZGIyMmM0NGZkZWYwNGEyNjc2ZTM1MzY5OWY4ZGY3Yjk0MGRkMTE4MDBjZjI4OGJmMTc5NTMzYTVhMCIsInNlbGVjdGVkIjoiZmQ4ZTlmZGIyMmM0NGZkZWYwNGEyNjc2ZTM1MzY5OWY4ZGY3Yjk0MGRkMTE4MDBjZjI4OGJmMTc5NTMzYTVhMCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImxpbmtUYXJnZXRzRG9jXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibGlua1RhcmdldHNEb2NcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiODhmOTYwNzFjNWU3ZTY3OTYwMTAyMjhlY2IzMWM4NjE3M2FkOWYxZTNhMWNkY2QxMGFkNmYyMmI1ODRhOTYzNiIsInNlbGVjdGVkIjoiODhmOTYwNzFjNWU3ZTY3OTYwMTAyMjhlY2IzMWM4NjE3M2FkOWYxZTNhMWNkY2QxMGFkNmYyMmI1ODRhOTYzNiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImxpbmtUYXJnZXRzRG9jXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibGlua1RhcmdldHNEb2NcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjYxZjVmYTFkZGEyZDY1MWU1ZmIyODI0MDM1MGMyMDM4NmUxOGE4ZTY3NGVhZDU1YmMxZGUzNzNkOTFiMjVlNjUiLCJzZWxlY3RlZCI6IjYxZjVmYTFkZGEyZDY1MWU1ZmIyODI0MDM1MGMyMDM4NmUxOGE4ZTY3NGVhZDU1YmMxZGUzNzNkOTFiMjVlNjUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJsaW5rVGFyZ2V0c0RvY1wiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJsaW5rVGFyZ2V0c0RvY1wiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJsaW5rVGFyZ2V0c0RvY1wiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibGlua1RhcmdldHNEb2NcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImZkM2I5MjU0ZjZiMTkwZGJiNmVkOGU5OTc5YTlhM2YyOTBkZjc4YWRlZDc0ZmFmNWZjNDA4OTc5MmI1NTUyYjgiLCJzZWxlY3RlZCI6ImZkM2I5MjU0ZjZiMTkwZGJiNmVkOGU5OTc5YTlhM2YyOTBkZjc4YWRlZDc0ZmFmNWZjNDA4OTc5MmI1NTUyYjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJsaW5rVGFyZ2V0c0RvY1wiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJzZWxlY3RlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJjb25maXJtZWQiOnRydWV9fQ -->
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
