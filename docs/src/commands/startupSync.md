---
fileName: "[startupSync.ts](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/commands/startupSync.ts)"
componentType: generic
Status: alpha
Platforms: Both
lastReviewed: 2026-12-08
reviewedBy: ""
Author:
  - deadman
whereUsed:
  - "[docSync](src/commands/docSync.md)"
  - "[syncSnapshotStorage](src/commands/syncSnapshotStorage.md)"
---
# getSyncFingerprint
---
<!-- id:functionDescription -->
Returns a unique fingerprint for the current sync state based on the provided version, watcher config, and relevant files.
<!-- /id:functionDescription -->
<!-- odm:description-hash:cebe1061f5e6f1e3fd641392ff44ccfa5c3bac18f1675fe976251f10b3c43b25 -->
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
<!-- id:propsTable.version -->
<tr>
<!-- id:propsTable.version.name -->
<td style="vertical-align: middle;"><code>version</code></td>
<!-- /id:propsTable.version.name -->
<!-- id:propsTable.version.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.version.type -->
<!-- id:propsTable.version.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.version.req -->
<!-- id:propsTable.version.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.version.default -->
<!-- id:propsTable.version.desciption -->
<td style="vertical-align: middle;">The version string to include in the fingerprint.</td>
<!-- /id:propsTable.version.desciption -->
</tr>
<!-- /id:propsTable.version -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;string&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
A promise that resolves to a unique fingerprint string representing the current sync state.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:42e3ba54e82bbe9dd315bfe6451e2d8bf8d4deb7396e0b2951b2b811b41b45f4 -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
const result = await getSyncFingerprint(version);
// result: string
```
<!-- /id:example -->
<!-- odm:example-hash:1c78771959d19a5d0ba7afc8649dc4252a01952a824f6d06837110719df5a88f -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `getWatcherConfig`, `vscode.Uri.file`, `(await scanTemplateFilesAsync(templateRoot, true)).values`, `scanTemplateFilesAsync`, `srcRoots
    .map((root) => resolveTsConfigPath(root))
    .filter`, `srcRoots
    .map`, `getFrameworkManifestPaths`, `[...new Set([...templates, ...tsconfigs, ...manifests])].sort`, `Math.min`, `batch.push`, `Promise.all`, `hashes.push`, `createHash("sha256")
    .update(
      JSON.stringify({
        version,
        syncBehaviorRevision: SYNC_BEHAVIOR_REVISION,
        config,
        hashes,
      }),
    )
    .digest`, `createHash("sha256")
    .update`, `createHash`, `JSON.stringify`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:242b29a09af5f10c67b3ef22af7985b64069050a1fb346809ddf28285033324c -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `../config`, `vscode`, `../fileSync/templateFiles`, `../fileSync/fileSystem`, `../config/frameworks`, `node:crypto`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:1cdb3c2de23d7040ceff5e9f0784e30daea0dc2fb173d0e23e9d486f2609c90c -->



---
<br>
<br>


# takeSyncSnapshot
---
<!-- id:functionDescription -->
Takes a snapshot of the current sync state for the given root directory.
Consumes and validates the stored checkpoint.
<!-- /id:functionDescription -->
<!-- odm:description-hash:813db34f7688ed20248d3115d95a25f4a39d3a80a72f61d4ce947911aa45be4e -->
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
<td style="vertical-align: middle;">The VS Code Memento storage to use for saving the sync snapshot. The VS Code Memento storage to use for retrieving the sync snapshot.</td>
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
<td style="vertical-align: middle;">The root directory for which to take the sync snapshot.</td>
<!-- /id:propsTable.root.desciption -->
</tr>
<!-- /id:propsTable.root -->
<!-- id:propsTable.storageUri -->
<tr>
<!-- id:propsTable.storageUri.name -->
<td style="vertical-align: middle;"><code>storageUri</code></td>
<!-- /id:propsTable.storageUri.name -->
<!-- id:propsTable.storageUri.type -->
<td style="vertical-align: middle; text-align: center;"><code>vscode.Uri | undefined</code></td>
<!-- /id:propsTable.storageUri.type -->
<!-- id:propsTable.storageUri.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.storageUri.req -->
<!-- id:propsTable.storageUri.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.storageUri.default -->
<!-- id:propsTable.storageUri.desciption -->
<td style="vertical-align: middle;">The workspace storage directory, if available.</td>
<!-- /id:propsTable.storageUri.desciption -->
</tr>
<!-- /id:propsTable.storageUri -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;SyncSnapshot | undefined&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
A promise that resolves to the sync snapshot if it exists and is valid, or undefined otherwise.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:e5c615acb4bf7bb8f38f364f31d8d014ce128e37ecbd0af3b27d9380eb70dca3 -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
const result = await takeSyncSnapshot(storage, root, storageUri);
// result: SyncSnapshot | undefined
```
<!-- /id:example -->
<!-- odm:example-hash:228a47d4d4b5c563d97c0c03428c15630699420314fa437028259ca2b89b33f3 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `storage.get`, `storage.update`, `getSnapshotStore(storage, root, storageUri).take`, `getSnapshotStore`, `isSyncSnapshot`, `console.warn`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:795f32e4ee7b744a119b92ecb742fa10e86f68a42c6a440b574ded8dd4d8c08a -->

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


# invalidateSyncSnapshot
---
<!-- id:functionDescription -->
Invalidates a checkpoint before filesystem work begins.
<!-- /id:functionDescription -->
<!-- odm:description-hash:e89e5c66d9d7178cc59394d520434e31f5af897d582361f45d9bbbcf5769d795 -->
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
<td style="vertical-align: middle;">The workspace state containing legacy snapshots.</td>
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
<td style="vertical-align: middle;">The workspace root.</td>
<!-- /id:propsTable.root.desciption -->
</tr>
<!-- /id:propsTable.root -->
<!-- id:propsTable.storageUri -->
<tr>
<!-- id:propsTable.storageUri.name -->
<td style="vertical-align: middle;"><code>storageUri</code></td>
<!-- /id:propsTable.storageUri.name -->
<!-- id:propsTable.storageUri.type -->
<td style="vertical-align: middle; text-align: center;"><code>vscode.Uri | undefined</code></td>
<!-- /id:propsTable.storageUri.type -->
<!-- id:propsTable.storageUri.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.storageUri.req -->
<!-- id:propsTable.storageUri.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.storageUri.default -->
<!-- id:propsTable.storageUri.desciption -->
<td style="vertical-align: middle;">The workspace storage directory, if available.</td>
<!-- /id:propsTable.storageUri.desciption -->
</tr>
<!-- /id:propsTable.storageUri -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;void&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
Needs review.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
await invalidateSyncSnapshot(storage, root, storageUri);
```
<!-- /id:example -->
<!-- odm:example-hash:d516a23c36c5dfe4424d070b42457251f5cf8c9b1340628df6cce11cb1d4217a -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `storage.get`, `storage.update`, `getSnapshotStore(storage, root, storageUri).invalidate`, `getSnapshotStore`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:31b5c371defae18e91eff6a9a51923ed8d9e032e62830bb6bf6d53bbc65bf4cf -->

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


# saveSyncSnapshot
---
<!-- id:functionDescription -->
Saves the current sync snapshot to the provided storage.
<!-- /id:functionDescription -->
<!-- odm:description-hash:be3b13a5316b8f41691a822af5b465169aba10cb28008ca90666a3d803d44817 -->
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
<td style="vertical-align: middle;">The VS Code Memento storage to use for saving the sync snapshot.</td>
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
<td style="vertical-align: middle;">The root directory for which to save the sync snapshot.</td>
<!-- /id:propsTable.root.desciption -->
</tr>
<!-- /id:propsTable.root -->
<!-- id:propsTable.fingerprint -->
<tr>
<!-- id:propsTable.fingerprint.name -->
<td style="vertical-align: middle;"><code>fingerprint</code></td>
<!-- /id:propsTable.fingerprint.name -->
<!-- id:propsTable.fingerprint.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.fingerprint.type -->
<!-- id:propsTable.fingerprint.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.fingerprint.req -->
<!-- id:propsTable.fingerprint.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.fingerprint.default -->
<!-- id:propsTable.fingerprint.desciption -->
<td style="vertical-align: middle;">The fingerprint representing the current sync state.</td>
<!-- /id:propsTable.fingerprint.desciption -->
</tr>
<!-- /id:propsTable.fingerprint -->
<!-- id:propsTable.storageUri -->
<tr>
<!-- id:propsTable.storageUri.name -->
<td style="vertical-align: middle;"><code>storageUri</code></td>
<!-- /id:propsTable.storageUri.name -->
<!-- id:propsTable.storageUri.type -->
<td style="vertical-align: middle; text-align: center;"><code>vscode.Uri | undefined</code></td>
<!-- /id:propsTable.storageUri.type -->
<!-- id:propsTable.storageUri.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.storageUri.req -->
<!-- id:propsTable.storageUri.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.storageUri.default -->
<!-- id:propsTable.storageUri.desciption -->
<td style="vertical-align: middle;">The workspace storage directory, if available.</td>
<!-- /id:propsTable.storageUri.desciption -->
</tr>
<!-- /id:propsTable.storageUri -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;void&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
A promise that resolves when the sync snapshot has been saved.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:cbcab97ca35cd5451a095a6bfe8aea6ba4e90ffb6c02ad13e12387930e85f6e7 -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
await saveSyncSnapshot(storage, root, fingerprint, storageUri);
```
<!-- /id:example -->
<!-- odm:example-hash:c0613a4c8762c01d6cc3b08863089f0773cf441c138f571d68b400fa64fe8248 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `dependencies.push`, `getFunctionBugDependencySnapshot`, `storage.update`, `storage.get`, `getSnapshotStore(storage, root, storageUri).save`, `getSnapshotStore`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:785a8d691791eef60bfe23cd008c0671c4d584e45879739315952b45652a2eda -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `../fileSync/indexing`, `../config`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:466145c7c2237e427acedf486cb587e554e65b607d76dc0475e7ac591abc018d -->



---
<br>
<br>

<!-- component-type:generic -->

<!-- odm:generated-baseline:eyJbXCJnZXRTeW5jRmluZ2VycHJpbnRcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiJmY2NlYzUwNDY3YjM1OGRkODM1YmRmYzc1OThlOTE0ODg3MzYyNzE4MTkxNDI5ZmVmYWVkMjNlNWM2ZWM5MDUyIiwic2VsZWN0ZWQiOiJmY2NlYzUwNDY3YjM1OGRkODM1YmRmYzc1OThlOTE0ODg3MzYyNzE4MTkxNDI5ZmVmYWVkMjNlNWM2ZWM5MDUyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0U3luY0ZpbmdlcnByaW50XCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImNlYmUxMDYxZjVlNmYxZTNmZDY0MTM5MmZmNDRjY2ZhNWMzYmFjMThmMTY3NWZlOTc2MjUxZjEwYjNjNDNiMjUiLCJzZWxlY3RlZCI6ImNlYmUxMDYxZjVlNmYxZTNmZDY0MTM5MmZmNDRjY2ZhNWMzYmFjMThmMTY3NWZlOTc2MjUxZjEwYjNjNDNiMjUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRTeW5jRmluZ2VycHJpbnRcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRTeW5jRmluZ2VycHJpbnRcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFN5bmNGaW5nZXJwcmludFwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFN5bmNGaW5nZXJwcmludFwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiJjOTUwMWEwNDYzNjFkNDk2ZDA0YjAxM2M3N2Y2OTVmMDc1ZTQ1MWM4NDA0M2Q2Y2ViZTRlNmQzMzdlYTYyY2U4Iiwic2VsZWN0ZWQiOiJjOTUwMWEwNDYzNjFkNDk2ZDA0YjAxM2M3N2Y2OTVmMDc1ZTQ1MWM4NDA0M2Q2Y2ViZTRlNmQzMzdlYTYyY2U4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0U3luY0ZpbmdlcnByaW50XCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0U3luY0ZpbmdlcnByaW50XCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjRhMTMxYTU4ZTBhODI0Njc5NDBkYWNiMGQ1YTE4MTNlMTBhOTUxN2E5ZDk2ZDMwMWYxZTJjMTkwZTNkZTIxZTEiLCJzZWxlY3RlZCI6IjRhMTMxYTU4ZTBhODI0Njc5NDBkYWNiMGQ1YTE4MTNlMTBhOTUxN2E5ZDk2ZDMwMWYxZTJjMTkwZTNkZTIxZTEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRTeW5jRmluZ2VycHJpbnRcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRTeW5jRmluZ2VycHJpbnRcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNDJlM2JhNTRlODJiYmU5ZGQzMTViZmU2NDUxZTJkOGJmOGQ0ZGViNzM5NmUwYjI5NTFiMmI4MTFiNDFiNDVmNCIsInNlbGVjdGVkIjoiNDJlM2JhNTRlODJiYmU5ZGQzMTViZmU2NDUxZTJkOGJmOGQ0ZGViNzM5NmUwYjI5NTFiMmI4MTFiNDFiNDVmNCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFN5bmNGaW5nZXJwcmludFwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFN5bmNGaW5nZXJwcmludFwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIxYzc4NzcxOTU5ZDE5YTVkMGJhN2FmYzg2NDlkYzQyNTJhMDE5NTJhODI0ZjZkMDY4MzcxMTA3MTlkZjVhODhmIiwic2VsZWN0ZWQiOiIxYzc4NzcxOTU5ZDE5YTVkMGJhN2FmYzg2NDlkYzQyNTJhMDE5NTJhODI0ZjZkMDY4MzcxMTA3MTlkZjVhODhmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0U3luY0ZpbmdlcnByaW50XCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0U3luY0ZpbmdlcnByaW50XCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIyNDJiMjlhMDlhZjVmMTBjNjdiM2VmMjJhZjc5ODViNjQwNjkwNTBhMWZiMzQ2ODA5ZGRmMjgyODUwMzMzMjRjIiwic2VsZWN0ZWQiOiIyNDJiMjlhMDlhZjVmMTBjNjdiM2VmMjJhZjc5ODViNjQwNjkwNTBhMWZiMzQ2ODA5ZGRmMjgyODUwMzMzMjRjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0U3luY0ZpbmdlcnByaW50XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFN5bmNGaW5nZXJwcmludFwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRTeW5jRmluZ2VycHJpbnRcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFN5bmNGaW5nZXJwcmludFwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMWNkYjNjMmRlMjNkNzA0MGNlZmY1ZTlmMDc4NGUzMGRhZWEwZGMyZmIxNzNkMGUyM2U5ZDQ4NmYyNjA5YzkwYyIsInNlbGVjdGVkIjoiMWNkYjNjMmRlMjNkNzA0MGNlZmY1ZTlmMDc4NGUzMGRhZWEwZGMyZmIxNzNkMGUyM2U5ZDQ4NmYyNjA5YzkwYyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFN5bmNGaW5nZXJwcmludFwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJzZWxlY3RlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ0YWtlU3luY1NuYXBzaG90XCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiZDlkYWI0OTM1ZmNmODcyZmI5MTVjZWIyMjI1M2M0MjJhOGFkMWQ2YTc3OTVlMjBhNGEyYmIxNWU4MzEyMjUzMSIsInNlbGVjdGVkIjoiZDlkYWI0OTM1ZmNmODcyZmI5MTVjZWIyMjI1M2M0MjJhOGFkMWQ2YTc3OTVlMjBhNGEyYmIxNWU4MzEyMjUzMSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInRha2VTeW5jU25hcHNob3RcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiODEzZGIzNGY3Njg4ZWQyMDI0OGQzMTE1ZDk1YTI1ZjRhMzlkM2E4MGE3MmY2MWQ0Y2U5NDc5MTFhYTQ1YmU0ZSIsInNlbGVjdGVkIjoiODEzZGIzNGY3Njg4ZWQyMDI0OGQzMTE1ZDk1YTI1ZjRhMzlkM2E4MGE3MmY2MWQ0Y2U5NDc5MTFhYTQ1YmU0ZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInRha2VTeW5jU25hcHNob3RcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ0YWtlU3luY1NuYXBzaG90XCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ0YWtlU3luY1NuYXBzaG90XCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1widGFrZVN5bmNTbmFwc2hvdFwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3ZTc5NDc1ZTBmMWQ3MzdmOTc2YWU3MmFlMWZjNGY4ZGY4MWQ5YjE2NjFiNDYxN2Y3MjZkNzk5Yjc2NzY5MGZhIiwic2VsZWN0ZWQiOiI3ZTc5NDc1ZTBmMWQ3MzdmOTc2YWU3MmFlMWZjNGY4ZGY4MWQ5YjE2NjFiNDYxN2Y3MjZkNzk5Yjc2NzY5MGZhIiwiY29uZmlybWVkIjp0cnVlfSwiW1widGFrZVN5bmNTbmFwc2hvdFwiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInRha2VTeW5jU25hcHNob3RcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiYTBmYmU3OTE1MjEzZjNiNmI0NDg2NmEyZWMxM2JhYWRkMzE4NzE2NjI2Yzc1YTMyNmI1NGRkZjM5Y2YwMWEwZCIsInNlbGVjdGVkIjoiYTBmYmU3OTE1MjEzZjNiNmI0NDg2NmEyZWMxM2JhYWRkMzE4NzE2NjI2Yzc1YTMyNmI1NGRkZjM5Y2YwMWEwZCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInRha2VTeW5jU25hcHNob3RcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ0YWtlU3luY1NuYXBzaG90XCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6ImU1YzYxNWFjYjRiZjdiYjhmMzhmMzY0ZjMxZDhkMDE0Y2UxMjhlMzdlY2JkMGFmM2IyN2Q5MzgwZWI3MGRjYTMiLCJzZWxlY3RlZCI6ImU1YzYxNWFjYjRiZjdiYjhmMzhmMzY0ZjMxZDhkMDE0Y2UxMjhlMzdlY2JkMGFmM2IyN2Q5MzgwZWI3MGRjYTMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ0YWtlU3luY1NuYXBzaG90XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1widGFrZVN5bmNTbmFwc2hvdFwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIyMjhhNDdkNGQ0YjVjNTYzZDk3YzBjMDM0MjhjMTU2MzA2OTk0MjAzMTRmYTQzNzAyODI1OWNhMmI4OWIzM2YzIiwic2VsZWN0ZWQiOiIyMjhhNDdkNGQ0YjVjNTYzZDk3YzBjMDM0MjhjMTU2MzA2OTk0MjAzMTRmYTQzNzAyODI1OWNhMmI4OWIzM2YzIiwiY29uZmlybWVkIjp0cnVlfSwiW1widGFrZVN5bmNTbmFwc2hvdFwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInRha2VTeW5jU25hcHNob3RcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6Ijc5NWYzMmU0ZWU3Yjc0NGExMTliOTJlY2I3NDJmYTEwZTg2ZjY4YTQyYzZhNDQwYjU3NGRlZDhkZDRkOGMwOGEiLCJzZWxlY3RlZCI6Ijc5NWYzMmU0ZWU3Yjc0NGExMTliOTJlY2I3NDJmYTEwZTg2ZjY4YTQyYzZhNDQwYjU3NGRlZDhkZDRkOGMwOGEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ0YWtlU3luY1NuYXBzaG90XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInRha2VTeW5jU25hcHNob3RcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1widGFrZVN5bmNTbmFwc2hvdFwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1widGFrZVN5bmNTbmFwc2hvdFwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInRha2VTeW5jU25hcHNob3RcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4Iiwic2VsZWN0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4IiwiY29uZmlybWVkIjp0cnVlfSwiW1widGFrZVN5bmNTbmFwc2hvdFwiLFwiZnVuY3Rpb25Ob3Rlc1wiXSI6eyJnZW5lcmF0ZWQiOm51bGwsInNlbGVjdGVkIjpudWxsLCJjb25maXJtZWQiOnRydWV9LCJbXCJ0YWtlU3luY1NuYXBzaG90XCIsXCJsYXlvdXQ6ZnVuY3Rpb25Ob3Rlc1wiXSI6eyJnZW5lcmF0ZWQiOm51bGwsInNlbGVjdGVkIjpudWxsLCJjb25maXJtZWQiOnRydWV9LCJbXCJzYXZlU3luY1NuYXBzaG90XCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiYmQ0OTU0MjVmODJjM2Q5NDcyNmM4ZmE1MmNiY2Y2ZThhM2I0OGJjOTIxNTM5NTZlN2QwOTFhOWU1N2VlYWVkYiIsInNlbGVjdGVkIjoiYmQ0OTU0MjVmODJjM2Q5NDcyNmM4ZmE1MmNiY2Y2ZThhM2I0OGJjOTIxNTM5NTZlN2QwOTFhOWU1N2VlYWVkYiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNhdmVTeW5jU25hcHNob3RcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiYmUzYjEzYTUzMTZiOGY0MTY5MWE4MjJhZjViNDY1MTY5YWJhMTBjYjI4MDA4Y2E5MDY2NmEzZDgwM2Q0NDgxNyIsInNlbGVjdGVkIjoiYmUzYjEzYTUzMTZiOGY0MTY5MWE4MjJhZjViNDY1MTY5YWJhMTBjYjI4MDA4Y2E5MDY2NmEzZDgwM2Q0NDgxNyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNhdmVTeW5jU25hcHNob3RcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzYXZlU3luY1NuYXBzaG90XCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzYXZlU3luY1NuYXBzaG90XCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2F2ZVN5bmNTbmFwc2hvdFwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI1ZTZkZWY4NjNlMTI0NGFlNGZhMmMwNmRjMTBiNzdiY2M4MDk4MzM2OTZhZDY5ZmU3OTA1YmY1MDg1NDI5ZjA2Iiwic2VsZWN0ZWQiOiI1ZTZkZWY4NjNlMTI0NGFlNGZhMmMwNmRjMTBiNzdiY2M4MDk4MzM2OTZhZDY5ZmU3OTA1YmY1MDg1NDI5ZjA2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2F2ZVN5bmNTbmFwc2hvdFwiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNhdmVTeW5jU25hcHNob3RcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiNTNkNzg5YTA3MjlmMzRiODFiZDM2ZTA4ZjU3Y2EzMGY4NmJjNDYyMjc0MzM1YTkyMTI1M2VmZTNiMTJmZmUyNyIsInNlbGVjdGVkIjoiNTNkNzg5YTA3MjlmMzRiODFiZDM2ZTA4ZjU3Y2EzMGY4NmJjNDYyMjc0MzM1YTkyMTI1M2VmZTNiMTJmZmUyNyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNhdmVTeW5jU25hcHNob3RcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzYXZlU3luY1NuYXBzaG90XCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6ImNiY2FiOTdjYTM1Y2Q1NDUxYTA5NWE2YmZlOGFlYTZiYTRlOTBmZmI2YzAyYWQxM2UxMjM4NzkzMGU4NWY2ZTciLCJzZWxlY3RlZCI6ImNiY2FiOTdjYTM1Y2Q1NDUxYTA5NWE2YmZlOGFlYTZiYTRlOTBmZmI2YzAyYWQxM2UxMjM4NzkzMGU4NWY2ZTciLCJjb25maXJtZWQiOnRydWV9LCJbXCJzYXZlU3luY1NuYXBzaG90XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2F2ZVN5bmNTbmFwc2hvdFwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJjMDYxM2E0Yzg3NjJjMDFkNmNjM2IwODg2MzA4OWYwNzczY2Y0NDFjMTM4ZjU3MWQ2OGI0MDBmYTY0ZmU4MjQ4Iiwic2VsZWN0ZWQiOiJjMDYxM2E0Yzg3NjJjMDFkNmNjM2IwODg2MzA4OWYwNzczY2Y0NDFjMTM4ZjU3MWQ2OGI0MDBmYTY0ZmU4MjQ4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2F2ZVN5bmNTbmFwc2hvdFwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNhdmVTeW5jU25hcHNob3RcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6Ijc4NWE4ZDY5MTc5MWVlZjYwYmZlMjNjZDAwOGMwNjcxYzRkNTg0ZTQ1ODc5NzM5MzE1OTUyYjQ1NjUyYTJlZGEiLCJzZWxlY3RlZCI6Ijc4NWE4ZDY5MTc5MWVlZjYwYmZlMjNjZDAwOGMwNjcxYzRkNTg0ZTQ1ODc5NzM5MzE1OTUyYjQ1NjUyYTJlZGEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzYXZlU3luY1NuYXBzaG90XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNhdmVTeW5jU25hcHNob3RcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2F2ZVN5bmNTbmFwc2hvdFwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2F2ZVN5bmNTbmFwc2hvdFwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNDY2MTQ1YzdjMjIzN2U0MjdhY2VkZjQ4NmNiNTg3ZTU1NGU2NWI2MDdkNzZkYzA0NzVlN2FjNTkxYWJjMDE4ZCIsInNlbGVjdGVkIjoiNDY2MTQ1YzdjMjIzN2U0MjdhY2VkZjQ4NmNiNTg3ZTU1NGU2NWI2MDdkNzZkYzA0NzVlN2FjNTkxYWJjMDE4ZCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNhdmVTeW5jU25hcHNob3RcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI2Njc1ZjA5ZDQ4MGIwOGRkNzJmZjkyY2VlN2UwZDJmZmIzMThhMzg3MmY3NjlmNDU1OWY1MDk1NzMyZjI0MGI5Iiwic2VsZWN0ZWQiOiI2Njc1ZjA5ZDQ4MGIwOGRkNzJmZjkyY2VlN2UwZDJmZmIzMThhMzg3MmY3NjlmNDU1OWY1MDk1NzMyZjI0MGI5IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW52YWxpZGF0ZVN5bmNTbmFwc2hvdFwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjYwMTkyMDU0NGZhZWRhZjg0NzRhZDQxZDdlODYxMjVjODdhZDNhOWI4Yzc1Yjg2YTEwYzlmNTIxNDE3M2EzMjgiLCJzZWxlY3RlZCI6IjYwMTkyMDU0NGZhZWRhZjg0NzRhZDQxZDdlODYxMjVjODdhZDNhOWI4Yzc1Yjg2YTEwYzlmNTIxNDE3M2EzMjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbnZhbGlkYXRlU3luY1NuYXBzaG90XCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImU4OWU1YzY2ZDlkNzE3OGNjNTkzOTRkNTIwNDM0ZTMxZjVhZjg5N2Q1ODIzNjFmNDVkOWJiYmNmNTc2OWQ3OTUiLCJzZWxlY3RlZCI6ImU4OWU1YzY2ZDlkNzE3OGNjNTkzOTRkNTIwNDM0ZTMxZjVhZjg5N2Q1ODIzNjFmNDVkOWJiYmNmNTc2OWQ3OTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbnZhbGlkYXRlU3luY1NuYXBzaG90XCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW52YWxpZGF0ZVN5bmNTbmFwc2hvdFwiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW52YWxpZGF0ZVN5bmNTbmFwc2hvdFwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImludmFsaWRhdGVTeW5jU25hcHNob3RcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNWE2N2ZmNzAyZjVmMzY1NjRkNmRmYWRhMDVlMDA4ZjI1MzAyYTk5MmNlZGU2NzRhM2Y0ZGE3NjE2ZjZmNWNjNyIsInNlbGVjdGVkIjoiNWE2N2ZmNzAyZjVmMzY1NjRkNmRmYWRhMDVlMDA4ZjI1MzAyYTk5MmNlZGU2NzRhM2Y0ZGE3NjE2ZjZmNWNjNyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImludmFsaWRhdGVTeW5jU25hcHNob3RcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbnZhbGlkYXRlU3luY1NuYXBzaG90XCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjUzZDc4OWEwNzI5ZjM0YjgxYmQzNmUwOGY1N2NhMzBmODZiYzQ2MjI3NDMzNWE5MjEyNTNlZmUzYjEyZmZlMjciLCJzZWxlY3RlZCI6IjUzZDc4OWEwNzI5ZjM0YjgxYmQzNmUwOGY1N2NhMzBmODZiYzQ2MjI3NDMzNWE5MjEyNTNlZmUzYjEyZmZlMjciLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbnZhbGlkYXRlU3luY1NuYXBzaG90XCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW52YWxpZGF0ZVN5bmNTbmFwc2hvdFwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW52YWxpZGF0ZVN5bmNTbmFwc2hvdFwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImludmFsaWRhdGVTeW5jU25hcHNob3RcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiZDUxNmEyM2MzNmM1ZGZlNDQyNGQwNzBiNDI0NTcyNTFmNWNmOGM5YjEzNDA2MjhkZjZjY2UxMWNiMWQ0MjE3YSIsInNlbGVjdGVkIjoiZDUxNmEyM2MzNmM1ZGZlNDQyNGQwNzBiNDI0NTcyNTFmNWNmOGM5YjEzNDA2MjhkZjZjY2UxMWNiMWQ0MjE3YSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImludmFsaWRhdGVTeW5jU25hcHNob3RcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbnZhbGlkYXRlU3luY1NuYXBzaG90XCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIzMWI1YzM3MWRlZmFlMThlOTFlZmY2YTlhNTE5MjNlZDhkOWUwMzJlNjI4MzBiYjZiZjZkNTNiYmM2NWJmNGNmIiwic2VsZWN0ZWQiOiIzMWI1YzM3MWRlZmFlMThlOTFlZmY2YTlhNTE5MjNlZDhkOWUwMzJlNjI4MzBiYjZiZjZkNTNiYmM2NWJmNGNmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW52YWxpZGF0ZVN5bmNTbmFwc2hvdFwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbnZhbGlkYXRlU3luY1NuYXBzaG90XCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImludmFsaWRhdGVTeW5jU25hcHNob3RcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImludmFsaWRhdGVTeW5jU25hcHNob3RcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbnZhbGlkYXRlU3luY1NuYXBzaG90XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsInNlbGVjdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsImNvbmZpcm1lZCI6dHJ1ZX19 -->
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
