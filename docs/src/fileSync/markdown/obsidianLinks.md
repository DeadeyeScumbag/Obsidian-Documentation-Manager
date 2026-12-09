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
## Props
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
<!-- id:example -->
### Usage example

```ts
obsidianAliases(markdown);
```
<!-- /id:example -->


# obsidianTargets
---
<!-- id:functionDescription -->
Finds heading and block targets outside Markdown examples and frontmatter.
<!-- /id:functionDescription -->
## Props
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
<!-- id:example -->
### Usage example

```ts
obsidianTargets(markdown);
```
<!-- /id:example -->


# matchingTargets
---
<!-- id:functionDescription -->
Matches an Obsidian anchor against heading or block targets.
<!-- /id:functionDescription -->
## Props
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
<!-- id:example -->
### Usage example

```ts
matchingTargets(anchor, targets);
```
<!-- /id:example -->


# obsidianLinks
---
<!-- id:functionDescription -->
Finds Markdown and wiki links containing anchors.
<!-- /id:functionDescription -->
## Props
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
<!-- id:example -->
### Usage example

```ts
obsidianLinks(markdown);
```
<!-- /id:example -->


# linkTargetsDocument
---
<!-- id:functionDescription -->
Determines whether a link resolves to a document or requires disambiguation.
<!-- /id:functionDescription -->
## Props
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
<!-- id:example -->
### Usage example

```ts
linkTargetsDocument(link, sourcePath, targetPath, vaultRoot, aliases);
```
<!-- /id:example -->


# replaceObsidianLinks
---
<!-- id:functionDescription -->
Replaces selected link anchors while preserving their surrounding Markdown.
<!-- /id:functionDescription -->
## Props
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
<!-- id:example -->
### Usage example

```ts
replaceObsidianLinks(markdown, replacements);
```
<!-- /id:example -->

## Bugs
---
<!-- id:bugs -->

<!-- /id:bugs -->
<!-- component-type:generic -->
<!-- odm:template-baseline:eyJ2ZXJzaW9uIjoxLCJjb21wb25lbnRUeXBlIjoiZ2VuZXJpYyIsInNlY3Rpb25zIjpbeyJwYXRoIjpbXSwiaGFzaCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJhbWJpZ3VvdXMiOmZhbHNlfSx7InBhdGgiOlt7ImxldmVsIjoyLCJ0aXRsZSI6IkJlaGF2aW9yIGNvbnRyYWN0Iiwib2NjdXJyZW5jZSI6MX1dLCJoYXNoIjoiZGFjNDgzODJjMGNhMjhlMWExNjVjZjU5MzE0MjdhZmYzMGZlYTIzODllNzIzNTJhMDJhNjNiNDFhZjA0NzIyMiIsImFtYmlndW91cyI6ZmFsc2V9LHsicGF0aCI6W3sibGV2ZWwiOjIsInRpdGxlIjoiRXhhbXBsZSIsIm9jY3VycmVuY2UiOjF9XSwiaGFzaCI6ImVmNDI5ODFmYjk2NDIzYjJmNWNjZGI5NzFkNzU5ZmU3NjI5NDYzYTk2NmNhYmUzYzM4Mzk2MGFmNDZlMTgzNjgiLCJhbWJpZ3VvdXMiOmZhbHNlfSx7InBhdGgiOlt7ImxldmVsIjoxLCJ0aXRsZSI6IlRvIERvIiwib2NjdXJyZW5jZSI6MX1dLCJoYXNoIjoiOTUwMDRlN2Q2ZDQwNzQ5MzAzYzNiNTFiZWRmYWQ0M2RiMzczNjVjODU2YmVkMDE2ZTIyYjZkOWE1YWY4NGExNyIsImFtYmlndW91cyI6ZmFsc2V9LHsicGF0aCI6W3sibGV2ZWwiOjEsInRpdGxlIjoiVG8gRG8iLCJvY2N1cnJlbmNlIjoxfSx7ImxldmVsIjoyLCJ0aXRsZSI6IjEuIFNjb3BlIGFuZCBBUEkiLCJvY2N1cnJlbmNlIjoxfV0sImhhc2giOiJhMTFjYTMwMTZkZGYyNDFiZDVlZDJiMWFlZjY2OGE2NTFhZmRhN2EwYjQ3MGZiYTFhMTE2YTYwYzgxYTRlMmYxIiwiYW1iaWd1b3VzIjpmYWxzZX0seyJwYXRoIjpbeyJsZXZlbCI6MSwidGl0bGUiOiJUbyBEbyIsIm9jY3VycmVuY2UiOjF9LHsibGV2ZWwiOjIsInRpdGxlIjoiMi4gQmVoYXZpb3IgYW5kIHJlbGlhYmlsaXR5Iiwib2NjdXJyZW5jZSI6MX1dLCJoYXNoIjoiZTdjNGI1NTA5MzVlZDM0NTRlYmQ5ZGM2OWMwODJlZWYwMjA0YjkyODU3ODE1Yjc4MWRkMDFjNmJiNWM1NTQ5MSIsImFtYmlndW91cyI6ZmFsc2V9LHsicGF0aCI6W3sibGV2ZWwiOjEsInRpdGxlIjoiVG8gRG8iLCJvY2N1cnJlbmNlIjoxfSx7ImxldmVsIjoyLCJ0aXRsZSI6IjMuIEludGVncmF0aW9uIGFuZCBwZXJmb3JtYW5jZSIsIm9jY3VycmVuY2UiOjF9XSwiaGFzaCI6ImQ1M2E5OWE3MGVhNTE3MDE0NWI4MTI0NGJkZjUxNTc5MzQxMGRhMDIwYjUyNDJlMGYzMTY2YmM2NWUzMWI5MTciLCJhbWJpZ3VvdXMiOmZhbHNlfSx7InBhdGgiOlt7ImxldmVsIjoxLCJ0aXRsZSI6IlRvIERvIiwib2NjdXJyZW5jZSI6MX0seyJsZXZlbCI6MiwidGl0bGUiOiI0LiBUZXN0aW5nIGFuZCBjb21wbGV0aW9uIiwib2NjdXJyZW5jZSI6MX1dLCJoYXNoIjoiNDg0YjQyZTFiNTkzYzYwMmNhNTAyODQyOGNjMGEyM2U1MGUyODY4ZDU3ZTcxMDdjYmE2YTdkNGNiMWZiZDYyMCIsImFtYmlndW91cyI6ZmFsc2V9LHsicGF0aCI6W3sibGV2ZWwiOjEsInRpdGxlIjoiVG8gRG8iLCJvY2N1cnJlbmNlIjoxfSx7ImxldmVsIjoyLCJ0aXRsZSI6IlJlbmRlcmluZyBhbmQgaW50ZXJhY3Rpb24iLCJvY2N1cnJlbmNlIjoxfV0sImhhc2giOiI5ZTM0MDI4ZmJhYjk2ZmIzNzJmNGJjMzBkMTE0MTk1ZDE5YTJkMzMzYWY1NzBlMzZlMDcyZjZmZGFlODY4MmU4IiwiYW1iaWd1b3VzIjpmYWxzZX0seyJwYXRoIjpbeyJsZXZlbCI6MSwidGl0bGUiOiJUbyBEbyIsIm9jY3VycmVuY2UiOjF9LHsibGV2ZWwiOjIsInRpdGxlIjoiUmV2aWV3IGFuZCBjb21wbGV0aW9uIiwib2NjdXJyZW5jZSI6MX1dLCJoYXNoIjoiZjNkODA4MWUxZDQ4OWI2ZGU1ZTM4N2Y3NzljZDUwMTFhMzE0OWNjNTFjYTIzYzBmYmZhYWZmNjBhMjkyMzIwZCIsImFtYmlndW91cyI6ZmFsc2V9XX0 -->

<!-- DOC-BODY -->
## Behavior contract

---

- **Purpose:** [Responsibility and intended callers]
- **Inputs and outputs:** [Accepted values, defaults, and return values]
- **Side effects:** [State changes, I/O, or none]
- **Failure behavior:** [Errors, recovery, and caller responsibilities]
- **Environment:** [Supported runtime and required setup]

## Example

---

[Add a representative usage example.]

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
