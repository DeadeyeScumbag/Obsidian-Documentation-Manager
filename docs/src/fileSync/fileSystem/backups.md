---
fileName: "[backups.ts](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/fileSync/fileSystem/backups.ts)"
componentType: generic
Status: alpha
Platforms: Both
lastReviewed: 2026-12-08
reviewedBy: ""
Author:
  - deadman
whereUsed: []
---
# rollbackStagedRename
---
<!-- id:functionDescription -->
Restores staged source and destination files after a failed replacement.
<!-- /id:functionDescription -->
<!-- odm:description-hash:9f37dd1c7dd4bd238a8a350c2fc20c80489e939740d2ef2f57ef18fff4e231a9 -->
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
<!-- id:propsTable.originalError -->
<tr>
<!-- id:propsTable.originalError.name -->
<td style="vertical-align: middle;"><code>originalError</code></td>
<!-- /id:propsTable.originalError.name -->
<!-- id:propsTable.originalError.type -->
<td style="vertical-align: middle; text-align: center;"><code>unknown</code></td>
<!-- /id:propsTable.originalError.type -->
<!-- id:propsTable.originalError.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.originalError.req -->
<!-- id:propsTable.originalError.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.originalError.default -->
<!-- id:propsTable.originalError.desciption -->
<td style="vertical-align: middle;">The error that caused the rollback.</td>
<!-- /id:propsTable.originalError.desciption -->
</tr>
<!-- /id:propsTable.originalError -->
<!-- id:propsTable.fromPath -->
<tr>
<!-- id:propsTable.fromPath.name -->
<td style="vertical-align: middle;"><code>fromPath</code></td>
<!-- /id:propsTable.fromPath.name -->
<!-- id:propsTable.fromPath.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.fromPath.type -->
<!-- id:propsTable.fromPath.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.fromPath.req -->
<!-- id:propsTable.fromPath.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.fromPath.default -->
<!-- id:propsTable.fromPath.desciption -->
<td style="vertical-align: middle;">The original source path.</td>
<!-- /id:propsTable.fromPath.desciption -->
</tr>
<!-- /id:propsTable.fromPath -->
<!-- id:propsTable.toPath -->
<tr>
<!-- id:propsTable.toPath.name -->
<td style="vertical-align: middle;"><code>toPath</code></td>
<!-- /id:propsTable.toPath.name -->
<!-- id:propsTable.toPath.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.toPath.type -->
<!-- id:propsTable.toPath.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.toPath.req -->
<!-- id:propsTable.toPath.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.toPath.default -->
<!-- id:propsTable.toPath.desciption -->
<td style="vertical-align: middle;">The original destination path.</td>
<!-- /id:propsTable.toPath.desciption -->
</tr>
<!-- /id:propsTable.toPath -->
<!-- id:propsTable.stagedPath -->
<tr>
<!-- id:propsTable.stagedPath.name -->
<td style="vertical-align: middle;"><code>stagedPath</code></td>
<!-- /id:propsTable.stagedPath.name -->
<!-- id:propsTable.stagedPath.type -->
<td style="vertical-align: middle; text-align: center;"><code>string | undefined</code></td>
<!-- /id:propsTable.stagedPath.type -->
<!-- id:propsTable.stagedPath.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.stagedPath.req -->
<!-- id:propsTable.stagedPath.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.stagedPath.default -->
<!-- id:propsTable.stagedPath.desciption -->
<td style="vertical-align: middle;">The staged source path, if the source was moved.</td>
<!-- /id:propsTable.stagedPath.desciption -->
</tr>
<!-- /id:propsTable.stagedPath -->
<!-- id:propsTable.backupPath -->
<tr>
<!-- id:propsTable.backupPath.name -->
<td style="vertical-align: middle;"><code>backupPath</code></td>
<!-- /id:propsTable.backupPath.name -->
<!-- id:propsTable.backupPath.type -->
<td style="vertical-align: middle; text-align: center;"><code>string | undefined</code></td>
<!-- /id:propsTable.backupPath.type -->
<!-- id:propsTable.backupPath.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.backupPath.req -->
<!-- id:propsTable.backupPath.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.backupPath.default -->
<!-- id:propsTable.backupPath.desciption -->
<td style="vertical-align: middle;">The backup destination path, if one was created.</td>
<!-- /id:propsTable.backupPath.desciption -->
</tr>
<!-- /id:propsTable.backupPath -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;never&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
A promise that always rejects with the original error or an aggregate rollback error.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:b5c309d3bf234f27326cfa3095c5a673651b4617db07471dda33736e4bd2591d -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
// originalError: unknown (required) - The error that caused the rollback.
// fromPath: string (required) - The original source path.
// toPath: string (required) - The original destination path.
// stagedPath: string | undefined (optional) - The staged source path, if the source was moved.
// backupPath: string | undefined (optional) - The backup destination path, if one was created.
await rollbackStagedRename(originalError, fromPath, toPath, stagedPath, backupPath);
```
<!-- /id:example -->
<!-- odm:example-hash:bf2e2f314589ea99922a09ceb336754a66aef3409157d0375981b6a5335deef8 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `fs.rename`, `recoveryErrors.push`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:e5f1eafc58cc3a45104b86c2e01c385465dfdc2f4e26447181d139526e37a51b -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `fs/promises`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:06511cea21fc7d51583462043fbd8f8adf30b0019d3d8ba7ad776208f1f39788 -->


---
<br>
<br>


# cleanupBackupFile
---
<!-- id:functionDescription -->
Removes a backup after replacement, logging any cleanup failure.
<!-- /id:functionDescription -->
<!-- odm:description-hash:5433bc42c556ecf8cc71fe0e6f79e24552081b2e6c574226b94b21d7723c316f -->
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
<!-- id:propsTable.backupPath -->
<tr>
<!-- id:propsTable.backupPath.name -->
<td style="vertical-align: middle;"><code>backupPath</code></td>
<!-- /id:propsTable.backupPath.name -->
<!-- id:propsTable.backupPath.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.backupPath.type -->
<!-- id:propsTable.backupPath.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.backupPath.req -->
<!-- id:propsTable.backupPath.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.backupPath.default -->
<!-- id:propsTable.backupPath.desciption -->
<td style="vertical-align: middle;">The backup file path.</td>
<!-- /id:propsTable.backupPath.desciption -->
</tr>
<!-- /id:propsTable.backupPath -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;void&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
A promise that resolves after cleanup is attempted.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:65076edb76981e31a9083b7609d58a3dfa5ecea83cf7f053af4855246a0f2464 -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
// backupPath: string (required) - The backup file path.
await cleanupBackupFile(backupPath);
```
<!-- /id:example -->
<!-- odm:example-hash:ca166af9e4ee46f555cebe13396eff022d744bff8352e75b8b9ac941bc84b8a5 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `fs.rm`, `console.error`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:4bd78877f6e4b8a4b7a131161637dfbe5195cea643cf21097e1319450eae078c -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `fs/promises`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:06511cea21fc7d51583462043fbd8f8adf30b0019d3d8ba7ad776208f1f39788 -->


---
<br>
<br>


# replaceFileWithStagedRename
---
<!-- id:functionDescription -->
Replaces a destination using a staged rename and rolls back on failure.
<!-- /id:functionDescription -->
<!-- odm:description-hash:1de6c8fdcadda37a2f685875f62b34abb84773f0211cc5f964b62e8252b656e8 -->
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
<!-- id:propsTable.fromPath -->
<tr>
<!-- id:propsTable.fromPath.name -->
<td style="vertical-align: middle;"><code>fromPath</code></td>
<!-- /id:propsTable.fromPath.name -->
<!-- id:propsTable.fromPath.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.fromPath.type -->
<!-- id:propsTable.fromPath.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.fromPath.req -->
<!-- id:propsTable.fromPath.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.fromPath.default -->
<!-- id:propsTable.fromPath.desciption -->
<td style="vertical-align: middle;">The source file to move.</td>
<!-- /id:propsTable.fromPath.desciption -->
</tr>
<!-- /id:propsTable.fromPath -->
<!-- id:propsTable.toPath -->
<tr>
<!-- id:propsTable.toPath.name -->
<td style="vertical-align: middle;"><code>toPath</code></td>
<!-- /id:propsTable.toPath.name -->
<!-- id:propsTable.toPath.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.toPath.type -->
<!-- id:propsTable.toPath.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.toPath.req -->
<!-- id:propsTable.toPath.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.toPath.default -->
<!-- id:propsTable.toPath.desciption -->
<td style="vertical-align: middle;">The destination file to replace.</td>
<!-- /id:propsTable.toPath.desciption -->
</tr>
<!-- /id:propsTable.toPath -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;void&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
A promise that resolves after replacement and backup cleanup.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:d2f16fe2d8fad5ce7070a812e57d7a362b1131490c51e57b38ae9eee05d63001 -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
// fromPath: string (required) - The source file to move.
// toPath: string (required) - The destination file to replace.
await replaceFileWithStagedRename(fromPath, toPath);
```
<!-- /id:example -->
<!-- odm:example-hash:807dcb627e22276d388506bf947c254ea9f89910cd09575e7c55a2b3ff172c4b -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `createSiblingTempPath`, `fs.mkdir`, `getDirName`, `fs.rename`, `isMissingPathError`, `rollbackStagedRename`, `cleanupBackupFile`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:70e15cd7fb482d32dcba0a7f9d9db11838977cc226e8dfb453ca9c8ed6998e3b -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `../paths`, `fs/promises`, `../errorHandling`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:f1c03aefb9a1231879db884c0dab1e76f7d32d711cf7b0a8e642670d9a28713a -->


---
<br>
<br>

## Bugs
---
<!-- id:bugs -->

<!-- /id:bugs -->
<!-- component-type:generic -->

<!-- odm:generated-baseline:eyJbXCJyb2xsYmFja1N0YWdlZFJlbmFtZVwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjQ0MTQ5ZjhjZDFiZDk0MGQ4MDk3NjUwZDY4MDVjNGYzMTRhYzZmZWZmYjllZDM4YjM1NjYyZDYyYmY5ZTYzNzEiLCJzZWxlY3RlZCI6IjQ0MTQ5ZjhjZDFiZDk0MGQ4MDk3NjUwZDY4MDVjNGYzMTRhYzZmZWZmYjllZDM4YjM1NjYyZDYyYmY5ZTYzNzEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyb2xsYmFja1N0YWdlZFJlbmFtZVwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiI5ZjM3ZGQxYzdkZDRiZDIzOGE4YTM1MGMyZmMyMGM4MDQ4OWU5Mzk3NDBkMmVmMmY1N2VmMThmZmY0ZTIzMWE5Iiwic2VsZWN0ZWQiOiI5ZjM3ZGQxYzdkZDRiZDIzOGE4YTM1MGMyZmMyMGM4MDQ4OWU5Mzk3NDBkMmVmMmY1N2VmMThmZmY0ZTIzMWE5IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicm9sbGJhY2tTdGFnZWRSZW5hbWVcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyb2xsYmFja1N0YWdlZFJlbmFtZVwiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicm9sbGJhY2tTdGFnZWRSZW5hbWVcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyb2xsYmFja1N0YWdlZFJlbmFtZVwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI2MzRiMjE0ZGEyNzAxZDJlNTFhMjRiZDlhOWRjYmMwN2YwNzgzYjJiOTMwZTY3ZGE0N2I0MmQ3ZWU0Yzk5MjE4Iiwic2VsZWN0ZWQiOiI2MzRiMjE0ZGEyNzAxZDJlNTFhMjRiZDlhOWRjYmMwN2YwNzgzYjJiOTMwZTY3ZGE0N2I0MmQ3ZWU0Yzk5MjE4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicm9sbGJhY2tTdGFnZWRSZW5hbWVcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyb2xsYmFja1N0YWdlZFJlbmFtZVwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiJlOTE4Yzc3ZTkzNGY1MmRjMDVlOWQ0MDc0OThlOWQ2ZDlkOTQzNjllYmYyODJlOTQ5YTQwNDExZTcyZmQ5MDA4Iiwic2VsZWN0ZWQiOiJlOTE4Yzc3ZTkzNGY1MmRjMDVlOWQ0MDc0OThlOWQ2ZDlkOTQzNjllYmYyODJlOTQ5YTQwNDExZTcyZmQ5MDA4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicm9sbGJhY2tTdGFnZWRSZW5hbWVcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyb2xsYmFja1N0YWdlZFJlbmFtZVwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiJiNWMzMDlkM2JmMjM0ZjI3MzI2Y2ZhMzA5NWM1YTY3MzY1MWI0NjE3ZGIwNzQ3MWRkYTMzNzM2ZTRiZDI1OTFkIiwic2VsZWN0ZWQiOiJiNWMzMDlkM2JmMjM0ZjI3MzI2Y2ZhMzA5NWM1YTY3MzY1MWI0NjE3ZGIwNzQ3MWRkYTMzNzM2ZTRiZDI1OTFkIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicm9sbGJhY2tTdGFnZWRSZW5hbWVcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyb2xsYmFja1N0YWdlZFJlbmFtZVwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJiZjJlMmYzMTQ1ODllYTk5OTIyYTA5Y2ViMzM2NzU0YTY2YWVmMzQwOTE1N2QwMzc1OTgxYjZhNTMzNWRlZWY4Iiwic2VsZWN0ZWQiOiJiZjJlMmYzMTQ1ODllYTk5OTIyYTA5Y2ViMzM2NzU0YTY2YWVmMzQwOTE1N2QwMzc1OTgxYjZhNTMzNWRlZWY4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicm9sbGJhY2tTdGFnZWRSZW5hbWVcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyb2xsYmFja1N0YWdlZFJlbmFtZVwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTVmMWVhZmM1OGNjM2E0NTEwNGI4NmMyZTAxYzM4NTQ2NWRmZGMyZjRlMjY0NDcxODFkMTM5NTI2ZTM3YTUxYiIsInNlbGVjdGVkIjoiZTVmMWVhZmM1OGNjM2E0NTEwNGI4NmMyZTAxYzM4NTQ2NWRmZGMyZjRlMjY0NDcxODFkMTM5NTI2ZTM3YTUxYiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJvbGxiYWNrU3RhZ2VkUmVuYW1lXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJvbGxiYWNrU3RhZ2VkUmVuYW1lXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJvbGxiYWNrU3RhZ2VkUmVuYW1lXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyb2xsYmFja1N0YWdlZFJlbmFtZVwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMDY1MTFjZWEyMWZjN2Q1MTU4MzQ2MjA0M2ZiZDhmOGFkZjMwYjAwMTlkM2Q4YmE3YWQ3NzYyMDhmMWYzOTc4OCIsInNlbGVjdGVkIjoiMDY1MTFjZWEyMWZjN2Q1MTU4MzQ2MjA0M2ZiZDhmOGFkZjMwYjAwMTlkM2Q4YmE3YWQ3NzYyMDhmMWYzOTc4OCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJvbGxiYWNrU3RhZ2VkUmVuYW1lXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiY2MzMmQ5ODBiOTc1NmE2NWI3MzFhYjRjYTI0ZTk0YjM4Zjk5N2YzNGM0ODNiODlmZDFhOTFjOGVjYjA3ODMwMyIsInNlbGVjdGVkIjoiY2MzMmQ5ODBiOTc1NmE2NWI3MzFhYjRjYTI0ZTk0YjM4Zjk5N2YzNGM0ODNiODlmZDFhOTFjOGVjYjA3ODMwMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNsZWFudXBCYWNrdXBGaWxlXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiMDViZjA4YmI1ODk0N2Q0MjljYjFkZmIwZTc0YzgxOTk5YzI4N2ZlMmJkOGQ1YmVkMzBkOWM4ODUwNTE5ZDM1YiIsInNlbGVjdGVkIjoiMDViZjA4YmI1ODk0N2Q0MjljYjFkZmIwZTc0YzgxOTk5YzI4N2ZlMmJkOGQ1YmVkMzBkOWM4ODUwNTE5ZDM1YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNsZWFudXBCYWNrdXBGaWxlXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjU0MzNiYzQyYzU1NmVjZjhjYzcxZmUwZTZmNzllMjQ1NTIwODFiMmU2YzU3NDIyNmI5NGIyMWQ3NzIzYzMxNmYiLCJzZWxlY3RlZCI6IjU0MzNiYzQyYzU1NmVjZjhjYzcxZmUwZTZmNzllMjQ1NTIwODFiMmU2YzU3NDIyNmI5NGIyMWQ3NzIzYzMxNmYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjbGVhbnVwQmFja3VwRmlsZVwiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNsZWFudXBCYWNrdXBGaWxlXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjbGVhbnVwQmFja3VwRmlsZVwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNsZWFudXBCYWNrdXBGaWxlXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc0ZWI5NGY3ZTUzOWJlN2I3ZTkyNTczNDBiNTMyN2JlYTA2OTZiMjAwNjRjNmRiZGVlNmRkYzc0NDU1NGJkZGMiLCJzZWxlY3RlZCI6Ijc0ZWI5NGY3ZTUzOWJlN2I3ZTkyNTczNDBiNTMyN2JlYTA2OTZiMjAwNjRjNmRiZGVlNmRkYzc0NDU1NGJkZGMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjbGVhbnVwQmFja3VwRmlsZVwiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNsZWFudXBCYWNrdXBGaWxlXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjUzZDc4OWEwNzI5ZjM0YjgxYmQzNmUwOGY1N2NhMzBmODZiYzQ2MjI3NDMzNWE5MjEyNTNlZmUzYjEyZmZlMjciLCJzZWxlY3RlZCI6IjUzZDc4OWEwNzI5ZjM0YjgxYmQzNmUwOGY1N2NhMzBmODZiYzQ2MjI3NDMzNWE5MjEyNTNlZmUzYjEyZmZlMjciLCJjb25maXJtZWQiOnRydWV9LCJbXCJjbGVhbnVwQmFja3VwRmlsZVwiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNsZWFudXBCYWNrdXBGaWxlXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6IjY1MDc2ZWRiNzY5ODFlMzFhOTA4M2I3NjA5ZDU4YTNkZmE1ZWNlYTgzY2Y3ZjA1M2FmNDg1NTI0NmEwZjI0NjQiLCJzZWxlY3RlZCI6IjY1MDc2ZWRiNzY5ODFlMzFhOTA4M2I3NjA5ZDU4YTNkZmE1ZWNlYTgzY2Y3ZjA1M2FmNDg1NTI0NmEwZjI0NjQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjbGVhbnVwQmFja3VwRmlsZVwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNsZWFudXBCYWNrdXBGaWxlXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6ImNhMTY2YWY5ZTRlZTQ2ZjU1NWNlYmUxMzM5NmVmZjAyMmQ3NDRiZmY4MzUyZTc1YjhiOWFjOTQxYmM4NGI4YTUiLCJzZWxlY3RlZCI6ImNhMTY2YWY5ZTRlZTQ2ZjU1NWNlYmUxMzM5NmVmZjAyMmQ3NDRiZmY4MzUyZTc1YjhiOWFjOTQxYmM4NGI4YTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjbGVhbnVwQmFja3VwRmlsZVwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNsZWFudXBCYWNrdXBGaWxlXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiI0YmQ3ODg3N2Y2ZTRiOGE0YjdhMTMxMTYxNjM3ZGZiZTUxOTVjZWE2NDNjZjIxMDk3ZTEzMTk0NTBlYWUwNzhjIiwic2VsZWN0ZWQiOiI0YmQ3ODg3N2Y2ZTRiOGE0YjdhMTMxMTYxNjM3ZGZiZTUxOTVjZWE2NDNjZjIxMDk3ZTEzMTk0NTBlYWUwNzhjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY2xlYW51cEJhY2t1cEZpbGVcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY2xlYW51cEJhY2t1cEZpbGVcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY2xlYW51cEJhY2t1cEZpbGVcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNsZWFudXBCYWNrdXBGaWxlXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIwNjUxMWNlYTIxZmM3ZDUxNTgzNDYyMDQzZmJkOGY4YWRmMzBiMDAxOWQzZDhiYTdhZDc3NjIwOGYxZjM5Nzg4Iiwic2VsZWN0ZWQiOiIwNjUxMWNlYTIxZmM3ZDUxNTgzNDYyMDQzZmJkOGY4YWRmMzBiMDAxOWQzZDhiYTdhZDc3NjIwOGYxZjM5Nzg4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY2xlYW51cEJhY2t1cEZpbGVcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJjYzMyZDk4MGI5NzU2YTY1YjczMWFiNGNhMjRlOTRiMzhmOTk3ZjM0YzQ4M2I4OWZkMWE5MWM4ZWNiMDc4MzAzIiwic2VsZWN0ZWQiOiJjYzMyZDk4MGI5NzU2YTY1YjczMWFiNGNhMjRlOTRiMzhmOTk3ZjM0YzQ4M2I4OWZkMWE5MWM4ZWNiMDc4MzAzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVwbGFjZUZpbGVXaXRoU3RhZ2VkUmVuYW1lXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiYWZhYWMyYzJlOTE0Yzg0ZDI1YzViYjRjYTczM2Y1ZmJkYTNhOGNhMmNmZWM2YzVjZDRiMGU3ZDYyZWZkMTFkNSIsInNlbGVjdGVkIjoiYWZhYWMyYzJlOTE0Yzg0ZDI1YzViYjRjYTczM2Y1ZmJkYTNhOGNhMmNmZWM2YzVjZDRiMGU3ZDYyZWZkMTFkNSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlcGxhY2VGaWxlV2l0aFN0YWdlZFJlbmFtZVwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiIxZGU2YzhmZGNhZGRhMzdhMmY2ODU4NzVmNjJiMzRhYmI4NDc3M2YwMjExY2M1Zjk2NGI2MmU4MjUyYjY1NmU4Iiwic2VsZWN0ZWQiOiIxZGU2YzhmZGNhZGRhMzdhMmY2ODU4NzVmNjJiMzRhYmI4NDc3M2YwMjExY2M1Zjk2NGI2MmU4MjUyYjY1NmU4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVwbGFjZUZpbGVXaXRoU3RhZ2VkUmVuYW1lXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVwbGFjZUZpbGVXaXRoU3RhZ2VkUmVuYW1lXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXBsYWNlRmlsZVdpdGhTdGFnZWRSZW5hbWVcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXBsYWNlRmlsZVdpdGhTdGFnZWRSZW5hbWVcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiZmYzYWNlMjU2ODIzZGM3NWVhMzAzZTc3OTMyNmNlYzRhMGYxZmYzZmI5OWFmYTRmNWRhZWExZjVhYmU0YmNkYiIsInNlbGVjdGVkIjoiZmYzYWNlMjU2ODIzZGM3NWVhMzAzZTc3OTMyNmNlYzRhMGYxZmYzZmI5OWFmYTRmNWRhZWExZjVhYmU0YmNkYiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlcGxhY2VGaWxlV2l0aFN0YWdlZFJlbmFtZVwiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlcGxhY2VGaWxlV2l0aFN0YWdlZFJlbmFtZVwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiI1M2Q3ODlhMDcyOWYzNGI4MWJkMzZlMDhmNTdjYTMwZjg2YmM0NjIyNzQzMzVhOTIxMjUzZWZlM2IxMmZmZTI3Iiwic2VsZWN0ZWQiOiI1M2Q3ODlhMDcyOWYzNGI4MWJkMzZlMDhmNTdjYTMwZjg2YmM0NjIyNzQzMzVhOTIxMjUzZWZlM2IxMmZmZTI3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVwbGFjZUZpbGVXaXRoU3RhZ2VkUmVuYW1lXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVwbGFjZUZpbGVXaXRoU3RhZ2VkUmVuYW1lXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6ImQyZjE2ZmUyZDhmYWQ1Y2U3MDcwYTgxMmU1N2Q3YTM2MmIxMTMxNDkwYzUxZTU3YjM4YWU5ZWVlMDVkNjMwMDEiLCJzZWxlY3RlZCI6ImQyZjE2ZmUyZDhmYWQ1Y2U3MDcwYTgxMmU1N2Q3YTM2MmIxMTMxNDkwYzUxZTU3YjM4YWU5ZWVlMDVkNjMwMDEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXBsYWNlRmlsZVdpdGhTdGFnZWRSZW5hbWVcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXBsYWNlRmlsZVdpdGhTdGFnZWRSZW5hbWVcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiODA3ZGNiNjI3ZTIyMjc2ZDM4ODUwNmJmOTQ3YzI1NGVhOWY4OTkxMGNkMDk1NzVlN2M1NWEyYjNmZjE3MmM0YiIsInNlbGVjdGVkIjoiODA3ZGNiNjI3ZTIyMjc2ZDM4ODUwNmJmOTQ3YzI1NGVhOWY4OTkxMGNkMDk1NzVlN2M1NWEyYjNmZjE3MmM0YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlcGxhY2VGaWxlV2l0aFN0YWdlZFJlbmFtZVwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlcGxhY2VGaWxlV2l0aFN0YWdlZFJlbmFtZVwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzBlMTVjZDdmYjQ4MmQzMmRjYmEwYTdmOWQ5ZGIxMTgzODk3N2NjMjI2ZThkZmI0NTNjYTljOGVkNjk5OGUzYiIsInNlbGVjdGVkIjoiNzBlMTVjZDdmYjQ4MmQzMmRjYmEwYTdmOWQ5ZGIxMTgzODk3N2NjMjI2ZThkZmI0NTNjYTljOGVkNjk5OGUzYiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlcGxhY2VGaWxlV2l0aFN0YWdlZFJlbmFtZVwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXBsYWNlRmlsZVdpdGhTdGFnZWRSZW5hbWVcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVwbGFjZUZpbGVXaXRoU3RhZ2VkUmVuYW1lXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXBsYWNlRmlsZVdpdGhTdGFnZWRSZW5hbWVcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImYxYzAzYWVmYjlhMTIzMTg3OWRiODg0YzBkYWIxZTc2ZjdkMzJkNzExY2Y3YjBhOGU2NDI2NzBkOWEyODcxM2EiLCJzZWxlY3RlZCI6ImYxYzAzYWVmYjlhMTIzMTg3OWRiODg0YzBkYWIxZTc2ZjdkMzJkNzExY2Y3YjBhOGU2NDI2NzBkOWEyODcxM2EiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXBsYWNlRmlsZVdpdGhTdGFnZWRSZW5hbWVcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI5N2ZhMjgyYTQ1OTQ2MDhmYjBjNDhlYzA3OTcyZjI1ZTY0ZTA5YzgxYmFlZmQ5YmUxMDEyNTljZjAwNDE3YzZmIiwic2VsZWN0ZWQiOiI5N2ZhMjgyYTQ1OTQ2MDhmYjBjNDhlYzA3OTcyZjI1ZTY0ZTA5YzgxYmFlZmQ5YmUxMDEyNTljZjAwNDE3YzZmIiwiY29uZmlybWVkIjp0cnVlfX0 -->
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
