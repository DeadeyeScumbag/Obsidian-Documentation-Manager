---
fileName: "[schedulerDefaults.ts](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/config/schedulerDefaults.ts)"
componentType: generic
Status: alpha
Platforms: Both
lastReviewed: 2026-12-14
reviewedBy: ""
Author:
  - deadman
whereUsed:
  - "[extension](extension.md)"
  - "[config](src/config/config.md)"
  - "[dashboardSettings](src/views/dashboardSettings.md)"
---
# initializeSchedulerDefaults
---
<!-- id:functionDescription -->
Loads stored scheduler defaults or measures them if none are valid.
<!-- /id:functionDescription -->
<!-- odm:description-hash:23229ed4abc29248d1098c3eb50b49435613de7b4d7154d33bfbe055e487b70c -->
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
<!-- id:propsTable.storage -->
<tr>
<!-- id:propsTable.storage.name -->
<td style="vertical-align: middle;"><code>storage</code></td>
<!-- /id:propsTable.storage.name -->
<!-- id:propsTable.storage.type -->
<td style="vertical-align: middle; text-align: center;"><code>vscode.Memento</code></td>
<!-- /id:propsTable.storage.type -->
<!-- id:propsTable.storage.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.storage.req -->
<!-- id:propsTable.storage.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.storage.default -->
<!-- id:propsTable.storage.desciption -->
<td style="vertical-align: middle;">The storage containing measured defaults.</td>
<!-- /id:propsTable.storage.desciption -->
</tr>
<!-- /id:propsTable.storage -->
<!-- id:propsTable.root -->
<tr>
<!-- id:propsTable.root.name -->
<td style="vertical-align: middle;"><code>root</code></td>
<!-- /id:propsTable.root.name -->
<!-- id:propsTable.root.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.root.type -->
<!-- id:propsTable.root.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.root.req -->
<!-- id:propsTable.root.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.root.default -->
<!-- id:propsTable.root.desciption -->
<td style="vertical-align: middle;">The workspace root to benchmark when necessary.</td>
<!-- /id:propsTable.root.desciption -->
</tr>
<!-- /id:propsTable.root -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;void&gt;
<!-- /id:returns -->
<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
await initializeSchedulerDefaults(storage, root);
```
<!-- /id:example -->
<!-- odm:example-hash:fec11f6f37f2f0a43c5abcf11204007217a05fb6d4c1c78e6255c0cc9c8f1206 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `storage.get`, `isSchedulerDefaults`, `reanalyzeSchedulerDefaults`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:df91058b98507514929c9d4b26c715f8936b55a01de4b1fbb0f58c428ddd3f79 -->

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


# reanalyzeSchedulerDefaults
---
<!-- id:functionDescription -->
Benchmarks the workspace and stores new scheduler defaults.
<!-- /id:functionDescription -->
<!-- odm:description-hash:ee0ef6caf580fda5414b3799ecc3ead1e4c6ed225a071e1870a24dbb724a1873 -->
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
<!-- id:propsTable.storage -->
<tr>
<!-- id:propsTable.storage.name -->
<td style="vertical-align: middle;"><code>storage</code></td>
<!-- /id:propsTable.storage.name -->
<!-- id:propsTable.storage.type -->
<td style="vertical-align: middle; text-align: center;"><code>vscode.Memento</code></td>
<!-- /id:propsTable.storage.type -->
<!-- id:propsTable.storage.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.storage.req -->
<!-- id:propsTable.storage.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.storage.default -->
<!-- id:propsTable.storage.desciption -->
<td style="vertical-align: middle;">The storage for the measured defaults.</td>
<!-- /id:propsTable.storage.desciption -->
</tr>
<!-- /id:propsTable.storage -->
<!-- id:propsTable.root -->
<tr>
<!-- id:propsTable.root.name -->
<td style="vertical-align: middle;"><code>root</code></td>
<!-- /id:propsTable.root.name -->
<!-- id:propsTable.root.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.root.type -->
<!-- id:propsTable.root.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.root.req -->
<!-- id:propsTable.root.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.root.default -->
<!-- id:propsTable.root.desciption -->
<td style="vertical-align: middle;">The workspace root to benchmark.</td>
<!-- /id:propsTable.root.desciption -->
</tr>
<!-- /id:propsTable.root -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;SchedulerDefaults&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The measured scheduler defaults.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:6cbd909840d0312c26b412ec0f61fb3afbbbfd9afc18c04b8d4f1a980b835ba0 -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
const result = await reanalyzeSchedulerDefaults(storage, root);
// result: SchedulerDefaults
```
<!-- /id:example -->
<!-- odm:example-hash:73eda0f7f139d695be0115cdac79d61b4c46b738aa4e4fc1974729e1e4b1cf95 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `defaultsForHardware`, `benchmarkWorkspace`, `os.totalmem`, `storage.update`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:a6604b42840acf5aa0ff6bc75306be7e869afe05b3b00488c43c5c12a2e1ee5c -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `node:os`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:6b6ab8a487224a01f2cd3ac720495f0214b728e393fc3762b781d34fc46f3a6a -->



---
<br>
<br>


# applyAnalyzedSchedulerOverrides
---
<!-- id:functionDescription -->
Replaces explicitly configured scheduler values with analyzed defaults.
<!-- /id:functionDescription -->
<!-- odm:description-hash:3932af145cc6b9df6c96a92553ec91b6d8dd486331353d0e10d61f8a317e4c04 -->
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
<!-- id:propsTable.settings -->
<tr>
<!-- id:propsTable.settings.name -->
<td style="vertical-align: middle;"><code>settings</code></td>
<!-- /id:propsTable.settings.name -->
<!-- id:propsTable.settings.type -->
<td style="vertical-align: middle; text-align: center;"><code>vscode.WorkspaceConfiguration</code></td>
<!-- /id:propsTable.settings.type -->
<!-- id:propsTable.settings.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.settings.req -->
<!-- id:propsTable.settings.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.settings.default -->
<!-- id:propsTable.settings.desciption -->
<td style="vertical-align: middle;">The scheduler configuration to update.</td>
<!-- /id:propsTable.settings.desciption -->
</tr>
<!-- /id:propsTable.settings -->
<!-- id:propsTable.target -->
<tr>
<!-- id:propsTable.target.name -->
<td style="vertical-align: middle;"><code>target</code></td>
<!-- /id:propsTable.target.name -->
<!-- id:propsTable.target.type -->
<td style="vertical-align: middle; text-align: center;"><code>vscode.ConfigurationTarget</code></td>
<!-- /id:propsTable.target.type -->
<!-- id:propsTable.target.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.target.req -->
<!-- id:propsTable.target.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.target.default -->
<!-- id:propsTable.target.desciption -->
<td style="vertical-align: middle;">The configuration scope to update.</td>
<!-- /id:propsTable.target.desciption -->
</tr>
<!-- /id:propsTable.target -->
<!-- id:propsTable.hashStreamChunkSize -->
<tr>
<!-- id:propsTable.hashStreamChunkSize.name -->
<td style="vertical-align: middle;"><code>hashStreamChunkSize</code></td>
<!-- /id:propsTable.hashStreamChunkSize.name -->
<!-- id:propsTable.hashStreamChunkSize.type -->
<td style="vertical-align: middle; text-align: center;"><code>number</code></td>
<!-- /id:propsTable.hashStreamChunkSize.type -->
<!-- id:propsTable.hashStreamChunkSize.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.hashStreamChunkSize.req -->
<!-- id:propsTable.hashStreamChunkSize.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.hashStreamChunkSize.default -->
<!-- id:propsTable.hashStreamChunkSize.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.hashStreamChunkSize.desciption -->
</tr>
<!-- /id:propsTable.hashStreamChunkSize -->
<!-- id:propsTable.retryDelayMs -->
<tr>
<!-- id:propsTable.retryDelayMs.name -->
<td style="vertical-align: middle;"><code>retryDelayMs</code></td>
<!-- /id:propsTable.retryDelayMs.name -->
<!-- id:propsTable.retryDelayMs.type -->
<td style="vertical-align: middle; text-align: center;"><code>number</code></td>
<!-- /id:propsTable.retryDelayMs.type -->
<!-- id:propsTable.retryDelayMs.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.retryDelayMs.req -->
<!-- id:propsTable.retryDelayMs.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.retryDelayMs.default -->
<!-- id:propsTable.retryDelayMs.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.retryDelayMs.desciption -->
</tr>
<!-- /id:propsTable.retryDelayMs -->
<!-- id:propsTable.baseRetryDelayMs -->
<tr>
<!-- id:propsTable.baseRetryDelayMs.name -->
<td style="vertical-align: middle;"><code>baseRetryDelayMs</code></td>
<!-- /id:propsTable.baseRetryDelayMs.name -->
<!-- id:propsTable.baseRetryDelayMs.type -->
<td style="vertical-align: middle; text-align: center;"><code>number</code></td>
<!-- /id:propsTable.baseRetryDelayMs.type -->
<!-- id:propsTable.baseRetryDelayMs.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.baseRetryDelayMs.req -->
<!-- id:propsTable.baseRetryDelayMs.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.baseRetryDelayMs.default -->
<!-- id:propsTable.baseRetryDelayMs.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.baseRetryDelayMs.desciption -->
</tr>
<!-- /id:propsTable.baseRetryDelayMs -->
<!-- id:propsTable.writeStabilityMs -->
<tr>
<!-- id:propsTable.writeStabilityMs.name -->
<td style="vertical-align: middle;"><code>writeStabilityMs</code></td>
<!-- /id:propsTable.writeStabilityMs.name -->
<!-- id:propsTable.writeStabilityMs.type -->
<td style="vertical-align: middle; text-align: center;"><code>number</code></td>
<!-- /id:propsTable.writeStabilityMs.type -->
<!-- id:propsTable.writeStabilityMs.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.writeStabilityMs.req -->
<!-- id:propsTable.writeStabilityMs.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.writeStabilityMs.default -->
<!-- id:propsTable.writeStabilityMs.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.writeStabilityMs.desciption -->
</tr>
<!-- /id:propsTable.writeStabilityMs -->
<!-- id:propsTable.writePollIntervalMs -->
<tr>
<!-- id:propsTable.writePollIntervalMs.name -->
<td style="vertical-align: middle;"><code>writePollIntervalMs</code></td>
<!-- /id:propsTable.writePollIntervalMs.name -->
<!-- id:propsTable.writePollIntervalMs.type -->
<td style="vertical-align: middle; text-align: center;"><code>number</code></td>
<!-- /id:propsTable.writePollIntervalMs.type -->
<!-- id:propsTable.writePollIntervalMs.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.writePollIntervalMs.req -->
<!-- id:propsTable.writePollIntervalMs.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.writePollIntervalMs.default -->
<!-- id:propsTable.writePollIntervalMs.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.writePollIntervalMs.desciption -->
</tr>
<!-- /id:propsTable.writePollIntervalMs -->
<!-- id:propsTable.renameMarkDurationMs -->
<tr>
<!-- id:propsTable.renameMarkDurationMs.name -->
<td style="vertical-align: middle;"><code>renameMarkDurationMs</code></td>
<!-- /id:propsTable.renameMarkDurationMs.name -->
<!-- id:propsTable.renameMarkDurationMs.type -->
<td style="vertical-align: middle; text-align: center;"><code>number</code></td>
<!-- /id:propsTable.renameMarkDurationMs.type -->
<!-- id:propsTable.renameMarkDurationMs.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.renameMarkDurationMs.req -->
<!-- id:propsTable.renameMarkDurationMs.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.renameMarkDurationMs.default -->
<!-- id:propsTable.renameMarkDurationMs.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.renameMarkDurationMs.desciption -->
</tr>
<!-- /id:propsTable.renameMarkDurationMs -->
<!-- id:propsTable.cleanupDebounceMs -->
<tr>
<!-- id:propsTable.cleanupDebounceMs.name -->
<td style="vertical-align: middle;"><code>cleanupDebounceMs</code></td>
<!-- /id:propsTable.cleanupDebounceMs.name -->
<!-- id:propsTable.cleanupDebounceMs.type -->
<td style="vertical-align: middle; text-align: center;"><code>number</code></td>
<!-- /id:propsTable.cleanupDebounceMs.type -->
<!-- id:propsTable.cleanupDebounceMs.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.cleanupDebounceMs.req -->
<!-- id:propsTable.cleanupDebounceMs.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.cleanupDebounceMs.default -->
<!-- id:propsTable.cleanupDebounceMs.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.cleanupDebounceMs.desciption -->
</tr>
<!-- /id:propsTable.cleanupDebounceMs -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;void&gt;
<!-- /id:returns -->
<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
await applyAnalyzedSchedulerOverrides(settings, target, defaults);
```
<!-- /id:example -->
<!-- odm:example-hash:5219747db798ecbe328ec8d58c2ce75ecb60eacad647068937d013e32726fc46 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `Object.entries`, `hasExplicitValue`, `settings.update`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:ebd44bd31bef262a5e7849fae5bec2932901d6cedc56ce246fe3432aeb5e31fb -->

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


# getSchedulerSetting
---
<!-- id:functionDescription -->
Resolves a scheduler setting using explicit configuration or measured defaults.
<!-- /id:functionDescription -->
<!-- odm:description-hash:113bd408cfa696eb6a7241890e945045674244ae9e193c814f844fc058a2bf59 -->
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
<!-- id:propsTable.settings -->
<tr>
<!-- id:propsTable.settings.name -->
<td style="vertical-align: middle;"><code>settings</code></td>
<!-- /id:propsTable.settings.name -->
<!-- id:propsTable.settings.type -->
<td style="vertical-align: middle; text-align: center;"><code>vscode.WorkspaceConfiguration</code></td>
<!-- /id:propsTable.settings.type -->
<!-- id:propsTable.settings.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.settings.req -->
<!-- id:propsTable.settings.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.settings.default -->
<!-- id:propsTable.settings.desciption -->
<td style="vertical-align: middle;">The configuration to inspect.</td>
<!-- /id:propsTable.settings.desciption -->
</tr>
<!-- /id:propsTable.settings -->
<!-- id:propsTable.key -->
<tr>
<!-- id:propsTable.key.name -->
<td style="vertical-align: middle;"><code>key</code></td>
<!-- /id:propsTable.key.name -->
<!-- id:propsTable.key.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.key.type -->
<!-- id:propsTable.key.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.key.req -->
<!-- id:propsTable.key.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.key.default -->
<!-- id:propsTable.key.desciption -->
<td style="vertical-align: middle;">The scheduler setting name.</td>
<!-- /id:propsTable.key.desciption -->
</tr>
<!-- /id:propsTable.key -->
<!-- id:propsTable.fallback -->
<tr>
<!-- id:propsTable.fallback.name -->
<td style="vertical-align: middle;"><code>fallback</code></td>
<!-- /id:propsTable.fallback.name -->
<!-- id:propsTable.fallback.type -->
<td style="vertical-align: middle; text-align: center;"><code>number</code></td>
<!-- /id:propsTable.fallback.type -->
<!-- id:propsTable.fallback.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.fallback.req -->
<!-- id:propsTable.fallback.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.fallback.default -->
<!-- id:propsTable.fallback.desciption -->
<td style="vertical-align: middle;">The value to use if no setting is available.</td>
<!-- /id:propsTable.fallback.desciption -->
</tr>
<!-- /id:propsTable.fallback -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: number
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The effective scheduler setting.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:2a17ccf4eef37d139783d57ead0eb37c1b25d48a808eb0e21215c230e195b538 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
const result = getSchedulerSetting(settings, key, fallback);
// result: number
```
<!-- /id:example -->
<!-- odm:example-hash:fcfbf88299e514185a561b97d6a98c9b4c436a88ea1f1b5f646b7882bbbe427c -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `Object.hasOwn`, `settings.get`, `hasExplicitValue`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:6d75268a6efb7293fb8a1be1f192ad8841b9f1bf28bf49bccd79fe18bfb5d470 -->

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

<!-- odm:generated-baseline:eyJbXCJpbml0aWFsaXplU2NoZWR1bGVyRGVmYXVsdHNcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiJlYTNlODRmNjY4MDk1M2YzY2ViZWZiYTZhMWUzNzEzM2YyNDczYzBlNTExYTJlMGJhNzA3ZDg0MDViYTJmZTNjIiwic2VsZWN0ZWQiOiJlYTNlODRmNjY4MDk1M2YzY2ViZWZiYTZhMWUzNzEzM2YyNDczYzBlNTExYTJlMGJhNzA3ZDg0MDViYTJmZTNjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW5pdGlhbGl6ZVNjaGVkdWxlckRlZmF1bHRzXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjIzMjI5ZWQ0YWJjMjkyNDhkMTA5OGMzZWI1MGI0OTQzNTYxM2RlN2I0ZDcxNTRkMzNiZmJlMDU1ZTQ4N2I3MGMiLCJzZWxlY3RlZCI6IjIzMjI5ZWQ0YWJjMjkyNDhkMTA5OGMzZWI1MGI0OTQzNTYxM2RlN2I0ZDcxNTRkMzNiZmJlMDU1ZTQ4N2I3MGMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbml0aWFsaXplU2NoZWR1bGVyRGVmYXVsdHNcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbml0aWFsaXplU2NoZWR1bGVyRGVmYXVsdHNcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImluaXRpYWxpemVTY2hlZHVsZXJEZWZhdWx0c1wiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImluaXRpYWxpemVTY2hlZHVsZXJEZWZhdWx0c1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwYmY5MzVmYmQ5ZjBhYzE3YTZmZmY3Y2U0MzRlMWEzM2Q5ZTE3MDhjMzYyNTgxOGJhMmRiZjUzOTE5NjZhNzQ1Iiwic2VsZWN0ZWQiOiIwYmY5MzVmYmQ5ZjBhYzE3YTZmZmY3Y2U0MzRlMWEzM2Q5ZTE3MDhjMzYyNTgxOGJhMmRiZjUzOTE5NjZhNzQ1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW5pdGlhbGl6ZVNjaGVkdWxlckRlZmF1bHRzXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW5pdGlhbGl6ZVNjaGVkdWxlckRlZmF1bHRzXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjUzZDc4OWEwNzI5ZjM0YjgxYmQzNmUwOGY1N2NhMzBmODZiYzQ2MjI3NDMzNWE5MjEyNTNlZmUzYjEyZmZlMjciLCJzZWxlY3RlZCI6IjUzZDc4OWEwNzI5ZjM0YjgxYmQzNmUwOGY1N2NhMzBmODZiYzQ2MjI3NDMzNWE5MjEyNTNlZmUzYjEyZmZlMjciLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbml0aWFsaXplU2NoZWR1bGVyRGVmYXVsdHNcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbml0aWFsaXplU2NoZWR1bGVyRGVmYXVsdHNcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiZmVjMTFmNmYzN2YyZjBhNDNjNWFiY2YxMTIwNDAwNzIxN2EwNWZiNmQ0YzFjNzhlNjI1NWMwY2M5YzhmMTIwNiIsInNlbGVjdGVkIjoiZmVjMTFmNmYzN2YyZjBhNDNjNWFiY2YxMTIwNDAwNzIxN2EwNWZiNmQ0YzFjNzhlNjI1NWMwY2M5YzhmMTIwNiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImluaXRpYWxpemVTY2hlZHVsZXJEZWZhdWx0c1wiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImluaXRpYWxpemVTY2hlZHVsZXJEZWZhdWx0c1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiZGY5MTA1OGI5ODUwNzUxNDkyOWM5ZDRiMjZjNzE1Zjg5MzZiNTVhMDFkZTRiMWZiYjBmNThjNDI4ZGRkM2Y3OSIsInNlbGVjdGVkIjoiZGY5MTA1OGI5ODUwNzUxNDkyOWM5ZDRiMjZjNzE1Zjg5MzZiNTVhMDFkZTRiMWZiYjBmNThjNDI4ZGRkM2Y3OSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImluaXRpYWxpemVTY2hlZHVsZXJEZWZhdWx0c1wiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbml0aWFsaXplU2NoZWR1bGVyRGVmYXVsdHNcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW5pdGlhbGl6ZVNjaGVkdWxlckRlZmF1bHRzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbml0aWFsaXplU2NoZWR1bGVyRGVmYXVsdHNcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImM2MDBlZGY2Y2UwNzM5YTk0YTU5MWQ2OGI0YTQyZDg0Yjc2YTExN2UwMzk1YTFiYjg4YzM2YWE1YWU5MDI0ZDciLCJzZWxlY3RlZCI6ImM2MDBlZGY2Y2UwNzM5YTk0YTU5MWQ2OGI0YTQyZDg0Yjc2YTExN2UwMzk1YTFiYjg4YzM2YWE1YWU5MDI0ZDciLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbml0aWFsaXplU2NoZWR1bGVyRGVmYXVsdHNcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI2OTM2ZWQxNzhhNTc5NWI5NmE5OWFiYjJkNWFjMDM3Mjk3NjMwNTViMzAzOWE2NDZlOGU1M2JiYjNkOTlmMzIzIiwic2VsZWN0ZWQiOiI2OTM2ZWQxNzhhNTc5NWI5NmE5OWFiYjJkNWFjMDM3Mjk3NjMwNTViMzAzOWE2NDZlOGU1M2JiYjNkOTlmMzIzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVhbmFseXplU2NoZWR1bGVyRGVmYXVsdHNcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiI3YTM0NDI4ZWE0ZDZkMzk2MjgyMjczMmU5MWU1ODUyMDE2MDYwMjg4NmJhMWM4Y2RhYjBkNDUyOGFhZGVmOGE0Iiwic2VsZWN0ZWQiOiI3YTM0NDI4ZWE0ZDZkMzk2MjgyMjczMmU5MWU1ODUyMDE2MDYwMjg4NmJhMWM4Y2RhYjBkNDUyOGFhZGVmOGE0IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVhbmFseXplU2NoZWR1bGVyRGVmYXVsdHNcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZWUwZWY2Y2FmNTgwZmRhNTQxNGIzNzk5ZWNjM2VhZDFlNGM2ZWQyMjVhMDcxZTE4NzBhMjRkYmI3MjRhMTg3MyIsInNlbGVjdGVkIjoiZWUwZWY2Y2FmNTgwZmRhNTQxNGIzNzk5ZWNjM2VhZDFlNGM2ZWQyMjVhMDcxZTE4NzBhMjRkYmI3MjRhMTg3MyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlYW5hbHl6ZVNjaGVkdWxlckRlZmF1bHRzXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVhbmFseXplU2NoZWR1bGVyRGVmYXVsdHNcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlYW5hbHl6ZVNjaGVkdWxlckRlZmF1bHRzXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVhbmFseXplU2NoZWR1bGVyRGVmYXVsdHNcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiZmI4ODA5NTc2YTdlNDAxMGQwYmI0NzlkNWQwYzVkYzhhNmY0YTY1NjdiZDdlNjZmYjIxYjFmZTZkNjExOGQwOCIsInNlbGVjdGVkIjoiZmI4ODA5NTc2YTdlNDAxMGQwYmI0NzlkNWQwYzVkYzhhNmY0YTY1NjdiZDdlNjZmYjIxYjFmZTZkNjExOGQwOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlYW5hbHl6ZVNjaGVkdWxlckRlZmF1bHRzXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVhbmFseXplU2NoZWR1bGVyRGVmYXVsdHNcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMGNlNzkzOGI1N2NjMjc0NDMzNzE3MDA1ZjRmYmIzZTA2N2FjODgxZjUwNDk3YzBmYjU3MzE2ODU5OTU4ZjBlOCIsInNlbGVjdGVkIjoiMGNlNzkzOGI1N2NjMjc0NDMzNzE3MDA1ZjRmYmIzZTA2N2FjODgxZjUwNDk3YzBmYjU3MzE2ODU5OTU4ZjBlOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlYW5hbHl6ZVNjaGVkdWxlckRlZmF1bHRzXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVhbmFseXplU2NoZWR1bGVyRGVmYXVsdHNcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNmNiZDkwOTg0MGQwMzEyYzI2YjQxMmVjMGY2MWZiM2FmYmJiZmQ5YWZjMThjMDRiOGQ0ZjFhOTgwYjgzNWJhMCIsInNlbGVjdGVkIjoiNmNiZDkwOTg0MGQwMzEyYzI2YjQxMmVjMGY2MWZiM2FmYmJiZmQ5YWZjMThjMDRiOGQ0ZjFhOTgwYjgzNWJhMCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlYW5hbHl6ZVNjaGVkdWxlckRlZmF1bHRzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVhbmFseXplU2NoZWR1bGVyRGVmYXVsdHNcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzNlZGEwZjdmMTM5ZDY5NWJlMDExNWNkYWM3OWQ2MWI0YzQ2YjczOGFhNGU0ZmMxOTc0NzI5ZTFlNGIxY2Y5NSIsInNlbGVjdGVkIjoiNzNlZGEwZjdmMTM5ZDY5NWJlMDExNWNkYWM3OWQ2MWI0YzQ2YjczOGFhNGU0ZmMxOTc0NzI5ZTFlNGIxY2Y5NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlYW5hbHl6ZVNjaGVkdWxlckRlZmF1bHRzXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVhbmFseXplU2NoZWR1bGVyRGVmYXVsdHNcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6ImE2NjA0YjQyODQwYWNmNWFhMGZmNmJjNzUzMDZiZTdlODY5YWZlMDViM2IwMDQ4OGM0M2M1YzEyYTJlMWVlNWMiLCJzZWxlY3RlZCI6ImE2NjA0YjQyODQwYWNmNWFhMGZmNmJjNzUzMDZiZTdlODY5YWZlMDViM2IwMDQ4OGM0M2M1YzEyYTJlMWVlNWMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWFuYWx5emVTY2hlZHVsZXJEZWZhdWx0c1wiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWFuYWx5emVTY2hlZHVsZXJEZWZhdWx0c1wiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWFuYWx5emVTY2hlZHVsZXJEZWZhdWx0c1wiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVhbmFseXplU2NoZWR1bGVyRGVmYXVsdHNcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjZiNmFiOGE0ODcyMjRhMDFmMmNkM2FjNzIwNDk1ZjAyMTRiNzI4ZTM5M2ZjMzc2MmI3ODFkMzRmYzQ2ZjNhNmEiLCJzZWxlY3RlZCI6IjZiNmFiOGE0ODcyMjRhMDFmMmNkM2FjNzIwNDk1ZjAyMTRiNzI4ZTM5M2ZjMzc2MmI3ODFkMzRmYzQ2ZjNhNmEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWFuYWx5emVTY2hlZHVsZXJEZWZhdWx0c1wiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJzZWxlY3RlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJhcHBseUFuYWx5emVkU2NoZWR1bGVyT3ZlcnJpZGVzXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiM2FkNDQ3YjMwMTY5OTczOGNlYzM4ZjIyZWViYTllMjc4Y2ViZDVjODBiZjkwODhmYzExYmM1ZTVmMzg2MDMyNCIsInNlbGVjdGVkIjoiM2FkNDQ3YjMwMTY5OTczOGNlYzM4ZjIyZWViYTllMjc4Y2ViZDVjODBiZjkwODhmYzExYmM1ZTVmMzg2MDMyNCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImFwcGx5QW5hbHl6ZWRTY2hlZHVsZXJPdmVycmlkZXNcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiMzkzMmFmMTQ1Y2M2YjlkZjZjOTZhOTI1NTNlYzkxYjZkOGRkNDg2MzMxMzUzZDBlMTBkNjFmOGEzMTdlNGMwNCIsInNlbGVjdGVkIjoiMzkzMmFmMTQ1Y2M2YjlkZjZjOTZhOTI1NTNlYzkxYjZkOGRkNDg2MzMxMzUzZDBlMTBkNjFmOGEzMTdlNGMwNCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImFwcGx5QW5hbHl6ZWRTY2hlZHVsZXJPdmVycmlkZXNcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJhcHBseUFuYWx5emVkU2NoZWR1bGVyT3ZlcnJpZGVzXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJhcHBseUFuYWx5emVkU2NoZWR1bGVyT3ZlcnJpZGVzXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYXBwbHlBbmFseXplZFNjaGVkdWxlck92ZXJyaWRlc1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiJmZTdmMzc3MWM2YzgzY2FhNzI4YTMxMjk5YzIxODg3N2RiOTNiZjU5NzRkMmRiNjkzZTQ1NjhhMWQxZDUyOWY1Iiwic2VsZWN0ZWQiOiJmZTdmMzc3MWM2YzgzY2FhNzI4YTMxMjk5YzIxODg3N2RiOTNiZjU5NzRkMmRiNjkzZTQ1NjhhMWQxZDUyOWY1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYXBwbHlBbmFseXplZFNjaGVkdWxlck92ZXJyaWRlc1wiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImFwcGx5QW5hbHl6ZWRTY2hlZHVsZXJPdmVycmlkZXNcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiNTNkNzg5YTA3MjlmMzRiODFiZDM2ZTA4ZjU3Y2EzMGY4NmJjNDYyMjc0MzM1YTkyMTI1M2VmZTNiMTJmZmUyNyIsInNlbGVjdGVkIjoiNTNkNzg5YTA3MjlmMzRiODFiZDM2ZTA4ZjU3Y2EzMGY4NmJjNDYyMjc0MzM1YTkyMTI1M2VmZTNiMTJmZmUyNyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImFwcGx5QW5hbHl6ZWRTY2hlZHVsZXJPdmVycmlkZXNcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJhcHBseUFuYWx5emVkU2NoZWR1bGVyT3ZlcnJpZGVzXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjUyMTk3NDdkYjc5OGVjYmUzMjhlYzhkNThjMmNlNzVlY2I2MGVhY2FkNjQ3MDY4OTM3ZDAxM2UzMjcyNmZjNDYiLCJzZWxlY3RlZCI6IjUyMTk3NDdkYjc5OGVjYmUzMjhlYzhkNThjMmNlNzVlY2I2MGVhY2FkNjQ3MDY4OTM3ZDAxM2UzMjcyNmZjNDYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJhcHBseUFuYWx5emVkU2NoZWR1bGVyT3ZlcnJpZGVzXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYXBwbHlBbmFseXplZFNjaGVkdWxlck92ZXJyaWRlc1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiZWJkNDRiZDMxYmVmMjYyYTVlNzg0OWZhZTViZWMyOTMyOTAxZDZjZWRjNTZjZTI0NmZlMzQzMmFlYjVlMzFmYiIsInNlbGVjdGVkIjoiZWJkNDRiZDMxYmVmMjYyYTVlNzg0OWZhZTViZWMyOTMyOTAxZDZjZWRjNTZjZTI0NmZlMzQzMmFlYjVlMzFmYiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImFwcGx5QW5hbHl6ZWRTY2hlZHVsZXJPdmVycmlkZXNcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYXBwbHlBbmFseXplZFNjaGVkdWxlck92ZXJyaWRlc1wiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJhcHBseUFuYWx5emVkU2NoZWR1bGVyT3ZlcnJpZGVzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJhcHBseUFuYWx5emVkU2NoZWR1bGVyT3ZlcnJpZGVzXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJjNjAwZWRmNmNlMDczOWE5NGE1OTFkNjhiNGE0MmQ4NGI3NmExMTdlMDM5NWExYmI4OGMzNmFhNWFlOTAyNGQ3Iiwic2VsZWN0ZWQiOiJjNjAwZWRmNmNlMDczOWE5NGE1OTFkNjhiNGE0MmQ4NGI3NmExMTdlMDM5NWExYmI4OGMzNmFhNWFlOTAyNGQ3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYXBwbHlBbmFseXplZFNjaGVkdWxlck92ZXJyaWRlc1wiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJzZWxlY3RlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRTY2hlZHVsZXJTZXR0aW5nXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiMzAzYTNkZDMwZjM4YWE2MTg1NjQwNjczNmM5ZmJmZWRjYmU4NDBjZTMyMjJmZjQxMGFmMTQ2MTc2ZWY0MmVjMiIsInNlbGVjdGVkIjoiMzAzYTNkZDMwZjM4YWE2MTg1NjQwNjczNmM5ZmJmZWRjYmU4NDBjZTMyMjJmZjQxMGFmMTQ2MTc2ZWY0MmVjMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFNjaGVkdWxlclNldHRpbmdcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiMTEzYmQ0MDhjZmE2OTZlYjZhNzI0MTg5MGU5NDUwNDU2NzQyNDRhZTllMTkzYzgxNGY4NDRmYzA1OGEyYmY1OSIsInNlbGVjdGVkIjoiMTEzYmQ0MDhjZmE2OTZlYjZhNzI0MTg5MGU5NDUwNDU2NzQyNDRhZTllMTkzYzgxNGY4NDRmYzA1OGEyYmY1OSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFNjaGVkdWxlclNldHRpbmdcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRTY2hlZHVsZXJTZXR0aW5nXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRTY2hlZHVsZXJTZXR0aW5nXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0U2NoZWR1bGVyU2V0dGluZ1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI2YmU4OTE4ZTNhMzA1ZmIzYTgzZTU0N2I5ODhjYTMyMTc1YzI0MTY4NzZlODQyZTMxOWE3MTEzNDFiNTk0NTg3Iiwic2VsZWN0ZWQiOiI2YmU4OTE4ZTNhMzA1ZmIzYTgzZTU0N2I5ODhjYTMyMTc1YzI0MTY4NzZlODQyZTMxOWE3MTEzNDFiNTk0NTg3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0U2NoZWR1bGVyU2V0dGluZ1wiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFNjaGVkdWxlclNldHRpbmdcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiOWYzZTkyMmQxNjc0NzI0OTNmMjM4MzEwYThmZjBkMWFmOGJiYmQ4NGYzMGJhZTU3OThhZjNmNThjY2E3MGNhMyIsInNlbGVjdGVkIjoiOWYzZTkyMmQxNjc0NzI0OTNmMjM4MzEwYThmZjBkMWFmOGJiYmQ4NGYzMGJhZTU3OThhZjNmNThjY2E3MGNhMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFNjaGVkdWxlclNldHRpbmdcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRTY2hlZHVsZXJTZXR0aW5nXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6IjJhMTdjY2Y0ZWVmMzdkMTM5NzgzZDU3ZWFkMGViMzdjMWIyNWQ0OGE4MDhlYjBlMjEyMTVjMjMwZTE5NWI1MzgiLCJzZWxlY3RlZCI6IjJhMTdjY2Y0ZWVmMzdkMTM5NzgzZDU3ZWFkMGViMzdjMWIyNWQ0OGE4MDhlYjBlMjEyMTVjMjMwZTE5NWI1MzgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRTY2hlZHVsZXJTZXR0aW5nXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0U2NoZWR1bGVyU2V0dGluZ1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJmY2ZiZjg4Mjk5ZTUxNDE4NWE1NjFiOTdkNmE5OGM5YjRjNDM2YTg4ZWExZjFiNWY2NDZiNzg4MmJiYmU0MjdjIiwic2VsZWN0ZWQiOiJmY2ZiZjg4Mjk5ZTUxNDE4NWE1NjFiOTdkNmE5OGM5YjRjNDM2YTg4ZWExZjFiNWY2NDZiNzg4MmJiYmU0MjdjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0U2NoZWR1bGVyU2V0dGluZ1wiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFNjaGVkdWxlclNldHRpbmdcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjZkNzUyNjhhNmVmYjcyOTNmYjhhMWJlMWYxOTJhZDg4NDFiOWYxYmYyOGJmNDliY2NkNzlmZTE4YmZiNWQ0NzAiLCJzZWxlY3RlZCI6IjZkNzUyNjhhNmVmYjcyOTNmYjhhMWJlMWYxOTJhZDg4NDFiOWYxYmYyOGJmNDliY2NkNzlmZTE4YmZiNWQ0NzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRTY2hlZHVsZXJTZXR0aW5nXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFNjaGVkdWxlclNldHRpbmdcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0U2NoZWR1bGVyU2V0dGluZ1wiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0U2NoZWR1bGVyU2V0dGluZ1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYzYwMGVkZjZjZTA3MzlhOTRhNTkxZDY4YjRhNDJkODRiNzZhMTE3ZTAzOTVhMWJiODhjMzZhYTVhZTkwMjRkNyIsInNlbGVjdGVkIjoiYzYwMGVkZjZjZTA3MzlhOTRhNTkxZDY4YjRhNDJkODRiNzZhMTE3ZTAzOTVhMWJiODhjMzZhYTVhZTkwMjRkNyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFNjaGVkdWxlclNldHRpbmdcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJjNDhiMjM1YzljYzU2MzBmZTNlNjdlNTAyMDMwY2IxOGMyMmY3NGE0ZTM5ODdkZDAzYzA0ZjIxNThmNzVkMzUwIiwic2VsZWN0ZWQiOiJjNDhiMjM1YzljYzU2MzBmZTNlNjdlNTAyMDMwY2IxOGMyMmY3NGE0ZTM5ODdkZDAzYzA0ZjIxNThmNzVkMzUwIiwiY29uZmlybWVkIjp0cnVlfX0 -->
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
