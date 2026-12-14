---
fileName: "[constants.ts](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/config/constants.ts)"
componentType: generic
Status: alpha
Platforms: Both
lastReviewed: 2026-12-14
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
<!-- id:example -->
### Usage example

```ts
reloadComponentKinds();
```
<!-- /id:example -->
<!-- odm:example-hash:dd0dc91300670374a4e8e73f6225f32b2242233d72d0ecc225b7c5cc68ddacf5 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `refreshComponentKinds`, `workspaceRuntime.setComponentKinds`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:b466a39d76d7ba4c364f14e2ed30e9a6b8a1570f06e9f117613db046f208d2d5 -->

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
<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
reloadSchedulerConstants(resource);
```
<!-- /id:example -->
<!-- odm:example-hash:0ae2d23abc8c7d605470061be79c6ded2280d83353e2cfb613e99f9ce99a657c -->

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


# reloadDocPropConstants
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
<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
reloadDocPropConstants(resource);
```
<!-- /id:example -->
<!-- odm:example-hash:dc9b71840b9969be01e4bea361f266e2bcda9e0721a06c59980b4a562267f35a -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `setDocPropConstants`, `getWatcherConfig`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:2fd8668b3c49efd3363ea16e6f4438424e90c0577dab2d7718b5f1c135f817bd -->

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
<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
reloadConstants(resource);
```
<!-- /id:example -->
<!-- odm:example-hash:515b747ce4a83feab8561858fa4c12a2f4d8f86b5b4ac6583d3c305682b2eafd -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `getWatcherConfig`, `workspaceRuntime.update`, `getAbsPath`, `config.srcRoots.map`, `setSourceFileExtensions`, `reloadComponentKinds`, `setDocPropConstants`, `setSchedulerConstants`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:8d031be93c6576c76a9bbd328ccdebc069cd942d997743b57932abffbf91f49d -->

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
<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
setSourceFileExtensions(extensions);
```
<!-- /id:example -->
<!-- odm:example-hash:2e5377c07db7c27d0eaf9a4e8a68bfe63d69fdd129e37acb59d1d1b3a95a0025 -->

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
vscode
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:c600edf6ce0739a94a591d68b4a42d84b76a117e0395a1bb88c36aa5ae9024d7 -->



---
<br>
<br>


# setDetectedSourceConfig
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
<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
setDetectedSourceConfig(languages, sourceFileExtensions, ignoreFileExtensions);
```
<!-- /id:example -->
<!-- odm:example-hash:89cd26f0b54c9441c09f23e3cda835d377fcd2b61e15ed9896ffbebff7d435dc -->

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
vscode
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:c600edf6ce0739a94a591d68b4a42d84b76a117e0395a1bb88c36aa5ae9024d7 -->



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
<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
initConstants(resource);
```
<!-- /id:example -->
<!-- odm:example-hash:001cc78c330b15f5916d12b6855b4d49a9eb4f428046c2675583b36a70ebc43a -->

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
vscode
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:c600edf6ce0739a94a591d68b4a42d84b76a117e0395a1bb88c36aa5ae9024d7 -->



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
vscode
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:c600edf6ce0739a94a591d68b4a42d84b76a117e0395a1bb88c36aa5ae9024d7 -->



---
<br>
<br>

<!-- component-type:generic -->

<!-- odm:generated-baseline:eyJbXCJyZWxvYWRDb21wb25lbnRLaW5kc1wiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjdhMDgyODU0OGY0MjM1Yjg5MzNhMzhlYWM5NTJmMGUwYjg0MjE1NGQwNTM3OWU1ZjU4MThlODhkNDAyZDVhNjEiLCJzZWxlY3RlZCI6IjdhMDgyODU0OGY0MjM1Yjg5MzNhMzhlYWM5NTJmMGUwYjg0MjE1NGQwNTM3OWU1ZjU4MThlODhkNDAyZDVhNjEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWxvYWRDb21wb25lbnRLaW5kc1wiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiIwNzgyOGJhYzJlOTc2Y2U1NjE3YjA2NGRmYTg2NTFjYTlhOGFlZjM0Y2FmNTAyZWU5ZjJiYzVlYzVlMTk2ODhiIiwic2VsZWN0ZWQiOiIwNzgyOGJhYzJlOTc2Y2U1NjE3YjA2NGRmYTg2NTFjYTlhOGFlZjM0Y2FmNTAyZWU5ZjJiYzVlYzVlMTk2ODhiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVsb2FkQ29tcG9uZW50S2luZHNcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWxvYWRDb21wb25lbnRLaW5kc1wiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIzNjg0ZDQzZTU0YWU5YjQxMmQxYTFhYTViMzg3ZjFjNTdlZmYyYzAzNjhmODJiMmQ5NjcyOWFmNmQyZjdmMjExIiwic2VsZWN0ZWQiOiIzNjg0ZDQzZTU0YWU5YjQxMmQxYTFhYTViMzg3ZjFjNTdlZmYyYzAzNjhmODJiMmQ5NjcyOWFmNmQyZjdmMjExIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVsb2FkQ29tcG9uZW50S2luZHNcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWxvYWRDb21wb25lbnRLaW5kc1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJkZDBkYzkxMzAwNjcwMzc0YTRlOGU3M2Y2MjI1ZjMyYjIyNDIyMzNkNzJkMGVjYzIyNWI3YzVjYzY4ZGRhY2Y1Iiwic2VsZWN0ZWQiOiJkZDBkYzkxMzAwNjcwMzc0YTRlOGU3M2Y2MjI1ZjMyYjIyNDIyMzNkNzJkMGVjYzIyNWI3YzVjYzY4ZGRhY2Y1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVsb2FkQ29tcG9uZW50S2luZHNcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWxvYWRDb21wb25lbnRLaW5kc1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiYjQ2NmEzOWQ3NmQ3YmE0YzM2NGYxNGUyZWQzMGU5YTZiOGExNTcwZjA2ZTlmMTE3NjEzZGIwNDZmMjA4ZDJkNSIsInNlbGVjdGVkIjoiYjQ2NmEzOWQ3NmQ3YmE0YzM2NGYxNGUyZWQzMGU5YTZiOGExNTcwZjA2ZTlmMTE3NjEzZGIwNDZmMjA4ZDJkNSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbG9hZENvbXBvbmVudEtpbmRzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbG9hZENvbXBvbmVudEtpbmRzXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbG9hZENvbXBvbmVudEtpbmRzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWxvYWRDb21wb25lbnRLaW5kc1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiZjg5Mzc1YzdkYTE3YzhiNzUzMWEwYTE2YTU2YWFhMGZkMDUzMWJkYTc2NWUxY2NlNzg1YjgwYWE1MDVlNDIwOCIsInNlbGVjdGVkIjoiZjg5Mzc1YzdkYTE3YzhiNzUzMWEwYTE2YTU2YWFhMGZkMDUzMWJkYTc2NWUxY2NlNzg1YjgwYWE1MDVlNDIwOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbG9hZENvbXBvbmVudEtpbmRzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNjkzNmVkMTc4YTU3OTViOTZhOTlhYmIyZDVhYzAzNzI5NzYzMDU1YjMwMzlhNjQ2ZThlNTNiYmIzZDk5ZjMyMyIsInNlbGVjdGVkIjoiNjkzNmVkMTc4YTU3OTViOTZhOTlhYmIyZDVhYzAzNzI5NzYzMDU1YjMwMzlhNjQ2ZThlNTNiYmIzZDk5ZjMyMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbG9hZFNjaGVkdWxlckNvbnN0YW50c1wiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjM5NzU3ZGJkM2E5YzU5OWU4OGJlNjY5NWQ2OWFkNDc4YzJhYWYyMTg3N2VlYTkzYzE3YmMwNTM1MDBjY2ZlN2EiLCJzZWxlY3RlZCI6IjM5NzU3ZGJkM2E5YzU5OWU4OGJlNjY5NWQ2OWFkNDc4YzJhYWYyMTg3N2VlYTkzYzE3YmMwNTM1MDBjY2ZlN2EiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWxvYWRTY2hlZHVsZXJDb25zdGFudHNcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiNzIyZTkyN2U5MDlhMjQ4MDdkNDNiMTQ3NDhkMTU1NjM2ODU1ZWFkNzI3YThlYzI4YTllNGNmNDUzYjliNTAzYyIsInNlbGVjdGVkIjoiNzIyZTkyN2U5MDlhMjQ4MDdkNDNiMTQ3NDhkMTU1NjM2ODU1ZWFkNzI3YThlYzI4YTllNGNmNDUzYjliNTAzYyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbG9hZFNjaGVkdWxlckNvbnN0YW50c1wiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbG9hZFNjaGVkdWxlckNvbnN0YW50c1wiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVsb2FkU2NoZWR1bGVyQ29uc3RhbnRzXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVsb2FkU2NoZWR1bGVyQ29uc3RhbnRzXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6IjI0ODdlMjdhYTQ0ZGMyZDQ1OGViMTA1NzJlNjE1YTExMDcwN2YzNTQwM2VmNmMwNDk2N2FjMzgzNjVhODQzYjciLCJzZWxlY3RlZCI6IjI0ODdlMjdhYTQ0ZGMyZDQ1OGViMTA1NzJlNjE1YTExMDcwN2YzNTQwM2VmNmMwNDk2N2FjMzgzNjVhODQzYjciLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWxvYWRTY2hlZHVsZXJDb25zdGFudHNcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWxvYWRTY2hlZHVsZXJDb25zdGFudHNcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMzY4NGQ0M2U1NGFlOWI0MTJkMWExYWE1YjM4N2YxYzU3ZWZmMmMwMzY4ZjgyYjJkOTY3MjlhZjZkMmY3ZjIxMSIsInNlbGVjdGVkIjoiMzY4NGQ0M2U1NGFlOWI0MTJkMWExYWE1YjM4N2YxYzU3ZWZmMmMwMzY4ZjgyYjJkOTY3MjlhZjZkMmY3ZjIxMSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbG9hZFNjaGVkdWxlckNvbnN0YW50c1wiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbG9hZFNjaGVkdWxlckNvbnN0YW50c1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwYWUyZDIzYWJjOGM3ZDYwNTQ3MDA2MWJlNzljNmRlZDIyODBkODMzNTNlMmNmYjYxM2U5OWY5Y2U5OWE2NTdjIiwic2VsZWN0ZWQiOiIwYWUyZDIzYWJjOGM3ZDYwNTQ3MDA2MWJlNzljNmRlZDIyODBkODMzNTNlMmNmYjYxM2U5OWY5Y2U5OWE2NTdjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVsb2FkU2NoZWR1bGVyQ29uc3RhbnRzXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVsb2FkU2NoZWR1bGVyQ29uc3RhbnRzXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiI1M2I4NWJiMjYwMzU0OGNkMzA0ZjVlMWEzOTAxOTY1OTVlZTI3OWEzNjgyY2YxZjU5YzgwZTcyNmM1NGZmYmQ4Iiwic2VsZWN0ZWQiOiI1M2I4NWJiMjYwMzU0OGNkMzA0ZjVlMWEzOTAxOTY1OTVlZTI3OWEzNjgyY2YxZjU5YzgwZTcyNmM1NGZmYmQ4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVsb2FkU2NoZWR1bGVyQ29uc3RhbnRzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbG9hZFNjaGVkdWxlckNvbnN0YW50c1wiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWxvYWRTY2hlZHVsZXJDb25zdGFudHNcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbG9hZFNjaGVkdWxlckNvbnN0YW50c1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMTg3MjJkMzZhNmU0ZWU4M2E0Mjc5ZWYzNTJhN2E5ZGQ4YmM4OWE2N2YzZTJjYmY0ZDE0YzNhZGM0ODMyZmI4NyIsInNlbGVjdGVkIjoiMTg3MjJkMzZhNmU0ZWU4M2E0Mjc5ZWYzNTJhN2E5ZGQ4YmM4OWE2N2YzZTJjYmY0ZDE0YzNhZGM0ODMyZmI4NyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbG9hZFNjaGVkdWxlckNvbnN0YW50c1wiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJzZWxlY3RlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWxvYWREb2NQcm9wQ29uc3RhbnRzXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiODgwYzg3NmVhYThmMzY0MDU3MDc2MWY4YWIxNGU5ZGRlZDBlZjQ4ZjdmMDQ3NzRjODZkZGMxZTA2MWJlOWRiYSIsInNlbGVjdGVkIjoiODgwYzg3NmVhYThmMzY0MDU3MDc2MWY4YWIxNGU5ZGRlZDBlZjQ4ZjdmMDQ3NzRjODZkZGMxZTA2MWJlOWRiYSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbG9hZERvY1Byb3BDb25zdGFudHNcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiNjU1Njg1ZGE2NTY0OWQ5NDFjZDYwODc3MDQzZWZmODIwYjQxNmQ0MTY4ZjlhZGEzZjNhZTYzODEyODQ5OWZiZiIsInNlbGVjdGVkIjoiNjU1Njg1ZGE2NTY0OWQ5NDFjZDYwODc3MDQzZWZmODIwYjQxNmQ0MTY4ZjlhZGEzZjNhZTYzODEyODQ5OWZiZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbG9hZERvY1Byb3BDb25zdGFudHNcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWxvYWREb2NQcm9wQ29uc3RhbnRzXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWxvYWREb2NQcm9wQ29uc3RhbnRzXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVsb2FkRG9jUHJvcENvbnN0YW50c1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiJlZTZhNzRiYTY3OGUzNzI0Zjc0NWU3NzE5ZmJlYWI2YmI1MzI0NTYzMmRlYjkwYjE0YzkyMTVhNjUxODE5NGY0Iiwic2VsZWN0ZWQiOiJlZTZhNzRiYTY3OGUzNzI0Zjc0NWU3NzE5ZmJlYWI2YmI1MzI0NTYzMmRlYjkwYjE0YzkyMTVhNjUxODE5NGY0IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVsb2FkRG9jUHJvcENvbnN0YW50c1wiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbG9hZERvY1Byb3BDb25zdGFudHNcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMzY4NGQ0M2U1NGFlOWI0MTJkMWExYWE1YjM4N2YxYzU3ZWZmMmMwMzY4ZjgyYjJkOTY3MjlhZjZkMmY3ZjIxMSIsInNlbGVjdGVkIjoiMzY4NGQ0M2U1NGFlOWI0MTJkMWExYWE1YjM4N2YxYzU3ZWZmMmMwMzY4ZjgyYjJkOTY3MjlhZjZkMmY3ZjIxMSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbG9hZERvY1Byb3BDb25zdGFudHNcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWxvYWREb2NQcm9wQ29uc3RhbnRzXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6ImRjOWI3MTg0MGI5OTY5YmUwMWU0YmVhMzYxZjI2NmUyYmNkYTllMDcyMWEwNmM1OTk4MGI0YTU2MjI2N2YzNWEiLCJzZWxlY3RlZCI6ImRjOWI3MTg0MGI5OTY5YmUwMWU0YmVhMzYxZjI2NmUyYmNkYTllMDcyMWEwNmM1OTk4MGI0YTU2MjI2N2YzNWEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWxvYWREb2NQcm9wQ29uc3RhbnRzXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVsb2FkRG9jUHJvcENvbnN0YW50c1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMmZkODY2OGIzYzQ5ZWZkMzM2M2VhMTZlNmY0NDM4NDI0ZTkwYzA1NzdkYWIyZDc3MThiNWYxYzEzNWY4MTdiZCIsInNlbGVjdGVkIjoiMmZkODY2OGIzYzQ5ZWZkMzM2M2VhMTZlNmY0NDM4NDI0ZTkwYzA1NzdkYWIyZDc3MThiNWYxYzEzNWY4MTdiZCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbG9hZERvY1Byb3BDb25zdGFudHNcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVsb2FkRG9jUHJvcENvbnN0YW50c1wiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWxvYWREb2NQcm9wQ29uc3RhbnRzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWxvYWREb2NQcm9wQ29uc3RhbnRzXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIxODcyMmQzNmE2ZTRlZTgzYTQyNzllZjM1MmE3YTlkZDhiYzg5YTY3ZjNlMmNiZjRkMTRjM2FkYzQ4MzJmYjg3Iiwic2VsZWN0ZWQiOiIxODcyMmQzNmE2ZTRlZTgzYTQyNzllZjM1MmE3YTlkZDhiYzg5YTY3ZjNlMmNiZjRkMTRjM2FkYzQ4MzJmYjg3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVsb2FkRG9jUHJvcENvbnN0YW50c1wiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJzZWxlY3RlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWxvYWRDb25zdGFudHNcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiJjNmY0MmJmNzU4YWY5ZWRhM2VjNzU5ZjkzNTZkYWNmOTNjN2Y4ZDkzZDFkZDU0Yjk5YTNjZGIxYzYzYjBmYzVhIiwic2VsZWN0ZWQiOiJjNmY0MmJmNzU4YWY5ZWRhM2VjNzU5ZjkzNTZkYWNmOTNjN2Y4ZDkzZDFkZDU0Yjk5YTNjZGIxYzYzYjBmYzVhIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVsb2FkQ29uc3RhbnRzXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjFkODJiOGI1YTA0MmM3NTY5ZGI3Njk0ZmM4YTk1YTRiNzM5YjUwNDNiOGIzZmMxMjAwYTBkM2E5MDdiYTljMDkiLCJzZWxlY3RlZCI6IjFkODJiOGI1YTA0MmM3NTY5ZGI3Njk0ZmM4YTk1YTRiNzM5YjUwNDNiOGIzZmMxMjAwYTBkM2E5MDdiYTljMDkiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWxvYWRDb25zdGFudHNcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWxvYWRDb25zdGFudHNcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbG9hZENvbnN0YW50c1wiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbG9hZENvbnN0YW50c1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiJiMDI5OGY2ODA5NjE5ZDIwMTg0MTM2OTcwYWRjZmFmZjEwYzk2YzdjYzNmNGU0NTA4ZGRhZmZjM2UxMDM0YjY0Iiwic2VsZWN0ZWQiOiJiMDI5OGY2ODA5NjE5ZDIwMTg0MTM2OTcwYWRjZmFmZjEwYzk2YzdjYzNmNGU0NTA4ZGRhZmZjM2UxMDM0YjY0IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVsb2FkQ29uc3RhbnRzXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVsb2FkQ29uc3RhbnRzXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjM2ODRkNDNlNTRhZTliNDEyZDFhMWFhNWIzODdmMWM1N2VmZjJjMDM2OGY4MmIyZDk2NzI5YWY2ZDJmN2YyMTEiLCJzZWxlY3RlZCI6IjM2ODRkNDNlNTRhZTliNDEyZDFhMWFhNWIzODdmMWM1N2VmZjJjMDM2OGY4MmIyZDk2NzI5YWY2ZDJmN2YyMTEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWxvYWRDb25zdGFudHNcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWxvYWRDb25zdGFudHNcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiNTE1Yjc0N2NlNGE4M2ZlYWI4NTYxODU4ZmE0YzEyYTJmNGQ4Zjg2YjViNGFjNjU4M2QzYzMwNTY4MmIyZWFmZCIsInNlbGVjdGVkIjoiNTE1Yjc0N2NlNGE4M2ZlYWI4NTYxODU4ZmE0YzEyYTJmNGQ4Zjg2YjViNGFjNjU4M2QzYzMwNTY4MmIyZWFmZCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbG9hZENvbnN0YW50c1wiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbG9hZENvbnN0YW50c1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiOGQwMzFiZTkzYzY1NzZjNzZhOWJiZDMyOGNjZGViYzA2OWNkOTQyZDk5Nzc0M2I1NzkzMmFiZmZiZjkxZjQ5ZCIsInNlbGVjdGVkIjoiOGQwMzFiZTkzYzY1NzZjNzZhOWJiZDMyOGNjZGViYzA2OWNkOTQyZDk5Nzc0M2I1NzkzMmFiZmZiZjkxZjQ5ZCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbG9hZENvbnN0YW50c1wiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWxvYWRDb25zdGFudHNcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVsb2FkQ29uc3RhbnRzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWxvYWRDb25zdGFudHNcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImI5YTE5YzZmMjA3YWM5Y2FiZjgwNTAyNTE3NDBmZmIzZDYxMjQzMzQ2YjNiZTYyN2E1NGQyNTc0OWM3MzgzYTEiLCJzZWxlY3RlZCI6ImI5YTE5YzZmMjA3YWM5Y2FiZjgwNTAyNTE3NDBmZmIzZDYxMjQzMzQ2YjNiZTYyN2E1NGQyNTc0OWM3MzgzYTEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWxvYWRDb25zdGFudHNcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI2OTM2ZWQxNzhhNTc5NWI5NmE5OWFiYjJkNWFjMDM3Mjk3NjMwNTViMzAzOWE2NDZlOGU1M2JiYjNkOTlmMzIzIiwic2VsZWN0ZWQiOiI2OTM2ZWQxNzhhNTc5NWI5NmE5OWFiYjJkNWFjMDM3Mjk3NjMwNTViMzAzOWE2NDZlOGU1M2JiYjNkOTlmMzIzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0U291cmNlRmlsZUV4dGVuc2lvbnNcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiJhODczNDEzYmZiNTgxNTQ3ZWI5MzhhMzQ2MmU2YTNlNGE1OGZjZTcyOGI1YzY3Zjc5OWRiMmMyMzIzMTFiMDMyIiwic2VsZWN0ZWQiOiJhODczNDEzYmZiNTgxNTQ3ZWI5MzhhMzQ2MmU2YTNlNGE1OGZjZTcyOGI1YzY3Zjc5OWRiMmMyMzIzMTFiMDMyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0U291cmNlRmlsZUV4dGVuc2lvbnNcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiN2M2ZmY3ODU2YmFhYjJhMjQ5YjNjNTZmYzdjZmIzNTUwYTljMDBhMjllMjYxMmNkOTgzZjM1YTAyNDMxNmRhOSIsInNlbGVjdGVkIjoiN2M2ZmY3ODU2YmFhYjJhMjQ5YjNjNTZmYzdjZmIzNTUwYTljMDBhMjllMjYxMmNkOTgzZjM1YTAyNDMxNmRhOSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldFNvdXJjZUZpbGVFeHRlbnNpb25zXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0U291cmNlRmlsZUV4dGVuc2lvbnNcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldFNvdXJjZUZpbGVFeHRlbnNpb25zXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0U291cmNlRmlsZUV4dGVuc2lvbnNcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNWQ5MTBjYzNjZDBkNjg1YTFhMjMyYjVmODE1YmY3Nzg0OTY3ZmY1Y2QyOWM0NWViZThmM2VhNWZmZTAzZjdiYiIsInNlbGVjdGVkIjoiNWQ5MTBjYzNjZDBkNjg1YTFhMjMyYjVmODE1YmY3Nzg0OTY3ZmY1Y2QyOWM0NWViZThmM2VhNWZmZTAzZjdiYiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldFNvdXJjZUZpbGVFeHRlbnNpb25zXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0U291cmNlRmlsZUV4dGVuc2lvbnNcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMzY4NGQ0M2U1NGFlOWI0MTJkMWExYWE1YjM4N2YxYzU3ZWZmMmMwMzY4ZjgyYjJkOTY3MjlhZjZkMmY3ZjIxMSIsInNlbGVjdGVkIjoiMzY4NGQ0M2U1NGFlOWI0MTJkMWExYWE1YjM4N2YxYzU3ZWZmMmMwMzY4ZjgyYjJkOTY3MjlhZjZkMmY3ZjIxMSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldFNvdXJjZUZpbGVFeHRlbnNpb25zXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0U291cmNlRmlsZUV4dGVuc2lvbnNcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMmU1Mzc3YzA3ZGI3YzI3ZDBlYWY5YTRlOGE2OGJmZTYzZDY5ZmRkMTI5ZTM3YWNiNTlkMWQxYjNhOTVhMDAyNSIsInNlbGVjdGVkIjoiMmU1Mzc3YzA3ZGI3YzI3ZDBlYWY5YTRlOGE2OGJmZTYzZDY5ZmRkMTI5ZTM3YWNiNTlkMWQxYjNhOTVhMDAyNSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldFNvdXJjZUZpbGVFeHRlbnNpb25zXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0U291cmNlRmlsZUV4dGVuc2lvbnNcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6ImIyN2IzNjdhNDMzOTcyZDdkNmU5YTNjYmU1ZTM0MjBjMWE2Y2JmNmE1OWVkZTg5ZDIxMTRhMGI5OGRkZGEzMDkiLCJzZWxlY3RlZCI6ImIyN2IzNjdhNDMzOTcyZDdkNmU5YTNjYmU1ZTM0MjBjMWE2Y2JmNmE1OWVkZTg5ZDIxMTRhMGI5OGRkZGEzMDkiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXRTb3VyY2VGaWxlRXh0ZW5zaW9uc1wiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXRTb3VyY2VGaWxlRXh0ZW5zaW9uc1wiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXRTb3VyY2VGaWxlRXh0ZW5zaW9uc1wiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0U291cmNlRmlsZUV4dGVuc2lvbnNcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImM2MDBlZGY2Y2UwNzM5YTk0YTU5MWQ2OGI0YTQyZDg0Yjc2YTExN2UwMzk1YTFiYjg4YzM2YWE1YWU5MDI0ZDciLCJzZWxlY3RlZCI6ImM2MDBlZGY2Y2UwNzM5YTk0YTU5MWQ2OGI0YTQyZDg0Yjc2YTExN2UwMzk1YTFiYjg4YzM2YWE1YWU5MDI0ZDciLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXRTb3VyY2VGaWxlRXh0ZW5zaW9uc1wiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJzZWxlY3RlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXREZXRlY3RlZFNvdXJjZUNvbmZpZ1wiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6ImUxZDI4ZTFmNzM5ZGQ5MWNhZTAzZmM5NzBlYzg0MTQ4NGNiNzY5OWZlYTI3MmY3MzFmODYwYjIyNDc0Y2YzNzciLCJzZWxlY3RlZCI6ImUxZDI4ZTFmNzM5ZGQ5MWNhZTAzZmM5NzBlYzg0MTQ4NGNiNzY5OWZlYTI3MmY3MzFmODYwYjIyNDc0Y2YzNzciLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXREZXRlY3RlZFNvdXJjZUNvbmZpZ1wiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiI1YjJkNDBhYjk5ZTA2OTc0MTQxMmY1ODNiYWYwYTVkNDZjOTI2NDhiOGU4NWQ0N2Y1MWU3MThmZmExZjZkNjcwIiwic2VsZWN0ZWQiOiI1YjJkNDBhYjk5ZTA2OTc0MTQxMmY1ODNiYWYwYTVkNDZjOTI2NDhiOGU4NWQ0N2Y1MWU3MThmZmExZjZkNjcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0RGV0ZWN0ZWRTb3VyY2VDb25maWdcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXREZXRlY3RlZFNvdXJjZUNvbmZpZ1wiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0RGV0ZWN0ZWRTb3VyY2VDb25maWdcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXREZXRlY3RlZFNvdXJjZUNvbmZpZ1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiIzOTFiYWMwOWI1MDI0MTYyNjdkNTNhMWFhNWVhNjE0MzUyNGUxMzE3MDM3NjNkNzY3NWE5NDY1ZDk4M2NkZTU2Iiwic2VsZWN0ZWQiOiIzOTFiYWMwOWI1MDI0MTYyNjdkNTNhMWFhNWVhNjE0MzUyNGUxMzE3MDM3NjNkNzY3NWE5NDY1ZDk4M2NkZTU2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0RGV0ZWN0ZWRTb3VyY2VDb25maWdcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXREZXRlY3RlZFNvdXJjZUNvbmZpZ1wiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIzNjg0ZDQzZTU0YWU5YjQxMmQxYTFhYTViMzg3ZjFjNTdlZmYyYzAzNjhmODJiMmQ5NjcyOWFmNmQyZjdmMjExIiwic2VsZWN0ZWQiOiIzNjg0ZDQzZTU0YWU5YjQxMmQxYTFhYTViMzg3ZjFjNTdlZmYyYzAzNjhmODJiMmQ5NjcyOWFmNmQyZjdmMjExIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0RGV0ZWN0ZWRTb3VyY2VDb25maWdcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXREZXRlY3RlZFNvdXJjZUNvbmZpZ1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiI4OWNkMjZmMGI1NGM5NDQxYzA5ZjIzZTNjZGE4MzVkMzc3ZmNkMmI2MWUxNWVkOTg5NmZmYmViZmY3ZDQzNWRjIiwic2VsZWN0ZWQiOiI4OWNkMjZmMGI1NGM5NDQxYzA5ZjIzZTNjZGE4MzVkMzc3ZmNkMmI2MWUxNWVkOTg5NmZmYmViZmY3ZDQzNWRjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0RGV0ZWN0ZWRTb3VyY2VDb25maWdcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXREZXRlY3RlZFNvdXJjZUNvbmZpZ1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiNTgxMjgxNjk4NDNlNGNlNDljNTlmMDQ3ODcxOWM2NDczMmVkYzllZjAwODdmYjQ5OGI5NjdlMTgyMGIxZDhmNiIsInNlbGVjdGVkIjoiNTgxMjgxNjk4NDNlNGNlNDljNTlmMDQ3ODcxOWM2NDczMmVkYzllZjAwODdmYjQ5OGI5NjdlMTgyMGIxZDhmNiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldERldGVjdGVkU291cmNlQ29uZmlnXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldERldGVjdGVkU291cmNlQ29uZmlnXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldERldGVjdGVkU291cmNlQ29uZmlnXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXREZXRlY3RlZFNvdXJjZUNvbmZpZ1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYzYwMGVkZjZjZTA3MzlhOTRhNTkxZDY4YjRhNDJkODRiNzZhMTE3ZTAzOTVhMWJiODhjMzZhYTVhZTkwMjRkNyIsInNlbGVjdGVkIjoiYzYwMGVkZjZjZTA3MzlhOTRhNTkxZDY4YjRhNDJkODRiNzZhMTE3ZTAzOTVhMWJiODhjMzZhYTVhZTkwMjRkNyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldERldGVjdGVkU291cmNlQ29uZmlnXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNjkzNmVkMTc4YTU3OTViOTZhOTlhYmIyZDVhYzAzNzI5NzYzMDU1YjMwMzlhNjQ2ZThlNTNiYmIzZDk5ZjMyMyIsInNlbGVjdGVkIjoiNjkzNmVkMTc4YTU3OTViOTZhOTlhYmIyZDVhYzAzNzI5NzYzMDU1YjMwMzlhNjQ2ZThlNTNiYmIzZDk5ZjMyMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImluaXRDb25zdGFudHNcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiJmN2JkNGYwNGY5NDI4NjA2NTYwOWVmYzc0YjlhYTljNDdiZmQ1MWExYmQwZTEyZDMwNGM4MGY5MmNhZTQ4NWYzIiwic2VsZWN0ZWQiOiJmN2JkNGYwNGY5NDI4NjA2NTYwOWVmYzc0YjlhYTljNDdiZmQ1MWExYmQwZTEyZDMwNGM4MGY5MmNhZTQ4NWYzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW5pdENvbnN0YW50c1wiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJkNTQ0YjFmYmQ3ODJhYmI5NTg3MWRjZDQ3ZjAyZDY3YTc0NWQ2MzJhNDBjOGZkNjM5Mjk5YTM3NWEwODAyZDlhIiwic2VsZWN0ZWQiOiJkNTQ0YjFmYmQ3ODJhYmI5NTg3MWRjZDQ3ZjAyZDY3YTc0NWQ2MzJhNDBjOGZkNjM5Mjk5YTM3NWEwODAyZDlhIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW5pdENvbnN0YW50c1wiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImluaXRDb25zdGFudHNcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImluaXRDb25zdGFudHNcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbml0Q29uc3RhbnRzXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6IjgzNmJjNDc2ZDUwYzNiNDYyN2Y4NjZjNThkYzI5NDI4ZjgzMWE3YTViYjBiYTZjM2Y2ZjExNjFhMGY3MzcyNWEiLCJzZWxlY3RlZCI6IjgzNmJjNDc2ZDUwYzNiNDYyN2Y4NjZjNThkYzI5NDI4ZjgzMWE3YTViYjBiYTZjM2Y2ZjExNjFhMGY3MzcyNWEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbml0Q29uc3RhbnRzXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW5pdENvbnN0YW50c1wiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIzNjg0ZDQzZTU0YWU5YjQxMmQxYTFhYTViMzg3ZjFjNTdlZmYyYzAzNjhmODJiMmQ5NjcyOWFmNmQyZjdmMjExIiwic2VsZWN0ZWQiOiIzNjg0ZDQzZTU0YWU5YjQxMmQxYTFhYTViMzg3ZjFjNTdlZmYyYzAzNjhmODJiMmQ5NjcyOWFmNmQyZjdmMjExIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW5pdENvbnN0YW50c1wiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImluaXRDb25zdGFudHNcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDAxY2M3OGMzMzBiMTVmNTkxNmQxMmI2ODU1YjRkNDlhOWViNGY0MjgwNDZjMjY3NTU4M2IzNmE3MGViYzQzYSIsInNlbGVjdGVkIjoiMDAxY2M3OGMzMzBiMTVmNTkxNmQxMmI2ODU1YjRkNDlhOWViNGY0MjgwNDZjMjY3NTU4M2IzNmE3MGViYzQzYSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImluaXRDb25zdGFudHNcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbml0Q29uc3RhbnRzXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIxOTk5YzYzNTRjODBkNmY3MGJhNjJmZGRiYzI1ZTVkNTlhOTFmODZmZTRhN2FkNTY1ODhlYWUxYzI4NWUyMjRhIiwic2VsZWN0ZWQiOiIxOTk5YzYzNTRjODBkNmY3MGJhNjJmZGRiYzI1ZTVkNTlhOTFmODZmZTRhN2FkNTY1ODhlYWUxYzI4NWUyMjRhIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW5pdENvbnN0YW50c1wiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbml0Q29uc3RhbnRzXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImluaXRDb25zdGFudHNcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImluaXRDb25zdGFudHNcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImM2MDBlZGY2Y2UwNzM5YTk0YTU5MWQ2OGI0YTQyZDg0Yjc2YTExN2UwMzk1YTFiYjg4YzM2YWE1YWU5MDI0ZDciLCJzZWxlY3RlZCI6ImM2MDBlZGY2Y2UwNzM5YTk0YTU5MWQ2OGI0YTQyZDg0Yjc2YTExN2UwMzk1YTFiYjg4YzM2YWE1YWU5MDI0ZDciLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbml0Q29uc3RhbnRzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNjkzNmVkMTc4YTU3OTViOTZhOTlhYmIyZDVhYzAzNzI5NzYzMDU1YjMwMzlhNjQ2ZThlNTNiYmIzZDk5ZjMyMyIsInNlbGVjdGVkIjoiNjkzNmVkMTc4YTU3OTViOTZhOTlhYmIyZDVhYzAzNzI5NzYzMDU1YjMwMzlhNjQ2ZThlNTNiYmIzZDk5ZjMyMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFNvdXJjZVByb2plY3RzXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiMDc1ODFlNjBhYzVkZmUyNGRiMGNkODJhOTljZThhOTYxMzdmNmU5NDE0MmY3ZmUyZjZmNzM4ZjVlY2NiODlhMyIsInNlbGVjdGVkIjoiMDc1ODFlNjBhYzVkZmUyNGRiMGNkODJhOTljZThhOTYxMzdmNmU5NDE0MmY3ZmUyZjZmNzM4ZjVlY2NiODlhMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFNvdXJjZVByb2plY3RzXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjRjMzNkMjA4OGE4NzMyZGE5ZjhlODJkNjIyOTNmZTM4ZGVmNDc1N2FkMGExNzM1ZWIwNjljZDg2MjNjZGY4YTUiLCJzZWxlY3RlZCI6IjRjMzNkMjA4OGE4NzMyZGE5ZjhlODJkNjIyOTNmZTM4ZGVmNDc1N2FkMGExNzM1ZWIwNjljZDg2MjNjZGY4YTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRTb3VyY2VQcm9qZWN0c1wiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFNvdXJjZVByb2plY3RzXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjMzMDEwZDQ2YTQ5NjI1MDY1NzQ2OGYzMDdmYzgyNzQ4ZGRkZjJkODIzZmUzNjZjODFmYjkzM2YwN2Y2OTBiZDEiLCJzZWxlY3RlZCI6IjMzMDEwZDQ2YTQ5NjI1MDY1NzQ2OGYzMDdmYzgyNzQ4ZGRkZjJkODIzZmUzNjZjODFmYjkzM2YwN2Y2OTBiZDEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRTb3VyY2VQcm9qZWN0c1wiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFNvdXJjZVByb2plY3RzXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc4N2U3NTA4MGZkOGM2MTc4M2IwYzI5YzAyYzMyMDdjNGUxMDI5NjA4ZTc2NzhjMjRiMTQ4YmI4MjFlYzExODMiLCJzZWxlY3RlZCI6Ijc4N2U3NTA4MGZkOGM2MTc4M2IwYzI5YzAyYzMyMDdjNGUxMDI5NjA4ZTc2NzhjMjRiMTQ4YmI4MjFlYzExODMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRTb3VyY2VQcm9qZWN0c1wiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFNvdXJjZVByb2plY3RzXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjY2OTZmOGU4ZjM5NWY3ZWU1ODA5MzMxM2E5YmEwZjg4YWY5YTdmNjdjMjJiNjlkNzNlNDU0ZDBjZjAwYzQ4NzEiLCJzZWxlY3RlZCI6IjY2OTZmOGU4ZjM5NWY3ZWU1ODA5MzMxM2E5YmEwZjg4YWY5YTdmNjdjMjJiNjlkNzNlNDU0ZDBjZjAwYzQ4NzEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRTb3VyY2VQcm9qZWN0c1wiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFNvdXJjZVByb2plY3RzXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIxMDg4MGNiZjg2ZTg5OWI2NjY5NmQwOGUyNDI0M2QxYWQxMjljYTliMWQ0YjhjZjFmZDhhMTc4ZDk1YTlmY2M3Iiwic2VsZWN0ZWQiOiIxMDg4MGNiZjg2ZTg5OWI2NjY5NmQwOGUyNDI0M2QxYWQxMjljYTliMWQ0YjhjZjFmZDhhMTc4ZDk1YTlmY2M3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0U291cmNlUHJvamVjdHNcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0U291cmNlUHJvamVjdHNcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0U291cmNlUHJvamVjdHNcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFNvdXJjZVByb2plY3RzXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJiOGMzODQzMzIzOWRjNmU1ZWE4MWY5MGY3ZmE3YzAyZDRlMDFkZThmYjQ0MjY1NzE5OGQyM2I1MjAzNDU4MDFjIiwic2VsZWN0ZWQiOiJiOGMzODQzMzIzOWRjNmU1ZWE4MWY5MGY3ZmE3YzAyZDRlMDFkZThmYjQ0MjY1NzE5OGQyM2I1MjAzNDU4MDFjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0U291cmNlUHJvamVjdHNcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI2OTM2ZWQxNzhhNTc5NWI5NmE5OWFiYjJkNWFjMDM3Mjk3NjMwNTViMzAzOWE2NDZlOGU1M2JiYjNkOTlmMzIzIiwic2VsZWN0ZWQiOiI2OTM2ZWQxNzhhNTc5NWI5NmE5OWFiYjJkNWFjMDM3Mjk3NjMwNTViMzAzOWE2NDZlOGU1M2JiYjNkOTlmMzIzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzZXRTb3VyY2VQcm9qZWN0c1wiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjFiZDczZmNjYWRjMDlhODFhZDJmMjkwNGUxNDliMzgwZmM3Y2EzNThhOTQyNzY1NzEwMWE3MjUxYjFhOTFlYzQiLCJzZWxlY3RlZCI6IjFiZDczZmNjYWRjMDlhODFhZDJmMjkwNGUxNDliMzgwZmM3Y2EzNThhOTQyNzY1NzEwMWE3MjUxYjFhOTFlYzQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXNldFNvdXJjZVByb2plY3RzXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImJkZTdhYjQyYjc1NGQ1YjE4YzNlYTE1ZTFhZjk3NjY4YWM0ODBlNDg1ZTk4ZjYzNWJiYWJlMTVjNjEwZDZjOTUiLCJzZWxlY3RlZCI6ImJkZTdhYjQyYjc1NGQ1YjE4YzNlYTE1ZTFhZjk3NjY4YWM0ODBlNDg1ZTk4ZjYzNWJiYWJlMTVjNjEwZDZjOTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXNldFNvdXJjZVByb2plY3RzXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzZXRTb3VyY2VQcm9qZWN0c1wiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIzNjg0ZDQzZTU0YWU5YjQxMmQxYTFhYTViMzg3ZjFjNTdlZmYyYzAzNjhmODJiMmQ5NjcyOWFmNmQyZjdmMjExIiwic2VsZWN0ZWQiOiIzNjg0ZDQzZTU0YWU5YjQxMmQxYTFhYTViMzg3ZjFjNTdlZmYyYzAzNjhmODJiMmQ5NjcyOWFmNmQyZjdmMjExIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzZXRTb3VyY2VQcm9qZWN0c1wiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc2V0U291cmNlUHJvamVjdHNcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiZDMwYmFkYWRmNjI4YTAzZWY5OWJlOTg5ZWJkNGVlOTdmZDc0Y2QzMzM5ZDdhMzIxNmFhZTAwODU3YTFkODU1ZiIsInNlbGVjdGVkIjoiZDMwYmFkYWRmNjI4YTAzZWY5OWJlOTg5ZWJkNGVlOTdmZDc0Y2QzMzM5ZDdhMzIxNmFhZTAwODU3YTFkODU1ZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc2V0U291cmNlUHJvamVjdHNcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXNldFNvdXJjZVByb2plY3RzXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzZXRTb3VyY2VQcm9qZWN0c1wiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXNldFNvdXJjZVByb2plY3RzXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc2V0U291cmNlUHJvamVjdHNcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc2V0U291cmNlUHJvamVjdHNcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImM2MDBlZGY2Y2UwNzM5YTk0YTU5MWQ2OGI0YTQyZDg0Yjc2YTExN2UwMzk1YTFiYjg4YzM2YWE1YWU5MDI0ZDciLCJzZWxlY3RlZCI6ImM2MDBlZGY2Y2UwNzM5YTk0YTU5MWQ2OGI0YTQyZDg0Yjc2YTExN2UwMzk1YTFiYjg4YzM2YWE1YWU5MDI0ZDciLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXNldFNvdXJjZVByb2plY3RzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYzQ4YjIzNWM5Y2M1NjMwZmUzZTY3ZTUwMjAzMGNiMThjMjJmNzRhNGUzOTg3ZGQwM2MwNGYyMTU4Zjc1ZDM1MCIsInNlbGVjdGVkIjoiYzQ4YjIzNWM5Y2M1NjMwZmUzZTY3ZTUwMjAzMGNiMThjMjJmNzRhNGUzOTg3ZGQwM2MwNGYyMTU4Zjc1ZDM1MCIsImNvbmZpcm1lZCI6dHJ1ZX19 -->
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
