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
// version: string (required) - The version string to include in the fingerprint.
const result = await getSyncFingerprint(version);
// result: string
```
<!-- /id:example -->
<!-- odm:example-hash:7cb9cbf65532b127e948241bcfd35ca6be896a41f38b9a4ba726c4d03c7febd5 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `getWatcherConfig`, `vscode.Uri.file`, `(await scanTemplateFilesAsync(templateRoot, true)).values`, `scanTemplateFilesAsync`, `srcRoots
    .map((root) => resolveTsConfigPath(root))
    .filter`, `srcRoots
    .map`, `getFrameworkManifestPaths`, `[...new Set([...templates, ...tsconfigs, ...manifests])].sort`, `files.slice`, `hashes.push`, `Promise.all`, `batch.map`, `createHash("sha256")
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
<!-- odm:function-detail-hash:function-sideEffects:b39767d8c0b1fd45025a77c6a886bdd68338d490346d93fac25576b93c4e967c -->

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
This will read the stored sync snapshot from the provided VS Code Memento storage and validate it.
<!-- /id:functionDescription -->
<!-- odm:description-hash:d2c55f38d445e23136d44220cd0ac10894365995d62add21c1a6368f332dc6fc -->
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
// storage: vscode.Memento (required) - The VS Code Memento storage to use for saving the sync snapshot. The VS Code Memento storage to use for retrieving the sync snapshot.
// root: string (required) - The root directory for which to take the sync snapshot.
const result = await takeSyncSnapshot(storage, root);
// result: SyncSnapshot | undefined
```
<!-- /id:example -->
<!-- odm:example-hash:fab5df22464d0b60bc546a89a8625b8a5110c2a9ea4483bbdc37d8cb254a8b27 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `storage.get`, `storage.update`, `isSyncSnapshot`, `console.warn`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:fa2e9a31860be4d27be5b7f779115bafaa30816c8f07a8811a44280784073543 -->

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

<!-- id:functionNotes -->

## Notes
---
- Clears the stored sync snapshot for the given root before validating it.
<!-- /id:functionNotes -->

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
// storage: vscode.Memento (required) - The VS Code Memento storage to use for saving the sync snapshot.
// root: string (required) - The root directory for which to save the sync snapshot.
// fingerprint: string (required) - The fingerprint representing the current sync state.
await saveSyncSnapshot(storage, root, fingerprint);
```
<!-- /id:example -->
<!-- odm:example-hash:f25ae24b677d590d2aa966ffd1e469b83f18bbdbfc2e6eb6421ef3ff00814e0e -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `[...directImportsByFile].map`, `storage.update`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:c333ac64c8ef7ae6ffc87c73e913877243cbf954008a71543ca6d750ce845cae -->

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

## Bugs
---
<!-- id:bugs -->

<!-- /id:bugs -->
<!-- component-type:generic -->

<!-- odm:generated-baseline:eyJbXCJnZXRTeW5jRmluZ2VycHJpbnRcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiJmY2NlYzUwNDY3YjM1OGRkODM1YmRmYzc1OThlOTE0ODg3MzYyNzE4MTkxNDI5ZmVmYWVkMjNlNWM2ZWM5MDUyIiwic2VsZWN0ZWQiOiJmY2NlYzUwNDY3YjM1OGRkODM1YmRmYzc1OThlOTE0ODg3MzYyNzE4MTkxNDI5ZmVmYWVkMjNlNWM2ZWM5MDUyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0U3luY0ZpbmdlcnByaW50XCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImNlYmUxMDYxZjVlNmYxZTNmZDY0MTM5MmZmNDRjY2ZhNWMzYmFjMThmMTY3NWZlOTc2MjUxZjEwYjNjNDNiMjUiLCJzZWxlY3RlZCI6ImNlYmUxMDYxZjVlNmYxZTNmZDY0MTM5MmZmNDRjY2ZhNWMzYmFjMThmMTY3NWZlOTc2MjUxZjEwYjNjNDNiMjUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRTeW5jRmluZ2VycHJpbnRcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRTeW5jRmluZ2VycHJpbnRcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFN5bmNGaW5nZXJwcmludFwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFN5bmNGaW5nZXJwcmludFwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiJjOTUwMWEwNDYzNjFkNDk2ZDA0YjAxM2M3N2Y2OTVmMDc1ZTQ1MWM4NDA0M2Q2Y2ViZTRlNmQzMzdlYTYyY2U4Iiwic2VsZWN0ZWQiOiJjOTUwMWEwNDYzNjFkNDk2ZDA0YjAxM2M3N2Y2OTVmMDc1ZTQ1MWM4NDA0M2Q2Y2ViZTRlNmQzMzdlYTYyY2U4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0U3luY0ZpbmdlcnByaW50XCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0U3luY0ZpbmdlcnByaW50XCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjRhMTMxYTU4ZTBhODI0Njc5NDBkYWNiMGQ1YTE4MTNlMTBhOTUxN2E5ZDk2ZDMwMWYxZTJjMTkwZTNkZTIxZTEiLCJzZWxlY3RlZCI6IjRhMTMxYTU4ZTBhODI0Njc5NDBkYWNiMGQ1YTE4MTNlMTBhOTUxN2E5ZDk2ZDMwMWYxZTJjMTkwZTNkZTIxZTEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRTeW5jRmluZ2VycHJpbnRcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRTeW5jRmluZ2VycHJpbnRcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNDJlM2JhNTRlODJiYmU5ZGQzMTViZmU2NDUxZTJkOGJmOGQ0ZGViNzM5NmUwYjI5NTFiMmI4MTFiNDFiNDVmNCIsInNlbGVjdGVkIjoiNDJlM2JhNTRlODJiYmU5ZGQzMTViZmU2NDUxZTJkOGJmOGQ0ZGViNzM5NmUwYjI5NTFiMmI4MTFiNDFiNDVmNCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFN5bmNGaW5nZXJwcmludFwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFN5bmNGaW5nZXJwcmludFwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3Y2I5Y2JmNjU1MzJiMTI3ZTk0ODI0MWJjZmQzNWNhNmJlODk2YTQxZjM4YjlhNGJhNzI2YzRkMDNjN2ZlYmQ1Iiwic2VsZWN0ZWQiOiI3Y2I5Y2JmNjU1MzJiMTI3ZTk0ODI0MWJjZmQzNWNhNmJlODk2YTQxZjM4YjlhNGJhNzI2YzRkMDNjN2ZlYmQ1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0U3luY0ZpbmdlcnByaW50XCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0U3luY0ZpbmdlcnByaW50XCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJiMzk3NjdkOGMwYjFmZDQ1MDI1YTc3YzZhODg2YmRkNjgzMzhkNDkwMzQ2ZDkzZmFjMjU1NzZiOTNjNGU5NjdjIiwic2VsZWN0ZWQiOiJiMzk3NjdkOGMwYjFmZDQ1MDI1YTc3YzZhODg2YmRkNjgzMzhkNDkwMzQ2ZDkzZmFjMjU1NzZiOTNjNGU5NjdjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0U3luY0ZpbmdlcnByaW50XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFN5bmNGaW5nZXJwcmludFwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRTeW5jRmluZ2VycHJpbnRcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFN5bmNGaW5nZXJwcmludFwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMWNkYjNjMmRlMjNkNzA0MGNlZmY1ZTlmMDc4NGUzMGRhZWEwZGMyZmIxNzNkMGUyM2U5ZDQ4NmYyNjA5YzkwYyIsInNlbGVjdGVkIjoiMWNkYjNjMmRlMjNkNzA0MGNlZmY1ZTlmMDc4NGUzMGRhZWEwZGMyZmIxNzNkMGUyM2U5ZDQ4NmYyNjA5YzkwYyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFN5bmNGaW5nZXJwcmludFwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImNjMzJkOTgwYjk3NTZhNjViNzMxYWI0Y2EyNGU5NGIzOGY5OTdmMzRjNDgzYjg5ZmQxYTkxYzhlY2IwNzgzMDMiLCJzZWxlY3RlZCI6ImNjMzJkOTgwYjk3NTZhNjViNzMxYWI0Y2EyNGU5NGIzOGY5OTdmMzRjNDgzYjg5ZmQxYTkxYzhlY2IwNzgzMDMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ0YWtlU3luY1NuYXBzaG90XCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiZDlkYWI0OTM1ZmNmODcyZmI5MTVjZWIyMjI1M2M0MjJhOGFkMWQ2YTc3OTVlMjBhNGEyYmIxNWU4MzEyMjUzMSIsInNlbGVjdGVkIjoiZDlkYWI0OTM1ZmNmODcyZmI5MTVjZWIyMjI1M2M0MjJhOGFkMWQ2YTc3OTVlMjBhNGEyYmIxNWU4MzEyMjUzMSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInRha2VTeW5jU25hcHNob3RcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZDJjNTVmMzhkNDQ1ZTIzMTM2ZDQ0MjIwY2QwYWMxMDg5NDM2NTk5NWQ2MmFkZDIxYzFhNjM2OGYzMzJkYzZmYyIsInNlbGVjdGVkIjoiZDJjNTVmMzhkNDQ1ZTIzMTM2ZDQ0MjIwY2QwYWMxMDg5NDM2NTk5NWQ2MmFkZDIxYzFhNjM2OGYzMzJkYzZmYyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInRha2VTeW5jU25hcHNob3RcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ0YWtlU3luY1NuYXBzaG90XCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ0YWtlU3luY1NuYXBzaG90XCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1widGFrZVN5bmNTbmFwc2hvdFwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiJkNDVkMjkwNDUyNDhhNTA5YjM2NGQxODM2MjIyNWRlMTE4OWU5Njc1YWQzYWQzODg3MTczOTJlZDYzZDkwOWY1Iiwic2VsZWN0ZWQiOiJkNDVkMjkwNDUyNDhhNTA5YjM2NGQxODM2MjIyNWRlMTE4OWU5Njc1YWQzYWQzODg3MTczOTJlZDYzZDkwOWY1IiwiY29uZmlybWVkIjp0cnVlfSwiW1widGFrZVN5bmNTbmFwc2hvdFwiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInRha2VTeW5jU25hcHNob3RcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiYTBmYmU3OTE1MjEzZjNiNmI0NDg2NmEyZWMxM2JhYWRkMzE4NzE2NjI2Yzc1YTMyNmI1NGRkZjM5Y2YwMWEwZCIsInNlbGVjdGVkIjoiYTBmYmU3OTE1MjEzZjNiNmI0NDg2NmEyZWMxM2JhYWRkMzE4NzE2NjI2Yzc1YTMyNmI1NGRkZjM5Y2YwMWEwZCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInRha2VTeW5jU25hcHNob3RcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ0YWtlU3luY1NuYXBzaG90XCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6ImU1YzYxNWFjYjRiZjdiYjhmMzhmMzY0ZjMxZDhkMDE0Y2UxMjhlMzdlY2JkMGFmM2IyN2Q5MzgwZWI3MGRjYTMiLCJzZWxlY3RlZCI6ImU1YzYxNWFjYjRiZjdiYjhmMzhmMzY0ZjMxZDhkMDE0Y2UxMjhlMzdlY2JkMGFmM2IyN2Q5MzgwZWI3MGRjYTMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ0YWtlU3luY1NuYXBzaG90XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1widGFrZVN5bmNTbmFwc2hvdFwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJmYWI1ZGYyMjQ2NGQwYjYwYmM1NDZhODlhODYyNWI4YTUxMTBjMmE5ZWE0NDgzYmJkYzM3ZDhjYjI1NGE4YjI3Iiwic2VsZWN0ZWQiOiJmYWI1ZGYyMjQ2NGQwYjYwYmM1NDZhODlhODYyNWI4YTUxMTBjMmE5ZWE0NDgzYmJkYzM3ZDhjYjI1NGE4YjI3IiwiY29uZmlybWVkIjp0cnVlfSwiW1widGFrZVN5bmNTbmFwc2hvdFwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInRha2VTeW5jU25hcHNob3RcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6ImZhMmU5YTMxODYwYmU0ZDI3YmU1YjdmNzc5MTE1YmFmYWEzMDgxNmM4ZjA3YTg4MTFhNDQyODA3ODQwNzM1NDMiLCJzZWxlY3RlZCI6ImZhMmU5YTMxODYwYmU0ZDI3YmU1YjdmNzc5MTE1YmFmYWEzMDgxNmM4ZjA3YTg4MTFhNDQyODA3ODQwNzM1NDMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ0YWtlU3luY1NuYXBzaG90XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInRha2VTeW5jU25hcHNob3RcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1widGFrZVN5bmNTbmFwc2hvdFwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1widGFrZVN5bmNTbmFwc2hvdFwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInRha2VTeW5jU25hcHNob3RcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1widGFrZVN5bmNTbmFwc2hvdFwiLFwiZnVuY3Rpb25Ob3Rlc1wiXSI6eyJnZW5lcmF0ZWQiOiJkZTI5MGY4OThjNzcyOGU5NzBkYjRhNWVkNWE2M2M4NjVmOTY4MWFlN2VjYmY1ZjM5OTI0Y2IzM2E0NWRhMWU4Iiwic2VsZWN0ZWQiOiJkZTI5MGY4OThjNzcyOGU5NzBkYjRhNWVkNWE2M2M4NjVmOTY4MWFlN2VjYmY1ZjM5OTI0Y2IzM2E0NWRhMWU4IiwiY29uZmlybWVkIjp0cnVlfSwiW1widGFrZVN5bmNTbmFwc2hvdFwiLFwibGF5b3V0OmZ1bmN0aW9uTm90ZXNcIl0iOnsiZ2VuZXJhdGVkIjoiMjllYjNmNTk2YWNjNGQ3YmNlYjM5OTdkNGQyMmQ1NWY2NjUyZTU3MmZkOTRmMGQzOWQ5ODY4ZGNjZWMxZGY1ZSIsInNlbGVjdGVkIjoiMjllYjNmNTk2YWNjNGQ3YmNlYjM5OTdkNGQyMmQ1NWY2NjUyZTU3MmZkOTRmMGQzOWQ5ODY4ZGNjZWMxZGY1ZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNhdmVTeW5jU25hcHNob3RcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiJiZDQ5NTQyNWY4MmMzZDk0NzI2YzhmYTUyY2JjZjZlOGEzYjQ4YmM5MjE1Mzk1NmU3ZDA5MWE5ZTU3ZWVhZWRiIiwic2VsZWN0ZWQiOiJiZDQ5NTQyNWY4MmMzZDk0NzI2YzhmYTUyY2JjZjZlOGEzYjQ4YmM5MjE1Mzk1NmU3ZDA5MWE5ZTU3ZWVhZWRiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2F2ZVN5bmNTbmFwc2hvdFwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJiZTNiMTNhNTMxNmI4ZjQxNjkxYTgyMmFmNWI0NjUxNjlhYmExMGNiMjgwMDhjYTkwNjY2YTNkODAzZDQ0ODE3Iiwic2VsZWN0ZWQiOiJiZTNiMTNhNTMxNmI4ZjQxNjkxYTgyMmFmNWI0NjUxNjlhYmExMGNiMjgwMDhjYTkwNjY2YTNkODAzZDQ0ODE3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2F2ZVN5bmNTbmFwc2hvdFwiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNhdmVTeW5jU25hcHNob3RcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNhdmVTeW5jU25hcHNob3RcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzYXZlU3luY1NuYXBzaG90XCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6IjEyYjdjNDViODcyZGIyOTJhNmEzYTQ0YzliMTllMmUxODVhNmJjYTkxNTIwYmY5NDY2ZGY5OTQ0YTNlNDk3ZDAiLCJzZWxlY3RlZCI6IjEyYjdjNDViODcyZGIyOTJhNmEzYTQ0YzliMTllMmUxODVhNmJjYTkxNTIwYmY5NDY2ZGY5OTQ0YTNlNDk3ZDAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzYXZlU3luY1NuYXBzaG90XCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2F2ZVN5bmNTbmFwc2hvdFwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiI1M2Q3ODlhMDcyOWYzNGI4MWJkMzZlMDhmNTdjYTMwZjg2YmM0NjIyNzQzMzVhOTIxMjUzZWZlM2IxMmZmZTI3Iiwic2VsZWN0ZWQiOiI1M2Q3ODlhMDcyOWYzNGI4MWJkMzZlMDhmNTdjYTMwZjg2YmM0NjIyNzQzMzVhOTIxMjUzZWZlM2IxMmZmZTI3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2F2ZVN5bmNTbmFwc2hvdFwiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNhdmVTeW5jU25hcHNob3RcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiY2JjYWI5N2NhMzVjZDU0NTFhMDk1YTZiZmU4YWVhNmJhNGU5MGZmYjZjMDJhZDEzZTEyMzg3OTMwZTg1ZjZlNyIsInNlbGVjdGVkIjoiY2JjYWI5N2NhMzVjZDU0NTFhMDk1YTZiZmU4YWVhNmJhNGU5MGZmYjZjMDJhZDEzZTEyMzg3OTMwZTg1ZjZlNyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNhdmVTeW5jU25hcHNob3RcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzYXZlU3luY1NuYXBzaG90XCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6ImYyNWFlMjRiNjc3ZDU5MGQyYWE5NjZmZmQxZTQ2OWI4M2YxOGJiZGJmYzJlNmViNjQyMWVmM2ZmMDA4MTRlMGUiLCJzZWxlY3RlZCI6ImYyNWFlMjRiNjc3ZDU5MGQyYWE5NjZmZmQxZTQ2OWI4M2YxOGJiZGJmYzJlNmViNjQyMWVmM2ZmMDA4MTRlMGUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzYXZlU3luY1NuYXBzaG90XCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2F2ZVN5bmNTbmFwc2hvdFwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiYzMzM2FjNjRjOGVmN2FlNmZmYzg3YzczZTkxMzg3NzI0M2NiZjk1NDAwOGE3MTU0M2NhNmQ3NTBjZTg0NWNhZSIsInNlbGVjdGVkIjoiYzMzM2FjNjRjOGVmN2FlNmZmYzg3YzczZTkxMzg3NzI0M2NiZjk1NDAwOGE3MTU0M2NhNmQ3NTBjZTg0NWNhZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNhdmVTeW5jU25hcHNob3RcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2F2ZVN5bmNTbmFwc2hvdFwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzYXZlU3luY1NuYXBzaG90XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzYXZlU3luY1NuYXBzaG90XCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI0NjYxNDVjN2MyMjM3ZTQyN2FjZWRmNDg2Y2I1ODdlNTU0ZTY1YjYwN2Q3NmRjMDQ3NWU3YWM1OTFhYmMwMThkIiwic2VsZWN0ZWQiOiI0NjYxNDVjN2MyMjM3ZTQyN2FjZWRmNDg2Y2I1ODdlNTU0ZTY1YjYwN2Q3NmRjMDQ3NWU3YWM1OTFhYmMwMThkIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2F2ZVN5bmNTbmFwc2hvdFwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6Ijk3ZmEyODJhNDU5NDYwOGZiMGM0OGVjMDc5NzJmMjVlNjRlMDljODFiYWVmZDliZTEwMTI1OWNmMDA0MTdjNmYiLCJzZWxlY3RlZCI6Ijk3ZmEyODJhNDU5NDYwOGZiMGM0OGVjMDc5NzJmMjVlNjRlMDljODFiYWVmZDliZTEwMTI1OWNmMDA0MTdjNmYiLCJjb25maXJtZWQiOnRydWV9fQ -->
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
