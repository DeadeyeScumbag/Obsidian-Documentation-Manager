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
// markdown: string (required) - The Markdown document content.
const result = obsidianAliases(markdown);
// result: string[]
```
<!-- /id:example -->
<!-- odm:example-hash:c7d20f2d13d2e8ce5de689f5fa0f046a689c2f74f8365ecd00f98e2e8fe95011 -->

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
// markdown: string (required) - The Markdown document content.
const result = obsidianTargets(markdown);
// result: ObsidianTarget[]
```
<!-- /id:example -->
<!-- odm:example-hash:bff63f19795564c8a7c775da14b832e0b0468106ee725ec28926e761c89570e0 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `frontmatter`, `header.replace`, `markdown.slice`, `parseTemplateSections(withoutFrontmatter, true)
    .slice(1)
    .map`, `parseTemplateSections(withoutFrontmatter, true)
    .slice`, `parseTemplateSections`, `[
    ...maskMarkdownExamples(withoutFrontmatter).matchAll(
      /(?:^|[ \t])\^([A-Za-z0-9-]+)[ \t]*(?=\r?$)/gm,
    ),
  ].map`, `maskMarkdownExamples(withoutFrontmatter).matchAll`, `maskMarkdownExamples`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:2650e99044060c8985af5a3392512365ebce0e3d05777040f26ca82433cebbaa -->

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
// anchor: string (required) - The heading path or block anchor.
// targets: ObsidianTarget[] (required) - The targets to search.
const result = matchingTargets(anchor, targets);
// result: ObsidianTarget[]
```
<!-- /id:example -->
<!-- odm:example-hash:7e56709ebf0370571ffabf1d14d72b47531314cd17ccf1183ce40d60190ae241 -->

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
// markdown: string (required) - The Markdown document content.
const result = obsidianLinks(markdown);
// result: ObsidianLink[]
```
<!-- /id:example -->
<!-- odm:example-hash:6a6467d955735fa8e5370ab8b9ddfa262604da28582d3b834349ba2d800cc847 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `frontmatter`, `maskMarkdownExamples`, `maskObsidianComments`, `markdownEvents`, `events
    .filter(
      ([event, token]) =>
        event === "enter" &&
        (token.type === "resource" || token.type === "definition"),
    )
    .map`, `events
    .filter`, `excluded.reverse`, `visible.slice`, `visible.slice(start, end).replace`, `visible.matchAll`, `markdown.slice`, `text.indexOf`, `text.slice`, `target.indexOf`, `links.push`, `target.slice`, `raw.indexOf`, `decodeURIComponent`, `raw.slice`, `console.warn`, `links.sort`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:f4639fc5480e265cd9f293880878111ecffc6a5c340870d8e050d5889b358b33 -->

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


# linkTargetsDocument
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
// link: ObsidianLink (required) - The link to inspect.
// sourcePath: string (required) - The path of the document containing the link.
// targetPath: string (required) - The candidate destination document.
// vaultRoot: string | undefined (required) - The optional vault root for wiki paths.
// aliases: readonly string[] (optional; default: []) - The destination document's aliases.
const result = linkTargetsDocument(link, sourcePath, targetPath, vaultRoot, aliases);
// result: "yes" | "no" | "ambiguous"
```
<!-- /id:example -->
<!-- odm:example-hash:08a72805043a9b5799400fccdef1c9f05b82cd9d5fed49b1d6330a247b24d9e1 -->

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
// markdown: string (required) - The Markdown document content.
// replacements: { link: ObsidianLink; target: ObsidianTarget; }[] (required) - The links and replacement targets.
const result = replaceObsidianLinks(markdown, replacements);
// result: string
```
<!-- /id:example -->
<!-- odm:example-hash:f05da621190f86ee39d646efcf111b770219063d3864bf12a842a5dd6411b802 -->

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

## Bugs
---
<!-- id:bugs -->

<!-- /id:bugs -->
<!-- component-type:generic -->

<!-- odm:generated-baseline:eyJbXCJvYnNpZGlhbkFsaWFzZXNcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiI0OThlMDg5MjU0YWYwMjBlMmE5MDk4ZWFlNjBjZjI3ZDI4YWIyZGIzMDMyOTJjOWM5N2M1MmFkNjQ3MzI1MTNiIiwic2VsZWN0ZWQiOiI0OThlMDg5MjU0YWYwMjBlMmE5MDk4ZWFlNjBjZjI3ZDI4YWIyZGIzMDMyOTJjOWM5N2M1MmFkNjQ3MzI1MTNiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wib2JzaWRpYW5BbGlhc2VzXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjgwNDc4MzcxYmFlYjE4NjkzOWQ0ZmY3ODliYTgwZWEwNWMwNmM3OWQ4NmEzZjE4NzA3NjhlZjk2NTA5YzA0ZTQiLCJzZWxlY3RlZCI6IjgwNDc4MzcxYmFlYjE4NjkzOWQ0ZmY3ODliYTgwZWEwNWMwNmM3OWQ4NmEzZjE4NzA3NjhlZjk2NTA5YzA0ZTQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvYnNpZGlhbkFsaWFzZXNcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvYnNpZGlhbkFsaWFzZXNcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9ic2lkaWFuQWxpYXNlc1wiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9ic2lkaWFuQWxpYXNlc1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiJlODc3YjM4MmMyNjA2ZTdjZDFhOWZjZThhMTZiZjY5YTJkZGI3MjhlOTI2MjI3NzBiM2Q4ZDA3NTBhMDgzMTQ3Iiwic2VsZWN0ZWQiOiJlODc3YjM4MmMyNjA2ZTdjZDFhOWZjZThhMTZiZjY5YTJkZGI3MjhlOTI2MjI3NzBiM2Q4ZDA3NTBhMDgzMTQ3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wib2JzaWRpYW5BbGlhc2VzXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wib2JzaWRpYW5BbGlhc2VzXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6ImRkYjRiZTRkMmUyNDhhZmRmMzc5ZTRiYjlhZjRmYjYyYjAyM2NlZTU0YWRhZjE2ODZiNTE2MTVmMDg1ZTk5ODMiLCJzZWxlY3RlZCI6ImRkYjRiZTRkMmUyNDhhZmRmMzc5ZTRiYjlhZjRmYjYyYjAyM2NlZTU0YWRhZjE2ODZiNTE2MTVmMDg1ZTk5ODMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvYnNpZGlhbkFsaWFzZXNcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvYnNpZGlhbkFsaWFzZXNcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiMmUzZGYzMmU3YWU0NzY0MTI3YWE2YjliZmIxMWQyYTk2NGFlOTBmZjQ0YjQzNmVmMmUxZTEwMzk3NjI0Zjg4ZSIsInNlbGVjdGVkIjoiMmUzZGYzMmU3YWU0NzY0MTI3YWE2YjliZmIxMWQyYTk2NGFlOTBmZjQ0YjQzNmVmMmUxZTEwMzk3NjI0Zjg4ZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9ic2lkaWFuQWxpYXNlc1wiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9ic2lkaWFuQWxpYXNlc1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJjN2QyMGYyZDEzZDJlOGNlNWRlNjg5ZjVmYTBmMDQ2YTY4OWMyZjc0ZjgzNjVlY2QwMGY5OGUyZThmZTk1MDExIiwic2VsZWN0ZWQiOiJjN2QyMGYyZDEzZDJlOGNlNWRlNjg5ZjVmYTBmMDQ2YTY4OWMyZjc0ZjgzNjVlY2QwMGY5OGUyZThmZTk1MDExIiwiY29uZmlybWVkIjp0cnVlfSwiW1wib2JzaWRpYW5BbGlhc2VzXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wib2JzaWRpYW5BbGlhc2VzXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiI4NThiZTg1ZDhmNDM2YjdjMTIzNDY3ODU3M2VjMGQzNDJiNmJmZGFlYTM5OTBlZmEyYjY4Y2U0MWUyZTRlNDNmIiwic2VsZWN0ZWQiOiI4NThiZTg1ZDhmNDM2YjdjMTIzNDY3ODU3M2VjMGQzNDJiNmJmZGFlYTM5OTBlZmEyYjY4Y2U0MWUyZTRlNDNmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wib2JzaWRpYW5BbGlhc2VzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9ic2lkaWFuQWxpYXNlc1wiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvYnNpZGlhbkFsaWFzZXNcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9ic2lkaWFuQWxpYXNlc1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMmFiOTE3NjMxMGVmMWU0YjM0MjkwZjVmNzAyZjI4NGVjYmUwZmI5MTljZmVjNmMwYzExY2E3Y2M5ZjZhOTU4ZSIsInNlbGVjdGVkIjoiMmFiOTE3NjMxMGVmMWU0YjM0MjkwZjVmNzAyZjI4NGVjYmUwZmI5MTljZmVjNmMwYzExY2E3Y2M5ZjZhOTU4ZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9ic2lkaWFuQWxpYXNlc1wiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImNjMzJkOTgwYjk3NTZhNjViNzMxYWI0Y2EyNGU5NGIzOGY5OTdmMzRjNDgzYjg5ZmQxYTkxYzhlY2IwNzgzMDMiLCJzZWxlY3RlZCI6ImNjMzJkOTgwYjk3NTZhNjViNzMxYWI0Y2EyNGU5NGIzOGY5OTdmMzRjNDgzYjg5ZmQxYTkxYzhlY2IwNzgzMDMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvYnNpZGlhblRhcmdldHNcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiI4OGMwOWJiMjQ0MWE5YjczY2E3NGU5MTY3YmYzN2Y5NzEwMTNiZDBhNzgzYjkxMWQ5MWJjMDdkMTAyODJiM2JiIiwic2VsZWN0ZWQiOiI4OGMwOWJiMjQ0MWE5YjczY2E3NGU5MTY3YmYzN2Y5NzEwMTNiZDBhNzgzYjkxMWQ5MWJjMDdkMTAyODJiM2JiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wib2JzaWRpYW5UYXJnZXRzXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImFkY2E4ZTA0OGM4ZjU5MmI0M2FmODgxN2M0ZGIyN2Q5MjBiMGQ5OWU3MGE5MzMyZThhMDRhYmFiM2U4ODIwNjkiLCJzZWxlY3RlZCI6ImFkY2E4ZTA0OGM4ZjU5MmI0M2FmODgxN2M0ZGIyN2Q5MjBiMGQ5OWU3MGE5MzMyZThhMDRhYmFiM2U4ODIwNjkiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvYnNpZGlhblRhcmdldHNcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvYnNpZGlhblRhcmdldHNcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9ic2lkaWFuVGFyZ2V0c1wiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9ic2lkaWFuVGFyZ2V0c1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiJlODc3YjM4MmMyNjA2ZTdjZDFhOWZjZThhMTZiZjY5YTJkZGI3MjhlOTI2MjI3NzBiM2Q4ZDA3NTBhMDgzMTQ3Iiwic2VsZWN0ZWQiOiJlODc3YjM4MmMyNjA2ZTdjZDFhOWZjZThhMTZiZjY5YTJkZGI3MjhlOTI2MjI3NzBiM2Q4ZDA3NTBhMDgzMTQ3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wib2JzaWRpYW5UYXJnZXRzXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wib2JzaWRpYW5UYXJnZXRzXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6ImRkZGY4ZGUzYjY1Y2RkOWRlM2M3Mjc2NDlkMTcwODJkMTY4ZjYwMWMwMTNlYmUwNWE1ODQwODQxMjZlZDU5NzYiLCJzZWxlY3RlZCI6ImRkZGY4ZGUzYjY1Y2RkOWRlM2M3Mjc2NDlkMTcwODJkMTY4ZjYwMWMwMTNlYmUwNWE1ODQwODQxMjZlZDU5NzYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvYnNpZGlhblRhcmdldHNcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvYnNpZGlhblRhcmdldHNcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiMGNlYjQ1N2NmMjA1MmJkMzIzMzU1MjQ3ZjVlNWM1Yjg0YTU3MjNmOTQ4MjBhNDVlYjA1ZmZiYWEzOTM2MDllNSIsInNlbGVjdGVkIjoiMGNlYjQ1N2NmMjA1MmJkMzIzMzU1MjQ3ZjVlNWM1Yjg0YTU3MjNmOTQ4MjBhNDVlYjA1ZmZiYWEzOTM2MDllNSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9ic2lkaWFuVGFyZ2V0c1wiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9ic2lkaWFuVGFyZ2V0c1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJiZmY2M2YxOTc5NTU2NGM4YTdjNzc1ZGExNGI4MzJlMGIwNDY4MTA2ZWU3MjVlYzI4OTI2ZTc2MWM4OTU3MGUwIiwic2VsZWN0ZWQiOiJiZmY2M2YxOTc5NTU2NGM4YTdjNzc1ZGExNGI4MzJlMGIwNDY4MTA2ZWU3MjVlYzI4OTI2ZTc2MWM4OTU3MGUwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wib2JzaWRpYW5UYXJnZXRzXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wib2JzaWRpYW5UYXJnZXRzXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIyNjUwZTk5MDQ0MDYwYzg5ODVhZjVhMzM5MjUxMjM2NWViY2UwZTNkMDU3NzcwNDBmMjZjYTgyNDMzY2ViYmFhIiwic2VsZWN0ZWQiOiIyNjUwZTk5MDQ0MDYwYzg5ODVhZjVhMzM5MjUxMjM2NWViY2UwZTNkMDU3NzcwNDBmMjZjYTgyNDMzY2ViYmFhIiwiY29uZmlybWVkIjp0cnVlfSwiW1wib2JzaWRpYW5UYXJnZXRzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9ic2lkaWFuVGFyZ2V0c1wiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvYnNpZGlhblRhcmdldHNcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9ic2lkaWFuVGFyZ2V0c1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjViZWQ5NGU5YzU5ODY1MzczMjNlMmYzYTgyYmExMzM1MmZjZGQyM2E0ZGY0MzZiYmM5MTRhODQ5M2IwODkzOCIsInNlbGVjdGVkIjoiMjViZWQ5NGU5YzU5ODY1MzczMjNlMmYzYTgyYmExMzM1MmZjZGQyM2E0ZGY0MzZiYmM5MTRhODQ5M2IwODkzOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9ic2lkaWFuVGFyZ2V0c1wiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImNjMzJkOTgwYjk3NTZhNjViNzMxYWI0Y2EyNGU5NGIzOGY5OTdmMzRjNDgzYjg5ZmQxYTkxYzhlY2IwNzgzMDMiLCJzZWxlY3RlZCI6ImNjMzJkOTgwYjk3NTZhNjViNzMxYWI0Y2EyNGU5NGIzOGY5OTdmMzRjNDgzYjg5ZmQxYTkxYzhlY2IwNzgzMDMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXRjaGluZ1RhcmdldHNcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiJhOWE4MjM5NjY0NWNlMDg1OTZiNGIwOWRiNTE3NzE5ODVjNWExMGUxYjNlMGJjNzQ4MGY2NmFlZDVjMmE2MmMzIiwic2VsZWN0ZWQiOiJhOWE4MjM5NjY0NWNlMDg1OTZiNGIwOWRiNTE3NzE5ODVjNWExMGUxYjNlMGJjNzQ4MGY2NmFlZDVjMmE2MmMzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWF0Y2hpbmdUYXJnZXRzXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjUzMzRlM2M4NWVlODE1ZjUzZDRkNzlkZTMxZjRhNmY1NTcyMDgwMjQyMmIxMjRhOTA5ZmI2NzY0ZjA3Mzg3N2QiLCJzZWxlY3RlZCI6IjUzMzRlM2M4NWVlODE1ZjUzZDRkNzlkZTMxZjRhNmY1NTcyMDgwMjQyMmIxMjRhOTA5ZmI2NzY0ZjA3Mzg3N2QiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXRjaGluZ1RhcmdldHNcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXRjaGluZ1RhcmdldHNcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hdGNoaW5nVGFyZ2V0c1wiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hdGNoaW5nVGFyZ2V0c1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI0N2E3NDkxZTI0YjVlODI1YzFjYjZlNTc2YmY5NzYyYjk5MzI1ZTM1YTQ1MGQ3ZDBlMjZhNTQyZTBiMjIxYmU2Iiwic2VsZWN0ZWQiOiI0N2E3NDkxZTI0YjVlODI1YzFjYjZlNTc2YmY5NzYyYjk5MzI1ZTM1YTQ1MGQ3ZDBlMjZhNTQyZTBiMjIxYmU2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWF0Y2hpbmdUYXJnZXRzXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWF0Y2hpbmdUYXJnZXRzXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6ImRkZGY4ZGUzYjY1Y2RkOWRlM2M3Mjc2NDlkMTcwODJkMTY4ZjYwMWMwMTNlYmUwNWE1ODQwODQxMjZlZDU5NzYiLCJzZWxlY3RlZCI6ImRkZGY4ZGUzYjY1Y2RkOWRlM2M3Mjc2NDlkMTcwODJkMTY4ZjYwMWMwMTNlYmUwNWE1ODQwODQxMjZlZDU5NzYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXRjaGluZ1RhcmdldHNcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXRjaGluZ1RhcmdldHNcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiZGE5MjAxYmEzN2M3YTczNzRmZDI3Y2FhYjc2ZmRlNGE0YTQ4M2IyMGNkNjY1YzYwZTU3NGJlOTk3N2U3ZGYwNyIsInNlbGVjdGVkIjoiZGE5MjAxYmEzN2M3YTczNzRmZDI3Y2FhYjc2ZmRlNGE0YTQ4M2IyMGNkNjY1YzYwZTU3NGJlOTk3N2U3ZGYwNyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hdGNoaW5nVGFyZ2V0c1wiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hdGNoaW5nVGFyZ2V0c1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3ZTU2NzA5ZWJmMDM3MDU3MWZmYWJmMWQxNGQ3MmI0NzUzMTMxNGNkMTdjY2YxMTgzY2U0MGQ2MDE5MGFlMjQxIiwic2VsZWN0ZWQiOiI3ZTU2NzA5ZWJmMDM3MDU3MWZmYWJmMWQxNGQ3MmI0NzUzMTMxNGNkMTdjY2YxMTgzY2U0MGQ2MDE5MGFlMjQxIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWF0Y2hpbmdUYXJnZXRzXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWF0Y2hpbmdUYXJnZXRzXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwZWYyMDk3YzgxZmY2MGNiNjgwOWI1Zjk1MDQ2ZmM3NmI3YzNlZmRkZmI5NTRlMDAzNDU0MWVlMTM3ZjkyMDUwIiwic2VsZWN0ZWQiOiIwZWYyMDk3YzgxZmY2MGNiNjgwOWI1Zjk1MDQ2ZmM3NmI3YzNlZmRkZmI5NTRlMDAzNDU0MWVlMTM3ZjkyMDUwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWF0Y2hpbmdUYXJnZXRzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hdGNoaW5nVGFyZ2V0c1wiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXRjaGluZ1RhcmdldHNcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hdGNoaW5nVGFyZ2V0c1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hdGNoaW5nVGFyZ2V0c1wiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImNjMzJkOTgwYjk3NTZhNjViNzMxYWI0Y2EyNGU5NGIzOGY5OTdmMzRjNDgzYjg5ZmQxYTkxYzhlY2IwNzgzMDMiLCJzZWxlY3RlZCI6ImNjMzJkOTgwYjk3NTZhNjViNzMxYWI0Y2EyNGU5NGIzOGY5OTdmMzRjNDgzYjg5ZmQxYTkxYzhlY2IwNzgzMDMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvYnNpZGlhbkxpbmtzXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiZTViNTc3Mjk2Yzk1NWM3Yzk4YWRjZWZiODkyMjFkMDAzMjE1NjcxZWVhMWM2N2U4MjUzODY5ZTEwNTgyNWE0NSIsInNlbGVjdGVkIjoiZTViNTc3Mjk2Yzk1NWM3Yzk4YWRjZWZiODkyMjFkMDAzMjE1NjcxZWVhMWM2N2U4MjUzODY5ZTEwNTgyNWE0NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9ic2lkaWFuTGlua3NcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiMGRjYzliNDVjOGJhYTQ3NzFlY2IyYjFiYzc5MjJmNThhODQwNzMzMDA1MWViYzRkYmYyNWUxZjNjZTg3ZjZkMCIsInNlbGVjdGVkIjoiMGRjYzliNDVjOGJhYTQ3NzFlY2IyYjFiYzc5MjJmNThhODQwNzMzMDA1MWViYzRkYmYyNWUxZjNjZTg3ZjZkMCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9ic2lkaWFuTGlua3NcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvYnNpZGlhbkxpbmtzXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvYnNpZGlhbkxpbmtzXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wib2JzaWRpYW5MaW5rc1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiJlODc3YjM4MmMyNjA2ZTdjZDFhOWZjZThhMTZiZjY5YTJkZGI3MjhlOTI2MjI3NzBiM2Q4ZDA3NTBhMDgzMTQ3Iiwic2VsZWN0ZWQiOiJlODc3YjM4MmMyNjA2ZTdjZDFhOWZjZThhMTZiZjY5YTJkZGI3MjhlOTI2MjI3NzBiM2Q4ZDA3NTBhMDgzMTQ3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wib2JzaWRpYW5MaW5rc1wiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9ic2lkaWFuTGlua3NcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiNGQwNjdiNDY5YThiMzk3YjZhN2RiN2FmNDYyNjE5ZjdhZTE4NGFkZmVjNmFmZWVkNmZhMWEwYjU4NWRmMTZmOSIsInNlbGVjdGVkIjoiNGQwNjdiNDY5YThiMzk3YjZhN2RiN2FmNDYyNjE5ZjdhZTE4NGFkZmVjNmFmZWVkNmZhMWEwYjU4NWRmMTZmOSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9ic2lkaWFuTGlua3NcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvYnNpZGlhbkxpbmtzXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6IjI2OWI3MjAwMzcxMWI3Y2VjYjBkN2M4YTg5OWIxNjhlZWM4MTA2OTI0OTAzODYyY2U5NzViMzI2MGQ2NTk0NjMiLCJzZWxlY3RlZCI6IjI2OWI3MjAwMzcxMWI3Y2VjYjBkN2M4YTg5OWIxNjhlZWM4MTA2OTI0OTAzODYyY2U5NzViMzI2MGQ2NTk0NjMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvYnNpZGlhbkxpbmtzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wib2JzaWRpYW5MaW5rc1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiI2YTY0NjdkOTU1NzM1ZmE4ZTUzNzBhYjhiOWRkZmEyNjI2MDRkYTI4NTgyZDNiODM0MzQ5YmEyZDgwMGNjODQ3Iiwic2VsZWN0ZWQiOiI2YTY0NjdkOTU1NzM1ZmE4ZTUzNzBhYjhiOWRkZmEyNjI2MDRkYTI4NTgyZDNiODM0MzQ5YmEyZDgwMGNjODQ3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wib2JzaWRpYW5MaW5rc1wiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9ic2lkaWFuTGlua3NcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6ImY0NjM5ZmM1NDgwZTI2NWNkOWYyOTM4ODA4NzgxMTFlY2ZmYzZhNWMzNDA4NzBkOGUwNTBkNTg4OWIzNThiMzMiLCJzZWxlY3RlZCI6ImY0NjM5ZmM1NDgwZTI2NWNkOWYyOTM4ODA4NzgxMTFlY2ZmYzZhNWMzNDA4NzBkOGUwNTBkNTg4OWIzNThiMzMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvYnNpZGlhbkxpbmtzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9ic2lkaWFuTGlua3NcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wib2JzaWRpYW5MaW5rc1wiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wib2JzaWRpYW5MaW5rc1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjViZWQ5NGU5YzU5ODY1MzczMjNlMmYzYTgyYmExMzM1MmZjZGQyM2E0ZGY0MzZiYmM5MTRhODQ5M2IwODkzOCIsInNlbGVjdGVkIjoiMjViZWQ5NGU5YzU5ODY1MzczMjNlMmYzYTgyYmExMzM1MmZjZGQyM2E0ZGY0MzZiYmM5MTRhODQ5M2IwODkzOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9ic2lkaWFuTGlua3NcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJjYzMyZDk4MGI5NzU2YTY1YjczMWFiNGNhMjRlOTRiMzhmOTk3ZjM0YzQ4M2I4OWZkMWE5MWM4ZWNiMDc4MzAzIiwic2VsZWN0ZWQiOiJjYzMyZDk4MGI5NzU2YTY1YjczMWFiNGNhMjRlOTRiMzhmOTk3ZjM0YzQ4M2I4OWZkMWE5MWM4ZWNiMDc4MzAzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibGlua1RhcmdldHNEb2N1bWVudFwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6ImMyNjY2ZDk0Y2NmZWMxYWYyZThjN2EwM2YyNTIyMTJiOWVmMGQ5NDI5NGI3ZjU4ZDE4ZGUxZTc0NGI0ZDU1OWEiLCJzZWxlY3RlZCI6ImMyNjY2ZDk0Y2NmZWMxYWYyZThjN2EwM2YyNTIyMTJiOWVmMGQ5NDI5NGI3ZjU4ZDE4ZGUxZTc0NGI0ZDU1OWEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJsaW5rVGFyZ2V0c0RvY3VtZW50XCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjcyMjRiYjAxNzBhNDU3YzEwNTc1YTUyNGMzMzczNWQwMjRmOTJmZjJjZjA0ZTYzNDkxY2U4MmFkZTc2YmVkYmYiLCJzZWxlY3RlZCI6IjcyMjRiYjAxNzBhNDU3YzEwNTc1YTUyNGMzMzczNWQwMjRmOTJmZjJjZjA0ZTYzNDkxY2U4MmFkZTc2YmVkYmYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJsaW5rVGFyZ2V0c0RvY3VtZW50XCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wibGlua1RhcmdldHNEb2N1bWVudFwiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wibGlua1RhcmdldHNEb2N1bWVudFwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImxpbmtUYXJnZXRzRG9jdW1lbnRcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiYjM0YzYwZDg5Yzk3ODViYTRiNjI1ZmFmMzQwNzE3NWJjZmM4YzFkZWVhY2Q2ZWU5ODAwNTRlNjc3ZmMyZjc0NCIsInNlbGVjdGVkIjoiYjM0YzYwZDg5Yzk3ODViYTRiNjI1ZmFmMzQwNzE3NWJjZmM4YzFkZWVhY2Q2ZWU5ODAwNTRlNjc3ZmMyZjc0NCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImxpbmtUYXJnZXRzRG9jdW1lbnRcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJsaW5rVGFyZ2V0c0RvY3VtZW50XCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjUwNzJmNmMyMmRmMjI4ZmQyYzU1YzVhMDI0YmZmODc2MDRhMjUyOWVkYWQ1MWQxNGIyMDFkNjgxMWYwZDZmZTIiLCJzZWxlY3RlZCI6IjUwNzJmNmMyMmRmMjI4ZmQyYzU1YzVhMDI0YmZmODc2MDRhMjUyOWVkYWQ1MWQxNGIyMDFkNjgxMWYwZDZmZTIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJsaW5rVGFyZ2V0c0RvY3VtZW50XCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibGlua1RhcmdldHNEb2N1bWVudFwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiJmZDhlOWZkYjIyYzQ0ZmRlZjA0YTI2NzZlMzUzNjk5ZjhkZjdiOTQwZGQxMTgwMGNmMjg4YmYxNzk1MzNhNWEwIiwic2VsZWN0ZWQiOiJmZDhlOWZkYjIyYzQ0ZmRlZjA0YTI2NzZlMzUzNjk5ZjhkZjdiOTQwZGQxMTgwMGNmMjg4YmYxNzk1MzNhNWEwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibGlua1RhcmdldHNEb2N1bWVudFwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImxpbmtUYXJnZXRzRG9jdW1lbnRcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDhhNzI4MDUwNDNhOWI1Nzk5NDAwZmNjZGVmMWM5ZjA1YjgyY2Q5ZDVmZWQ0OWIxZDYzMzBhMjQ3YjI0ZDllMSIsInNlbGVjdGVkIjoiMDhhNzI4MDUwNDNhOWI1Nzk5NDAwZmNjZGVmMWM5ZjA1YjgyY2Q5ZDVmZWQ0OWIxZDYzMzBhMjQ3YjI0ZDllMSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImxpbmtUYXJnZXRzRG9jdW1lbnRcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJsaW5rVGFyZ2V0c0RvY3VtZW50XCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiI2MWY1ZmExZGRhMmQ2NTFlNWZiMjgyNDAzNTBjMjAzODZlMThhOGU2NzRlYWQ1NWJjMWRlMzczZDkxYjI1ZTY1Iiwic2VsZWN0ZWQiOiI2MWY1ZmExZGRhMmQ2NTFlNWZiMjgyNDAzNTBjMjAzODZlMThhOGU2NzRlYWQ1NWJjMWRlMzczZDkxYjI1ZTY1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wibGlua1RhcmdldHNEb2N1bWVudFwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJsaW5rVGFyZ2V0c0RvY3VtZW50XCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImxpbmtUYXJnZXRzRG9jdW1lbnRcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImxpbmtUYXJnZXRzRG9jdW1lbnRcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImZkM2I5MjU0ZjZiMTkwZGJiNmVkOGU5OTc5YTlhM2YyOTBkZjc4YWRlZDc0ZmFmNWZjNDA4OTc5MmI1NTUyYjgiLCJzZWxlY3RlZCI6ImZkM2I5MjU0ZjZiMTkwZGJiNmVkOGU5OTc5YTlhM2YyOTBkZjc4YWRlZDc0ZmFmNWZjNDA4OTc5MmI1NTUyYjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJsaW5rVGFyZ2V0c0RvY3VtZW50XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiY2MzMmQ5ODBiOTc1NmE2NWI3MzFhYjRjYTI0ZTk0YjM4Zjk5N2YzNGM0ODNiODlmZDFhOTFjOGVjYjA3ODMwMyIsInNlbGVjdGVkIjoiY2MzMmQ5ODBiOTc1NmE2NWI3MzFhYjRjYTI0ZTk0YjM4Zjk5N2YzNGM0ODNiODlmZDFhOTFjOGVjYjA3ODMwMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlcGxhY2VPYnNpZGlhbkxpbmtzXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiNzkzNmFhZjk0ODhiMzZiZTI5YmQ5NzAzMzNjNmQxNDNlZjFkNDI3Mjc0ZmEyODQxN2M4MjMwNjc4ZmYzOTZmMSIsInNlbGVjdGVkIjoiNzkzNmFhZjk0ODhiMzZiZTI5YmQ5NzAzMzNjNmQxNDNlZjFkNDI3Mjc0ZmEyODQxN2M4MjMwNjc4ZmYzOTZmMSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlcGxhY2VPYnNpZGlhbkxpbmtzXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImRmYjFkYmUwMjZhYzBmNDAwZmM4YmIxNGNjY2UxZDk2MzRkZDg5ODhiNmYyNzZhNjJlYTA2NWM4ZWZhNGM4MTAiLCJzZWxlY3RlZCI6ImRmYjFkYmUwMjZhYzBmNDAwZmM4YmIxNGNjY2UxZDk2MzRkZDg5ODhiNmYyNzZhNjJlYTA2NWM4ZWZhNGM4MTAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXBsYWNlT2JzaWRpYW5MaW5rc1wiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlcGxhY2VPYnNpZGlhbkxpbmtzXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXBsYWNlT2JzaWRpYW5MaW5rc1wiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlcGxhY2VPYnNpZGlhbkxpbmtzXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc5MTc5YzFkMWY0NGVmMmJlMzczNGM4YWRlZDhiMDI2MWUyN2ZjNzAyOTgxMTI5MDk4MTQ1MTAwNTlmOWY4M2MiLCJzZWxlY3RlZCI6Ijc5MTc5YzFkMWY0NGVmMmJlMzczNGM4YWRlZDhiMDI2MWUyN2ZjNzAyOTgxMTI5MDk4MTQ1MTAwNTlmOWY4M2MiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXBsYWNlT2JzaWRpYW5MaW5rc1wiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlcGxhY2VPYnNpZGlhbkxpbmtzXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjU2ZjUzNjNkYzhiZTQyYWI5NDE4Y2FlMDcxNDQyZWI2N2MxMDQ5OTQxYzI0ZmMzM2MzNGFmYmIyMzVjOWFmMDMiLCJzZWxlY3RlZCI6IjU2ZjUzNjNkYzhiZTQyYWI5NDE4Y2FlMDcxNDQyZWI2N2MxMDQ5OTQxYzI0ZmMzM2MzNGFmYmIyMzVjOWFmMDMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXBsYWNlT2JzaWRpYW5MaW5rc1wiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlcGxhY2VPYnNpZGlhbkxpbmtzXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6ImUzNzJlYzQxY2U4NDI3MTEwOWZlZGU4NjEzODUzNmZiNmVmZWRmYWViM2VmMDQ4OThhYzFmMzA3YTQzNDU3NDgiLCJzZWxlY3RlZCI6ImUzNzJlYzQxY2U4NDI3MTEwOWZlZGU4NjEzODUzNmZiNmVmZWRmYWViM2VmMDQ4OThhYzFmMzA3YTQzNDU3NDgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXBsYWNlT2JzaWRpYW5MaW5rc1wiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlcGxhY2VPYnNpZGlhbkxpbmtzXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6ImYwNWRhNjIxMTkwZjg2ZWUzOWQ2NDZlZmNmMTExYjc3MDIxOTA2M2QzODY0YmYxMmE4NDJhNWRkNjQxMWI4MDIiLCJzZWxlY3RlZCI6ImYwNWRhNjIxMTkwZjg2ZWUzOWQ2NDZlZmNmMTExYjc3MDIxOTA2M2QzODY0YmYxMmE4NDJhNWRkNjQxMWI4MDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXBsYWNlT2JzaWRpYW5MaW5rc1wiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlcGxhY2VPYnNpZGlhbkxpbmtzXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJjMjlhMDI2YmUxYmE4MGY4OTQ5YzhhNTgyZGM2YjY2NTNiOWIzOWY1MzkzZDg4OGQ0MTQ0YTQ4Y2QwY2Y3MGU5Iiwic2VsZWN0ZWQiOiJjMjlhMDI2YmUxYmE4MGY4OTQ5YzhhNTgyZGM2YjY2NTNiOWIzOWY1MzkzZDg4OGQ0MTQ0YTQ4Y2QwY2Y3MGU5IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVwbGFjZU9ic2lkaWFuTGlua3NcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVwbGFjZU9ic2lkaWFuTGlua3NcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVwbGFjZU9ic2lkaWFuTGlua3NcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlcGxhY2VPYnNpZGlhbkxpbmtzXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVwbGFjZU9ic2lkaWFuTGlua3NcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI5N2ZhMjgyYTQ1OTQ2MDhmYjBjNDhlYzA3OTcyZjI1ZTY0ZTA5YzgxYmFlZmQ5YmUxMDEyNTljZjAwNDE3YzZmIiwic2VsZWN0ZWQiOiI5N2ZhMjgyYTQ1OTQ2MDhmYjBjNDhlYzA3OTcyZjI1ZTY0ZTA5YzgxYmFlZmQ5YmUxMDEyNTljZjAwNDE3YzZmIiwiY29uZmlybWVkIjp0cnVlfX0 -->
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
