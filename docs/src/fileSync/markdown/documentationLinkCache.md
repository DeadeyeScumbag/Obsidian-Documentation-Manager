---
fileName: "[documentationLinkCache.ts](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/fileSync/markdown/documentationLinkCache.ts)"
componentType: generic
Status: alpha
Platforms: Both
lastReviewed: 2026-12-14
reviewedBy: ""
Author:
  - deadman
whereUsed:
  - "[documentationHealth](src/commands/documentationHealth.md)"
  - "[documentHealthAudit](src/commands/documentHealthAudit.md)"
  - "[projectHealthController](src/commands/projectHealthController.md)"
  - "[projectHealthReport](src/commands/projectHealthReport.md)"
  - "[projectHealthSnapshot](src/commands/projectHealthSnapshot.md)"
  - "[documentationPanel](src/views/documentationPanel.md)"
  - "[documentHealthCache](src/views/documentHealthCache.md)"
  - "[documentProperties](src/views/documentProperties.md)"
  - "[healthFindingEditor](src/views/healthFindingEditor.md)"
  - "[documentationLinkParsing](src/fileSync/markdown/documentationLinkParsing.md)"
  - "[functionSectionHealth](src/fileSync/markdown/functionSectionHealth.md)"
  - "[healthIssueRanges](src/fileSync/markdown/healthIssueRanges.md)"
  - "[healthIssueJsDoc](src/fileSync/tsParsing/healthIssueJsDoc.md)"
  - "[HealthSummary](src/views/components/display/HealthSummary.md)"
---
# populateSelectedLinks
---
<!-- id:functionDescription -->
Populates the selected links and aliases for a cached link file based on its content.
<!-- /id:functionDescription -->
<!-- odm:description-hash:3b473e25a2b731233c5bd0b028f9b340e80c63ee3f106af69b78e67f33722338 -->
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
<!-- id:propsTable.hash -->
<tr>
<!-- id:propsTable.hash.name -->
<td style="vertical-align: middle;"><code>hash</code></td>
<!-- /id:propsTable.hash.name -->
<!-- id:propsTable.hash.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.hash.type -->
<!-- id:propsTable.hash.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.hash.req -->
<!-- id:propsTable.hash.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.hash.default -->
<!-- id:propsTable.hash.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.hash.desciption -->
</tr>
<!-- /id:propsTable.hash -->
<!-- id:propsTable.aliases -->
<tr>
<!-- id:propsTable.aliases.name -->
<td style="vertical-align: middle;"><code>aliases</code></td>
<!-- /id:propsTable.aliases.name -->
<!-- id:propsTable.aliases.type -->
<td style="vertical-align: middle; text-align: center;"><code>Set<string></code></td>
<!-- /id:propsTable.aliases.type -->
<!-- id:propsTable.aliases.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.aliases.req -->
<!-- id:propsTable.aliases.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.aliases.default -->
<!-- id:propsTable.aliases.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.aliases.desciption -->
</tr>
<!-- /id:propsTable.aliases -->
<!-- id:propsTable.targets -->
<tr>
<!-- id:propsTable.targets.name -->
<td style="vertical-align: middle;"><code>targets</code></td>
<!-- /id:propsTable.targets.name -->
<!-- id:propsTable.targets.type -->
<td style="vertical-align: middle; text-align: center;"><code>ObsidianTarget[]</code></td>
<!-- /id:propsTable.targets.type -->
<!-- id:propsTable.targets.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.targets.req -->
<!-- id:propsTable.targets.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.targets.default -->
<!-- id:propsTable.targets.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.targets.desciption -->
</tr>
<!-- /id:propsTable.targets -->
<!-- id:propsTable.links -->
<tr>
<!-- id:propsTable.links.name -->
<td style="vertical-align: middle;"><code>links</code></td>
<!-- /id:propsTable.links.name -->
<!-- id:propsTable.links.type -->
<td style="vertical-align: middle; text-align: center;"><code>ParsedDocumentationLink[]</code></td>
<!-- /id:propsTable.links.type -->
<!-- id:propsTable.links.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.links.req -->
<!-- id:propsTable.links.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.links.default -->
<!-- id:propsTable.links.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.links.desciption -->
</tr>
<!-- /id:propsTable.links -->
<!-- id:propsTable.content -->
<tr>
<!-- id:propsTable.content.name -->
<td style="vertical-align: middle;"><code>content</code></td>
<!-- /id:propsTable.content.name -->
<!-- id:propsTable.content.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.content.type -->
<!-- id:propsTable.content.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.content.req -->
<!-- id:propsTable.content.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.content.default -->
<!-- id:propsTable.content.desciption -->
<td style="vertical-align: middle;">The content of the file used to extract links and aliases.</td>
<!-- /id:propsTable.content.desciption -->
</tr>
<!-- /id:propsTable.content -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: void
<!-- /id:returns -->
<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
populateSelectedLinks(file, content);
```
<!-- /id:example -->
<!-- odm:example-hash:bd19a299895d3eb7d9cc77902c36b8fd5ec416e80c15a338b5bdd3ace16204d0 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `obsidianAliases(content).map`, `obsidianAliases`, `parseDocLinks`, `findDestinationLine`, `content.split`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:884c8af609e6515d86af0bf102784c0d20dcb801925e09370ac846fad69fa089 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `./obsidianLinks`, `./documentationLinkParsing`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:3078b21101b0656d572bbcd10788cedb9d52c1d6d2c3a169ab63bad1ad75d8bc -->



---
<br>
<br>


# needsLinkContent
---
<!-- id:functionDescription -->
Determines if a cached link file needs its link content populated.
<!-- /id:functionDescription -->
<!-- odm:description-hash:22d12195eea44523f2c871ffcb70bb9d0dd6e105faf4147315c77a447620b263 -->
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
<!-- id:propsTable.hash -->
<tr>
<!-- id:propsTable.hash.name -->
<td style="vertical-align: middle;"><code>hash</code></td>
<!-- /id:propsTable.hash.name -->
<!-- id:propsTable.hash.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.hash.type -->
<!-- id:propsTable.hash.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.hash.req -->
<!-- id:propsTable.hash.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.hash.default -->
<!-- id:propsTable.hash.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.hash.desciption -->
</tr>
<!-- /id:propsTable.hash -->
<!-- id:propsTable.aliases -->
<tr>
<!-- id:propsTable.aliases.name -->
<td style="vertical-align: middle;"><code>aliases</code></td>
<!-- /id:propsTable.aliases.name -->
<!-- id:propsTable.aliases.type -->
<td style="vertical-align: middle; text-align: center;"><code>Set<string></code></td>
<!-- /id:propsTable.aliases.type -->
<!-- id:propsTable.aliases.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.aliases.req -->
<!-- id:propsTable.aliases.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.aliases.default -->
<!-- id:propsTable.aliases.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.aliases.desciption -->
</tr>
<!-- /id:propsTable.aliases -->
<!-- id:propsTable.targets -->
<tr>
<!-- id:propsTable.targets.name -->
<td style="vertical-align: middle;"><code>targets</code></td>
<!-- /id:propsTable.targets.name -->
<!-- id:propsTable.targets.type -->
<td style="vertical-align: middle; text-align: center;"><code>ObsidianTarget[]</code></td>
<!-- /id:propsTable.targets.type -->
<!-- id:propsTable.targets.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.targets.req -->
<!-- id:propsTable.targets.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.targets.default -->
<!-- id:propsTable.targets.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.targets.desciption -->
</tr>
<!-- /id:propsTable.targets -->
<!-- id:propsTable.links -->
<tr>
<!-- id:propsTable.links.name -->
<td style="vertical-align: middle;"><code>links</code></td>
<!-- /id:propsTable.links.name -->
<!-- id:propsTable.links.type -->
<td style="vertical-align: middle; text-align: center;"><code>ParsedDocumentationLink[]</code></td>
<!-- /id:propsTable.links.type -->
<!-- id:propsTable.links.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.links.req -->
<!-- id:propsTable.links.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.links.default -->
<!-- id:propsTable.links.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.links.desciption -->
</tr>
<!-- /id:propsTable.links -->
<!-- id:propsTable.selected -->
<tr>
<!-- id:propsTable.selected.name -->
<td style="vertical-align: middle;"><code>selected</code></td>
<!-- /id:propsTable.selected.name -->
<!-- id:propsTable.selected.type -->
<td style="vertical-align: middle; text-align: center;"><code>boolean</code></td>
<!-- /id:propsTable.selected.type -->
<!-- id:propsTable.selected.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.selected.req -->
<!-- id:propsTable.selected.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.selected.default -->
<!-- id:propsTable.selected.desciption -->
<td style="vertical-align: middle;">Whether the file is selected for detailed link parsing.</td>
<!-- /id:propsTable.selected.desciption -->
</tr>
<!-- /id:propsTable.selected -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: boolean
<!-- /id:returns -->
<!-- id:function-returnDetails -->
`true` if the link content needs to be populated, `false` otherwise.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:99dc753d9092cb796c56ffa1678c3fe4110d7a986f29e8576fd43c856466ce06 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
const result = needsLinkContent(file, selected);
// result: boolean
```
<!-- /id:example -->
<!-- odm:example-hash:4fba29844c8462c0afa9b76ef0aa0155dcdcdd80ea470bb0d494f5e76b85bce8 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `file.links.some`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:4a19980f243b2965c0397eb8b88537ef69e31a534f0652acada3152eac71f4d5 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `./obsidianLinks`, `./documentationLinkParsing`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:3078b21101b0656d572bbcd10788cedb9d52c1d6d2c3a169ab63bad1ad75d8bc -->



---
<br>
<br>


# populateLinkContent
---
<!-- id:functionDescription -->
Populates the link content for a cached link file based on its selection status.
<!-- /id:functionDescription -->
<!-- odm:description-hash:5149b98b242bf8db1f08169416248a206609898c25080b97090231507b20a2df -->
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
<!-- id:propsTable.hash -->
<tr>
<!-- id:propsTable.hash.name -->
<td style="vertical-align: middle;"><code>hash</code></td>
<!-- /id:propsTable.hash.name -->
<!-- id:propsTable.hash.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.hash.type -->
<!-- id:propsTable.hash.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.hash.req -->
<!-- id:propsTable.hash.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.hash.default -->
<!-- id:propsTable.hash.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.hash.desciption -->
</tr>
<!-- /id:propsTable.hash -->
<!-- id:propsTable.aliases -->
<tr>
<!-- id:propsTable.aliases.name -->
<td style="vertical-align: middle;"><code>aliases</code></td>
<!-- /id:propsTable.aliases.name -->
<!-- id:propsTable.aliases.type -->
<td style="vertical-align: middle; text-align: center;"><code>Set<string></code></td>
<!-- /id:propsTable.aliases.type -->
<!-- id:propsTable.aliases.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.aliases.req -->
<!-- id:propsTable.aliases.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.aliases.default -->
<!-- id:propsTable.aliases.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.aliases.desciption -->
</tr>
<!-- /id:propsTable.aliases -->
<!-- id:propsTable.targets -->
<tr>
<!-- id:propsTable.targets.name -->
<td style="vertical-align: middle;"><code>targets</code></td>
<!-- /id:propsTable.targets.name -->
<!-- id:propsTable.targets.type -->
<td style="vertical-align: middle; text-align: center;"><code>ObsidianTarget[]</code></td>
<!-- /id:propsTable.targets.type -->
<!-- id:propsTable.targets.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.targets.req -->
<!-- id:propsTable.targets.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.targets.default -->
<!-- id:propsTable.targets.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.targets.desciption -->
</tr>
<!-- /id:propsTable.targets -->
<!-- id:propsTable.links -->
<tr>
<!-- id:propsTable.links.name -->
<td style="vertical-align: middle;"><code>links</code></td>
<!-- /id:propsTable.links.name -->
<!-- id:propsTable.links.type -->
<td style="vertical-align: middle; text-align: center;"><code>ParsedDocumentationLink[]</code></td>
<!-- /id:propsTable.links.type -->
<!-- id:propsTable.links.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.links.req -->
<!-- id:propsTable.links.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.links.default -->
<!-- id:propsTable.links.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.links.desciption -->
</tr>
<!-- /id:propsTable.links -->
<!-- id:propsTable.content -->
<tr>
<!-- id:propsTable.content.name -->
<td style="vertical-align: middle;"><code>content</code></td>
<!-- /id:propsTable.content.name -->
<!-- id:propsTable.content.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.content.type -->
<!-- id:propsTable.content.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.content.req -->
<!-- id:propsTable.content.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.content.default -->
<!-- id:propsTable.content.desciption -->
<td style="vertical-align: middle;">The content of the file used to extract links and aliases.</td>
<!-- /id:propsTable.content.desciption -->
</tr>
<!-- /id:propsTable.content -->
<!-- id:propsTable.selected -->
<tr>
<!-- id:propsTable.selected.name -->
<td style="vertical-align: middle;"><code>selected</code></td>
<!-- /id:propsTable.selected.name -->
<!-- id:propsTable.selected.type -->
<td style="vertical-align: middle; text-align: center;"><code>boolean</code></td>
<!-- /id:propsTable.selected.type -->
<!-- id:propsTable.selected.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.selected.req -->
<!-- id:propsTable.selected.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.selected.default -->
<!-- id:propsTable.selected.desciption -->
<td style="vertical-align: middle;">Whether the file is selected for detailed link parsing.</td>
<!-- /id:propsTable.selected.desciption -->
</tr>
<!-- /id:propsTable.selected -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: void
<!-- /id:returns -->
<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
populateLinkContent(file, content, selected);
```
<!-- /id:example -->
<!-- odm:example-hash:bb401ef87c6fcdd4ba462dc8ae55ebc9e858c2ae536b4465bdf6f50d3f0084b1 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `populateSelectedLinks`, `obsidianAliases(content).map`, `obsidianAliases`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:7a86785273555731d4b9afb5c94788401bd317ca370083f4ebead66d0f1d7881 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `./obsidianLinks`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:8780815d705b580b5e41c3c3f044771c8234f34400e45fcc8c65bbca2ed7b540 -->



---
<br>
<br>


# DocLinkCache.clear
---
<!-- id:functionDescription -->
Clears all cached link information.
<!-- /id:functionDescription -->
<!-- odm:description-hash:f478943f1af362313c526aba47b52ba92507c9c8f742108012dce45c5f3bf784 -->

<!-- id:returns -->
### Returns: void
<!-- /id:returns -->
<!-- id:example -->
### Usage example

```ts
// Replace `instance` with an existing class instance.
instance.clear();
```
<!-- /id:example -->
<!-- odm:example-hash:637d9136a977b7c941af9097726c3eddd9d04a7d1163a39fb59c65ab1b26c859 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `this.files.clear`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:16aa249ea1dd6361adf6c265b1b7e39916ee0ac9e98d80d90b218644028d2ec0 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: none.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:4a3177f3196cc8eb875de3ff7cd14d9d8b962644078913026a4755173ded243e -->



---
<br>
<br>


# DocLinkCache.retain
---
<!-- id:functionDescription -->
Removes cached entries not present in the supplied paths.
<!-- /id:functionDescription -->
<!-- odm:description-hash:aef21a60704bfce349dc77cd67d0d3a9c6875f9974411ef7b127c15a7a006285 -->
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
<!-- id:propsTable.paths -->
<tr>
<!-- id:propsTable.paths.name -->
<td style="vertical-align: middle;"><code>paths</code></td>
<!-- /id:propsTable.paths.name -->
<!-- id:propsTable.paths.type -->
<td style="vertical-align: middle; text-align: center;"><code>Iterable<string></code></td>
<!-- /id:propsTable.paths.type -->
<!-- id:propsTable.paths.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.paths.req -->
<!-- id:propsTable.paths.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.paths.default -->
<!-- id:propsTable.paths.desciption -->
<td style="vertical-align: middle;">The file paths to retain.</td>
<!-- /id:propsTable.paths.desciption -->
</tr>
<!-- /id:propsTable.paths -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: void
<!-- /id:returns -->
<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
// Replace `instance` with an existing class instance.
instance.retain(paths);
```
<!-- /id:example -->
<!-- odm:example-hash:c9cc2867ea4d6afd133a98bd14c21581429497bf68f8fe769bf86997732dad4a -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `this.files.keys`, `current.has`, `this.files.delete`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:ecc42e4e5fe0c6d1963a968020aaa84bb64cffc413d909715ac3506f4d7de246 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: none.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:4a3177f3196cc8eb875de3ff7cd14d9d8b962644078913026a4755173ded243e -->



---
<br>
<br>


# DocLinkCache.get
---
<!-- id:functionDescription -->
Gets or replaces the cached entry for a file and its current content.
<!-- /id:functionDescription -->
<!-- odm:description-hash:60fdcc92e5d3934107001c4fe752235d878afee65b532322be1e26d59092207c -->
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
<!-- id:propsTable.filePath -->
<tr>
<!-- id:propsTable.filePath.name -->
<td style="vertical-align: middle;"><code>filePath</code></td>
<!-- /id:propsTable.filePath.name -->
<!-- id:propsTable.filePath.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.filePath.type -->
<!-- id:propsTable.filePath.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.filePath.req -->
<!-- id:propsTable.filePath.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.filePath.default -->
<!-- id:propsTable.filePath.desciption -->
<td style="vertical-align: middle;">The file path used as the cache key.</td>
<!-- /id:propsTable.filePath.desciption -->
</tr>
<!-- /id:propsTable.filePath -->
<!-- id:propsTable.content -->
<tr>
<!-- id:propsTable.content.name -->
<td style="vertical-align: middle;"><code>content</code></td>
<!-- /id:propsTable.content.name -->
<!-- id:propsTable.content.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.content.type -->
<!-- id:propsTable.content.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.content.req -->
<!-- id:propsTable.content.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.content.default -->
<!-- id:propsTable.content.desciption -->
<td style="vertical-align: middle;">The current Markdown content.</td>
<!-- /id:propsTable.content.desciption -->
</tr>
<!-- /id:propsTable.content -->
<!-- id:propsTable.contentHash -->
<tr>
<!-- id:propsTable.contentHash.name -->
<td style="vertical-align: middle;"><code>contentHash</code></td>
<!-- /id:propsTable.contentHash.name -->
<!-- id:propsTable.contentHash.type -->
<td style="vertical-align: middle; text-align: center;"><code>string | undefined</code></td>
<!-- /id:propsTable.contentHash.type -->
<!-- id:propsTable.contentHash.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.contentHash.req -->
<!-- id:propsTable.contentHash.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.contentHash.default -->
<!-- id:propsTable.contentHash.desciption -->
<td style="vertical-align: middle;">The optional hash of the content.</td>
<!-- /id:propsTable.contentHash.desciption -->
</tr>
<!-- /id:propsTable.contentHash -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: CachedLinkFile
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The cached or newly created entry.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:c2d839acd48ea0534e3b43f38864ead8051ba98f37db69b6080d5bf2d6492dfc -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
// Replace `instance` with an existing class instance.
const result = instance.get(filePath, content, contentHash);
// result: CachedLinkFile
```
<!-- /id:example -->
<!-- odm:example-hash:0481e195dec6486c3b82ecdbceee0df0d04b79fb03a4f51ac640868dc6cac918 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `hashContent`, `this.getByHash`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:df906ad23c4b5eee8d22d4d2d955c0ba37dc3ef40b7a1fb3204ecb50e00b7583 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `../../hashContent`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:289452fe8db7f1f1723df848827317f5d76d0d6e38796137651ab29982721799 -->



---
<br>
<br>


# DocLinkCache.hasLinks
---
<!-- id:functionDescription -->
Checks for local links, retaining parsed links for a subsequent audit.
<!-- /id:functionDescription -->
<!-- odm:description-hash:c755de9d32b4ffa33f29b056203bcadabda024fee57bd7d492dcf2b0227e7916 -->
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
<!-- id:propsTable.filePath -->
<tr>
<!-- id:propsTable.filePath.name -->
<td style="vertical-align: middle;"><code>filePath</code></td>
<!-- /id:propsTable.filePath.name -->
<!-- id:propsTable.filePath.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.filePath.type -->
<!-- id:propsTable.filePath.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.filePath.req -->
<!-- id:propsTable.filePath.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.filePath.default -->
<!-- id:propsTable.filePath.desciption -->
<td style="vertical-align: middle;">The Markdown file path.</td>
<!-- /id:propsTable.filePath.desciption -->
</tr>
<!-- /id:propsTable.filePath -->
<!-- id:propsTable.content -->
<tr>
<!-- id:propsTable.content.name -->
<td style="vertical-align: middle;"><code>content</code></td>
<!-- /id:propsTable.content.name -->
<!-- id:propsTable.content.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.content.type -->
<!-- id:propsTable.content.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.content.req -->
<!-- id:propsTable.content.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.content.default -->
<!-- id:propsTable.content.desciption -->
<td style="vertical-align: middle;">The current Markdown content.</td>
<!-- /id:propsTable.content.desciption -->
</tr>
<!-- /id:propsTable.content -->
<!-- id:propsTable.contentHash -->
<tr>
<!-- id:propsTable.contentHash.name -->
<td style="vertical-align: middle;"><code>contentHash</code></td>
<!-- /id:propsTable.contentHash.name -->
<!-- id:propsTable.contentHash.type -->
<td style="vertical-align: middle; text-align: center;"><code>string | undefined</code></td>
<!-- /id:propsTable.contentHash.type -->
<!-- id:propsTable.contentHash.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.contentHash.req -->
<!-- id:propsTable.contentHash.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.contentHash.default -->
<!-- id:propsTable.contentHash.desciption -->
<td style="vertical-align: middle;">The optional hash of the content.</td>
<!-- /id:propsTable.contentHash.desciption -->
</tr>
<!-- /id:propsTable.contentHash -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: boolean
<!-- /id:returns -->
<!-- id:function-returnDetails -->
Whether the document has local links.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:2bdde934ef68b6f513e74d377845a15889132a6fee64ea0be82de9118d4c159f -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
// Replace `instance` with an existing class instance.
const result = instance.hasLinks(filePath, content, contentHash);
// result: boolean
```
<!-- /id:example -->
<!-- odm:example-hash:4df5579d9bd7fdb30c6977b9ac68a0e1abf15ff89f16723a1b28e255b787ffac -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `hashContent`, `this.files.get`, `parseDocLinks`, `this.getByHash`, `this.files.delete`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:308f8036671b8d3c311153917c2a9735763493f7bd71a46469f32cd40c471d51 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `../../hashContent`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:289452fe8db7f1f1723df848827317f5d76d0d6e38796137651ab29982721799 -->



---
<br>
<br>


# DocLinkCache.getByHash
---
<!-- id:functionDescription -->
Gets or creates a cached entry by its content hash.
<!-- /id:functionDescription -->
<!-- odm:description-hash:47a86b3afefa152a059bc55df9357a78ae6fbf8aba6660eea9a99878ce489096 -->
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
<!-- id:propsTable.filePath -->
<tr>
<!-- id:propsTable.filePath.name -->
<td style="vertical-align: middle;"><code>filePath</code></td>
<!-- /id:propsTable.filePath.name -->
<!-- id:propsTable.filePath.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.filePath.type -->
<!-- id:propsTable.filePath.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.filePath.req -->
<!-- id:propsTable.filePath.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.filePath.default -->
<!-- id:propsTable.filePath.desciption -->
<td style="vertical-align: middle;">The file path used as the cache key.</td>
<!-- /id:propsTable.filePath.desciption -->
</tr>
<!-- /id:propsTable.filePath -->
<!-- id:propsTable.hash -->
<tr>
<!-- id:propsTable.hash.name -->
<td style="vertical-align: middle;"><code>hash</code></td>
<!-- /id:propsTable.hash.name -->
<!-- id:propsTable.hash.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.hash.type -->
<!-- id:propsTable.hash.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.hash.req -->
<!-- id:propsTable.hash.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.hash.default -->
<!-- id:propsTable.hash.desciption -->
<td style="vertical-align: middle;">The hash of the content.</td>
<!-- /id:propsTable.hash.desciption -->
</tr>
<!-- /id:propsTable.hash -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: CachedLinkFile
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The cached or newly created entry.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:c2d839acd48ea0534e3b43f38864ead8051ba98f37db69b6080d5bf2d6492dfc -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
// Replace `instance` with an existing class instance.
const result = instance.getByHash(filePath, hash);
// result: CachedLinkFile
```
<!-- /id:example -->
<!-- odm:example-hash:72f3a58e103fa4b986ca10109038a377386f9dce862a98a71a9838c90d0ff574 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `this.files.get`, `this.files.set`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:edb76a4a9f9ddce574b9ee58d85df5a22bda501aa897f15866d3678d6c9f1bf5 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `../../hashContent`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:289452fe8db7f1f1723df848827317f5d76d0d6e38796137651ab29982721799 -->



---
<br>
<br>


# DocLinkCache.forget
---
<!-- id:functionDescription -->
Forgets a cached entry if it matches the provided file.
<!-- /id:functionDescription -->
<!-- odm:description-hash:49f89378d1b70500dda72b6f7c3e9a3ecba7a5f36c394bd44b6cdeccec3ac467 -->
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
<!-- id:propsTable.filePath -->
<tr>
<!-- id:propsTable.filePath.name -->
<td style="vertical-align: middle;"><code>filePath</code></td>
<!-- /id:propsTable.filePath.name -->
<!-- id:propsTable.filePath.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.filePath.type -->
<!-- id:propsTable.filePath.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.filePath.req -->
<!-- id:propsTable.filePath.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.filePath.default -->
<!-- id:propsTable.filePath.desciption -->
<td style="vertical-align: middle;">The file path used as the cache key.</td>
<!-- /id:propsTable.filePath.desciption -->
</tr>
<!-- /id:propsTable.filePath -->
<!-- id:propsTable.hash -->
<tr>
<!-- id:propsTable.hash.name -->
<td style="vertical-align: middle;"><code>hash</code></td>
<!-- /id:propsTable.hash.name -->
<!-- id:propsTable.hash.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.hash.type -->
<!-- id:propsTable.hash.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.hash.req -->
<!-- id:propsTable.hash.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.hash.default -->
<!-- id:propsTable.hash.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.hash.desciption -->
</tr>
<!-- /id:propsTable.hash -->
<!-- id:propsTable.aliases -->
<tr>
<!-- id:propsTable.aliases.name -->
<td style="vertical-align: middle;"><code>aliases</code></td>
<!-- /id:propsTable.aliases.name -->
<!-- id:propsTable.aliases.type -->
<td style="vertical-align: middle; text-align: center;"><code>Set<string></code></td>
<!-- /id:propsTable.aliases.type -->
<!-- id:propsTable.aliases.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.aliases.req -->
<!-- id:propsTable.aliases.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.aliases.default -->
<!-- id:propsTable.aliases.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.aliases.desciption -->
</tr>
<!-- /id:propsTable.aliases -->
<!-- id:propsTable.targets -->
<tr>
<!-- id:propsTable.targets.name -->
<td style="vertical-align: middle;"><code>targets</code></td>
<!-- /id:propsTable.targets.name -->
<!-- id:propsTable.targets.type -->
<td style="vertical-align: middle; text-align: center;"><code>ObsidianTarget[]</code></td>
<!-- /id:propsTable.targets.type -->
<!-- id:propsTable.targets.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.targets.req -->
<!-- id:propsTable.targets.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.targets.default -->
<!-- id:propsTable.targets.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.targets.desciption -->
</tr>
<!-- /id:propsTable.targets -->
<!-- id:propsTable.links -->
<tr>
<!-- id:propsTable.links.name -->
<td style="vertical-align: middle;"><code>links</code></td>
<!-- /id:propsTable.links.name -->
<!-- id:propsTable.links.type -->
<td style="vertical-align: middle; text-align: center;"><code>ParsedDocumentationLink[]</code></td>
<!-- /id:propsTable.links.type -->
<!-- id:propsTable.links.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.links.req -->
<!-- id:propsTable.links.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.links.default -->
<!-- id:propsTable.links.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.links.desciption -->
</tr>
<!-- /id:propsTable.links -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: void
<!-- /id:returns -->
<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
// Replace `instance` with an existing class instance.
instance.forget(filePath, file);
```
<!-- /id:example -->
<!-- odm:example-hash:8946f97aadb7fae4807a5212ca0ef63080302da055a2cc50f669544f2940ef27 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `this.files.get`, `this.files.delete`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:442ebefaa4f3df6cdbeea655ac81182e794ca9f974ac9cceebabdecf0f5794eb -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `../../hashContent`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:289452fe8db7f1f1723df848827317f5d76d0d6e38796137651ab29982721799 -->



---
<br>
<br>

<!-- component-type:generic -->

<!-- odm:generated-baseline:eyJbXCJwb3B1bGF0ZVNlbGVjdGVkTGlua3NcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiI3N2VkMDY4ODkwYjQ5NzEzZWVhM2RiMDJkZDlhMmY1MGE2NWIzOGZmYTc3MzE2YThmYmYwOWRmMzg0MGMwMDY2Iiwic2VsZWN0ZWQiOiI3N2VkMDY4ODkwYjQ5NzEzZWVhM2RiMDJkZDlhMmY1MGE2NWIzOGZmYTc3MzE2YThmYmYwOWRmMzg0MGMwMDY2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicG9wdWxhdGVTZWxlY3RlZExpbmtzXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjNiNDczZTI1YTJiNzMxMjMzYzViZDBiMDI4ZjliMzQwZTgwYzYzZWUzZjEwNmFmNjliNzhlNjdmMzM3MjIzMzgiLCJzZWxlY3RlZCI6IjNiNDczZTI1YTJiNzMxMjMzYzViZDBiMDI4ZjliMzQwZTgwYzYzZWUzZjEwNmFmNjliNzhlNjdmMzM3MjIzMzgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwb3B1bGF0ZVNlbGVjdGVkTGlua3NcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwb3B1bGF0ZVNlbGVjdGVkTGlua3NcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInBvcHVsYXRlU2VsZWN0ZWRMaW5rc1wiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInBvcHVsYXRlU2VsZWN0ZWRMaW5rc1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiIyOGEyNjYzN2VhZmYxNWFkZmQ4NmFiYTZiYTJjYzMwZWFmMjA4NWQ0MDI2NTNlMTZjMGEyYmYwNzNlOGFiNzk5Iiwic2VsZWN0ZWQiOiIyOGEyNjYzN2VhZmYxNWFkZmQ4NmFiYTZiYTJjYzMwZWFmMjA4NWQ0MDI2NTNlMTZjMGEyYmYwNzNlOGFiNzk5IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicG9wdWxhdGVTZWxlY3RlZExpbmtzXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicG9wdWxhdGVTZWxlY3RlZExpbmtzXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjM2ODRkNDNlNTRhZTliNDEyZDFhMWFhNWIzODdmMWM1N2VmZjJjMDM2OGY4MmIyZDk2NzI5YWY2ZDJmN2YyMTEiLCJzZWxlY3RlZCI6IjM2ODRkNDNlNTRhZTliNDEyZDFhMWFhNWIzODdmMWM1N2VmZjJjMDM2OGY4MmIyZDk2NzI5YWY2ZDJmN2YyMTEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwb3B1bGF0ZVNlbGVjdGVkTGlua3NcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwb3B1bGF0ZVNlbGVjdGVkTGlua3NcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiYmQxOWEyOTk4OTVkM2ViN2Q5Y2M3NzkwMmMzNmI4ZmQ1ZWM0MTZlODBjMTVhMzM4YjViZGQzYWNlMTYyMDRkMCIsInNlbGVjdGVkIjoiYmQxOWEyOTk4OTVkM2ViN2Q5Y2M3NzkwMmMzNmI4ZmQ1ZWM0MTZlODBjMTVhMzM4YjViZGQzYWNlMTYyMDRkMCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInBvcHVsYXRlU2VsZWN0ZWRMaW5rc1wiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInBvcHVsYXRlU2VsZWN0ZWRMaW5rc1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiODg0YzhhZjYwOWU2NTE1ZDg2YWYwYmYxMDI3ODRjMGQyMGRjYjgwMTkyNWUwOTM3MGFjODQ2ZmFkNjlmYTA4OSIsInNlbGVjdGVkIjoiODg0YzhhZjYwOWU2NTE1ZDg2YWYwYmYxMDI3ODRjMGQyMGRjYjgwMTkyNWUwOTM3MGFjODQ2ZmFkNjlmYTA4OSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInBvcHVsYXRlU2VsZWN0ZWRMaW5rc1wiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwb3B1bGF0ZVNlbGVjdGVkTGlua3NcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicG9wdWxhdGVTZWxlY3RlZExpbmtzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwb3B1bGF0ZVNlbGVjdGVkTGlua3NcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjMwNzhiMjExMDFiMDY1NmQ1NzJiYmNkMTA3ODhjZWRiOWQ1MmMxZDZkMmMzYTE2OWFiNjNiYWQxYWQ3NWQ4YmMiLCJzZWxlY3RlZCI6IjMwNzhiMjExMDFiMDY1NmQ1NzJiYmNkMTA3ODhjZWRiOWQ1MmMxZDZkMmMzYTE2OWFiNjNiYWQxYWQ3NWQ4YmMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwb3B1bGF0ZVNlbGVjdGVkTGlua3NcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI2OTM2ZWQxNzhhNTc5NWI5NmE5OWFiYjJkNWFjMDM3Mjk3NjMwNTViMzAzOWE2NDZlOGU1M2JiYjNkOTlmMzIzIiwic2VsZWN0ZWQiOiI2OTM2ZWQxNzhhNTc5NWI5NmE5OWFiYjJkNWFjMDM3Mjk3NjMwNTViMzAzOWE2NDZlOGU1M2JiYjNkOTlmMzIzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibmVlZHNMaW5rQ29udGVudFwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjZlOWQ2NDJlNWMyZTc2M2M1N2FjZTAyMmUzMDJjZTc2NWFiZjlmMTU2ZmYxZGYxNjMwYzQ2YTEyM2UwZWMzOGYiLCJzZWxlY3RlZCI6IjZlOWQ2NDJlNWMyZTc2M2M1N2FjZTAyMmUzMDJjZTc2NWFiZjlmMTU2ZmYxZGYxNjMwYzQ2YTEyM2UwZWMzOGYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJuZWVkc0xpbmtDb250ZW50XCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjIyZDEyMTk1ZWVhNDQ1MjNmMmM4NzFmZmNiNzBiYjlkMGRkNmUxMDVmYWY0MTQ3MzE1Yzc3YTQ0NzYyMGIyNjMiLCJzZWxlY3RlZCI6IjIyZDEyMTk1ZWVhNDQ1MjNmMmM4NzFmZmNiNzBiYjlkMGRkNmUxMDVmYWY0MTQ3MzE1Yzc3YTQ0NzYyMGIyNjMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJuZWVkc0xpbmtDb250ZW50XCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wibmVlZHNMaW5rQ29udGVudFwiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wibmVlZHNMaW5rQ29udGVudFwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm5lZWRzTGlua0NvbnRlbnRcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiODAzNGY0ODU3MzAwYWU3Mjc0MGFmMDk3NWMwZjNlYWJmZDdiYWZmYzNlZThlYzUzMGEwYmYyYzVlNjc5OWNlMCIsInNlbGVjdGVkIjoiODAzNGY0ODU3MzAwYWU3Mjc0MGFmMDk3NWMwZjNlYWJmZDdiYWZmYzNlZThlYzUzMGEwYmYyYzVlNjc5OWNlMCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm5lZWRzTGlua0NvbnRlbnRcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJuZWVkc0xpbmtDb250ZW50XCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjgxYWIxZWExNzNjMGZiM2ZhODYxYjViYTIxN2M3OTZjMjI3MzM0MzYwMGJkNGFhY2EyYjg4MjUzM2RiN2EzNjgiLCJzZWxlY3RlZCI6IjgxYWIxZWExNzNjMGZiM2ZhODYxYjViYTIxN2M3OTZjMjI3MzM0MzYwMGJkNGFhY2EyYjg4MjUzM2RiN2EzNjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJuZWVkc0xpbmtDb250ZW50XCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibmVlZHNMaW5rQ29udGVudFwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI5OWRjNzUzZDkwOTJjYjc5NmM1NmZmYTE2NzhjM2ZlNDExMGQ3YTk4NmYyOWU4NTc2ZmQ0M2M4NTY0NjZjZTA2Iiwic2VsZWN0ZWQiOiI5OWRjNzUzZDkwOTJjYjc5NmM1NmZmYTE2NzhjM2ZlNDExMGQ3YTk4NmYyOWU4NTc2ZmQ0M2M4NTY0NjZjZTA2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wibmVlZHNMaW5rQ29udGVudFwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm5lZWRzTGlua0NvbnRlbnRcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiNGZiYTI5ODQ0Yzg0NjJjMGFmYTliNzZlZjBhYTAxNTVkY2RjZGQ4MGVhNDcwYmIwZDQ5NGY1ZTc2Yjg1YmNlOCIsInNlbGVjdGVkIjoiNGZiYTI5ODQ0Yzg0NjJjMGFmYTliNzZlZjBhYTAxNTVkY2RjZGQ4MGVhNDcwYmIwZDQ5NGY1ZTc2Yjg1YmNlOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm5lZWRzTGlua0NvbnRlbnRcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJuZWVkc0xpbmtDb250ZW50XCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiI0YTE5OTgwZjI0M2IyOTY1YzAzOTdlYjhiODg1MzdlZjY5ZTMxYTUzNGYwNjUyYWNhZGEzMTUyZWFjNzFmNGQ1Iiwic2VsZWN0ZWQiOiI0YTE5OTgwZjI0M2IyOTY1YzAzOTdlYjhiODg1MzdlZjY5ZTMxYTUzNGYwNjUyYWNhZGEzMTUyZWFjNzFmNGQ1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wibmVlZHNMaW5rQ29udGVudFwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJuZWVkc0xpbmtDb250ZW50XCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm5lZWRzTGlua0NvbnRlbnRcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm5lZWRzTGlua0NvbnRlbnRcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjMwNzhiMjExMDFiMDY1NmQ1NzJiYmNkMTA3ODhjZWRiOWQ1MmMxZDZkMmMzYTE2OWFiNjNiYWQxYWQ3NWQ4YmMiLCJzZWxlY3RlZCI6IjMwNzhiMjExMDFiMDY1NmQ1NzJiYmNkMTA3ODhjZWRiOWQ1MmMxZDZkMmMzYTE2OWFiNjNiYWQxYWQ3NWQ4YmMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJuZWVkc0xpbmtDb250ZW50XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNjkzNmVkMTc4YTU3OTViOTZhOTlhYmIyZDVhYzAzNzI5NzYzMDU1YjMwMzlhNjQ2ZThlNTNiYmIzZDk5ZjMyMyIsInNlbGVjdGVkIjoiNjkzNmVkMTc4YTU3OTViOTZhOTlhYmIyZDVhYzAzNzI5NzYzMDU1YjMwMzlhNjQ2ZThlNTNiYmIzZDk5ZjMyMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInBvcHVsYXRlTGlua0NvbnRlbnRcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiIwYWZiNmUxZGMyZTYzM2QwNzUzYjk5OTliMDcyMTIwNjdhODNlMTBiYmI4N2E1ZDNlM2ZmY2RhZGFjZDE2NWFjIiwic2VsZWN0ZWQiOiIwYWZiNmUxZGMyZTYzM2QwNzUzYjk5OTliMDcyMTIwNjdhODNlMTBiYmI4N2E1ZDNlM2ZmY2RhZGFjZDE2NWFjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicG9wdWxhdGVMaW5rQ29udGVudFwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiI1MTQ5Yjk4YjI0MmJmOGRiMWYwODE2OTQxNjI0OGEyMDY2MDk4OThjMjUwODBiOTcwOTAyMzE1MDdiMjBhMmRmIiwic2VsZWN0ZWQiOiI1MTQ5Yjk4YjI0MmJmOGRiMWYwODE2OTQxNjI0OGEyMDY2MDk4OThjMjUwODBiOTcwOTAyMzE1MDdiMjBhMmRmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicG9wdWxhdGVMaW5rQ29udGVudFwiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInBvcHVsYXRlTGlua0NvbnRlbnRcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInBvcHVsYXRlTGlua0NvbnRlbnRcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwb3B1bGF0ZUxpbmtDb250ZW50XCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6IjE5MDExZWUzMTdiYmUxNmNhZjJlNDgwOTVmMTE1OGNjZTk5Njc1MzZlZDQ4MDcyMWNiOGY1MDA5NWVjZTNmMzQiLCJzZWxlY3RlZCI6IjE5MDExZWUzMTdiYmUxNmNhZjJlNDgwOTVmMTE1OGNjZTk5Njc1MzZlZDQ4MDcyMWNiOGY1MDA5NWVjZTNmMzQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwb3B1bGF0ZUxpbmtDb250ZW50XCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicG9wdWxhdGVMaW5rQ29udGVudFwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIzNjg0ZDQzZTU0YWU5YjQxMmQxYTFhYTViMzg3ZjFjNTdlZmYyYzAzNjhmODJiMmQ5NjcyOWFmNmQyZjdmMjExIiwic2VsZWN0ZWQiOiIzNjg0ZDQzZTU0YWU5YjQxMmQxYTFhYTViMzg3ZjFjNTdlZmYyYzAzNjhmODJiMmQ5NjcyOWFmNmQyZjdmMjExIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicG9wdWxhdGVMaW5rQ29udGVudFwiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInBvcHVsYXRlTGlua0NvbnRlbnRcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiYmI0MDFlZjg3YzZmY2RkNGJhNDYyZGM4YWU1NWViYzllODU4YzJhZTUzNmI0NDY1YmRmNmY1MGQzZjAwODRiMSIsInNlbGVjdGVkIjoiYmI0MDFlZjg3YzZmY2RkNGJhNDYyZGM4YWU1NWViYzllODU4YzJhZTUzNmI0NDY1YmRmNmY1MGQzZjAwODRiMSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInBvcHVsYXRlTGlua0NvbnRlbnRcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwb3B1bGF0ZUxpbmtDb250ZW50XCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiI3YTg2Nzg1MjczNTU1NzMxZDRiOWFmYjVjOTQ3ODg0MDFiZDMxN2NhMzcwMDgzZjRlYmVhZDY2ZDBmMWQ3ODgxIiwic2VsZWN0ZWQiOiI3YTg2Nzg1MjczNTU1NzMxZDRiOWFmYjVjOTQ3ODg0MDFiZDMxN2NhMzcwMDgzZjRlYmVhZDY2ZDBmMWQ3ODgxIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicG9wdWxhdGVMaW5rQ29udGVudFwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwb3B1bGF0ZUxpbmtDb250ZW50XCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInBvcHVsYXRlTGlua0NvbnRlbnRcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInBvcHVsYXRlTGlua0NvbnRlbnRcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6Ijg3ODA4MTVkNzA1YjU4MGI1ZTQxYzNjM2YwNDQ3NzFjODIzNGYzNDQwMGU0NWZjYzhjNjViYmNhMmVkN2I1NDAiLCJzZWxlY3RlZCI6Ijg3ODA4MTVkNzA1YjU4MGI1ZTQxYzNjM2YwNDQ3NzFjODIzNGYzNDQwMGU0NWZjYzhjNjViYmNhMmVkN2I1NDAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwb3B1bGF0ZUxpbmtDb250ZW50XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNjkzNmVkMTc4YTU3OTViOTZhOTlhYmIyZDVhYzAzNzI5NzYzMDU1YjMwMzlhNjQ2ZThlNTNiYmIzZDk5ZjMyMyIsInNlbGVjdGVkIjoiNjkzNmVkMTc4YTU3OTViOTZhOTlhYmIyZDVhYzAzNzI5NzYzMDU1YjMwMzlhNjQ2ZThlNTNiYmIzZDk5ZjMyMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY0xpbmtDYWNoZS5jbGVhclwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6ImYzMTM0YjA2NmNlYzRkYzY5ZmJiMTg3ODRlNTY1MWRjM2UyN2ZhOTllZmZiYWM0NjdjMjAwOGExMGVjODFmZjIiLCJzZWxlY3RlZCI6ImYzMTM0YjA2NmNlYzRkYzY5ZmJiMTg3ODRlNTY1MWRjM2UyN2ZhOTllZmZiYWM0NjdjMjAwOGExMGVjODFmZjIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2NMaW5rQ2FjaGUuY2xlYXJcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZjQ3ODk0M2YxYWYzNjIzMTNjNTI2YWJhNDdiNTJiYTkyNTA3YzljOGY3NDIxMDgwMTJkY2U0NWM1ZjNiZjc4NCIsInNlbGVjdGVkIjoiZjQ3ODk0M2YxYWYzNjIzMTNjNTI2YWJhNDdiNTJiYTkyNTA3YzljOGY3NDIxMDgwMTJkY2U0NWM1ZjNiZjc4NCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY0xpbmtDYWNoZS5jbGVhclwiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY0xpbmtDYWNoZS5jbGVhclwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIzNjg0ZDQzZTU0YWU5YjQxMmQxYTFhYTViMzg3ZjFjNTdlZmYyYzAzNjhmODJiMmQ5NjcyOWFmNmQyZjdmMjExIiwic2VsZWN0ZWQiOiIzNjg0ZDQzZTU0YWU5YjQxMmQxYTFhYTViMzg3ZjFjNTdlZmYyYzAzNjhmODJiMmQ5NjcyOWFmNmQyZjdmMjExIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jTGlua0NhY2hlLmNsZWFyXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jTGlua0NhY2hlLmNsZWFyXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjYzN2Q5MTM2YTk3N2I3Yzk0MWFmOTA5NzcyNmMzZWRkZDlkMDRhN2QxMTYzYTM5ZmI1OWM2NWFiMWIyNmM4NTkiLCJzZWxlY3RlZCI6IjYzN2Q5MTM2YTk3N2I3Yzk0MWFmOTA5NzcyNmMzZWRkZDlkMDRhN2QxMTYzYTM5ZmI1OWM2NWFiMWIyNmM4NTkiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2NMaW5rQ2FjaGUuY2xlYXJcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2NMaW5rQ2FjaGUuY2xlYXJcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjE2YWEyNDllYTFkZDYzNjFhZGY2YzI2NWIxYjdlMzk5MTZlZTBhYzllOThkODBkOTBiMjE4NjQ0MDI4ZDJlYzAiLCJzZWxlY3RlZCI6IjE2YWEyNDllYTFkZDYzNjFhZGY2YzI2NWIxYjdlMzk5MTZlZTBhYzllOThkODBkOTBiMjE4NjQ0MDI4ZDJlYzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2NMaW5rQ2FjaGUuY2xlYXJcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jTGlua0NhY2hlLmNsZWFyXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY0xpbmtDYWNoZS5jbGVhclwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jTGlua0NhY2hlLmNsZWFyXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI0YTMxNzdmMzE5NmNjOGViODc1ZGUzZmY3Y2QxNGQ5ZDhiOTYyNjQ0MDc4OTEzMDI2YTQ3NTUxNzNkZWQyNDNlIiwic2VsZWN0ZWQiOiI0YTMxNzdmMzE5NmNjOGViODc1ZGUzZmY3Y2QxNGQ5ZDhiOTYyNjQ0MDc4OTEzMDI2YTQ3NTUxNzNkZWQyNDNlIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jTGlua0NhY2hlLmNsZWFyXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNjkzNmVkMTc4YTU3OTViOTZhOTlhYmIyZDVhYzAzNzI5NzYzMDU1YjMwMzlhNjQ2ZThlNTNiYmIzZDk5ZjMyMyIsInNlbGVjdGVkIjoiNjkzNmVkMTc4YTU3OTViOTZhOTlhYmIyZDVhYzAzNzI5NzYzMDU1YjMwMzlhNjQ2ZThlNTNiYmIzZDk5ZjMyMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY0xpbmtDYWNoZS5yZXRhaW5cIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiJhMGY0M2ExOWJiNWJhM2I4NzE3ZWIxMjE0MmJlODI4N2U5NjVlMjBiMTdhMDMxMjdjZWUyMTAyN2U5MzI3MmZmIiwic2VsZWN0ZWQiOiJhMGY0M2ExOWJiNWJhM2I4NzE3ZWIxMjE0MmJlODI4N2U5NjVlMjBiMTdhMDMxMjdjZWUyMTAyN2U5MzI3MmZmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jTGlua0NhY2hlLnJldGFpblwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJhZWYyMWE2MDcwNGJmY2UzNDlkYzc3Y2Q2N2QwZDNhOWM2ODc1Zjk5NzQ0MTFlZjdiMTI3YzE1YTdhMDA2Mjg1Iiwic2VsZWN0ZWQiOiJhZWYyMWE2MDcwNGJmY2UzNDlkYzc3Y2Q2N2QwZDNhOWM2ODc1Zjk5NzQ0MTFlZjdiMTI3YzE1YTdhMDA2Mjg1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jTGlua0NhY2hlLnJldGFpblwiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY0xpbmtDYWNoZS5yZXRhaW5cIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY0xpbmtDYWNoZS5yZXRhaW5cIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2NMaW5rQ2FjaGUucmV0YWluXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6ImUwY2I2MDhhOTdkMGY2YTk0NGQ1Yjk4ZjU1ZWQ4NWFiY2Q5ZWQ4NDM5MjBlZTdmMDNlYjU3NmEzZGY5ZjVkNTEiLCJzZWxlY3RlZCI6ImUwY2I2MDhhOTdkMGY2YTk0NGQ1Yjk4ZjU1ZWQ4NWFiY2Q5ZWQ4NDM5MjBlZTdmMDNlYjU3NmEzZGY5ZjVkNTEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2NMaW5rQ2FjaGUucmV0YWluXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jTGlua0NhY2hlLnJldGFpblwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIzNjg0ZDQzZTU0YWU5YjQxMmQxYTFhYTViMzg3ZjFjNTdlZmYyYzAzNjhmODJiMmQ5NjcyOWFmNmQyZjdmMjExIiwic2VsZWN0ZWQiOiIzNjg0ZDQzZTU0YWU5YjQxMmQxYTFhYTViMzg3ZjFjNTdlZmYyYzAzNjhmODJiMmQ5NjcyOWFmNmQyZjdmMjExIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jTGlua0NhY2hlLnJldGFpblwiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY0xpbmtDYWNoZS5yZXRhaW5cIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiYzljYzI4NjdlYTRkNmFmZDEzM2E5OGJkMTRjMjE1ODE0Mjk0OTdiZjY4ZjhmZTc2OWJmODY5OTc3MzJkYWQ0YSIsInNlbGVjdGVkIjoiYzljYzI4NjdlYTRkNmFmZDEzM2E5OGJkMTRjMjE1ODE0Mjk0OTdiZjY4ZjhmZTc2OWJmODY5OTc3MzJkYWQ0YSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY0xpbmtDYWNoZS5yZXRhaW5cIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2NMaW5rQ2FjaGUucmV0YWluXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJlY2M0MmU0ZTVmZTBjNmQxOTYzYTk2ODAyMGFhYTg0YmI2NGNmZmM0MTNkOTA5NzE1YWMzNTA2ZjRkN2RlMjQ2Iiwic2VsZWN0ZWQiOiJlY2M0MmU0ZTVmZTBjNmQxOTYzYTk2ODAyMGFhYTg0YmI2NGNmZmM0MTNkOTA5NzE1YWMzNTA2ZjRkN2RlMjQ2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jTGlua0NhY2hlLnJldGFpblwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2NMaW5rQ2FjaGUucmV0YWluXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY0xpbmtDYWNoZS5yZXRhaW5cIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY0xpbmtDYWNoZS5yZXRhaW5cIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjRhMzE3N2YzMTk2Y2M4ZWI4NzVkZTNmZjdjZDE0ZDlkOGI5NjI2NDQwNzg5MTMwMjZhNDc1NTE3M2RlZDI0M2UiLCJzZWxlY3RlZCI6IjRhMzE3N2YzMTk2Y2M4ZWI4NzVkZTNmZjdjZDE0ZDlkOGI5NjI2NDQwNzg5MTMwMjZhNDc1NTE3M2RlZDI0M2UiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2NMaW5rQ2FjaGUucmV0YWluXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNjkzNmVkMTc4YTU3OTViOTZhOTlhYmIyZDVhYzAzNzI5NzYzMDU1YjMwMzlhNjQ2ZThlNTNiYmIzZDk5ZjMyMyIsInNlbGVjdGVkIjoiNjkzNmVkMTc4YTU3OTViOTZhOTlhYmIyZDVhYzAzNzI5NzYzMDU1YjMwMzlhNjQ2ZThlNTNiYmIzZDk5ZjMyMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY0xpbmtDYWNoZS5nZXRcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiI3MTU5ZWVkZDk5OWI2ZTlkYzE3NzYyNGQ4ZDc0NWFmNDg3MjRkZmFmNWNhODA0MjViYTI3ZDkyOTkwN2JiZWY5Iiwic2VsZWN0ZWQiOiI3MTU5ZWVkZDk5OWI2ZTlkYzE3NzYyNGQ4ZDc0NWFmNDg3MjRkZmFmNWNhODA0MjViYTI3ZDkyOTkwN2JiZWY5IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jTGlua0NhY2hlLmdldFwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiI2MGZkY2M5MmU1ZDM5MzQxMDcwMDFjNGZlNzUyMjM1ZDg3OGFmZWU2NWI1MzIzMjJiZTFlMjZkNTkwOTIyMDdjIiwic2VsZWN0ZWQiOiI2MGZkY2M5MmU1ZDM5MzQxMDcwMDFjNGZlNzUyMjM1ZDg3OGFmZWU2NWI1MzIzMjJiZTFlMjZkNTkwOTIyMDdjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jTGlua0NhY2hlLmdldFwiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY0xpbmtDYWNoZS5nZXRcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY0xpbmtDYWNoZS5nZXRcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2NMaW5rQ2FjaGUuZ2V0XCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6ImFlMDMxYzMxNmI1Y2FjMTQ2NjFmNWJlYWFjNjU2YjdjNzc2YzVmMDA2NmNmZTZiNmFjZjZhNzg4MTA5ZTc4ZWUiLCJzZWxlY3RlZCI6ImFlMDMxYzMxNmI1Y2FjMTQ2NjFmNWJlYWFjNjU2YjdjNzc2YzVmMDA2NmNmZTZiNmFjZjZhNzg4MTA5ZTc4ZWUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2NMaW5rQ2FjaGUuZ2V0XCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jTGlua0NhY2hlLmdldFwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiJmMjU4YjcwY2JmNDIwMjdkOWQ4NjczMDc1NWFkNDBlZGI1MGYzNzg5NWM4YTc3MTJjZDMwYmVkNGQyYjAyMWRiIiwic2VsZWN0ZWQiOiJmMjU4YjcwY2JmNDIwMjdkOWQ4NjczMDc1NWFkNDBlZGI1MGYzNzg5NWM4YTc3MTJjZDMwYmVkNGQyYjAyMWRiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jTGlua0NhY2hlLmdldFwiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY0xpbmtDYWNoZS5nZXRcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiYzJkODM5YWNkNDhlYTA1MzRlM2I0M2YzODg2NGVhZDgwNTFiYTk4ZjM3ZGI2OWI2MDgwZDViZjJkNjQ5MmRmYyIsInNlbGVjdGVkIjoiYzJkODM5YWNkNDhlYTA1MzRlM2I0M2YzODg2NGVhZDgwNTFiYTk4ZjM3ZGI2OWI2MDgwZDViZjJkNjQ5MmRmYyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY0xpbmtDYWNoZS5nZXRcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2NMaW5rQ2FjaGUuZ2V0XCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjA0ODFlMTk1ZGVjNjQ4NmMzYjgyZWNkYmNlZWUwZGYwZDA0Yjc5ZmIwM2E0ZjUxYWM2NDA4NjhkYzZjYWM5MTgiLCJzZWxlY3RlZCI6IjA0ODFlMTk1ZGVjNjQ4NmMzYjgyZWNkYmNlZWUwZGYwZDA0Yjc5ZmIwM2E0ZjUxYWM2NDA4NjhkYzZjYWM5MTgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2NMaW5rQ2FjaGUuZ2V0XCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jTGlua0NhY2hlLmdldFwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiZGY5MDZhZDIzYzRiNWVlZThkMjJkNGQyZDk1NWMwYmEzN2RjM2VmNDBiN2ExZmIzMjA0ZWNiNTBlMDBiNzU4MyIsInNlbGVjdGVkIjoiZGY5MDZhZDIzYzRiNWVlZThkMjJkNGQyZDk1NWMwYmEzN2RjM2VmNDBiN2ExZmIzMjA0ZWNiNTBlMDBiNzU4MyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY0xpbmtDYWNoZS5nZXRcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jTGlua0NhY2hlLmdldFwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2NMaW5rQ2FjaGUuZ2V0XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2NMaW5rQ2FjaGUuZ2V0XCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIyODk0NTJmZThkYjdmMWYxNzIzZGY4NDg4MjczMTdmNWQ3NmQwZDZlMzg3OTYxMzc2NTFhYjI5OTgyNzIxNzk5Iiwic2VsZWN0ZWQiOiIyODk0NTJmZThkYjdmMWYxNzIzZGY4NDg4MjczMTdmNWQ3NmQwZDZlMzg3OTYxMzc2NTFhYjI5OTgyNzIxNzk5IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jTGlua0NhY2hlLmdldFwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJzZWxlY3RlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2NMaW5rQ2FjaGUuaGFzTGlua3NcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiI3NmEwOTA1MGEzYmZmNWY5NzEwMTY2ZmZhZmQxYTAzMTJlZTRhZmYzMDVhYzhiMzQ2MWMwZTEyM2EyNDUwMTZiIiwic2VsZWN0ZWQiOiI3NmEwOTA1MGEzYmZmNWY5NzEwMTY2ZmZhZmQxYTAzMTJlZTRhZmYzMDVhYzhiMzQ2MWMwZTEyM2EyNDUwMTZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jTGlua0NhY2hlLmhhc0xpbmtzXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImM3NTVkZTlkMzJiNGZmYTMzZjI5YjA1NjIwM2JjYWRhYmRhMDI0ZmVlNTdiZDdkNDkyZGNmMmIwMjI3ZTc5MTYiLCJzZWxlY3RlZCI6ImM3NTVkZTlkMzJiNGZmYTMzZjI5YjA1NjIwM2JjYWRhYmRhMDI0ZmVlNTdiZDdkNDkyZGNmMmIwMjI3ZTc5MTYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2NMaW5rQ2FjaGUuaGFzTGlua3NcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2NMaW5rQ2FjaGUuaGFzTGlua3NcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY0xpbmtDYWNoZS5oYXNMaW5rc1wiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY0xpbmtDYWNoZS5oYXNMaW5rc1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI0NmYyMTMyYTkxNWVlNzZhNTUyZWIzMTExNTlmMTZmMjU2YTNlZjM3OTgyYmExMGQ1ZGJiZTAwNDZmZGUwMzIzIiwic2VsZWN0ZWQiOiI0NmYyMTMyYTkxNWVlNzZhNTUyZWIzMTExNTlmMTZmMjU2YTNlZjM3OTgyYmExMGQ1ZGJiZTAwNDZmZGUwMzIzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jTGlua0NhY2hlLmhhc0xpbmtzXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jTGlua0NhY2hlLmhhc0xpbmtzXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjgxYWIxZWExNzNjMGZiM2ZhODYxYjViYTIxN2M3OTZjMjI3MzM0MzYwMGJkNGFhY2EyYjg4MjUzM2RiN2EzNjgiLCJzZWxlY3RlZCI6IjgxYWIxZWExNzNjMGZiM2ZhODYxYjViYTIxN2M3OTZjMjI3MzM0MzYwMGJkNGFhY2EyYjg4MjUzM2RiN2EzNjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2NMaW5rQ2FjaGUuaGFzTGlua3NcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2NMaW5rQ2FjaGUuaGFzTGlua3NcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiMmJkZGU5MzRlZjY4YjZmNTEzZTc0ZDM3Nzg0NWExNTg4OTEzMmE2ZmVlNjRlYTBiZTgyZGU5MTE4ZDRjMTU5ZiIsInNlbGVjdGVkIjoiMmJkZGU5MzRlZjY4YjZmNTEzZTc0ZDM3Nzg0NWExNTg4OTEzMmE2ZmVlNjRlYTBiZTgyZGU5MTE4ZDRjMTU5ZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY0xpbmtDYWNoZS5oYXNMaW5rc1wiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY0xpbmtDYWNoZS5oYXNMaW5rc1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiI0ZGY1NTc5ZDliZDdmZGIzMGM2OTc3YjlhYzY4YTBlMWFiZjE1ZmY4OWYxNjcyM2ExYjI4ZTI1NWI3ODdmZmFjIiwic2VsZWN0ZWQiOiI0ZGY1NTc5ZDliZDdmZGIzMGM2OTc3YjlhYzY4YTBlMWFiZjE1ZmY4OWYxNjcyM2ExYjI4ZTI1NWI3ODdmZmFjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jTGlua0NhY2hlLmhhc0xpbmtzXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jTGlua0NhY2hlLmhhc0xpbmtzXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIzMDhmODAzNjY3MWI4ZDNjMzExMTUzOTE3YzJhOTczNTc2MzQ5M2Y3YmQ3MWE0NjQ2OWYzMmNkNDBjNDcxZDUxIiwic2VsZWN0ZWQiOiIzMDhmODAzNjY3MWI4ZDNjMzExMTUzOTE3YzJhOTczNTc2MzQ5M2Y3YmQ3MWE0NjQ2OWYzMmNkNDBjNDcxZDUxIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jTGlua0NhY2hlLmhhc0xpbmtzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY0xpbmtDYWNoZS5oYXNMaW5rc1wiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2NMaW5rQ2FjaGUuaGFzTGlua3NcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY0xpbmtDYWNoZS5oYXNMaW5rc1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjg5NDUyZmU4ZGI3ZjFmMTcyM2RmODQ4ODI3MzE3ZjVkNzZkMGQ2ZTM4Nzk2MTM3NjUxYWIyOTk4MjcyMTc5OSIsInNlbGVjdGVkIjoiMjg5NDUyZmU4ZGI3ZjFmMTcyM2RmODQ4ODI3MzE3ZjVkNzZkMGQ2ZTM4Nzk2MTM3NjUxYWIyOTk4MjcyMTc5OSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY0xpbmtDYWNoZS5oYXNMaW5rc1wiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJzZWxlY3RlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2NMaW5rQ2FjaGUuZ2V0QnlIYXNoXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiOGJjOGNjNzBhMDE5Y2M4OTUyY2E5ZmMxZGMwNTk5MzYzNjUyNTViYTJmOTk4ZWNhMGQwNzRkMzQxNzdiMDBmNiIsInNlbGVjdGVkIjoiOGJjOGNjNzBhMDE5Y2M4OTUyY2E5ZmMxZGMwNTk5MzYzNjUyNTViYTJmOTk4ZWNhMGQwNzRkMzQxNzdiMDBmNiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY0xpbmtDYWNoZS5nZXRCeUhhc2hcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiNDdhODZiM2FmZWZhMTUyYTA1OWJjNTVkZjkzNTdhNzhhZTZmYmY4YWJhNjY2MGVlYTlhOTk4NzhjZTQ4OTA5NiIsInNlbGVjdGVkIjoiNDdhODZiM2FmZWZhMTUyYTA1OWJjNTVkZjkzNTdhNzhhZTZmYmY4YWJhNjY2MGVlYTlhOTk4NzhjZTQ4OTA5NiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY0xpbmtDYWNoZS5nZXRCeUhhc2hcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2NMaW5rQ2FjaGUuZ2V0QnlIYXNoXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2NMaW5rQ2FjaGUuZ2V0QnlIYXNoXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jTGlua0NhY2hlLmdldEJ5SGFzaFwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiJhMWU0Yjc4M2Y4ODcwZWZjMTU4ZWI1MTVjNDU1YjhlOTgyZDY0YmExMjU2NmNjMWFiZmIyYWNiZGJkNmUzNGY3Iiwic2VsZWN0ZWQiOiJhMWU0Yjc4M2Y4ODcwZWZjMTU4ZWI1MTVjNDU1YjhlOTgyZDY0YmExMjU2NmNjMWFiZmIyYWNiZGJkNmUzNGY3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jTGlua0NhY2hlLmdldEJ5SGFzaFwiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY0xpbmtDYWNoZS5nZXRCeUhhc2hcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiZjI1OGI3MGNiZjQyMDI3ZDlkODY3MzA3NTVhZDQwZWRiNTBmMzc4OTVjOGE3NzEyY2QzMGJlZDRkMmIwMjFkYiIsInNlbGVjdGVkIjoiZjI1OGI3MGNiZjQyMDI3ZDlkODY3MzA3NTVhZDQwZWRiNTBmMzc4OTVjOGE3NzEyY2QzMGJlZDRkMmIwMjFkYiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY0xpbmtDYWNoZS5nZXRCeUhhc2hcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2NMaW5rQ2FjaGUuZ2V0QnlIYXNoXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6ImMyZDgzOWFjZDQ4ZWEwNTM0ZTNiNDNmMzg4NjRlYWQ4MDUxYmE5OGYzN2RiNjliNjA4MGQ1YmYyZDY0OTJkZmMiLCJzZWxlY3RlZCI6ImMyZDgzOWFjZDQ4ZWEwNTM0ZTNiNDNmMzg4NjRlYWQ4MDUxYmE5OGYzN2RiNjliNjA4MGQ1YmYyZDY0OTJkZmMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2NMaW5rQ2FjaGUuZ2V0QnlIYXNoXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jTGlua0NhY2hlLmdldEJ5SGFzaFwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3MmYzYTU4ZTEwM2ZhNGI5ODZjYTEwMTA5MDM4YTM3NzM4NmY5ZGNlODYyYTk4YTcxYTk4MzhjOTBkMGZmNTc0Iiwic2VsZWN0ZWQiOiI3MmYzYTU4ZTEwM2ZhNGI5ODZjYTEwMTA5MDM4YTM3NzM4NmY5ZGNlODYyYTk4YTcxYTk4MzhjOTBkMGZmNTc0IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jTGlua0NhY2hlLmdldEJ5SGFzaFwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY0xpbmtDYWNoZS5nZXRCeUhhc2hcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6ImVkYjc2YTRhOWY5ZGRjZTU3NGI5ZWU1OGQ4NWRmNWEyMmJkYTUwMWFhODk3ZjE1ODY2ZDM2NzhkNmM5ZjFiZjUiLCJzZWxlY3RlZCI6ImVkYjc2YTRhOWY5ZGRjZTU3NGI5ZWU1OGQ4NWRmNWEyMmJkYTUwMWFhODk3ZjE1ODY2ZDM2NzhkNmM5ZjFiZjUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2NMaW5rQ2FjaGUuZ2V0QnlIYXNoXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY0xpbmtDYWNoZS5nZXRCeUhhc2hcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jTGlua0NhY2hlLmdldEJ5SGFzaFwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jTGlua0NhY2hlLmdldEJ5SGFzaFwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjg5NDUyZmU4ZGI3ZjFmMTcyM2RmODQ4ODI3MzE3ZjVkNzZkMGQ2ZTM4Nzk2MTM3NjUxYWIyOTk4MjcyMTc5OSIsInNlbGVjdGVkIjoiMjg5NDUyZmU4ZGI3ZjFmMTcyM2RmODQ4ODI3MzE3ZjVkNzZkMGQ2ZTM4Nzk2MTM3NjUxYWIyOTk4MjcyMTc5OSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY0xpbmtDYWNoZS5nZXRCeUhhc2hcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI2OTM2ZWQxNzhhNTc5NWI5NmE5OWFiYjJkNWFjMDM3Mjk3NjMwNTViMzAzOWE2NDZlOGU1M2JiYjNkOTlmMzIzIiwic2VsZWN0ZWQiOiI2OTM2ZWQxNzhhNTc5NWI5NmE5OWFiYjJkNWFjMDM3Mjk3NjMwNTViMzAzOWE2NDZlOGU1M2JiYjNkOTlmMzIzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jTGlua0NhY2hlLmZvcmdldFwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjYyOWM2MTNmNWM2M2M1ZDdjYjllMzkyYjIyZTNjNDhhZjY5YWI3YzZiM2IzNzNhMGI3Y2NlZWZlMTJmMTQ1YzgiLCJzZWxlY3RlZCI6IjYyOWM2MTNmNWM2M2M1ZDdjYjllMzkyYjIyZTNjNDhhZjY5YWI3YzZiM2IzNzNhMGI3Y2NlZWZlMTJmMTQ1YzgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2NMaW5rQ2FjaGUuZm9yZ2V0XCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjQ5Zjg5Mzc4ZDFiNzA1MDBkZGE3MmI2ZjdjM2U5YTNlY2JhN2E1ZjM2YzM5NGJkNDRiNmNkZWNjZWMzYWM0NjciLCJzZWxlY3RlZCI6IjQ5Zjg5Mzc4ZDFiNzA1MDBkZGE3MmI2ZjdjM2U5YTNlY2JhN2E1ZjM2YzM5NGJkNDRiNmNkZWNjZWMzYWM0NjciLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2NMaW5rQ2FjaGUuZm9yZ2V0XCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jTGlua0NhY2hlLmZvcmdldFwiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jTGlua0NhY2hlLmZvcmdldFwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY0xpbmtDYWNoZS5mb3JnZXRcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiYjM0YzFhNTNiYTA5Y2IyZDY1MmZmMTA4MmNmYWUxYzg5MWM2NWE3ZmY0NjkzMzdkNDU1NGQ5NzM4NGZkNTM1ZiIsInNlbGVjdGVkIjoiYjM0YzFhNTNiYTA5Y2IyZDY1MmZmMTA4MmNmYWUxYzg5MWM2NWE3ZmY0NjkzMzdkNDU1NGQ5NzM4NGZkNTM1ZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY0xpbmtDYWNoZS5mb3JnZXRcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2NMaW5rQ2FjaGUuZm9yZ2V0XCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjM2ODRkNDNlNTRhZTliNDEyZDFhMWFhNWIzODdmMWM1N2VmZjJjMDM2OGY4MmIyZDk2NzI5YWY2ZDJmN2YyMTEiLCJzZWxlY3RlZCI6IjM2ODRkNDNlNTRhZTliNDEyZDFhMWFhNWIzODdmMWM1N2VmZjJjMDM2OGY4MmIyZDk2NzI5YWY2ZDJmN2YyMTEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2NMaW5rQ2FjaGUuZm9yZ2V0XCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jTGlua0NhY2hlLmZvcmdldFwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiI4OTQ2Zjk3YWFkYjdmYWU0ODA3YTUyMTJjYTBlZjYzMDgwMzAyZGEwNTVhMmNjNTBmNjY5NTQ0ZjI5NDBlZjI3Iiwic2VsZWN0ZWQiOiI4OTQ2Zjk3YWFkYjdmYWU0ODA3YTUyMTJjYTBlZjYzMDgwMzAyZGEwNTVhMmNjNTBmNjY5NTQ0ZjI5NDBlZjI3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jTGlua0NhY2hlLmZvcmdldFwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY0xpbmtDYWNoZS5mb3JnZXRcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjQ0MmViZWZhYTRmM2RmNmNkYmVlYTY1NWFjODExODJlNzk0Y2E5Zjk3NGFjOWNjZWViYWJkZWNmMGY1Nzk0ZWIiLCJzZWxlY3RlZCI6IjQ0MmViZWZhYTRmM2RmNmNkYmVlYTY1NWFjODExODJlNzk0Y2E5Zjk3NGFjOWNjZWViYWJkZWNmMGY1Nzk0ZWIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2NMaW5rQ2FjaGUuZm9yZ2V0XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY0xpbmtDYWNoZS5mb3JnZXRcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jTGlua0NhY2hlLmZvcmdldFwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jTGlua0NhY2hlLmZvcmdldFwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjg5NDUyZmU4ZGI3ZjFmMTcyM2RmODQ4ODI3MzE3ZjVkNzZkMGQ2ZTM4Nzk2MTM3NjUxYWIyOTk4MjcyMTc5OSIsInNlbGVjdGVkIjoiMjg5NDUyZmU4ZGI3ZjFmMTcyM2RmODQ4ODI3MzE3ZjVkNzZkMGQ2ZTM4Nzk2MTM3NjUxYWIyOTk4MjcyMTc5OSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY0xpbmtDYWNoZS5mb3JnZXRcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJjNDhiMjM1YzljYzU2MzBmZTNlNjdlNTAyMDMwY2IxOGMyMmY3NGE0ZTM5ODdkZDAzYzA0ZjIxNThmNzVkMzUwIiwic2VsZWN0ZWQiOiJjNDhiMjM1YzljYzU2MzBmZTNlNjdlNTAyMDMwY2IxOGMyMmY3NGE0ZTM5ODdkZDAzYzA0ZjIxNThmNzVkMzUwIiwiY29uZmlybWVkIjp0cnVlfX0 -->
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
