---
fileName: "[constants.ts](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/config/constants.ts)"
componentType: generic
Status: alpha
Platforms: Both
lastReviewed: 2026-12-08
reviewedBy: ""
Author:
  - deadman
whereUsed: []
---
# reloadComponentKinds
---
<!-- id:functionDescription -->
Refreshes the set of available component kinds.
<!-- /id:functionDescription -->
<!-- odm:description-hash:07828bac2e976ce5617b064dfa8651ca9a8aef34caf502ee9f2bc5ec5e19688b -->

<!-- id:returns -->
### Returns: void
<!-- /id:returns -->
<!-- id:function-returnDetails -->
Needs review.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

<!-- id:example -->
### Usage example

```ts
reloadComponentKinds();
```
<!-- /id:example -->
<!-- odm:example-hash:dd0dc91300670374a4e8e73f6225f32b2242233d72d0ecc225b7c5cc68ddacf5 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `refreshComponentKinds`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:f0a20c32d4f78cecb62f0b464869683324d6db9d87620d1a34d2e3978524e994 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `../fileSync/fileSystem`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:f89375c7da17c8b7531a0a16a56aaa0fd0531bda765e1cce785b80aa505e4208 -->


---
<br>
<br>


# reloadSchedulerConstants
---
<!-- id:functionDescription -->
Reloads the scheduler constants by fetching the latest watcher configuration for the given resource.
<!-- /id:functionDescription -->
<!-- odm:description-hash:722e927e909a24807d43b14748d155636855ead727a8ec28a9e4cf453b9b503c -->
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
<!-- id:propsTable.resource -->
<tr>
<!-- id:propsTable.resource.name -->
<td style="vertical-align: middle;"><code>resource</code></td>
<!-- /id:propsTable.resource.name -->
<!-- id:propsTable.resource.type -->
<td style="vertical-align: middle; text-align: center;"><code>vscode.Uri | undefined</code></td>
<!-- /id:propsTable.resource.type -->
<!-- id:propsTable.resource.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.resource.req -->
<!-- id:propsTable.resource.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.resource.default -->
<!-- id:propsTable.resource.desciption -->
<td style="vertical-align: middle;">The resource URI for which to reload the scheduler constants.</td>
<!-- /id:propsTable.resource.desciption -->
</tr>
<!-- /id:propsTable.resource -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: void
<!-- /id:returns -->
<!-- id:function-returnDetails -->
Needs review.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
// resource: vscode.Uri | undefined (optional) - The resource URI for which to reload the scheduler constants.
reloadSchedulerConstants(resource);
```
<!-- /id:example -->
<!-- odm:example-hash:c680fe79ec1b2ea2a49c746e1655511830b3108af6214f4fa59cf28987aafafe -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `setSchedulerConstants`, `getWatcherConfig`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:53b85bb2603548cd304f5e1a390196595ee279a3682cf1f59c80e726c54ffbd8 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `.`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:18722d36a6e4ee83a4279ef352a7a9dd8bc89a67f3e2cbf4d14c3adc4832fb87 -->


---
<br>
<br>


# reloadDocumentPropertyConstants
---
<!-- id:functionDescription -->
Reloads the document property constants by fetching the latest watcher configuration for the given resource.
<!-- /id:functionDescription -->
<!-- odm:description-hash:655685da65649d941cd60877043eff820b416d4168f9ada3f3ae638128499fbf -->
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
<!-- id:propsTable.resource -->
<tr>
<!-- id:propsTable.resource.name -->
<td style="vertical-align: middle;"><code>resource</code></td>
<!-- /id:propsTable.resource.name -->
<!-- id:propsTable.resource.type -->
<td style="vertical-align: middle; text-align: center;"><code>vscode.Uri | undefined</code></td>
<!-- /id:propsTable.resource.type -->
<!-- id:propsTable.resource.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.resource.req -->
<!-- id:propsTable.resource.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.resource.default -->
<!-- id:propsTable.resource.desciption -->
<td style="vertical-align: middle;">The resource URI for which to reload the document property constants.</td>
<!-- /id:propsTable.resource.desciption -->
</tr>
<!-- /id:propsTable.resource -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: void
<!-- /id:returns -->
<!-- id:function-returnDetails -->
Needs review.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
// resource: vscode.Uri | undefined (optional) - The resource URI for which to reload the document property constants.
reloadDocumentPropertyConstants(resource);
```
<!-- /id:example -->
<!-- odm:example-hash:49440a116cf89495dbb107cec29129c5e1eb15d631b42524348419b02ca6ff99 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `setDocumentPropertyConstants`, `getWatcherConfig`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:4e1fae94cec97f709c1beb1a206e54e4673e9fa34de37c910c2b589b7085ee77 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `.`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:18722d36a6e4ee83a4279ef352a7a9dd8bc89a67f3e2cbf4d14c3adc4832fb87 -->


---
<br>
<br>


# reloadConstants
---
<!-- id:functionDescription -->
Reloads all relevant constants by fetching the latest watcher configuration for the given resource.
<!-- /id:functionDescription -->
<!-- odm:description-hash:1d82b8b5a042c7569db7694fc8a95a4b739b5043b8b3fc1200a0d3a907ba9c09 -->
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
<!-- id:propsTable.resource -->
<tr>
<!-- id:propsTable.resource.name -->
<td style="vertical-align: middle;"><code>resource</code></td>
<!-- /id:propsTable.resource.name -->
<!-- id:propsTable.resource.type -->
<td style="vertical-align: middle; text-align: center;"><code>vscode.Uri | undefined</code></td>
<!-- /id:propsTable.resource.type -->
<!-- id:propsTable.resource.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.resource.req -->
<!-- id:propsTable.resource.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.resource.default -->
<!-- id:propsTable.resource.desciption -->
<td style="vertical-align: middle;">The resource URI for which to reload the constants.</td>
<!-- /id:propsTable.resource.desciption -->
</tr>
<!-- /id:propsTable.resource -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: void
<!-- /id:returns -->
<!-- id:function-returnDetails -->
Needs review.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
// resource: vscode.Uri | undefined (optional) - The resource URI for which to reload the constants.
reloadConstants(resource);
```
<!-- /id:example -->
<!-- odm:example-hash:5050a0e2d67f862679c7b3a620b316eda0ccd8c10144f610a8ea7ff3e7050593 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `getWatcherConfig`, `getAbsPath`, `config.srcRoots.map`, `setSourceFileExtensions`, `reloadComponentKinds`, `setDocumentPropertyConstants`, `setSchedulerConstants`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:9756e7225c6f586f673b7f1665bba513da56d04f3a4c5c1f8b31d03b8e3bbf18 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `.`, `../fileSync/paths`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:b9a19c6f207ac9cabf8050251740ffb3d61243346b3be627a54d25749c7383a1 -->


---
<br>
<br>


# setSourceFileExtensions
---
<!-- id:functionDescription -->
Updates the source file extensions and the pattern used to match watched files.
<!-- /id:functionDescription -->
<!-- odm:description-hash:7c6ff7856baab2a249b3c56fc7cfb3550a9c00a29e2612cd983f35a024316da9 -->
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
<!-- id:propsTable.extensions -->
<tr>
<!-- id:propsTable.extensions.name -->
<td style="vertical-align: middle;"><code>extensions</code></td>
<!-- /id:propsTable.extensions.name -->
<!-- id:propsTable.extensions.type -->
<td style="vertical-align: middle; text-align: center;"><code>string[]</code></td>
<!-- /id:propsTable.extensions.type -->
<!-- id:propsTable.extensions.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.extensions.req -->
<!-- id:propsTable.extensions.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.extensions.default -->
<!-- id:propsTable.extensions.desciption -->
<td style="vertical-align: middle;">The source file extensions to match.</td>
<!-- /id:propsTable.extensions.desciption -->
</tr>
<!-- /id:propsTable.extensions -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: void
<!-- /id:returns -->
<!-- id:function-returnDetails -->
Needs review.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
// extensions: string[] (required) - The source file extensions to match.
setSourceFileExtensions(extensions);
```
<!-- /id:example -->
<!-- odm:example-hash:28d3a6069568bfa6ae93d58d130607c7d0738ab644d601404b96075a38c2f9fd -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `extensions.map`, `watchedExtensions.join`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:b27b367a433972d7d6e9a3cbe5e3420c1a6cbf6a59ede89d2114a0b98ddda309 -->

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


# setDetectedSourceConfiguration
---
<!-- id:functionDescription -->
Sets the detected source configuration for the constants.
<!-- /id:functionDescription -->
<!-- odm:description-hash:5b2d40ab99e069741412f583baf0a5d46c92648b8e85d47f51e718ffa1f6d670 -->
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
<!-- id:propsTable.languages -->
<tr>
<!-- id:propsTable.languages.name -->
<td style="vertical-align: middle;"><code>languages</code></td>
<!-- /id:propsTable.languages.name -->
<!-- id:propsTable.languages.type -->
<td style="vertical-align: middle; text-align: center;"><code>SourceLanguage[]</code></td>
<!-- /id:propsTable.languages.type -->
<!-- id:propsTable.languages.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.languages.req -->
<!-- id:propsTable.languages.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.languages.default -->
<!-- id:propsTable.languages.desciption -->
<td style="vertical-align: middle;">The detected source languages.</td>
<!-- /id:propsTable.languages.desciption -->
</tr>
<!-- /id:propsTable.languages -->
<!-- id:propsTable.sourceFileExtensions -->
<tr>
<!-- id:propsTable.sourceFileExtensions.name -->
<td style="vertical-align: middle;"><code>sourceFileExtensions</code></td>
<!-- /id:propsTable.sourceFileExtensions.name -->
<!-- id:propsTable.sourceFileExtensions.type -->
<td style="vertical-align: middle; text-align: center;"><code>string[]</code></td>
<!-- /id:propsTable.sourceFileExtensions.type -->
<!-- id:propsTable.sourceFileExtensions.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.sourceFileExtensions.req -->
<!-- id:propsTable.sourceFileExtensions.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.sourceFileExtensions.default -->
<!-- id:propsTable.sourceFileExtensions.desciption -->
<td style="vertical-align: middle;">The detected source file extensions.</td>
<!-- /id:propsTable.sourceFileExtensions.desciption -->
</tr>
<!-- /id:propsTable.sourceFileExtensions -->
<!-- id:propsTable.ignoreFileExtensions -->
<tr>
<!-- id:propsTable.ignoreFileExtensions.name -->
<td style="vertical-align: middle;"><code>ignoreFileExtensions</code></td>
<!-- /id:propsTable.ignoreFileExtensions.name -->
<!-- id:propsTable.ignoreFileExtensions.type -->
<td style="vertical-align: middle; text-align: center;"><code>string[]</code></td>
<!-- /id:propsTable.ignoreFileExtensions.type -->
<!-- id:propsTable.ignoreFileExtensions.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.ignoreFileExtensions.req -->
<!-- id:propsTable.ignoreFileExtensions.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.ignoreFileExtensions.default -->
<!-- id:propsTable.ignoreFileExtensions.desciption -->
<td style="vertical-align: middle;">The detected ignore file extensions.</td>
<!-- /id:propsTable.ignoreFileExtensions.desciption -->
</tr>
<!-- /id:propsTable.ignoreFileExtensions -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: void
<!-- /id:returns -->
<!-- id:function-returnDetails -->
Needs review.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
// languages: SourceLanguage[] (required) - The detected source languages.
// sourceFileExtensions: string[] (required) - The detected source file extensions.
// ignoreFileExtensions: string[] (required) - The detected ignore file extensions.
setDetectedSourceConfiguration(languages, sourceFileExtensions, ignoreFileExtensions);
```
<!-- /id:example -->
<!-- odm:example-hash:5af51c7a6d41c52f30f6e29b3161c47e9e1217445b0626278a49911edb810a12 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `setSourceFileExtensions`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:58128169843e4ce49c59f0478719c64732edc9ef0087fb498b967e1820b1d8f6 -->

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


# initConstants
---
<!-- id:functionDescription -->
Initializes the constants for the given resource if they have not been initialized yet.
<!-- /id:functionDescription -->
<!-- odm:description-hash:d544b1fbd782abb95871dcd47f02d67a745d632a40c8fd639299a375a0802d9a -->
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
<!-- id:propsTable.resource -->
<tr>
<!-- id:propsTable.resource.name -->
<td style="vertical-align: middle;"><code>resource</code></td>
<!-- /id:propsTable.resource.name -->
<!-- id:propsTable.resource.type -->
<td style="vertical-align: middle; text-align: center;"><code>vscode.Uri | undefined</code></td>
<!-- /id:propsTable.resource.type -->
<!-- id:propsTable.resource.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.resource.req -->
<!-- id:propsTable.resource.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.resource.default -->
<!-- id:propsTable.resource.desciption -->
<td style="vertical-align: middle;">The resource URI for which to initialize the constants.</td>
<!-- /id:propsTable.resource.desciption -->
</tr>
<!-- /id:propsTable.resource -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: void
<!-- /id:returns -->
<!-- id:function-returnDetails -->
Needs review.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
// resource: vscode.Uri | undefined (optional) - The resource URI for which to initialize the constants.
initConstants(resource);
```
<!-- /id:example -->
<!-- odm:example-hash:b565e4de0b6d0e6e65824ac6da9c8cbb8b925b9d3f1e4ce4155fcf9140adf369 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `reloadConstants`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:1999c6354c80d6f70ba62fddbc25e5d59a91f86fe4a7ad56588eae1c285e224a -->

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


# getSourceProjects
---
<!-- id:functionDescription -->
Retrieves cached source projects or creates them for the current source roots.
<!-- /id:functionDescription -->
<!-- odm:description-hash:4c33d2088a8732da9f8e82d62293fe38def4757ad0a1735eb069cd8623cdf8a5 -->

<!-- id:returns -->
### Returns: Project[]
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The project instances corresponding to the source roots, shared when roots use the same TypeScript configuration.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:787e75080fd8c61783b0c29c02c3207c4e1029608e7678c24b148bb821ec1183 -->

<!-- id:example -->
### Usage example

```ts
const result = getSourceProjects();
// result: Project[]
```
<!-- /id:example -->
<!-- odm:example-hash:6696f8e8f395f7ee58093313a9ba0f88af9a7f67c22b69d73e454d0cf00c4871 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `srcRoots.map`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:10880cbf86e899b66696d08e24243d1ad129ca9b1d4b8cf1fd8a178d95a9fcc7 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `ts-morph`, `../fileSync/fileSystem`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:b8c38433239dc6e5ea81f90f7fa7c02d4e01de8fb442657198d23b520345801c -->


---
<br>
<br>


# resetSourceProjects
---
<!-- id:functionDescription -->
Resets the cached source projects, forcing a re-evaluation on the next call to getSourceProjects.
<!-- /id:functionDescription -->
<!-- odm:description-hash:bde7ab42b754d5b18c3ea15e1af97668ac480e485e98f635bbabe15c610d6c95 -->

<!-- id:returns -->
### Returns: void
<!-- /id:returns -->
<!-- id:function-returnDetails -->
Needs review.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

<!-- id:example -->
### Usage example

```ts
resetSourceProjects();
```
<!-- /id:example -->
<!-- odm:example-hash:d30badadf628a03ef99be989ebd4ee97fd74cd3339d7a3216aae00857a1d855f -->

### Side effects

<!-- id:function-sideEffects -->
Needs review.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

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

<!-- odm:generated-baseline:eyJbXCJyZWxvYWRDb21wb25lbnRLaW5kc1wiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjdhMDgyODU0OGY0MjM1Yjg5MzNhMzhlYWM5NTJmMGUwYjg0MjE1NGQwNTM3OWU1ZjU4MThlODhkNDAyZDVhNjEiLCJzZWxlY3RlZCI6IjdhMDgyODU0OGY0MjM1Yjg5MzNhMzhlYWM5NTJmMGUwYjg0MjE1NGQwNTM3OWU1ZjU4MThlODhkNDAyZDVhNjEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWxvYWRDb21wb25lbnRLaW5kc1wiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiIwNzgyOGJhYzJlOTc2Y2U1NjE3YjA2NGRmYTg2NTFjYTlhOGFlZjM0Y2FmNTAyZWU5ZjJiYzVlYzVlMTk2ODhiIiwic2VsZWN0ZWQiOiIwNzgyOGJhYzJlOTc2Y2U1NjE3YjA2NGRmYTg2NTFjYTlhOGFlZjM0Y2FmNTAyZWU5ZjJiYzVlYzVlMTk2ODhiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVsb2FkQ29tcG9uZW50S2luZHNcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWxvYWRDb21wb25lbnRLaW5kc1wiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIzNjg0ZDQzZTU0YWU5YjQxMmQxYTFhYTViMzg3ZjFjNTdlZmYyYzAzNjhmODJiMmQ5NjcyOWFmNmQyZjdmMjExIiwic2VsZWN0ZWQiOiIzNjg0ZDQzZTU0YWU5YjQxMmQxYTFhYTViMzg3ZjFjNTdlZmYyYzAzNjhmODJiMmQ5NjcyOWFmNmQyZjdmMjExIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVsb2FkQ29tcG9uZW50S2luZHNcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWxvYWRDb21wb25lbnRLaW5kc1wiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVsb2FkQ29tcG9uZW50S2luZHNcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWxvYWRDb21wb25lbnRLaW5kc1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJkZDBkYzkxMzAwNjcwMzc0YTRlOGU3M2Y2MjI1ZjMyYjIyNDIyMzNkNzJkMGVjYzIyNWI3YzVjYzY4ZGRhY2Y1Iiwic2VsZWN0ZWQiOiJkZDBkYzkxMzAwNjcwMzc0YTRlOGU3M2Y2MjI1ZjMyYjIyNDIyMzNkNzJkMGVjYzIyNWI3YzVjYzY4ZGRhY2Y1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVsb2FkQ29tcG9uZW50S2luZHNcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWxvYWRDb21wb25lbnRLaW5kc1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiZjBhMjBjMzJkNGY3OGNlY2I2MmYwYjQ2NDg2OTY4MzMyNGQ2ZGI5ZDg3NjIwZDFhMzRkMmUzOTc4NTI0ZTk5NCIsInNlbGVjdGVkIjoiZjBhMjBjMzJkNGY3OGNlY2I2MmYwYjQ2NDg2OTY4MzMyNGQ2ZGI5ZDg3NjIwZDFhMzRkMmUzOTc4NTI0ZTk5NCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbG9hZENvbXBvbmVudEtpbmRzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbG9hZENvbXBvbmVudEtpbmRzXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbG9hZENvbXBvbmVudEtpbmRzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWxvYWRDb21wb25lbnRLaW5kc1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiZjg5Mzc1YzdkYTE3YzhiNzUzMWEwYTE2YTU2YWFhMGZkMDUzMWJkYTc2NWUxY2NlNzg1YjgwYWE1MDVlNDIwOCIsInNlbGVjdGVkIjoiZjg5Mzc1YzdkYTE3YzhiNzUzMWEwYTE2YTU2YWFhMGZkMDUzMWJkYTc2NWUxY2NlNzg1YjgwYWE1MDVlNDIwOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbG9hZENvbXBvbmVudEtpbmRzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiY2MzMmQ5ODBiOTc1NmE2NWI3MzFhYjRjYTI0ZTk0YjM4Zjk5N2YzNGM0ODNiODlmZDFhOTFjOGVjYjA3ODMwMyIsInNlbGVjdGVkIjoiY2MzMmQ5ODBiOTc1NmE2NWI3MzFhYjRjYTI0ZTk0YjM4Zjk5N2YzNGM0ODNiODlmZDFhOTFjOGVjYjA3ODMwMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbG9hZFNjaGVkdWxlckNvbnN0YW50c1wiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjM5NzU3ZGJkM2E5YzU5OWU4OGJlNjY5NWQ2OWFkNDc4YzJhYWYyMTg3N2VlYTkzYzE3YmMwNTM1MDBjY2ZlN2EiLCJzZWxlY3RlZCI6IjM5NzU3ZGJkM2E5YzU5OWU4OGJlNjY5NWQ2OWFkNDc4YzJhYWYyMTg3N2VlYTkzYzE3YmMwNTM1MDBjY2ZlN2EiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWxvYWRTY2hlZHVsZXJDb25zdGFudHNcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiNzIyZTkyN2U5MDlhMjQ4MDdkNDNiMTQ3NDhkMTU1NjM2ODU1ZWFkNzI3YThlYzI4YTllNGNmNDUzYjliNTAzYyIsInNlbGVjdGVkIjoiNzIyZTkyN2U5MDlhMjQ4MDdkNDNiMTQ3NDhkMTU1NjM2ODU1ZWFkNzI3YThlYzI4YTllNGNmNDUzYjliNTAzYyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbG9hZFNjaGVkdWxlckNvbnN0YW50c1wiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbG9hZFNjaGVkdWxlckNvbnN0YW50c1wiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVsb2FkU2NoZWR1bGVyQ29uc3RhbnRzXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVsb2FkU2NoZWR1bGVyQ29uc3RhbnRzXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6IjI0ODdlMjdhYTQ0ZGMyZDQ1OGViMTA1NzJlNjE1YTExMDcwN2YzNTQwM2VmNmMwNDk2N2FjMzgzNjVhODQzYjciLCJzZWxlY3RlZCI6IjI0ODdlMjdhYTQ0ZGMyZDQ1OGViMTA1NzJlNjE1YTExMDcwN2YzNTQwM2VmNmMwNDk2N2FjMzgzNjVhODQzYjciLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWxvYWRTY2hlZHVsZXJDb25zdGFudHNcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWxvYWRTY2hlZHVsZXJDb25zdGFudHNcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMzY4NGQ0M2U1NGFlOWI0MTJkMWExYWE1YjM4N2YxYzU3ZWZmMmMwMzY4ZjgyYjJkOTY3MjlhZjZkMmY3ZjIxMSIsInNlbGVjdGVkIjoiMzY4NGQ0M2U1NGFlOWI0MTJkMWExYWE1YjM4N2YxYzU3ZWZmMmMwMzY4ZjgyYjJkOTY3MjlhZjZkMmY3ZjIxMSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbG9hZFNjaGVkdWxlckNvbnN0YW50c1wiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbG9hZFNjaGVkdWxlckNvbnN0YW50c1wiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVsb2FkU2NoZWR1bGVyQ29uc3RhbnRzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVsb2FkU2NoZWR1bGVyQ29uc3RhbnRzXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6ImM2ODBmZTc5ZWMxYjJlYTJhNDljNzQ2ZTE2NTU1MTE4MzBiMzEwOGFmNjIxNGY0ZmE1OWNmMjg5ODdhYWZhZmUiLCJzZWxlY3RlZCI6ImM2ODBmZTc5ZWMxYjJlYTJhNDljNzQ2ZTE2NTU1MTE4MzBiMzEwOGFmNjIxNGY0ZmE1OWNmMjg5ODdhYWZhZmUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWxvYWRTY2hlZHVsZXJDb25zdGFudHNcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWxvYWRTY2hlZHVsZXJDb25zdGFudHNcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjUzYjg1YmIyNjAzNTQ4Y2QzMDRmNWUxYTM5MDE5NjU5NWVlMjc5YTM2ODJjZjFmNTljODBlNzI2YzU0ZmZiZDgiLCJzZWxlY3RlZCI6IjUzYjg1YmIyNjAzNTQ4Y2QzMDRmNWUxYTM5MDE5NjU5NWVlMjc5YTM2ODJjZjFmNTljODBlNzI2YzU0ZmZiZDgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWxvYWRTY2hlZHVsZXJDb25zdGFudHNcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVsb2FkU2NoZWR1bGVyQ29uc3RhbnRzXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbG9hZFNjaGVkdWxlckNvbnN0YW50c1wiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVsb2FkU2NoZWR1bGVyQ29uc3RhbnRzXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIxODcyMmQzNmE2ZTRlZTgzYTQyNzllZjM1MmE3YTlkZDhiYzg5YTY3ZjNlMmNiZjRkMTRjM2FkYzQ4MzJmYjg3Iiwic2VsZWN0ZWQiOiIxODcyMmQzNmE2ZTRlZTgzYTQyNzllZjM1MmE3YTlkZDhiYzg5YTY3ZjNlMmNiZjRkMTRjM2FkYzQ4MzJmYjg3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVsb2FkU2NoZWR1bGVyQ29uc3RhbnRzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiY2MzMmQ5ODBiOTc1NmE2NWI3MzFhYjRjYTI0ZTk0YjM4Zjk5N2YzNGM0ODNiODlmZDFhOTFjOGVjYjA3ODMwMyIsInNlbGVjdGVkIjoiY2MzMmQ5ODBiOTc1NmE2NWI3MzFhYjRjYTI0ZTk0YjM4Zjk5N2YzNGM0ODNiODlmZDFhOTFjOGVjYjA3ODMwMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbG9hZERvY3VtZW50UHJvcGVydHlDb25zdGFudHNcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiJkMGYwZjVjYWU5ODEzYzFiM2M4MDhlMzBiNTIyYWYyNjdhZjE4NzA1NTc3NmM1YTg2YjZlNDc3MTllZTQyNjMyIiwic2VsZWN0ZWQiOiJkMGYwZjVjYWU5ODEzYzFiM2M4MDhlMzBiNTIyYWYyNjdhZjE4NzA1NTc3NmM1YTg2YjZlNDc3MTllZTQyNjMyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVsb2FkRG9jdW1lbnRQcm9wZXJ0eUNvbnN0YW50c1wiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiI2NTU2ODVkYTY1NjQ5ZDk0MWNkNjA4NzcwNDNlZmY4MjBiNDE2ZDQxNjhmOWFkYTNmM2FlNjM4MTI4NDk5ZmJmIiwic2VsZWN0ZWQiOiI2NTU2ODVkYTY1NjQ5ZDk0MWNkNjA4NzcwNDNlZmY4MjBiNDE2ZDQxNjhmOWFkYTNmM2FlNjM4MTI4NDk5ZmJmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVsb2FkRG9jdW1lbnRQcm9wZXJ0eUNvbnN0YW50c1wiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbG9hZERvY3VtZW50UHJvcGVydHlDb25zdGFudHNcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbG9hZERvY3VtZW50UHJvcGVydHlDb25zdGFudHNcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWxvYWREb2N1bWVudFByb3BlcnR5Q29uc3RhbnRzXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6ImVlNmE3NGJhNjc4ZTM3MjRmNzQ1ZTc3MTlmYmVhYjZiYjUzMjQ1NjMyZGViOTBiMTRjOTIxNWE2NTE4MTk0ZjQiLCJzZWxlY3RlZCI6ImVlNmE3NGJhNjc4ZTM3MjRmNzQ1ZTc3MTlmYmVhYjZiYjUzMjQ1NjMyZGViOTBiMTRjOTIxNWE2NTE4MTk0ZjQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWxvYWREb2N1bWVudFByb3BlcnR5Q29uc3RhbnRzXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVsb2FkRG9jdW1lbnRQcm9wZXJ0eUNvbnN0YW50c1wiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIzNjg0ZDQzZTU0YWU5YjQxMmQxYTFhYTViMzg3ZjFjNTdlZmYyYzAzNjhmODJiMmQ5NjcyOWFmNmQyZjdmMjExIiwic2VsZWN0ZWQiOiIzNjg0ZDQzZTU0YWU5YjQxMmQxYTFhYTViMzg3ZjFjNTdlZmYyYzAzNjhmODJiMmQ5NjcyOWFmNmQyZjdmMjExIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVsb2FkRG9jdW1lbnRQcm9wZXJ0eUNvbnN0YW50c1wiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbG9hZERvY3VtZW50UHJvcGVydHlDb25zdGFudHNcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbG9hZERvY3VtZW50UHJvcGVydHlDb25zdGFudHNcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWxvYWREb2N1bWVudFByb3BlcnR5Q29uc3RhbnRzXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjQ5NDQwYTExNmNmODk0OTVkYmIxMDdjZWMyOTEyOWM1ZTFlYjE1ZDYzMWI0MjUyNDM0ODQxOWIwMmNhNmZmOTkiLCJzZWxlY3RlZCI6IjQ5NDQwYTExNmNmODk0OTVkYmIxMDdjZWMyOTEyOWM1ZTFlYjE1ZDYzMWI0MjUyNDM0ODQxOWIwMmNhNmZmOTkiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWxvYWREb2N1bWVudFByb3BlcnR5Q29uc3RhbnRzXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVsb2FkRG9jdW1lbnRQcm9wZXJ0eUNvbnN0YW50c1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiNGUxZmFlOTRjZWM5N2Y3MDljMWJlYjFhMjA2ZTU0ZTQ2NzNlOWZhMzRkZTM3YzkxMGMyYjU4OWI3MDg1ZWU3NyIsInNlbGVjdGVkIjoiNGUxZmFlOTRjZWM5N2Y3MDljMWJlYjFhMjA2ZTU0ZTQ2NzNlOWZhMzRkZTM3YzkxMGMyYjU4OWI3MDg1ZWU3NyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbG9hZERvY3VtZW50UHJvcGVydHlDb25zdGFudHNcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVsb2FkRG9jdW1lbnRQcm9wZXJ0eUNvbnN0YW50c1wiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWxvYWREb2N1bWVudFByb3BlcnR5Q29uc3RhbnRzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWxvYWREb2N1bWVudFByb3BlcnR5Q29uc3RhbnRzXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIxODcyMmQzNmE2ZTRlZTgzYTQyNzllZjM1MmE3YTlkZDhiYzg5YTY3ZjNlMmNiZjRkMTRjM2FkYzQ4MzJmYjg3Iiwic2VsZWN0ZWQiOiIxODcyMmQzNmE2ZTRlZTgzYTQyNzllZjM1MmE3YTlkZDhiYzg5YTY3ZjNlMmNiZjRkMTRjM2FkYzQ4MzJmYjg3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVsb2FkRG9jdW1lbnRQcm9wZXJ0eUNvbnN0YW50c1wiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImNjMzJkOTgwYjk3NTZhNjViNzMxYWI0Y2EyNGU5NGIzOGY5OTdmMzRjNDgzYjg5ZmQxYTkxYzhlY2IwNzgzMDMiLCJzZWxlY3RlZCI6ImNjMzJkOTgwYjk3NTZhNjViNzMxYWI0Y2EyNGU5NGIzOGY5OTdmMzRjNDgzYjg5ZmQxYTkxYzhlY2IwNzgzMDMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWxvYWRDb25zdGFudHNcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiJjNmY0MmJmNzU4YWY5ZWRhM2VjNzU5ZjkzNTZkYWNmOTNjN2Y4ZDkzZDFkZDU0Yjk5YTNjZGIxYzYzYjBmYzVhIiwic2VsZWN0ZWQiOiJjNmY0MmJmNzU4YWY5ZWRhM2VjNzU5ZjkzNTZkYWNmOTNjN2Y4ZDkzZDFkZDU0Yjk5YTNjZGIxYzYzYjBmYzVhIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVsb2FkQ29uc3RhbnRzXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjFkODJiOGI1YTA0MmM3NTY5ZGI3Njk0ZmM4YTk1YTRiNzM5YjUwNDNiOGIzZmMxMjAwYTBkM2E5MDdiYTljMDkiLCJzZWxlY3RlZCI6IjFkODJiOGI1YTA0MmM3NTY5ZGI3Njk0ZmM4YTk1YTRiNzM5YjUwNDNiOGIzZmMxMjAwYTBkM2E5MDdiYTljMDkiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWxvYWRDb25zdGFudHNcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWxvYWRDb25zdGFudHNcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbG9hZENvbnN0YW50c1wiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbG9hZENvbnN0YW50c1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiJiMDI5OGY2ODA5NjE5ZDIwMTg0MTM2OTcwYWRjZmFmZjEwYzk2YzdjYzNmNGU0NTA4ZGRhZmZjM2UxMDM0YjY0Iiwic2VsZWN0ZWQiOiJiMDI5OGY2ODA5NjE5ZDIwMTg0MTM2OTcwYWRjZmFmZjEwYzk2YzdjYzNmNGU0NTA4ZGRhZmZjM2UxMDM0YjY0IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVsb2FkQ29uc3RhbnRzXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVsb2FkQ29uc3RhbnRzXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjM2ODRkNDNlNTRhZTliNDEyZDFhMWFhNWIzODdmMWM1N2VmZjJjMDM2OGY4MmIyZDk2NzI5YWY2ZDJmN2YyMTEiLCJzZWxlY3RlZCI6IjM2ODRkNDNlNTRhZTliNDEyZDFhMWFhNWIzODdmMWM1N2VmZjJjMDM2OGY4MmIyZDk2NzI5YWY2ZDJmN2YyMTEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWxvYWRDb25zdGFudHNcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWxvYWRDb25zdGFudHNcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbG9hZENvbnN0YW50c1wiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbG9hZENvbnN0YW50c1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiI1MDUwYTBlMmQ2N2Y4NjI2NzljN2IzYTYyMGIzMTZlZGEwY2NkOGMxMDE0NGY2MTBhOGVhN2ZmM2U3MDUwNTkzIiwic2VsZWN0ZWQiOiI1MDUwYTBlMmQ2N2Y4NjI2NzljN2IzYTYyMGIzMTZlZGEwY2NkOGMxMDE0NGY2MTBhOGVhN2ZmM2U3MDUwNTkzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVsb2FkQ29uc3RhbnRzXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVsb2FkQ29uc3RhbnRzXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiI5NzU2ZTcyMjVjNmY1ODZmNjczYjdmMTY2NWJiYTUxM2RhNTZkMDRmM2E0YzVjMWY4YjMxZDAzYjhlM2JiZjE4Iiwic2VsZWN0ZWQiOiI5NzU2ZTcyMjVjNmY1ODZmNjczYjdmMTY2NWJiYTUxM2RhNTZkMDRmM2E0YzVjMWY4YjMxZDAzYjhlM2JiZjE4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVsb2FkQ29uc3RhbnRzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbG9hZENvbnN0YW50c1wiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWxvYWRDb25zdGFudHNcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbG9hZENvbnN0YW50c1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYjlhMTljNmYyMDdhYzljYWJmODA1MDI1MTc0MGZmYjNkNjEyNDMzNDZiM2JlNjI3YTU0ZDI1NzQ5YzczODNhMSIsInNlbGVjdGVkIjoiYjlhMTljNmYyMDdhYzljYWJmODA1MDI1MTc0MGZmYjNkNjEyNDMzNDZiM2JlNjI3YTU0ZDI1NzQ5YzczODNhMSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbG9hZENvbnN0YW50c1wiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImNjMzJkOTgwYjk3NTZhNjViNzMxYWI0Y2EyNGU5NGIzOGY5OTdmMzRjNDgzYjg5ZmQxYTkxYzhlY2IwNzgzMDMiLCJzZWxlY3RlZCI6ImNjMzJkOTgwYjk3NTZhNjViNzMxYWI0Y2EyNGU5NGIzOGY5OTdmMzRjNDgzYjg5ZmQxYTkxYzhlY2IwNzgzMDMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXRTb3VyY2VGaWxlRXh0ZW5zaW9uc1wiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6ImE4NzM0MTNiZmI1ODE1NDdlYjkzOGEzNDYyZTZhM2U0YTU4ZmNlNzI4YjVjNjdmNzk5ZGIyYzIzMjMxMWIwMzIiLCJzZWxlY3RlZCI6ImE4NzM0MTNiZmI1ODE1NDdlYjkzOGEzNDYyZTZhM2U0YTU4ZmNlNzI4YjVjNjdmNzk5ZGIyYzIzMjMxMWIwMzIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXRTb3VyY2VGaWxlRXh0ZW5zaW9uc1wiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiI3YzZmZjc4NTZiYWFiMmEyNDliM2M1NmZjN2NmYjM1NTBhOWMwMGEyOWUyNjEyY2Q5ODNmMzVhMDI0MzE2ZGE5Iiwic2VsZWN0ZWQiOiI3YzZmZjc4NTZiYWFiMmEyNDliM2M1NmZjN2NmYjM1NTBhOWMwMGEyOWUyNjEyY2Q5ODNmMzVhMDI0MzE2ZGE5IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0U291cmNlRmlsZUV4dGVuc2lvbnNcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXRTb3VyY2VGaWxlRXh0ZW5zaW9uc1wiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0U291cmNlRmlsZUV4dGVuc2lvbnNcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXRTb3VyY2VGaWxlRXh0ZW5zaW9uc1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI1ZDkxMGNjM2NkMGQ2ODVhMWEyMzJiNWY4MTViZjc3ODQ5NjdmZjVjZDI5YzQ1ZWJlOGYzZWE1ZmZlMDNmN2JiIiwic2VsZWN0ZWQiOiI1ZDkxMGNjM2NkMGQ2ODVhMWEyMzJiNWY4MTViZjc3ODQ5NjdmZjVjZDI5YzQ1ZWJlOGYzZWE1ZmZlMDNmN2JiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0U291cmNlRmlsZUV4dGVuc2lvbnNcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXRTb3VyY2VGaWxlRXh0ZW5zaW9uc1wiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIzNjg0ZDQzZTU0YWU5YjQxMmQxYTFhYTViMzg3ZjFjNTdlZmYyYzAzNjhmODJiMmQ5NjcyOWFmNmQyZjdmMjExIiwic2VsZWN0ZWQiOiIzNjg0ZDQzZTU0YWU5YjQxMmQxYTFhYTViMzg3ZjFjNTdlZmYyYzAzNjhmODJiMmQ5NjcyOWFmNmQyZjdmMjExIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0U291cmNlRmlsZUV4dGVuc2lvbnNcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXRTb3VyY2VGaWxlRXh0ZW5zaW9uc1wiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0U291cmNlRmlsZUV4dGVuc2lvbnNcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXRTb3VyY2VGaWxlRXh0ZW5zaW9uc1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIyOGQzYTYwNjk1NjhiZmE2YWU5M2Q1OGQxMzA2MDdjN2QwNzM4YWI2NDRkNjAxNDA0Yjk2MDc1YTM4YzJmOWZkIiwic2VsZWN0ZWQiOiIyOGQzYTYwNjk1NjhiZmE2YWU5M2Q1OGQxMzA2MDdjN2QwNzM4YWI2NDRkNjAxNDA0Yjk2MDc1YTM4YzJmOWZkIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0U291cmNlRmlsZUV4dGVuc2lvbnNcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXRTb3VyY2VGaWxlRXh0ZW5zaW9uc1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiYjI3YjM2N2E0MzM5NzJkN2Q2ZTlhM2NiZTVlMzQyMGMxYTZjYmY2YTU5ZWRlODlkMjExNGEwYjk4ZGRkYTMwOSIsInNlbGVjdGVkIjoiYjI3YjM2N2E0MzM5NzJkN2Q2ZTlhM2NiZTVlMzQyMGMxYTZjYmY2YTU5ZWRlODlkMjExNGEwYjk4ZGRkYTMwOSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldFNvdXJjZUZpbGVFeHRlbnNpb25zXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldFNvdXJjZUZpbGVFeHRlbnNpb25zXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldFNvdXJjZUZpbGVFeHRlbnNpb25zXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXRTb3VyY2VGaWxlRXh0ZW5zaW9uc1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldFNvdXJjZUZpbGVFeHRlbnNpb25zXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiY2MzMmQ5ODBiOTc1NmE2NWI3MzFhYjRjYTI0ZTk0YjM4Zjk5N2YzNGM0ODNiODlmZDFhOTFjOGVjYjA3ODMwMyIsInNlbGVjdGVkIjoiY2MzMmQ5ODBiOTc1NmE2NWI3MzFhYjRjYTI0ZTk0YjM4Zjk5N2YzNGM0ODNiODlmZDFhOTFjOGVjYjA3ODMwMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldERldGVjdGVkU291cmNlQ29uZmlndXJhdGlvblwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6ImE2ZjhmMDNlYTYwYWE0ODFmNTM0ZmY4MGFiOWMyZjMzYTUzYzBjMTA0OWRjMTQ3YTJiZjc4MGVmMGU5ZmY2NGUiLCJzZWxlY3RlZCI6ImE2ZjhmMDNlYTYwYWE0ODFmNTM0ZmY4MGFiOWMyZjMzYTUzYzBjMTA0OWRjMTQ3YTJiZjc4MGVmMGU5ZmY2NGUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXREZXRlY3RlZFNvdXJjZUNvbmZpZ3VyYXRpb25cIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiNWIyZDQwYWI5OWUwNjk3NDE0MTJmNTgzYmFmMGE1ZDQ2YzkyNjQ4YjhlODVkNDdmNTFlNzE4ZmZhMWY2ZDY3MCIsInNlbGVjdGVkIjoiNWIyZDQwYWI5OWUwNjk3NDE0MTJmNTgzYmFmMGE1ZDQ2YzkyNjQ4YjhlODVkNDdmNTFlNzE4ZmZhMWY2ZDY3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldERldGVjdGVkU291cmNlQ29uZmlndXJhdGlvblwiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldERldGVjdGVkU291cmNlQ29uZmlndXJhdGlvblwiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0RGV0ZWN0ZWRTb3VyY2VDb25maWd1cmF0aW9uXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0RGV0ZWN0ZWRTb3VyY2VDb25maWd1cmF0aW9uXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6IjM5MWJhYzA5YjUwMjQxNjI2N2Q1M2ExYWE1ZWE2MTQzNTI0ZTEzMTcwMzc2M2Q3Njc1YTk0NjVkOTgzY2RlNTYiLCJzZWxlY3RlZCI6IjM5MWJhYzA5YjUwMjQxNjI2N2Q1M2ExYWE1ZWE2MTQzNTI0ZTEzMTcwMzc2M2Q3Njc1YTk0NjVkOTgzY2RlNTYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXREZXRlY3RlZFNvdXJjZUNvbmZpZ3VyYXRpb25cIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXREZXRlY3RlZFNvdXJjZUNvbmZpZ3VyYXRpb25cIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMzY4NGQ0M2U1NGFlOWI0MTJkMWExYWE1YjM4N2YxYzU3ZWZmMmMwMzY4ZjgyYjJkOTY3MjlhZjZkMmY3ZjIxMSIsInNlbGVjdGVkIjoiMzY4NGQ0M2U1NGFlOWI0MTJkMWExYWE1YjM4N2YxYzU3ZWZmMmMwMzY4ZjgyYjJkOTY3MjlhZjZkMmY3ZjIxMSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldERldGVjdGVkU291cmNlQ29uZmlndXJhdGlvblwiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldERldGVjdGVkU291cmNlQ29uZmlndXJhdGlvblwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0RGV0ZWN0ZWRTb3VyY2VDb25maWd1cmF0aW9uXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0RGV0ZWN0ZWRTb3VyY2VDb25maWd1cmF0aW9uXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjVhZjUxYzdhNmQ0MWM1MmYzMGY2ZTI5YjMxNjFjNDdlOWUxMjE3NDQ1YjA2MjYyNzhhNDk5MTFlZGI4MTBhMTIiLCJzZWxlY3RlZCI6IjVhZjUxYzdhNmQ0MWM1MmYzMGY2ZTI5YjMxNjFjNDdlOWUxMjE3NDQ1YjA2MjYyNzhhNDk5MTFlZGI4MTBhMTIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXREZXRlY3RlZFNvdXJjZUNvbmZpZ3VyYXRpb25cIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXREZXRlY3RlZFNvdXJjZUNvbmZpZ3VyYXRpb25cIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjU4MTI4MTY5ODQzZTRjZTQ5YzU5ZjA0Nzg3MTljNjQ3MzJlZGM5ZWYwMDg3ZmI0OThiOTY3ZTE4MjBiMWQ4ZjYiLCJzZWxlY3RlZCI6IjU4MTI4MTY5ODQzZTRjZTQ5YzU5ZjA0Nzg3MTljNjQ3MzJlZGM5ZWYwMDg3ZmI0OThiOTY3ZTE4MjBiMWQ4ZjYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXREZXRlY3RlZFNvdXJjZUNvbmZpZ3VyYXRpb25cIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0RGV0ZWN0ZWRTb3VyY2VDb25maWd1cmF0aW9uXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldERldGVjdGVkU291cmNlQ29uZmlndXJhdGlvblwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0RGV0ZWN0ZWRTb3VyY2VDb25maWd1cmF0aW9uXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0RGV0ZWN0ZWRTb3VyY2VDb25maWd1cmF0aW9uXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiY2MzMmQ5ODBiOTc1NmE2NWI3MzFhYjRjYTI0ZTk0YjM4Zjk5N2YzNGM0ODNiODlmZDFhOTFjOGVjYjA3ODMwMyIsInNlbGVjdGVkIjoiY2MzMmQ5ODBiOTc1NmE2NWI3MzFhYjRjYTI0ZTk0YjM4Zjk5N2YzNGM0ODNiODlmZDFhOTFjOGVjYjA3ODMwMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImluaXRDb25zdGFudHNcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiJmN2JkNGYwNGY5NDI4NjA2NTYwOWVmYzc0YjlhYTljNDdiZmQ1MWExYmQwZTEyZDMwNGM4MGY5MmNhZTQ4NWYzIiwic2VsZWN0ZWQiOiJmN2JkNGYwNGY5NDI4NjA2NTYwOWVmYzc0YjlhYTljNDdiZmQ1MWExYmQwZTEyZDMwNGM4MGY5MmNhZTQ4NWYzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW5pdENvbnN0YW50c1wiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJkNTQ0YjFmYmQ3ODJhYmI5NTg3MWRjZDQ3ZjAyZDY3YTc0NWQ2MzJhNDBjOGZkNjM5Mjk5YTM3NWEwODAyZDlhIiwic2VsZWN0ZWQiOiJkNTQ0YjFmYmQ3ODJhYmI5NTg3MWRjZDQ3ZjAyZDY3YTc0NWQ2MzJhNDBjOGZkNjM5Mjk5YTM3NWEwODAyZDlhIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW5pdENvbnN0YW50c1wiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImluaXRDb25zdGFudHNcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImluaXRDb25zdGFudHNcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbml0Q29uc3RhbnRzXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6IjgzNmJjNDc2ZDUwYzNiNDYyN2Y4NjZjNThkYzI5NDI4ZjgzMWE3YTViYjBiYTZjM2Y2ZjExNjFhMGY3MzcyNWEiLCJzZWxlY3RlZCI6IjgzNmJjNDc2ZDUwYzNiNDYyN2Y4NjZjNThkYzI5NDI4ZjgzMWE3YTViYjBiYTZjM2Y2ZjExNjFhMGY3MzcyNWEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbml0Q29uc3RhbnRzXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW5pdENvbnN0YW50c1wiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIzNjg0ZDQzZTU0YWU5YjQxMmQxYTFhYTViMzg3ZjFjNTdlZmYyYzAzNjhmODJiMmQ5NjcyOWFmNmQyZjdmMjExIiwic2VsZWN0ZWQiOiIzNjg0ZDQzZTU0YWU5YjQxMmQxYTFhYTViMzg3ZjFjNTdlZmYyYzAzNjhmODJiMmQ5NjcyOWFmNmQyZjdmMjExIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW5pdENvbnN0YW50c1wiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImluaXRDb25zdGFudHNcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImluaXRDb25zdGFudHNcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbml0Q29uc3RhbnRzXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6ImI1NjVlNGRlMGI2ZDBlNmU2NTgyNGFjNmRhOWM4Y2JiOGI5MjViOWQzZjFlNGNlNDE1NWZjZjkxNDBhZGYzNjkiLCJzZWxlY3RlZCI6ImI1NjVlNGRlMGI2ZDBlNmU2NTgyNGFjNmRhOWM4Y2JiOGI5MjViOWQzZjFlNGNlNDE1NWZjZjkxNDBhZGYzNjkiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbml0Q29uc3RhbnRzXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW5pdENvbnN0YW50c1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMTk5OWM2MzU0YzgwZDZmNzBiYTYyZmRkYmMyNWU1ZDU5YTkxZjg2ZmU0YTdhZDU2NTg4ZWFlMWMyODVlMjI0YSIsInNlbGVjdGVkIjoiMTk5OWM2MzU0YzgwZDZmNzBiYTYyZmRkYmMyNWU1ZDU5YTkxZjg2ZmU0YTdhZDU2NTg4ZWFlMWMyODVlMjI0YSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImluaXRDb25zdGFudHNcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW5pdENvbnN0YW50c1wiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbml0Q29uc3RhbnRzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbml0Q29uc3RhbnRzXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW5pdENvbnN0YW50c1wiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImNjMzJkOTgwYjk3NTZhNjViNzMxYWI0Y2EyNGU5NGIzOGY5OTdmMzRjNDgzYjg5ZmQxYTkxYzhlY2IwNzgzMDMiLCJzZWxlY3RlZCI6ImNjMzJkOTgwYjk3NTZhNjViNzMxYWI0Y2EyNGU5NGIzOGY5OTdmMzRjNDgzYjg5ZmQxYTkxYzhlY2IwNzgzMDMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRTb3VyY2VQcm9qZWN0c1wiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjA3NTgxZTYwYWM1ZGZlMjRkYjBjZDgyYTk5Y2U4YTk2MTM3ZjZlOTQxNDJmN2ZlMmY2ZjczOGY1ZWNjYjg5YTMiLCJzZWxlY3RlZCI6IjA3NTgxZTYwYWM1ZGZlMjRkYjBjZDgyYTk5Y2U4YTk2MTM3ZjZlOTQxNDJmN2ZlMmY2ZjczOGY1ZWNjYjg5YTMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRTb3VyY2VQcm9qZWN0c1wiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiI0YzMzZDIwODhhODczMmRhOWY4ZTgyZDYyMjkzZmUzOGRlZjQ3NTdhZDBhMTczNWViMDY5Y2Q4NjIzY2RmOGE1Iiwic2VsZWN0ZWQiOiI0YzMzZDIwODhhODczMmRhOWY4ZTgyZDYyMjkzZmUzOGRlZjQ3NTdhZDBhMTczNWViMDY5Y2Q4NjIzY2RmOGE1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0U291cmNlUHJvamVjdHNcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRTb3VyY2VQcm9qZWN0c1wiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIzMzAxMGQ0NmE0OTYyNTA2NTc0NjhmMzA3ZmM4Mjc0OGRkZGYyZDgyM2ZlMzY2YzgxZmI5MzNmMDdmNjkwYmQxIiwic2VsZWN0ZWQiOiIzMzAxMGQ0NmE0OTYyNTA2NTc0NjhmMzA3ZmM4Mjc0OGRkZGYyZDgyM2ZlMzY2YzgxZmI5MzNmMDdmNjkwYmQxIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0U291cmNlUHJvamVjdHNcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRTb3VyY2VQcm9qZWN0c1wiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3ODdlNzUwODBmZDhjNjE3ODNiMGMyOWMwMmMzMjA3YzRlMTAyOTYwOGU3Njc4YzI0YjE0OGJiODIxZWMxMTgzIiwic2VsZWN0ZWQiOiI3ODdlNzUwODBmZDhjNjE3ODNiMGMyOWMwMmMzMjA3YzRlMTAyOTYwOGU3Njc4YzI0YjE0OGJiODIxZWMxMTgzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0U291cmNlUHJvamVjdHNcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRTb3VyY2VQcm9qZWN0c1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiI2Njk2ZjhlOGYzOTVmN2VlNTgwOTMzMTNhOWJhMGY4OGFmOWE3ZjY3YzIyYjY5ZDczZTQ1NGQwY2YwMGM0ODcxIiwic2VsZWN0ZWQiOiI2Njk2ZjhlOGYzOTVmN2VlNTgwOTMzMTNhOWJhMGY4OGFmOWE3ZjY3YzIyYjY5ZDczZTQ1NGQwY2YwMGM0ODcxIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0U291cmNlUHJvamVjdHNcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRTb3VyY2VQcm9qZWN0c1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMTA4ODBjYmY4NmU4OTliNjY2OTZkMDhlMjQyNDNkMWFkMTI5Y2E5YjFkNGI4Y2YxZmQ4YTE3OGQ5NWE5ZmNjNyIsInNlbGVjdGVkIjoiMTA4ODBjYmY4NmU4OTliNjY2OTZkMDhlMjQyNDNkMWFkMTI5Y2E5YjFkNGI4Y2YxZmQ4YTE3OGQ5NWE5ZmNjNyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFNvdXJjZVByb2plY3RzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFNvdXJjZVByb2plY3RzXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFNvdXJjZVByb2plY3RzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRTb3VyY2VQcm9qZWN0c1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYjhjMzg0MzMyMzlkYzZlNWVhODFmOTBmN2ZhN2MwMmQ0ZTAxZGU4ZmI0NDI2NTcxOThkMjNiNTIwMzQ1ODAxYyIsInNlbGVjdGVkIjoiYjhjMzg0MzMyMzlkYzZlNWVhODFmOTBmN2ZhN2MwMmQ0ZTAxZGU4ZmI0NDI2NTcxOThkMjNiNTIwMzQ1ODAxYyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFNvdXJjZVByb2plY3RzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiY2MzMmQ5ODBiOTc1NmE2NWI3MzFhYjRjYTI0ZTk0YjM4Zjk5N2YzNGM0ODNiODlmZDFhOTFjOGVjYjA3ODMwMyIsInNlbGVjdGVkIjoiY2MzMmQ5ODBiOTc1NmE2NWI3MzFhYjRjYTI0ZTk0YjM4Zjk5N2YzNGM0ODNiODlmZDFhOTFjOGVjYjA3ODMwMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc2V0U291cmNlUHJvamVjdHNcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiIxYmQ3M2ZjY2FkYzA5YTgxYWQyZjI5MDRlMTQ5YjM4MGZjN2NhMzU4YTk0Mjc2NTcxMDFhNzI1MWIxYTkxZWM0Iiwic2VsZWN0ZWQiOiIxYmQ3M2ZjY2FkYzA5YTgxYWQyZjI5MDRlMTQ5YjM4MGZjN2NhMzU4YTk0Mjc2NTcxMDFhNzI1MWIxYTkxZWM0IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzZXRTb3VyY2VQcm9qZWN0c1wiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJiZGU3YWI0MmI3NTRkNWIxOGMzZWExNWUxYWY5NzY2OGFjNDgwZTQ4NWU5OGY2MzViYmFiZTE1YzYxMGQ2Yzk1Iiwic2VsZWN0ZWQiOiJiZGU3YWI0MmI3NTRkNWIxOGMzZWExNWUxYWY5NzY2OGFjNDgwZTQ4NWU5OGY2MzViYmFiZTE1YzYxMGQ2Yzk1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzZXRTb3VyY2VQcm9qZWN0c1wiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc2V0U291cmNlUHJvamVjdHNcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMzY4NGQ0M2U1NGFlOWI0MTJkMWExYWE1YjM4N2YxYzU3ZWZmMmMwMzY4ZjgyYjJkOTY3MjlhZjZkMmY3ZjIxMSIsInNlbGVjdGVkIjoiMzY4NGQ0M2U1NGFlOWI0MTJkMWExYWE1YjM4N2YxYzU3ZWZmMmMwMzY4ZjgyYjJkOTY3MjlhZjZkMmY3ZjIxMSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc2V0U291cmNlUHJvamVjdHNcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXNldFNvdXJjZVByb2plY3RzXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXNldFNvdXJjZVByb2plY3RzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzZXRTb3VyY2VQcm9qZWN0c1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJkMzBiYWRhZGY2MjhhMDNlZjk5YmU5ODllYmQ0ZWU5N2ZkNzRjZDMzMzlkN2EzMjE2YWFlMDA4NTdhMWQ4NTVmIiwic2VsZWN0ZWQiOiJkMzBiYWRhZGY2MjhhMDNlZjk5YmU5ODllYmQ0ZWU5N2ZkNzRjZDMzMzlkN2EzMjE2YWFlMDA4NTdhMWQ4NTVmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzZXRTb3VyY2VQcm9qZWN0c1wiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc2V0U291cmNlUHJvamVjdHNcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXNldFNvdXJjZVByb2plY3RzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc2V0U291cmNlUHJvamVjdHNcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzZXRTb3VyY2VQcm9qZWN0c1wiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzZXRTb3VyY2VQcm9qZWN0c1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc2V0U291cmNlUHJvamVjdHNcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI5N2ZhMjgyYTQ1OTQ2MDhmYjBjNDhlYzA3OTcyZjI1ZTY0ZTA5YzgxYmFlZmQ5YmUxMDEyNTljZjAwNDE3YzZmIiwic2VsZWN0ZWQiOiI5N2ZhMjgyYTQ1OTQ2MDhmYjBjNDhlYzA3OTcyZjI1ZTY0ZTA5YzgxYmFlZmQ5YmUxMDEyNTljZjAwNDE3YzZmIiwiY29uZmlybWVkIjp0cnVlfX0 -->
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
