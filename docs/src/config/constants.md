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
<!-- id:function-returnDetails -->
Needs review.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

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
<!-- id:function-returnDetails -->
Needs review.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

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
<!-- id:function-returnDetails -->
Needs review.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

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
<!-- id:function-returnDetails -->
Needs review.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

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
Needs review.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->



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
<!-- id:function-returnDetails -->
Needs review.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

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

<!-- odm:excluded-functions:W1sicmVsb2FkRG9jdW1lbnRQcm9wZXJ0eUNvbnN0YW50cyIsIiMgcmVsb2FkRG9jdW1lbnRQcm9wZXJ0eUNvbnN0YW50c1xuLS0tXG48IS0tIGlkOmZ1bmN0aW9uRGVzY3JpcHRpb24gLS0-XG5SZWxvYWRzIHRoZSBkb2N1bWVudCBwcm9wZXJ0eSBjb25zdGFudHMgYnkgZmV0Y2hpbmcgdGhlIGxhdGVzdCB3YXRjaGVyIGNvbmZpZ3VyYXRpb24gZm9yIHRoZSBnaXZlbiByZXNvdXJjZS5cbjwhLS0gL2lkOmZ1bmN0aW9uRGVzY3JpcHRpb24gLS0-XG48IS0tIG9kbTpkZXNjcmlwdGlvbi1oYXNoOjY1NTY4NWRhNjU2NDlkOTQxY2Q2MDg3NzA0M2VmZjgyMGI0MTZkNDE2OGY5YWRhM2YzYWU2MzgxMjg0OTlmYmYgLS0-XG4jIyBBcmd1bWVudHNcbi0tLVxuPCEtLSBpZDpleHRlbmRzIC0tPlxuXG48IS0tIC9pZDpleHRlbmRzIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlIC0tPlxuPHRhYmxlPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWRlciAtLT5cbjx0cj5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFkZXIubmFtZSAtLT5cbjx0aCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-TmFtZTwvdGg-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmhlYWRlci5uYW1lIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWRlci50eXBlIC0tPlxuPHRoIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPlR5cGU8L3RoPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIudHlwZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFkZXIucmVxdWlyZWQgLS0-XG48dGggc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-UmVxdWlyZWQ8L3RoPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIucmVxdWlyZWQgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuaGVhZGVyLmRlZmF1bHQgLS0-XG48dGggc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-RGVmYXVsdDwvdGg-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmhlYWRlci5kZWZhdWx0IC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWRlci5kZXNjcmlwdGlvbiAtLT5cbjx0aCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-RGVzY3JpcHRpb248L3RoPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIuZGVzY3JpcHRpb24gLS0-XG48L3RyPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIgLS0-XG48IS0tIGlkOnByb3BzVGFibGUucmVzb3VyY2UgLS0-XG48dHI-XG48IS0tIGlkOnByb3BzVGFibGUucmVzb3VyY2UubmFtZSAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-PGNvZGU-cmVzb3VyY2U8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUucmVzb3VyY2UubmFtZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5yZXNvdXJjZS50eXBlIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPnZzY29kZS5VcmkgfCB1bmRlZmluZWQ8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUucmVzb3VyY2UudHlwZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5yZXNvdXJjZS5yZXEgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-ZmFsc2U8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUucmVzb3VyY2UucmVxIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLnJlc291cmNlLmRlZmF1bHQgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-LTwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5yZXNvdXJjZS5kZWZhdWx0IC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLnJlc291cmNlLmRlc2NpcHRpb24gLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPlRoZSByZXNvdXJjZSBVUkkgZm9yIHdoaWNoIHRvIHJlbG9hZCB0aGUgZG9jdW1lbnQgcHJvcGVydHkgY29uc3RhbnRzLjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLnJlc291cmNlLmRlc2NpcHRpb24gLS0-XG48L3RyPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5yZXNvdXJjZSAtLT5cbjwvdGFibGU-XG48IS0tIC9pZDpwcm9wc1RhYmxlIC0tPlxuXG48IS0tIGlkOnJldHVybnMgLS0-XG4jIyMgUmV0dXJuczogdm9pZFxuPCEtLSAvaWQ6cmV0dXJucyAtLT5cbjwhLS0gaWQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlscyAtLT5cbk5lZWRzIHJldmlldy5cbjwhLS0gL2lkOmZ1bmN0aW9uLXJldHVybkRldGFpbHMgLS0-XG48IS0tIG9kbTpmdW5jdGlvbi1kZXRhaWwtaGFzaDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzOmMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIgLS0-XG5cbjwhLS0gaWQ6ZXhhbXBsZSAtLT5cbiMjIyBVc2FnZSBleGFtcGxlXG5cbmBgYHRzXG4vLyBSZXBsYWNlIGFyZ3VtZW50IHBsYWNlaG9sZGVycyB3aXRoIHZhbHVlcyBmcm9tIHlvdXIgYXBwbGljYXRpb24uXG5yZWxvYWREb2N1bWVudFByb3BlcnR5Q29uc3RhbnRzKHJlc291cmNlKTtcbmBgYFxuPCEtLSAvaWQ6ZXhhbXBsZSAtLT5cbjwhLS0gb2RtOmV4YW1wbGUtaGFzaDo1OWNjNTE0ZjNjZmY4NDQ4NTE1YzljMzYyNWUwNGU0NWJlZDhlMTgyZTM4YjlkNTI0ODQyMjJiOWUxMjAwZDZhIC0tPlxuXG4jIyMgU2lkZSBlZmZlY3RzXG5cbjwhLS0gaWQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHMgLS0-XG5OZWVkcyByZXZpZXcuIE9ic2VydmVkIGNhbGxzOiBgc2V0RG9jdW1lbnRQcm9wZXJ0eUNvbnN0YW50c2AsIGBnZXRXYXRjaGVyQ29uZmlnYC5cbjwhLS0gL2lkOmZ1bmN0aW9uLXNpZGVFZmZlY3RzIC0tPlxuPCEtLSBvZG06ZnVuY3Rpb24tZGV0YWlsLWhhc2g6ZnVuY3Rpb24tc2lkZUVmZmVjdHM6NGUxZmFlOTRjZWM5N2Y3MDljMWJlYjFhMjA2ZTU0ZTQ2NzNlOWZhMzRkZTM3YzkxMGMyYjU4OWI3MDg1ZWU3NyAtLT5cblxuIyMjIEZhaWx1cmUgYmVoYXZpb3JcblxuPCEtLSBpZDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3IgLS0-XG5OZWVkcyByZXZpZXcuXG48IS0tIC9pZDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3IgLS0-XG48IS0tIG9kbTpmdW5jdGlvbi1kZXRhaWwtaGFzaDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3I6YzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiAtLT5cblxuIyMjIEVudmlyb25tZW50XG5cbjwhLS0gaWQ6ZnVuY3Rpb24tZW52aXJvbm1lbnQgLS0-XG5OZWVkcyByZXZpZXcuIE9ic2VydmVkIGltcG9ydHM6IGAuYC5cbjwhLS0gL2lkOmZ1bmN0aW9uLWVudmlyb25tZW50IC0tPlxuPCEtLSBvZG06ZnVuY3Rpb24tZGV0YWlsLWhhc2g6ZnVuY3Rpb24tZW52aXJvbm1lbnQ6MTg3MjJkMzZhNmU0ZWU4M2E0Mjc5ZWYzNTJhN2E5ZGQ4YmM4OWE2N2YzZTJjYmY0ZDE0YzNhZGM0ODMyZmI4NyAtLT5cblxuIyMjIEJ1Z3NcblxuXG4tLS1cbjxicj5cbjxicj5cblxuXG4iXSxbInNldERldGVjdGVkU291cmNlQ29uZmlndXJhdGlvbiIsIiMgc2V0RGV0ZWN0ZWRTb3VyY2VDb25maWd1cmF0aW9uXG4tLS1cbjwhLS0gaWQ6ZnVuY3Rpb25EZXNjcmlwdGlvbiAtLT5cblNldHMgdGhlIGRldGVjdGVkIHNvdXJjZSBjb25maWd1cmF0aW9uIGZvciB0aGUgY29uc3RhbnRzLlxuPCEtLSAvaWQ6ZnVuY3Rpb25EZXNjcmlwdGlvbiAtLT5cbjwhLS0gb2RtOmRlc2NyaXB0aW9uLWhhc2g6NWIyZDQwYWI5OWUwNjk3NDE0MTJmNTgzYmFmMGE1ZDQ2YzkyNjQ4YjhlODVkNDdmNTFlNzE4ZmZhMWY2ZDY3MCAtLT5cbiMjIEFyZ3VtZW50c1xuLS0tXG48IS0tIGlkOmV4dGVuZHMgLS0-XG5cbjwhLS0gL2lkOmV4dGVuZHMgLS0-XG48IS0tIGlkOnByb3BzVGFibGUgLS0-XG48dGFibGU-XG48IS0tIGlkOnByb3BzVGFibGUuaGVhZGVyIC0tPlxuPHRyPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWRlci5uYW1lIC0tPlxuPHRoIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTtcIj5OYW1lPC90aD5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhZGVyLm5hbWUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuaGVhZGVyLnR5cGUgLS0-XG48dGggc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-VHlwZTwvdGg-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmhlYWRlci50eXBlIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWRlci5yZXF1aXJlZCAtLT5cbjx0aCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj5SZXF1aXJlZDwvdGg-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmhlYWRlci5yZXF1aXJlZCAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFkZXIuZGVmYXVsdCAtLT5cbjx0aCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj5EZWZhdWx0PC90aD5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhZGVyLmRlZmF1bHQgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuaGVhZGVyLmRlc2NyaXB0aW9uIC0tPlxuPHRoIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTtcIj5EZXNjcmlwdGlvbjwvdGg-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmhlYWRlci5kZXNjcmlwdGlvbiAtLT5cbjwvdHI-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmhlYWRlciAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5sYW5ndWFnZXMgLS0-XG48dHI-XG48IS0tIGlkOnByb3BzVGFibGUubGFuZ3VhZ2VzLm5hbWUgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPjxjb2RlPmxhbmd1YWdlczwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5sYW5ndWFnZXMubmFtZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5sYW5ndWFnZXMudHlwZSAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj48Y29kZT5Tb3VyY2VMYW5ndWFnZVtdPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmxhbmd1YWdlcy50eXBlIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmxhbmd1YWdlcy5yZXEgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-dHJ1ZTwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5sYW5ndWFnZXMucmVxIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmxhbmd1YWdlcy5kZWZhdWx0IC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPi08L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUubGFuZ3VhZ2VzLmRlZmF1bHQgLS0-XG48IS0tIGlkOnByb3BzVGFibGUubGFuZ3VhZ2VzLmRlc2NpcHRpb24gLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPlRoZSBkZXRlY3RlZCBzb3VyY2UgbGFuZ3VhZ2VzLjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmxhbmd1YWdlcy5kZXNjaXB0aW9uIC0tPlxuPC90cj5cbjwhLS0gL2lkOnByb3BzVGFibGUubGFuZ3VhZ2VzIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLnNvdXJjZUZpbGVFeHRlbnNpb25zIC0tPlxuPHRyPlxuPCEtLSBpZDpwcm9wc1RhYmxlLnNvdXJjZUZpbGVFeHRlbnNpb25zLm5hbWUgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPjxjb2RlPnNvdXJjZUZpbGVFeHRlbnNpb25zPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLnNvdXJjZUZpbGVFeHRlbnNpb25zLm5hbWUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuc291cmNlRmlsZUV4dGVuc2lvbnMudHlwZSAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj48Y29kZT5zdHJpbmdbXTwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5zb3VyY2VGaWxlRXh0ZW5zaW9ucy50eXBlIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLnNvdXJjZUZpbGVFeHRlbnNpb25zLnJlcSAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj48Y29kZT50cnVlPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLnNvdXJjZUZpbGVFeHRlbnNpb25zLnJlcSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5zb3VyY2VGaWxlRXh0ZW5zaW9ucy5kZWZhdWx0IC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPi08L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUuc291cmNlRmlsZUV4dGVuc2lvbnMuZGVmYXVsdCAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5zb3VyY2VGaWxlRXh0ZW5zaW9ucy5kZXNjaXB0aW9uIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTtcIj5UaGUgZGV0ZWN0ZWQgc291cmNlIGZpbGUgZXh0ZW5zaW9ucy48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5zb3VyY2VGaWxlRXh0ZW5zaW9ucy5kZXNjaXB0aW9uIC0tPlxuPC90cj5cbjwhLS0gL2lkOnByb3BzVGFibGUuc291cmNlRmlsZUV4dGVuc2lvbnMgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuaWdub3JlRmlsZUV4dGVuc2lvbnMgLS0-XG48dHI-XG48IS0tIGlkOnByb3BzVGFibGUuaWdub3JlRmlsZUV4dGVuc2lvbnMubmFtZSAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-PGNvZGU-aWdub3JlRmlsZUV4dGVuc2lvbnM8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUuaWdub3JlRmlsZUV4dGVuc2lvbnMubmFtZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5pZ25vcmVGaWxlRXh0ZW5zaW9ucy50eXBlIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPnN0cmluZ1tdPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmlnbm9yZUZpbGVFeHRlbnNpb25zLnR5cGUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuaWdub3JlRmlsZUV4dGVuc2lvbnMucmVxIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPnRydWU8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUuaWdub3JlRmlsZUV4dGVuc2lvbnMucmVxIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmlnbm9yZUZpbGVFeHRlbnNpb25zLmRlZmF1bHQgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-LTwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5pZ25vcmVGaWxlRXh0ZW5zaW9ucy5kZWZhdWx0IC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmlnbm9yZUZpbGVFeHRlbnNpb25zLmRlc2NpcHRpb24gLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPlRoZSBkZXRlY3RlZCBpZ25vcmUgZmlsZSBleHRlbnNpb25zLjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmlnbm9yZUZpbGVFeHRlbnNpb25zLmRlc2NpcHRpb24gLS0-XG48L3RyPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5pZ25vcmVGaWxlRXh0ZW5zaW9ucyAtLT5cbjwvdGFibGU-XG48IS0tIC9pZDpwcm9wc1RhYmxlIC0tPlxuXG48IS0tIGlkOnJldHVybnMgLS0-XG4jIyMgUmV0dXJuczogdm9pZFxuPCEtLSAvaWQ6cmV0dXJucyAtLT5cbjwhLS0gaWQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlscyAtLT5cbk5lZWRzIHJldmlldy5cbjwhLS0gL2lkOmZ1bmN0aW9uLXJldHVybkRldGFpbHMgLS0-XG48IS0tIG9kbTpmdW5jdGlvbi1kZXRhaWwtaGFzaDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzOmMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIgLS0-XG5cbjwhLS0gaWQ6ZXhhbXBsZSAtLT5cbiMjIyBVc2FnZSBleGFtcGxlXG5cbmBgYHRzXG4vLyBSZXBsYWNlIGFyZ3VtZW50IHBsYWNlaG9sZGVycyB3aXRoIHZhbHVlcyBmcm9tIHlvdXIgYXBwbGljYXRpb24uXG5zZXREZXRlY3RlZFNvdXJjZUNvbmZpZ3VyYXRpb24obGFuZ3VhZ2VzLCBzb3VyY2VGaWxlRXh0ZW5zaW9ucywgaWdub3JlRmlsZUV4dGVuc2lvbnMpO1xuYGBgXG48IS0tIC9pZDpleGFtcGxlIC0tPlxuPCEtLSBvZG06ZXhhbXBsZS1oYXNoOjcyZjY3MjhmYTllZDYwYjdhNGExOGIzZGNhM2U0MWM4NzRkM2ZiYmRhNTZjYTY1MmQxNDNkZDY0NTVkY2EwNWQgLS0-XG5cbiMjIyBTaWRlIGVmZmVjdHNcblxuPCEtLSBpZDpmdW5jdGlvbi1zaWRlRWZmZWN0cyAtLT5cbk5lZWRzIHJldmlldy4gT2JzZXJ2ZWQgY2FsbHM6IGBzZXRTb3VyY2VGaWxlRXh0ZW5zaW9uc2AuXG48IS0tIC9pZDpmdW5jdGlvbi1zaWRlRWZmZWN0cyAtLT5cbjwhLS0gb2RtOmZ1bmN0aW9uLWRldGFpbC1oYXNoOmZ1bmN0aW9uLXNpZGVFZmZlY3RzOjU4MTI4MTY5ODQzZTRjZTQ5YzU5ZjA0Nzg3MTljNjQ3MzJlZGM5ZWYwMDg3ZmI0OThiOTY3ZTE4MjBiMWQ4ZjYgLS0-XG5cbiMjIyBGYWlsdXJlIGJlaGF2aW9yXG5cbjwhLS0gaWQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yIC0tPlxuTmVlZHMgcmV2aWV3LlxuPCEtLSAvaWQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yIC0tPlxuPCEtLSBvZG06ZnVuY3Rpb24tZGV0YWlsLWhhc2g6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yOmMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIgLS0-XG5cbiMjIyBFbnZpcm9ubWVudFxuXG48IS0tIGlkOmZ1bmN0aW9uLWVudmlyb25tZW50IC0tPlxuTmVlZHMgcmV2aWV3LlxuPCEtLSAvaWQ6ZnVuY3Rpb24tZW52aXJvbm1lbnQgLS0-XG48IS0tIG9kbTpmdW5jdGlvbi1kZXRhaWwtaGFzaDpmdW5jdGlvbi1lbnZpcm9ubWVudDpjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIC0tPlxuXG4jIyMgQnVnc1xuXG5cbi0tLVxuPGJyPlxuPGJyPlxuXG5cbiJdLFsicmVsb2FkRG9jUHJvcGVydHlDb25zdGFudHMiLCIjIHJlbG9hZERvY1Byb3BlcnR5Q29uc3RhbnRzXG4tLS1cbjwhLS0gaWQ6ZnVuY3Rpb25EZXNjcmlwdGlvbiAtLT5cblJlbG9hZHMgdGhlIGRvY3VtZW50IHByb3BlcnR5IGNvbnN0YW50cyBieSBmZXRjaGluZyB0aGUgbGF0ZXN0IHdhdGNoZXIgY29uZmlndXJhdGlvbiBmb3IgdGhlIGdpdmVuIHJlc291cmNlLlxuPCEtLSAvaWQ6ZnVuY3Rpb25EZXNjcmlwdGlvbiAtLT5cbjwhLS0gb2RtOmRlc2NyaXB0aW9uLWhhc2g6NjU1Njg1ZGE2NTY0OWQ5NDFjZDYwODc3MDQzZWZmODIwYjQxNmQ0MTY4ZjlhZGEzZjNhZTYzODEyODQ5OWZiZiAtLT5cbiMjIEFyZ3VtZW50c1xuLS0tXG48IS0tIGlkOmV4dGVuZHMgLS0-XG5cbjwhLS0gL2lkOmV4dGVuZHMgLS0-XG48IS0tIGlkOnByb3BzVGFibGUgLS0-XG48dGFibGU-XG48IS0tIGlkOnByb3BzVGFibGUuaGVhZGVyIC0tPlxuPHRyPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWRlci5uYW1lIC0tPlxuPHRoIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTtcIj5OYW1lPC90aD5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhZGVyLm5hbWUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuaGVhZGVyLnR5cGUgLS0-XG48dGggc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-VHlwZTwvdGg-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmhlYWRlci50eXBlIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWRlci5yZXF1aXJlZCAtLT5cbjx0aCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj5SZXF1aXJlZDwvdGg-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmhlYWRlci5yZXF1aXJlZCAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFkZXIuZGVmYXVsdCAtLT5cbjx0aCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj5EZWZhdWx0PC90aD5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhZGVyLmRlZmF1bHQgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuaGVhZGVyLmRlc2NyaXB0aW9uIC0tPlxuPHRoIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTtcIj5EZXNjcmlwdGlvbjwvdGg-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmhlYWRlci5kZXNjcmlwdGlvbiAtLT5cbjwvdHI-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmhlYWRlciAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5yZXNvdXJjZSAtLT5cbjx0cj5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5yZXNvdXJjZS5uYW1lIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTtcIj48Y29kZT5yZXNvdXJjZTwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5yZXNvdXJjZS5uYW1lIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLnJlc291cmNlLnR5cGUgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-dnNjb2RlLlVyaSB8IHVuZGVmaW5lZDwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5yZXNvdXJjZS50eXBlIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLnJlc291cmNlLnJlcSAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj48Y29kZT5mYWxzZTwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5yZXNvdXJjZS5yZXEgLS0-XG48IS0tIGlkOnByb3BzVGFibGUucmVzb3VyY2UuZGVmYXVsdCAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj48Y29kZT4tPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLnJlc291cmNlLmRlZmF1bHQgLS0-XG48IS0tIGlkOnByb3BzVGFibGUucmVzb3VyY2UuZGVzY2lwdGlvbiAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-VGhlIHJlc291cmNlIFVSSSBmb3Igd2hpY2ggdG8gcmVsb2FkIHRoZSBkb2N1bWVudCBwcm9wZXJ0eSBjb25zdGFudHMuPC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUucmVzb3VyY2UuZGVzY2lwdGlvbiAtLT5cbjwvdHI-XG48IS0tIC9pZDpwcm9wc1RhYmxlLnJlc291cmNlIC0tPlxuPC90YWJsZT5cbjwhLS0gL2lkOnByb3BzVGFibGUgLS0-XG5cbjwhLS0gaWQ6cmV0dXJucyAtLT5cbiMjIyBSZXR1cm5zOiB2b2lkXG48IS0tIC9pZDpyZXR1cm5zIC0tPlxuPCEtLSBpZDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzIC0tPlxuTmVlZHMgcmV2aWV3LlxuPCEtLSAvaWQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlscyAtLT5cbjwhLS0gb2RtOmZ1bmN0aW9uLWRldGFpbC1oYXNoOmZ1bmN0aW9uLXJldHVybkRldGFpbHM6YzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiAtLT5cblxuPCEtLSBpZDpleGFtcGxlIC0tPlxuIyMjIFVzYWdlIGV4YW1wbGVcblxuYGBgdHNcbi8vIFJlcGxhY2UgYXJndW1lbnQgcGxhY2Vob2xkZXJzIHdpdGggdmFsdWVzIGZyb20geW91ciBhcHBsaWNhdGlvbi5cbnJlbG9hZERvY1Byb3BlcnR5Q29uc3RhbnRzKHJlc291cmNlKTtcbmBgYFxuPCEtLSAvaWQ6ZXhhbXBsZSAtLT5cbjwhLS0gb2RtOmV4YW1wbGUtaGFzaDphZTMxMDY3OGI0MDkwZWM0ZDYyNWFhODNiZjY1NzI3MWViYWRiZDQ3NjZmZmJmZGJlYzc2MjljN2I5MGQzOTBlIC0tPlxuXG4jIyMgU2lkZSBlZmZlY3RzXG5cbjwhLS0gaWQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHMgLS0-XG5OZWVkcyByZXZpZXcuIE9ic2VydmVkIGNhbGxzOiBgc2V0RG9jUHJvcGVydHlDb25zdGFudHNgLCBgZ2V0V2F0Y2hlckNvbmZpZ2AuXG48IS0tIC9pZDpmdW5jdGlvbi1zaWRlRWZmZWN0cyAtLT5cbjwhLS0gb2RtOmZ1bmN0aW9uLWRldGFpbC1oYXNoOmZ1bmN0aW9uLXNpZGVFZmZlY3RzOjU0MzUyYjZhNDE3ODk1NmI1Y2Q5MWQwYWQwNDM0N2Y0Y2ExYzY2Y2ExZjk5MjhiZTFmZmI3OTQ3YmZiN2NjYjYgLS0-XG5cbiMjIyBGYWlsdXJlIGJlaGF2aW9yXG5cbjwhLS0gaWQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yIC0tPlxuTmVlZHMgcmV2aWV3LlxuPCEtLSAvaWQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yIC0tPlxuPCEtLSBvZG06ZnVuY3Rpb24tZGV0YWlsLWhhc2g6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yOmMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIgLS0-XG5cbiMjIyBFbnZpcm9ubWVudFxuXG48IS0tIGlkOmZ1bmN0aW9uLWVudmlyb25tZW50IC0tPlxuTmVlZHMgcmV2aWV3LiBPYnNlcnZlZCBpbXBvcnRzOiBgLmAuXG48IS0tIC9pZDpmdW5jdGlvbi1lbnZpcm9ubWVudCAtLT5cbjwhLS0gb2RtOmZ1bmN0aW9uLWRldGFpbC1oYXNoOmZ1bmN0aW9uLWVudmlyb25tZW50OjE4NzIyZDM2YTZlNGVlODNhNDI3OWVmMzUyYTdhOWRkOGJjODlhNjdmM2UyY2JmNGQxNGMzYWRjNDgzMmZiODcgLS0-XG5cbiMjIyBCdWdzXG5cblxuLS0tXG48YnI-XG48YnI-XG5cblxuIl1d -->
<!-- component-type:generic -->

<!-- odm:generated-baseline:eyJbXCJyZWxvYWRDb21wb25lbnRLaW5kc1wiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjdhMDgyODU0OGY0MjM1Yjg5MzNhMzhlYWM5NTJmMGUwYjg0MjE1NGQwNTM3OWU1ZjU4MThlODhkNDAyZDVhNjEiLCJzZWxlY3RlZCI6IjdhMDgyODU0OGY0MjM1Yjg5MzNhMzhlYWM5NTJmMGUwYjg0MjE1NGQwNTM3OWU1ZjU4MThlODhkNDAyZDVhNjEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWxvYWRDb21wb25lbnRLaW5kc1wiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiIwNzgyOGJhYzJlOTc2Y2U1NjE3YjA2NGRmYTg2NTFjYTlhOGFlZjM0Y2FmNTAyZWU5ZjJiYzVlYzVlMTk2ODhiIiwic2VsZWN0ZWQiOiIwNzgyOGJhYzJlOTc2Y2U1NjE3YjA2NGRmYTg2NTFjYTlhOGFlZjM0Y2FmNTAyZWU5ZjJiYzVlYzVlMTk2ODhiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVsb2FkQ29tcG9uZW50S2luZHNcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWxvYWRDb21wb25lbnRLaW5kc1wiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIzNjg0ZDQzZTU0YWU5YjQxMmQxYTFhYTViMzg3ZjFjNTdlZmYyYzAzNjhmODJiMmQ5NjcyOWFmNmQyZjdmMjExIiwic2VsZWN0ZWQiOiIzNjg0ZDQzZTU0YWU5YjQxMmQxYTFhYTViMzg3ZjFjNTdlZmYyYzAzNjhmODJiMmQ5NjcyOWFmNmQyZjdmMjExIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVsb2FkQ29tcG9uZW50S2luZHNcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWxvYWRDb21wb25lbnRLaW5kc1wiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVsb2FkQ29tcG9uZW50S2luZHNcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWxvYWRDb21wb25lbnRLaW5kc1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJkZDBkYzkxMzAwNjcwMzc0YTRlOGU3M2Y2MjI1ZjMyYjIyNDIyMzNkNzJkMGVjYzIyNWI3YzVjYzY4ZGRhY2Y1Iiwic2VsZWN0ZWQiOiJkZDBkYzkxMzAwNjcwMzc0YTRlOGU3M2Y2MjI1ZjMyYjIyNDIyMzNkNzJkMGVjYzIyNWI3YzVjYzY4ZGRhY2Y1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVsb2FkQ29tcG9uZW50S2luZHNcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWxvYWRDb21wb25lbnRLaW5kc1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiYjQ2NmEzOWQ3NmQ3YmE0YzM2NGYxNGUyZWQzMGU5YTZiOGExNTcwZjA2ZTlmMTE3NjEzZGIwNDZmMjA4ZDJkNSIsInNlbGVjdGVkIjoiYjQ2NmEzOWQ3NmQ3YmE0YzM2NGYxNGUyZWQzMGU5YTZiOGExNTcwZjA2ZTlmMTE3NjEzZGIwNDZmMjA4ZDJkNSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbG9hZENvbXBvbmVudEtpbmRzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbG9hZENvbXBvbmVudEtpbmRzXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbG9hZENvbXBvbmVudEtpbmRzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWxvYWRDb21wb25lbnRLaW5kc1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiZjg5Mzc1YzdkYTE3YzhiNzUzMWEwYTE2YTU2YWFhMGZkMDUzMWJkYTc2NWUxY2NlNzg1YjgwYWE1MDVlNDIwOCIsInNlbGVjdGVkIjoiZjg5Mzc1YzdkYTE3YzhiNzUzMWEwYTE2YTU2YWFhMGZkMDUzMWJkYTc2NWUxY2NlNzg1YjgwYWE1MDVlNDIwOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbG9hZENvbXBvbmVudEtpbmRzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsInNlbGVjdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbG9hZFNjaGVkdWxlckNvbnN0YW50c1wiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjM5NzU3ZGJkM2E5YzU5OWU4OGJlNjY5NWQ2OWFkNDc4YzJhYWYyMTg3N2VlYTkzYzE3YmMwNTM1MDBjY2ZlN2EiLCJzZWxlY3RlZCI6IjM5NzU3ZGJkM2E5YzU5OWU4OGJlNjY5NWQ2OWFkNDc4YzJhYWYyMTg3N2VlYTkzYzE3YmMwNTM1MDBjY2ZlN2EiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWxvYWRTY2hlZHVsZXJDb25zdGFudHNcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiNzIyZTkyN2U5MDlhMjQ4MDdkNDNiMTQ3NDhkMTU1NjM2ODU1ZWFkNzI3YThlYzI4YTllNGNmNDUzYjliNTAzYyIsInNlbGVjdGVkIjoiNzIyZTkyN2U5MDlhMjQ4MDdkNDNiMTQ3NDhkMTU1NjM2ODU1ZWFkNzI3YThlYzI4YTllNGNmNDUzYjliNTAzYyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbG9hZFNjaGVkdWxlckNvbnN0YW50c1wiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbG9hZFNjaGVkdWxlckNvbnN0YW50c1wiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVsb2FkU2NoZWR1bGVyQ29uc3RhbnRzXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVsb2FkU2NoZWR1bGVyQ29uc3RhbnRzXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6IjI0ODdlMjdhYTQ0ZGMyZDQ1OGViMTA1NzJlNjE1YTExMDcwN2YzNTQwM2VmNmMwNDk2N2FjMzgzNjVhODQzYjciLCJzZWxlY3RlZCI6IjI0ODdlMjdhYTQ0ZGMyZDQ1OGViMTA1NzJlNjE1YTExMDcwN2YzNTQwM2VmNmMwNDk2N2FjMzgzNjVhODQzYjciLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWxvYWRTY2hlZHVsZXJDb25zdGFudHNcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWxvYWRTY2hlZHVsZXJDb25zdGFudHNcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMzY4NGQ0M2U1NGFlOWI0MTJkMWExYWE1YjM4N2YxYzU3ZWZmMmMwMzY4ZjgyYjJkOTY3MjlhZjZkMmY3ZjIxMSIsInNlbGVjdGVkIjoiMzY4NGQ0M2U1NGFlOWI0MTJkMWExYWE1YjM4N2YxYzU3ZWZmMmMwMzY4ZjgyYjJkOTY3MjlhZjZkMmY3ZjIxMSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbG9hZFNjaGVkdWxlckNvbnN0YW50c1wiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbG9hZFNjaGVkdWxlckNvbnN0YW50c1wiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVsb2FkU2NoZWR1bGVyQ29uc3RhbnRzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVsb2FkU2NoZWR1bGVyQ29uc3RhbnRzXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjBhZTJkMjNhYmM4YzdkNjA1NDcwMDYxYmU3OWM2ZGVkMjI4MGQ4MzM1M2UyY2ZiNjEzZTk5ZjljZTk5YTY1N2MiLCJzZWxlY3RlZCI6IjBhZTJkMjNhYmM4YzdkNjA1NDcwMDYxYmU3OWM2ZGVkMjI4MGQ4MzM1M2UyY2ZiNjEzZTk5ZjljZTk5YTY1N2MiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWxvYWRTY2hlZHVsZXJDb25zdGFudHNcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWxvYWRTY2hlZHVsZXJDb25zdGFudHNcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjUzYjg1YmIyNjAzNTQ4Y2QzMDRmNWUxYTM5MDE5NjU5NWVlMjc5YTM2ODJjZjFmNTljODBlNzI2YzU0ZmZiZDgiLCJzZWxlY3RlZCI6IjUzYjg1YmIyNjAzNTQ4Y2QzMDRmNWUxYTM5MDE5NjU5NWVlMjc5YTM2ODJjZjFmNTljODBlNzI2YzU0ZmZiZDgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWxvYWRTY2hlZHVsZXJDb25zdGFudHNcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVsb2FkU2NoZWR1bGVyQ29uc3RhbnRzXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbG9hZFNjaGVkdWxlckNvbnN0YW50c1wiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVsb2FkU2NoZWR1bGVyQ29uc3RhbnRzXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIxODcyMmQzNmE2ZTRlZTgzYTQyNzllZjM1MmE3YTlkZDhiYzg5YTY3ZjNlMmNiZjRkMTRjM2FkYzQ4MzJmYjg3Iiwic2VsZWN0ZWQiOiIxODcyMmQzNmE2ZTRlZTgzYTQyNzllZjM1MmE3YTlkZDhiYzg5YTY3ZjNlMmNiZjRkMTRjM2FkYzQ4MzJmYjg3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVsb2FkU2NoZWR1bGVyQ29uc3RhbnRzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsInNlbGVjdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbG9hZERvY3VtZW50UHJvcGVydHlDb25zdGFudHNcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiJkMGYwZjVjYWU5ODEzYzFiM2M4MDhlMzBiNTIyYWYyNjdhZjE4NzA1NTc3NmM1YTg2YjZlNDc3MTllZTQyNjMyIiwic2VsZWN0ZWQiOiJkMGYwZjVjYWU5ODEzYzFiM2M4MDhlMzBiNTIyYWYyNjdhZjE4NzA1NTc3NmM1YTg2YjZlNDc3MTllZTQyNjMyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVsb2FkRG9jdW1lbnRQcm9wZXJ0eUNvbnN0YW50c1wiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiI2NTU2ODVkYTY1NjQ5ZDk0MWNkNjA4NzcwNDNlZmY4MjBiNDE2ZDQxNjhmOWFkYTNmM2FlNjM4MTI4NDk5ZmJmIiwic2VsZWN0ZWQiOiI2NTU2ODVkYTY1NjQ5ZDk0MWNkNjA4NzcwNDNlZmY4MjBiNDE2ZDQxNjhmOWFkYTNmM2FlNjM4MTI4NDk5ZmJmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVsb2FkRG9jdW1lbnRQcm9wZXJ0eUNvbnN0YW50c1wiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbG9hZERvY3VtZW50UHJvcGVydHlDb25zdGFudHNcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbG9hZERvY3VtZW50UHJvcGVydHlDb25zdGFudHNcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWxvYWREb2N1bWVudFByb3BlcnR5Q29uc3RhbnRzXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6ImVlNmE3NGJhNjc4ZTM3MjRmNzQ1ZTc3MTlmYmVhYjZiYjUzMjQ1NjMyZGViOTBiMTRjOTIxNWE2NTE4MTk0ZjQiLCJzZWxlY3RlZCI6ImVlNmE3NGJhNjc4ZTM3MjRmNzQ1ZTc3MTlmYmVhYjZiYjUzMjQ1NjMyZGViOTBiMTRjOTIxNWE2NTE4MTk0ZjQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWxvYWREb2N1bWVudFByb3BlcnR5Q29uc3RhbnRzXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVsb2FkRG9jdW1lbnRQcm9wZXJ0eUNvbnN0YW50c1wiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIzNjg0ZDQzZTU0YWU5YjQxMmQxYTFhYTViMzg3ZjFjNTdlZmYyYzAzNjhmODJiMmQ5NjcyOWFmNmQyZjdmMjExIiwic2VsZWN0ZWQiOiIzNjg0ZDQzZTU0YWU5YjQxMmQxYTFhYTViMzg3ZjFjNTdlZmYyYzAzNjhmODJiMmQ5NjcyOWFmNmQyZjdmMjExIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVsb2FkRG9jdW1lbnRQcm9wZXJ0eUNvbnN0YW50c1wiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbG9hZERvY3VtZW50UHJvcGVydHlDb25zdGFudHNcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbG9hZERvY3VtZW50UHJvcGVydHlDb25zdGFudHNcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWxvYWREb2N1bWVudFByb3BlcnR5Q29uc3RhbnRzXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjU5Y2M1MTRmM2NmZjg0NDg1MTVjOWMzNjI1ZTA0ZTQ1YmVkOGUxODJlMzhiOWQ1MjQ4NDIyMmI5ZTEyMDBkNmEiLCJzZWxlY3RlZCI6IjU5Y2M1MTRmM2NmZjg0NDg1MTVjOWMzNjI1ZTA0ZTQ1YmVkOGUxODJlMzhiOWQ1MjQ4NDIyMmI5ZTEyMDBkNmEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWxvYWREb2N1bWVudFByb3BlcnR5Q29uc3RhbnRzXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVsb2FkRG9jdW1lbnRQcm9wZXJ0eUNvbnN0YW50c1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiNGUxZmFlOTRjZWM5N2Y3MDljMWJlYjFhMjA2ZTU0ZTQ2NzNlOWZhMzRkZTM3YzkxMGMyYjU4OWI3MDg1ZWU3NyIsInNlbGVjdGVkIjoiNGUxZmFlOTRjZWM5N2Y3MDljMWJlYjFhMjA2ZTU0ZTQ2NzNlOWZhMzRkZTM3YzkxMGMyYjU4OWI3MDg1ZWU3NyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbG9hZERvY3VtZW50UHJvcGVydHlDb25zdGFudHNcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVsb2FkRG9jdW1lbnRQcm9wZXJ0eUNvbnN0YW50c1wiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWxvYWREb2N1bWVudFByb3BlcnR5Q29uc3RhbnRzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWxvYWREb2N1bWVudFByb3BlcnR5Q29uc3RhbnRzXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIxODcyMmQzNmE2ZTRlZTgzYTQyNzllZjM1MmE3YTlkZDhiYzg5YTY3ZjNlMmNiZjRkMTRjM2FkYzQ4MzJmYjg3Iiwic2VsZWN0ZWQiOiIxODcyMmQzNmE2ZTRlZTgzYTQyNzllZjM1MmE3YTlkZDhiYzg5YTY3ZjNlMmNiZjRkMTRjM2FkYzQ4MzJmYjg3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVsb2FkRG9jdW1lbnRQcm9wZXJ0eUNvbnN0YW50c1wiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJzZWxlY3RlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWxvYWRDb25zdGFudHNcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiJjNmY0MmJmNzU4YWY5ZWRhM2VjNzU5ZjkzNTZkYWNmOTNjN2Y4ZDkzZDFkZDU0Yjk5YTNjZGIxYzYzYjBmYzVhIiwic2VsZWN0ZWQiOiJjNmY0MmJmNzU4YWY5ZWRhM2VjNzU5ZjkzNTZkYWNmOTNjN2Y4ZDkzZDFkZDU0Yjk5YTNjZGIxYzYzYjBmYzVhIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVsb2FkQ29uc3RhbnRzXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjFkODJiOGI1YTA0MmM3NTY5ZGI3Njk0ZmM4YTk1YTRiNzM5YjUwNDNiOGIzZmMxMjAwYTBkM2E5MDdiYTljMDkiLCJzZWxlY3RlZCI6IjFkODJiOGI1YTA0MmM3NTY5ZGI3Njk0ZmM4YTk1YTRiNzM5YjUwNDNiOGIzZmMxMjAwYTBkM2E5MDdiYTljMDkiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWxvYWRDb25zdGFudHNcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWxvYWRDb25zdGFudHNcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbG9hZENvbnN0YW50c1wiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbG9hZENvbnN0YW50c1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiJiMDI5OGY2ODA5NjE5ZDIwMTg0MTM2OTcwYWRjZmFmZjEwYzk2YzdjYzNmNGU0NTA4ZGRhZmZjM2UxMDM0YjY0Iiwic2VsZWN0ZWQiOiJiMDI5OGY2ODA5NjE5ZDIwMTg0MTM2OTcwYWRjZmFmZjEwYzk2YzdjYzNmNGU0NTA4ZGRhZmZjM2UxMDM0YjY0IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVsb2FkQ29uc3RhbnRzXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVsb2FkQ29uc3RhbnRzXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjM2ODRkNDNlNTRhZTliNDEyZDFhMWFhNWIzODdmMWM1N2VmZjJjMDM2OGY4MmIyZDk2NzI5YWY2ZDJmN2YyMTEiLCJzZWxlY3RlZCI6IjM2ODRkNDNlNTRhZTliNDEyZDFhMWFhNWIzODdmMWM1N2VmZjJjMDM2OGY4MmIyZDk2NzI5YWY2ZDJmN2YyMTEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWxvYWRDb25zdGFudHNcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWxvYWRDb25zdGFudHNcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbG9hZENvbnN0YW50c1wiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbG9hZENvbnN0YW50c1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiI1MTViNzQ3Y2U0YTgzZmVhYjg1NjE4NThmYTRjMTJhMmY0ZDhmODZiNWI0YWM2NTgzZDNjMzA1NjgyYjJlYWZkIiwic2VsZWN0ZWQiOiI1MTViNzQ3Y2U0YTgzZmVhYjg1NjE4NThmYTRjMTJhMmY0ZDhmODZiNWI0YWM2NTgzZDNjMzA1NjgyYjJlYWZkIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVsb2FkQ29uc3RhbnRzXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVsb2FkQ29uc3RhbnRzXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiI4ZDAzMWJlOTNjNjU3NmM3NmE5YmJkMzI4Y2NkZWJjMDY5Y2Q5NDJkOTk3NzQzYjU3OTMyYWJmZmJmOTFmNDlkIiwic2VsZWN0ZWQiOiI4ZDAzMWJlOTNjNjU3NmM3NmE5YmJkMzI4Y2NkZWJjMDY5Y2Q5NDJkOTk3NzQzYjU3OTMyYWJmZmJmOTFmNDlkIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVsb2FkQ29uc3RhbnRzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbG9hZENvbnN0YW50c1wiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWxvYWRDb25zdGFudHNcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbG9hZENvbnN0YW50c1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYjlhMTljNmYyMDdhYzljYWJmODA1MDI1MTc0MGZmYjNkNjEyNDMzNDZiM2JlNjI3YTU0ZDI1NzQ5YzczODNhMSIsInNlbGVjdGVkIjoiYjlhMTljNmYyMDdhYzljYWJmODA1MDI1MTc0MGZmYjNkNjEyNDMzNDZiM2JlNjI3YTU0ZDI1NzQ5YzczODNhMSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbG9hZENvbnN0YW50c1wiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJzZWxlY3RlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXRTb3VyY2VGaWxlRXh0ZW5zaW9uc1wiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6ImE4NzM0MTNiZmI1ODE1NDdlYjkzOGEzNDYyZTZhM2U0YTU4ZmNlNzI4YjVjNjdmNzk5ZGIyYzIzMjMxMWIwMzIiLCJzZWxlY3RlZCI6ImE4NzM0MTNiZmI1ODE1NDdlYjkzOGEzNDYyZTZhM2U0YTU4ZmNlNzI4YjVjNjdmNzk5ZGIyYzIzMjMxMWIwMzIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXRTb3VyY2VGaWxlRXh0ZW5zaW9uc1wiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiI3YzZmZjc4NTZiYWFiMmEyNDliM2M1NmZjN2NmYjM1NTBhOWMwMGEyOWUyNjEyY2Q5ODNmMzVhMDI0MzE2ZGE5Iiwic2VsZWN0ZWQiOiI3YzZmZjc4NTZiYWFiMmEyNDliM2M1NmZjN2NmYjM1NTBhOWMwMGEyOWUyNjEyY2Q5ODNmMzVhMDI0MzE2ZGE5IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0U291cmNlRmlsZUV4dGVuc2lvbnNcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXRTb3VyY2VGaWxlRXh0ZW5zaW9uc1wiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0U291cmNlRmlsZUV4dGVuc2lvbnNcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXRTb3VyY2VGaWxlRXh0ZW5zaW9uc1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI1ZDkxMGNjM2NkMGQ2ODVhMWEyMzJiNWY4MTViZjc3ODQ5NjdmZjVjZDI5YzQ1ZWJlOGYzZWE1ZmZlMDNmN2JiIiwic2VsZWN0ZWQiOiI1ZDkxMGNjM2NkMGQ2ODVhMWEyMzJiNWY4MTViZjc3ODQ5NjdmZjVjZDI5YzQ1ZWJlOGYzZWE1ZmZlMDNmN2JiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0U291cmNlRmlsZUV4dGVuc2lvbnNcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXRTb3VyY2VGaWxlRXh0ZW5zaW9uc1wiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIzNjg0ZDQzZTU0YWU5YjQxMmQxYTFhYTViMzg3ZjFjNTdlZmYyYzAzNjhmODJiMmQ5NjcyOWFmNmQyZjdmMjExIiwic2VsZWN0ZWQiOiIzNjg0ZDQzZTU0YWU5YjQxMmQxYTFhYTViMzg3ZjFjNTdlZmYyYzAzNjhmODJiMmQ5NjcyOWFmNmQyZjdmMjExIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0U291cmNlRmlsZUV4dGVuc2lvbnNcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXRTb3VyY2VGaWxlRXh0ZW5zaW9uc1wiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0U291cmNlRmlsZUV4dGVuc2lvbnNcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXRTb3VyY2VGaWxlRXh0ZW5zaW9uc1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIyZTUzNzdjMDdkYjdjMjdkMGVhZjlhNGU4YTY4YmZlNjNkNjlmZGQxMjllMzdhY2I1OWQxZDFiM2E5NWEwMDI1Iiwic2VsZWN0ZWQiOiIyZTUzNzdjMDdkYjdjMjdkMGVhZjlhNGU4YTY4YmZlNjNkNjlmZGQxMjllMzdhY2I1OWQxZDFiM2E5NWEwMDI1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0U291cmNlRmlsZUV4dGVuc2lvbnNcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXRTb3VyY2VGaWxlRXh0ZW5zaW9uc1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiYjI3YjM2N2E0MzM5NzJkN2Q2ZTlhM2NiZTVlMzQyMGMxYTZjYmY2YTU5ZWRlODlkMjExNGEwYjk4ZGRkYTMwOSIsInNlbGVjdGVkIjoiYjI3YjM2N2E0MzM5NzJkN2Q2ZTlhM2NiZTVlMzQyMGMxYTZjYmY2YTU5ZWRlODlkMjExNGEwYjk4ZGRkYTMwOSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldFNvdXJjZUZpbGVFeHRlbnNpb25zXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldFNvdXJjZUZpbGVFeHRlbnNpb25zXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldFNvdXJjZUZpbGVFeHRlbnNpb25zXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXRTb3VyY2VGaWxlRXh0ZW5zaW9uc1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldFNvdXJjZUZpbGVFeHRlbnNpb25zXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsInNlbGVjdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldERldGVjdGVkU291cmNlQ29uZmlndXJhdGlvblwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6ImE2ZjhmMDNlYTYwYWE0ODFmNTM0ZmY4MGFiOWMyZjMzYTUzYzBjMTA0OWRjMTQ3YTJiZjc4MGVmMGU5ZmY2NGUiLCJzZWxlY3RlZCI6ImE2ZjhmMDNlYTYwYWE0ODFmNTM0ZmY4MGFiOWMyZjMzYTUzYzBjMTA0OWRjMTQ3YTJiZjc4MGVmMGU5ZmY2NGUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXREZXRlY3RlZFNvdXJjZUNvbmZpZ3VyYXRpb25cIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiNWIyZDQwYWI5OWUwNjk3NDE0MTJmNTgzYmFmMGE1ZDQ2YzkyNjQ4YjhlODVkNDdmNTFlNzE4ZmZhMWY2ZDY3MCIsInNlbGVjdGVkIjoiNWIyZDQwYWI5OWUwNjk3NDE0MTJmNTgzYmFmMGE1ZDQ2YzkyNjQ4YjhlODVkNDdmNTFlNzE4ZmZhMWY2ZDY3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldERldGVjdGVkU291cmNlQ29uZmlndXJhdGlvblwiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldERldGVjdGVkU291cmNlQ29uZmlndXJhdGlvblwiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0RGV0ZWN0ZWRTb3VyY2VDb25maWd1cmF0aW9uXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0RGV0ZWN0ZWRTb3VyY2VDb25maWd1cmF0aW9uXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6IjM5MWJhYzA5YjUwMjQxNjI2N2Q1M2ExYWE1ZWE2MTQzNTI0ZTEzMTcwMzc2M2Q3Njc1YTk0NjVkOTgzY2RlNTYiLCJzZWxlY3RlZCI6IjM5MWJhYzA5YjUwMjQxNjI2N2Q1M2ExYWE1ZWE2MTQzNTI0ZTEzMTcwMzc2M2Q3Njc1YTk0NjVkOTgzY2RlNTYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXREZXRlY3RlZFNvdXJjZUNvbmZpZ3VyYXRpb25cIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXREZXRlY3RlZFNvdXJjZUNvbmZpZ3VyYXRpb25cIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMzY4NGQ0M2U1NGFlOWI0MTJkMWExYWE1YjM4N2YxYzU3ZWZmMmMwMzY4ZjgyYjJkOTY3MjlhZjZkMmY3ZjIxMSIsInNlbGVjdGVkIjoiMzY4NGQ0M2U1NGFlOWI0MTJkMWExYWE1YjM4N2YxYzU3ZWZmMmMwMzY4ZjgyYjJkOTY3MjlhZjZkMmY3ZjIxMSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldERldGVjdGVkU291cmNlQ29uZmlndXJhdGlvblwiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldERldGVjdGVkU291cmNlQ29uZmlndXJhdGlvblwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0RGV0ZWN0ZWRTb3VyY2VDb25maWd1cmF0aW9uXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0RGV0ZWN0ZWRTb3VyY2VDb25maWd1cmF0aW9uXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjcyZjY3MjhmYTllZDYwYjdhNGExOGIzZGNhM2U0MWM4NzRkM2ZiYmRhNTZjYTY1MmQxNDNkZDY0NTVkY2EwNWQiLCJzZWxlY3RlZCI6IjcyZjY3MjhmYTllZDYwYjdhNGExOGIzZGNhM2U0MWM4NzRkM2ZiYmRhNTZjYTY1MmQxNDNkZDY0NTVkY2EwNWQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXREZXRlY3RlZFNvdXJjZUNvbmZpZ3VyYXRpb25cIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXREZXRlY3RlZFNvdXJjZUNvbmZpZ3VyYXRpb25cIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjU4MTI4MTY5ODQzZTRjZTQ5YzU5ZjA0Nzg3MTljNjQ3MzJlZGM5ZWYwMDg3ZmI0OThiOTY3ZTE4MjBiMWQ4ZjYiLCJzZWxlY3RlZCI6IjU4MTI4MTY5ODQzZTRjZTQ5YzU5ZjA0Nzg3MTljNjQ3MzJlZGM5ZWYwMDg3ZmI0OThiOTY3ZTE4MjBiMWQ4ZjYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXREZXRlY3RlZFNvdXJjZUNvbmZpZ3VyYXRpb25cIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0RGV0ZWN0ZWRTb3VyY2VDb25maWd1cmF0aW9uXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldERldGVjdGVkU291cmNlQ29uZmlndXJhdGlvblwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0RGV0ZWN0ZWRTb3VyY2VDb25maWd1cmF0aW9uXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0RGV0ZWN0ZWRTb3VyY2VDb25maWd1cmF0aW9uXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsInNlbGVjdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImluaXRDb25zdGFudHNcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiJmN2JkNGYwNGY5NDI4NjA2NTYwOWVmYzc0YjlhYTljNDdiZmQ1MWExYmQwZTEyZDMwNGM4MGY5MmNhZTQ4NWYzIiwic2VsZWN0ZWQiOiJmN2JkNGYwNGY5NDI4NjA2NTYwOWVmYzc0YjlhYTljNDdiZmQ1MWExYmQwZTEyZDMwNGM4MGY5MmNhZTQ4NWYzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW5pdENvbnN0YW50c1wiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJkNTQ0YjFmYmQ3ODJhYmI5NTg3MWRjZDQ3ZjAyZDY3YTc0NWQ2MzJhNDBjOGZkNjM5Mjk5YTM3NWEwODAyZDlhIiwic2VsZWN0ZWQiOiJkNTQ0YjFmYmQ3ODJhYmI5NTg3MWRjZDQ3ZjAyZDY3YTc0NWQ2MzJhNDBjOGZkNjM5Mjk5YTM3NWEwODAyZDlhIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW5pdENvbnN0YW50c1wiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImluaXRDb25zdGFudHNcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImluaXRDb25zdGFudHNcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbml0Q29uc3RhbnRzXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6IjgzNmJjNDc2ZDUwYzNiNDYyN2Y4NjZjNThkYzI5NDI4ZjgzMWE3YTViYjBiYTZjM2Y2ZjExNjFhMGY3MzcyNWEiLCJzZWxlY3RlZCI6IjgzNmJjNDc2ZDUwYzNiNDYyN2Y4NjZjNThkYzI5NDI4ZjgzMWE3YTViYjBiYTZjM2Y2ZjExNjFhMGY3MzcyNWEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbml0Q29uc3RhbnRzXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW5pdENvbnN0YW50c1wiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIzNjg0ZDQzZTU0YWU5YjQxMmQxYTFhYTViMzg3ZjFjNTdlZmYyYzAzNjhmODJiMmQ5NjcyOWFmNmQyZjdmMjExIiwic2VsZWN0ZWQiOiIzNjg0ZDQzZTU0YWU5YjQxMmQxYTFhYTViMzg3ZjFjNTdlZmYyYzAzNjhmODJiMmQ5NjcyOWFmNmQyZjdmMjExIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW5pdENvbnN0YW50c1wiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImluaXRDb25zdGFudHNcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImluaXRDb25zdGFudHNcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbml0Q29uc3RhbnRzXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAwMWNjNzhjMzMwYjE1ZjU5MTZkMTJiNjg1NWI0ZDQ5YTllYjRmNDI4MDQ2YzI2NzU1ODNiMzZhNzBlYmM0M2EiLCJzZWxlY3RlZCI6IjAwMWNjNzhjMzMwYjE1ZjU5MTZkMTJiNjg1NWI0ZDQ5YTllYjRmNDI4MDQ2YzI2NzU1ODNiMzZhNzBlYmM0M2EiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbml0Q29uc3RhbnRzXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW5pdENvbnN0YW50c1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMTk5OWM2MzU0YzgwZDZmNzBiYTYyZmRkYmMyNWU1ZDU5YTkxZjg2ZmU0YTdhZDU2NTg4ZWFlMWMyODVlMjI0YSIsInNlbGVjdGVkIjoiMTk5OWM2MzU0YzgwZDZmNzBiYTYyZmRkYmMyNWU1ZDU5YTkxZjg2ZmU0YTdhZDU2NTg4ZWFlMWMyODVlMjI0YSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImluaXRDb25zdGFudHNcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW5pdENvbnN0YW50c1wiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbml0Q29uc3RhbnRzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbml0Q29uc3RhbnRzXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW5pdENvbnN0YW50c1wiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJzZWxlY3RlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRTb3VyY2VQcm9qZWN0c1wiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjA3NTgxZTYwYWM1ZGZlMjRkYjBjZDgyYTk5Y2U4YTk2MTM3ZjZlOTQxNDJmN2ZlMmY2ZjczOGY1ZWNjYjg5YTMiLCJzZWxlY3RlZCI6IjA3NTgxZTYwYWM1ZGZlMjRkYjBjZDgyYTk5Y2U4YTk2MTM3ZjZlOTQxNDJmN2ZlMmY2ZjczOGY1ZWNjYjg5YTMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRTb3VyY2VQcm9qZWN0c1wiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiI0YzMzZDIwODhhODczMmRhOWY4ZTgyZDYyMjkzZmUzOGRlZjQ3NTdhZDBhMTczNWViMDY5Y2Q4NjIzY2RmOGE1Iiwic2VsZWN0ZWQiOiI0YzMzZDIwODhhODczMmRhOWY4ZTgyZDYyMjkzZmUzOGRlZjQ3NTdhZDBhMTczNWViMDY5Y2Q4NjIzY2RmOGE1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0U291cmNlUHJvamVjdHNcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRTb3VyY2VQcm9qZWN0c1wiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIzMzAxMGQ0NmE0OTYyNTA2NTc0NjhmMzA3ZmM4Mjc0OGRkZGYyZDgyM2ZlMzY2YzgxZmI5MzNmMDdmNjkwYmQxIiwic2VsZWN0ZWQiOiIzMzAxMGQ0NmE0OTYyNTA2NTc0NjhmMzA3ZmM4Mjc0OGRkZGYyZDgyM2ZlMzY2YzgxZmI5MzNmMDdmNjkwYmQxIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0U291cmNlUHJvamVjdHNcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRTb3VyY2VQcm9qZWN0c1wiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3ODdlNzUwODBmZDhjNjE3ODNiMGMyOWMwMmMzMjA3YzRlMTAyOTYwOGU3Njc4YzI0YjE0OGJiODIxZWMxMTgzIiwic2VsZWN0ZWQiOiI3ODdlNzUwODBmZDhjNjE3ODNiMGMyOWMwMmMzMjA3YzRlMTAyOTYwOGU3Njc4YzI0YjE0OGJiODIxZWMxMTgzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0U291cmNlUHJvamVjdHNcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRTb3VyY2VQcm9qZWN0c1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiI2Njk2ZjhlOGYzOTVmN2VlNTgwOTMzMTNhOWJhMGY4OGFmOWE3ZjY3YzIyYjY5ZDczZTQ1NGQwY2YwMGM0ODcxIiwic2VsZWN0ZWQiOiI2Njk2ZjhlOGYzOTVmN2VlNTgwOTMzMTNhOWJhMGY4OGFmOWE3ZjY3YzIyYjY5ZDczZTQ1NGQwY2YwMGM0ODcxIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0U291cmNlUHJvamVjdHNcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRTb3VyY2VQcm9qZWN0c1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMTA4ODBjYmY4NmU4OTliNjY2OTZkMDhlMjQyNDNkMWFkMTI5Y2E5YjFkNGI4Y2YxZmQ4YTE3OGQ5NWE5ZmNjNyIsInNlbGVjdGVkIjoiMTA4ODBjYmY4NmU4OTliNjY2OTZkMDhlMjQyNDNkMWFkMTI5Y2E5YjFkNGI4Y2YxZmQ4YTE3OGQ5NWE5ZmNjNyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFNvdXJjZVByb2plY3RzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFNvdXJjZVByb2plY3RzXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFNvdXJjZVByb2plY3RzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRTb3VyY2VQcm9qZWN0c1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYjhjMzg0MzMyMzlkYzZlNWVhODFmOTBmN2ZhN2MwMmQ0ZTAxZGU4ZmI0NDI2NTcxOThkMjNiNTIwMzQ1ODAxYyIsInNlbGVjdGVkIjoiYjhjMzg0MzMyMzlkYzZlNWVhODFmOTBmN2ZhN2MwMmQ0ZTAxZGU4ZmI0NDI2NTcxOThkMjNiNTIwMzQ1ODAxYyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFNvdXJjZVByb2plY3RzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsInNlbGVjdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc2V0U291cmNlUHJvamVjdHNcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiIxYmQ3M2ZjY2FkYzA5YTgxYWQyZjI5MDRlMTQ5YjM4MGZjN2NhMzU4YTk0Mjc2NTcxMDFhNzI1MWIxYTkxZWM0Iiwic2VsZWN0ZWQiOiIxYmQ3M2ZjY2FkYzA5YTgxYWQyZjI5MDRlMTQ5YjM4MGZjN2NhMzU4YTk0Mjc2NTcxMDFhNzI1MWIxYTkxZWM0IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzZXRTb3VyY2VQcm9qZWN0c1wiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJiZGU3YWI0MmI3NTRkNWIxOGMzZWExNWUxYWY5NzY2OGFjNDgwZTQ4NWU5OGY2MzViYmFiZTE1YzYxMGQ2Yzk1Iiwic2VsZWN0ZWQiOiJiZGU3YWI0MmI3NTRkNWIxOGMzZWExNWUxYWY5NzY2OGFjNDgwZTQ4NWU5OGY2MzViYmFiZTE1YzYxMGQ2Yzk1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzZXRTb3VyY2VQcm9qZWN0c1wiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc2V0U291cmNlUHJvamVjdHNcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMzY4NGQ0M2U1NGFlOWI0MTJkMWExYWE1YjM4N2YxYzU3ZWZmMmMwMzY4ZjgyYjJkOTY3MjlhZjZkMmY3ZjIxMSIsInNlbGVjdGVkIjoiMzY4NGQ0M2U1NGFlOWI0MTJkMWExYWE1YjM4N2YxYzU3ZWZmMmMwMzY4ZjgyYjJkOTY3MjlhZjZkMmY3ZjIxMSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc2V0U291cmNlUHJvamVjdHNcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXNldFNvdXJjZVByb2plY3RzXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXNldFNvdXJjZVByb2plY3RzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzZXRTb3VyY2VQcm9qZWN0c1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJkMzBiYWRhZGY2MjhhMDNlZjk5YmU5ODllYmQ0ZWU5N2ZkNzRjZDMzMzlkN2EzMjE2YWFlMDA4NTdhMWQ4NTVmIiwic2VsZWN0ZWQiOiJkMzBiYWRhZGY2MjhhMDNlZjk5YmU5ODllYmQ0ZWU5N2ZkNzRjZDMzMzlkN2EzMjE2YWFlMDA4NTdhMWQ4NTVmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzZXRTb3VyY2VQcm9qZWN0c1wiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc2V0U291cmNlUHJvamVjdHNcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXNldFNvdXJjZVByb2plY3RzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc2V0U291cmNlUHJvamVjdHNcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzZXRTb3VyY2VQcm9qZWN0c1wiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzZXRTb3VyY2VQcm9qZWN0c1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc2V0U291cmNlUHJvamVjdHNcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI2Njc1ZjA5ZDQ4MGIwOGRkNzJmZjkyY2VlN2UwZDJmZmIzMThhMzg3MmY3NjlmNDU1OWY1MDk1NzMyZjI0MGI5Iiwic2VsZWN0ZWQiOiI2Njc1ZjA5ZDQ4MGIwOGRkNzJmZjkyY2VlN2UwZDJmZmIzMThhMzg3MmY3NjlmNDU1OWY1MDk1NzMyZjI0MGI5IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVsb2FkRG9jUHJvcGVydHlDb25zdGFudHNcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiJhMTQxYzE3MGI5ZjcxOWQxZDI0YTA1NzZhYjAxYzgxNTgyYzNhNzI1YmYyY2U5MzBjYTlhYWNhNDQwZDM1NDYxIiwic2VsZWN0ZWQiOiJhMTQxYzE3MGI5ZjcxOWQxZDI0YTA1NzZhYjAxYzgxNTgyYzNhNzI1YmYyY2U5MzBjYTlhYWNhNDQwZDM1NDYxIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVsb2FkRG9jUHJvcGVydHlDb25zdGFudHNcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiNjU1Njg1ZGE2NTY0OWQ5NDFjZDYwODc3MDQzZWZmODIwYjQxNmQ0MTY4ZjlhZGEzZjNhZTYzODEyODQ5OWZiZiIsInNlbGVjdGVkIjoiNjU1Njg1ZGE2NTY0OWQ5NDFjZDYwODc3MDQzZWZmODIwYjQxNmQ0MTY4ZjlhZGEzZjNhZTYzODEyODQ5OWZiZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbG9hZERvY1Byb3BlcnR5Q29uc3RhbnRzXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVsb2FkRG9jUHJvcGVydHlDb25zdGFudHNcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbG9hZERvY1Byb3BlcnR5Q29uc3RhbnRzXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVsb2FkRG9jUHJvcGVydHlDb25zdGFudHNcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiZWU2YTc0YmE2NzhlMzcyNGY3NDVlNzcxOWZiZWFiNmJiNTMyNDU2MzJkZWI5MGIxNGM5MjE1YTY1MTgxOTRmNCIsInNlbGVjdGVkIjoiZWU2YTc0YmE2NzhlMzcyNGY3NDVlNzcxOWZiZWFiNmJiNTMyNDU2MzJkZWI5MGIxNGM5MjE1YTY1MTgxOTRmNCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbG9hZERvY1Byb3BlcnR5Q29uc3RhbnRzXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVsb2FkRG9jUHJvcGVydHlDb25zdGFudHNcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMzY4NGQ0M2U1NGFlOWI0MTJkMWExYWE1YjM4N2YxYzU3ZWZmMmMwMzY4ZjgyYjJkOTY3MjlhZjZkMmY3ZjIxMSIsInNlbGVjdGVkIjoiMzY4NGQ0M2U1NGFlOWI0MTJkMWExYWE1YjM4N2YxYzU3ZWZmMmMwMzY4ZjgyYjJkOTY3MjlhZjZkMmY3ZjIxMSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbG9hZERvY1Byb3BlcnR5Q29uc3RhbnRzXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVsb2FkRG9jUHJvcGVydHlDb25zdGFudHNcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbG9hZERvY1Byb3BlcnR5Q29uc3RhbnRzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVsb2FkRG9jUHJvcGVydHlDb25zdGFudHNcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiYWUzMTA2NzhiNDA5MGVjNGQ2MjVhYTgzYmY2NTcyNzFlYmFkYmQ0NzY2ZmZiZmRiZWM3NjI5YzdiOTBkMzkwZSIsInNlbGVjdGVkIjoiYWUzMTA2NzhiNDA5MGVjNGQ2MjVhYTgzYmY2NTcyNzFlYmFkYmQ0NzY2ZmZiZmRiZWM3NjI5YzdiOTBkMzkwZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbG9hZERvY1Byb3BlcnR5Q29uc3RhbnRzXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVsb2FkRG9jUHJvcGVydHlDb25zdGFudHNcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjU0MzUyYjZhNDE3ODk1NmI1Y2Q5MWQwYWQwNDM0N2Y0Y2ExYzY2Y2ExZjk5MjhiZTFmZmI3OTQ3YmZiN2NjYjYiLCJzZWxlY3RlZCI6IjU0MzUyYjZhNDE3ODk1NmI1Y2Q5MWQwYWQwNDM0N2Y0Y2ExYzY2Y2ExZjk5MjhiZTFmZmI3OTQ3YmZiN2NjYjYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWxvYWREb2NQcm9wZXJ0eUNvbnN0YW50c1wiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWxvYWREb2NQcm9wZXJ0eUNvbnN0YW50c1wiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWxvYWREb2NQcm9wZXJ0eUNvbnN0YW50c1wiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVsb2FkRG9jUHJvcGVydHlDb25zdGFudHNcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjE4NzIyZDM2YTZlNGVlODNhNDI3OWVmMzUyYTdhOWRkOGJjODlhNjdmM2UyY2JmNGQxNGMzYWRjNDgzMmZiODciLCJzZWxlY3RlZCI6IjE4NzIyZDM2YTZlNGVlODNhNDI3OWVmMzUyYTdhOWRkOGJjODlhNjdmM2UyY2JmNGQxNGMzYWRjNDgzMmZiODciLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWxvYWREb2NQcm9wZXJ0eUNvbnN0YW50c1wiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJzZWxlY3RlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXREZXRlY3RlZFNvdXJjZUNvbmZpZ1wiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6ImUxZDI4ZTFmNzM5ZGQ5MWNhZTAzZmM5NzBlYzg0MTQ4NGNiNzY5OWZlYTI3MmY3MzFmODYwYjIyNDc0Y2YzNzciLCJzZWxlY3RlZCI6ImUxZDI4ZTFmNzM5ZGQ5MWNhZTAzZmM5NzBlYzg0MTQ4NGNiNzY5OWZlYTI3MmY3MzFmODYwYjIyNDc0Y2YzNzciLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXREZXRlY3RlZFNvdXJjZUNvbmZpZ1wiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiI1YjJkNDBhYjk5ZTA2OTc0MTQxMmY1ODNiYWYwYTVkNDZjOTI2NDhiOGU4NWQ0N2Y1MWU3MThmZmExZjZkNjcwIiwic2VsZWN0ZWQiOiI1YjJkNDBhYjk5ZTA2OTc0MTQxMmY1ODNiYWYwYTVkNDZjOTI2NDhiOGU4NWQ0N2Y1MWU3MThmZmExZjZkNjcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0RGV0ZWN0ZWRTb3VyY2VDb25maWdcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXREZXRlY3RlZFNvdXJjZUNvbmZpZ1wiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0RGV0ZWN0ZWRTb3VyY2VDb25maWdcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXREZXRlY3RlZFNvdXJjZUNvbmZpZ1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiIzOTFiYWMwOWI1MDI0MTYyNjdkNTNhMWFhNWVhNjE0MzUyNGUxMzE3MDM3NjNkNzY3NWE5NDY1ZDk4M2NkZTU2Iiwic2VsZWN0ZWQiOiIzOTFiYWMwOWI1MDI0MTYyNjdkNTNhMWFhNWVhNjE0MzUyNGUxMzE3MDM3NjNkNzY3NWE5NDY1ZDk4M2NkZTU2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0RGV0ZWN0ZWRTb3VyY2VDb25maWdcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXREZXRlY3RlZFNvdXJjZUNvbmZpZ1wiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIzNjg0ZDQzZTU0YWU5YjQxMmQxYTFhYTViMzg3ZjFjNTdlZmYyYzAzNjhmODJiMmQ5NjcyOWFmNmQyZjdmMjExIiwic2VsZWN0ZWQiOiIzNjg0ZDQzZTU0YWU5YjQxMmQxYTFhYTViMzg3ZjFjNTdlZmYyYzAzNjhmODJiMmQ5NjcyOWFmNmQyZjdmMjExIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0RGV0ZWN0ZWRTb3VyY2VDb25maWdcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXREZXRlY3RlZFNvdXJjZUNvbmZpZ1wiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0RGV0ZWN0ZWRTb3VyY2VDb25maWdcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXREZXRlY3RlZFNvdXJjZUNvbmZpZ1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiI4OWNkMjZmMGI1NGM5NDQxYzA5ZjIzZTNjZGE4MzVkMzc3ZmNkMmI2MWUxNWVkOTg5NmZmYmViZmY3ZDQzNWRjIiwic2VsZWN0ZWQiOiI4OWNkMjZmMGI1NGM5NDQxYzA5ZjIzZTNjZGE4MzVkMzc3ZmNkMmI2MWUxNWVkOTg5NmZmYmViZmY3ZDQzNWRjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0RGV0ZWN0ZWRTb3VyY2VDb25maWdcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXREZXRlY3RlZFNvdXJjZUNvbmZpZ1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiNTgxMjgxNjk4NDNlNGNlNDljNTlmMDQ3ODcxOWM2NDczMmVkYzllZjAwODdmYjQ5OGI5NjdlMTgyMGIxZDhmNiIsInNlbGVjdGVkIjoiNTgxMjgxNjk4NDNlNGNlNDljNTlmMDQ3ODcxOWM2NDczMmVkYzllZjAwODdmYjQ5OGI5NjdlMTgyMGIxZDhmNiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldERldGVjdGVkU291cmNlQ29uZmlnXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldERldGVjdGVkU291cmNlQ29uZmlnXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldERldGVjdGVkU291cmNlQ29uZmlnXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXREZXRlY3RlZFNvdXJjZUNvbmZpZ1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldERldGVjdGVkU291cmNlQ29uZmlnXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsInNlbGVjdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbG9hZERvY1Byb3BDb25zdGFudHNcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiI4ODBjODc2ZWFhOGYzNjQwNTcwNzYxZjhhYjE0ZTlkZGVkMGVmNDhmN2YwNDc3NGM4NmRkYzFlMDYxYmU5ZGJhIiwic2VsZWN0ZWQiOiI4ODBjODc2ZWFhOGYzNjQwNTcwNzYxZjhhYjE0ZTlkZGVkMGVmNDhmN2YwNDc3NGM4NmRkYzFlMDYxYmU5ZGJhIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVsb2FkRG9jUHJvcENvbnN0YW50c1wiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiI2NTU2ODVkYTY1NjQ5ZDk0MWNkNjA4NzcwNDNlZmY4MjBiNDE2ZDQxNjhmOWFkYTNmM2FlNjM4MTI4NDk5ZmJmIiwic2VsZWN0ZWQiOiI2NTU2ODVkYTY1NjQ5ZDk0MWNkNjA4NzcwNDNlZmY4MjBiNDE2ZDQxNjhmOWFkYTNmM2FlNjM4MTI4NDk5ZmJmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVsb2FkRG9jUHJvcENvbnN0YW50c1wiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbG9hZERvY1Byb3BDb25zdGFudHNcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbG9hZERvY1Byb3BDb25zdGFudHNcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWxvYWREb2NQcm9wQ29uc3RhbnRzXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6ImVlNmE3NGJhNjc4ZTM3MjRmNzQ1ZTc3MTlmYmVhYjZiYjUzMjQ1NjMyZGViOTBiMTRjOTIxNWE2NTE4MTk0ZjQiLCJzZWxlY3RlZCI6ImVlNmE3NGJhNjc4ZTM3MjRmNzQ1ZTc3MTlmYmVhYjZiYjUzMjQ1NjMyZGViOTBiMTRjOTIxNWE2NTE4MTk0ZjQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWxvYWREb2NQcm9wQ29uc3RhbnRzXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVsb2FkRG9jUHJvcENvbnN0YW50c1wiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIzNjg0ZDQzZTU0YWU5YjQxMmQxYTFhYTViMzg3ZjFjNTdlZmYyYzAzNjhmODJiMmQ5NjcyOWFmNmQyZjdmMjExIiwic2VsZWN0ZWQiOiIzNjg0ZDQzZTU0YWU5YjQxMmQxYTFhYTViMzg3ZjFjNTdlZmYyYzAzNjhmODJiMmQ5NjcyOWFmNmQyZjdmMjExIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVsb2FkRG9jUHJvcENvbnN0YW50c1wiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbG9hZERvY1Byb3BDb25zdGFudHNcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbG9hZERvY1Byb3BDb25zdGFudHNcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWxvYWREb2NQcm9wQ29uc3RhbnRzXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6ImRjOWI3MTg0MGI5OTY5YmUwMWU0YmVhMzYxZjI2NmUyYmNkYTllMDcyMWEwNmM1OTk4MGI0YTU2MjI2N2YzNWEiLCJzZWxlY3RlZCI6ImRjOWI3MTg0MGI5OTY5YmUwMWU0YmVhMzYxZjI2NmUyYmNkYTllMDcyMWEwNmM1OTk4MGI0YTU2MjI2N2YzNWEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWxvYWREb2NQcm9wQ29uc3RhbnRzXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVsb2FkRG9jUHJvcENvbnN0YW50c1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMmZkODY2OGIzYzQ5ZWZkMzM2M2VhMTZlNmY0NDM4NDI0ZTkwYzA1NzdkYWIyZDc3MThiNWYxYzEzNWY4MTdiZCIsInNlbGVjdGVkIjoiMmZkODY2OGIzYzQ5ZWZkMzM2M2VhMTZlNmY0NDM4NDI0ZTkwYzA1NzdkYWIyZDc3MThiNWYxYzEzNWY4MTdiZCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbG9hZERvY1Byb3BDb25zdGFudHNcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVsb2FkRG9jUHJvcENvbnN0YW50c1wiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWxvYWREb2NQcm9wQ29uc3RhbnRzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWxvYWREb2NQcm9wQ29uc3RhbnRzXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIxODcyMmQzNmE2ZTRlZTgzYTQyNzllZjM1MmE3YTlkZDhiYzg5YTY3ZjNlMmNiZjRkMTRjM2FkYzQ4MzJmYjg3Iiwic2VsZWN0ZWQiOiIxODcyMmQzNmE2ZTRlZTgzYTQyNzllZjM1MmE3YTlkZDhiYzg5YTY3ZjNlMmNiZjRkMTRjM2FkYzQ4MzJmYjg3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVsb2FkRG9jUHJvcENvbnN0YW50c1wiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJzZWxlY3RlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJjb25maXJtZWQiOnRydWV9fQ -->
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
