---
fileName: "[crud.ts](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/fileSync/fileSystem/crud.ts)"
componentType: generic
Status: alpha
Platforms: Both
lastReviewed: 2026-12-08
reviewedBy: ""
Author:
  - deadman
whereUsed: []
---
# createDir
---
<!-- id:functionDescription -->
Creates a directory inside a managed root.
<!-- /id:functionDescription -->
<!-- odm:description-hash:d8717a183faeb2e4b1b867d18b5a0ecd006e2aa47d2b4bdcd17ce7a5389fd6f9 -->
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
<td style="vertical-align: middle;">The managed root directory.</td>
<!-- /id:propsTable.root.desciption -->
</tr>
<!-- /id:propsTable.root -->
<!-- id:propsTable.relDir -->
<tr>
<!-- id:propsTable.relDir.name -->
<td style="vertical-align: middle;"><code>relDir</code></td>
<!-- /id:propsTable.relDir.name -->
<!-- id:propsTable.relDir.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.relDir.type -->
<!-- id:propsTable.relDir.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.relDir.req -->
<!-- id:propsTable.relDir.default -->
<td style="vertical-align: middle; text-align: center;"><code>"."</code></td>
<!-- /id:propsTable.relDir.default -->
<!-- id:propsTable.relDir.desciption -->
<td style="vertical-align: middle;">The relative directory to create.</td>
<!-- /id:propsTable.relDir.desciption -->
</tr>
<!-- /id:propsTable.relDir -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;string&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The absolute directory path.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:94eec0c06d67b81d6b0d621592e468582737f057bd5589fa9ed6c06706f08b3a -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
const result = await createDir(root, relDir);
// result: string
```
<!-- /id:example -->
<!-- odm:example-hash:31f66fa52c1de30d467e54ed83a2b127ded01c5b3eca1841fe18099a090a1921 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `getAbsPath`, `fs.mkdir`, `resInRoot`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:67361a391cdbacfef9d180fedeb77e49d127d6aa72ba641f107acaeb33dcb25c -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `../paths`, `fs/promises`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:fa9b8a0a4b6d8760b3fe883725ba98f3b7baf7191282487a57261164f41d13b3 -->



---
<br>
<br>


# readDir
---
<!-- id:functionDescription -->
Reads directory entries, treating a missing directory as empty.
<!-- /id:functionDescription -->
<!-- odm:description-hash:eddb7aa9172ce880c6b12ae2718c3bad64b25d7359abcc8874c9506c345b351c -->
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
<!-- id:propsTable.target -->
<tr>
<!-- id:propsTable.target.name -->
<td style="vertical-align: middle;"><code>target</code></td>
<!-- /id:propsTable.target.name -->
<!-- id:propsTable.target.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.target.type -->
<!-- id:propsTable.target.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.target.req -->
<!-- id:propsTable.target.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.target.default -->
<!-- id:propsTable.target.desciption -->
<td style="vertical-align: middle;">The directory to read.</td>
<!-- /id:propsTable.target.desciption -->
</tr>
<!-- /id:propsTable.target -->
<!-- id:propsTable.encoding -->
<tr>
<!-- id:propsTable.encoding.name -->
<td style="vertical-align: middle;"><code>encoding</code></td>
<!-- /id:propsTable.encoding.name -->
<!-- id:propsTable.encoding.type -->
<td style="vertical-align: middle; text-align: center;"><code>BufferEncoding | null</code></td>
<!-- /id:propsTable.encoding.type -->
<!-- id:propsTable.encoding.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.encoding.req -->
<!-- id:propsTable.encoding.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.encoding.default -->
<!-- id:propsTable.encoding.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.encoding.desciption -->
</tr>
<!-- /id:propsTable.encoding -->
<!-- id:propsTable.withFileTypes -->
<tr>
<!-- id:propsTable.withFileTypes.name -->
<td style="vertical-align: middle;"><code>withFileTypes</code></td>
<!-- /id:propsTable.withFileTypes.name -->
<!-- id:propsTable.withFileTypes.type -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.withFileTypes.type -->
<!-- id:propsTable.withFileTypes.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.withFileTypes.req -->
<!-- id:propsTable.withFileTypes.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.withFileTypes.default -->
<!-- id:propsTable.withFileTypes.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.withFileTypes.desciption -->
</tr>
<!-- /id:propsTable.withFileTypes -->
<!-- id:propsTable.recursive -->
<tr>
<!-- id:propsTable.recursive.name -->
<td style="vertical-align: middle;"><code>recursive</code></td>
<!-- /id:propsTable.recursive.name -->
<!-- id:propsTable.recursive.type -->
<td style="vertical-align: middle; text-align: center;"><code>boolean</code></td>
<!-- /id:propsTable.recursive.type -->
<!-- id:propsTable.recursive.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.recursive.req -->
<!-- id:propsTable.recursive.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.recursive.default -->
<!-- id:propsTable.recursive.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.recursive.desciption -->
</tr>
<!-- /id:propsTable.recursive -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;Dirent&lt;string&gt;[]&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The directory entries.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:5040a905ded808e1bbe56d9c779d99f8e8d9f64d78a9364242c643b44b80e357 -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
const result = await readDir(target, options);
// result: Dirent<string>[]
```
<!-- /id:example -->
<!-- odm:example-hash:ecb00ab36fda548c525104d9ff36b99cb34c8016335c37a26130494ec46f1a9d -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `fs.readdir`, `isMissingPathError`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:2f1ac48073def82b6f22c99caaf6f5e9da0e1320abdb66358ed4e65812a8b29f -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `fs/promises`, `../errorHandling`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:c47275d95400074e4de7debd29d6ecada3fed49f310e9398265c474f5d176bd4 -->



---
<br>
<br>


# updateFile
---
<!-- id:functionDescription -->
Replaces an existing regular file using a staged write.
<!-- /id:functionDescription -->
<!-- odm:description-hash:76a7e01c91f9fc6b87ba41198af4975f7fc56fd61af621a9e159218b827b6e3c -->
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
<td style="vertical-align: middle;">The managed root directory.</td>
<!-- /id:propsTable.root.desciption -->
</tr>
<!-- /id:propsTable.root -->
<!-- id:propsTable.relFile -->
<tr>
<!-- id:propsTable.relFile.name -->
<td style="vertical-align: middle;"><code>relFile</code></td>
<!-- /id:propsTable.relFile.name -->
<!-- id:propsTable.relFile.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.relFile.type -->
<!-- id:propsTable.relFile.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.relFile.req -->
<!-- id:propsTable.relFile.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.relFile.default -->
<!-- id:propsTable.relFile.desciption -->
<td style="vertical-align: middle;">The file path relative to the root.</td>
<!-- /id:propsTable.relFile.desciption -->
</tr>
<!-- /id:propsTable.relFile -->
<!-- id:propsTable.extension -->
<tr>
<!-- id:propsTable.extension.name -->
<td style="vertical-align: middle;"><code>extension</code></td>
<!-- /id:propsTable.extension.name -->
<!-- id:propsTable.extension.type -->
<td style="vertical-align: middle; text-align: center;"><code>SupportedExtension</code></td>
<!-- /id:propsTable.extension.type -->
<!-- id:propsTable.extension.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.extension.req -->
<!-- id:propsTable.extension.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.extension.default -->
<!-- id:propsTable.extension.desciption -->
<td style="vertical-align: middle;">The destination extension.</td>
<!-- /id:propsTable.extension.desciption -->
</tr>
<!-- /id:propsTable.extension -->
<!-- id:propsTable.contents -->
<tr>
<!-- id:propsTable.contents.name -->
<td style="vertical-align: middle;"><code>contents</code></td>
<!-- /id:propsTable.contents.name -->
<!-- id:propsTable.contents.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.contents.type -->
<!-- id:propsTable.contents.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.contents.req -->
<!-- id:propsTable.contents.default -->
<td style="vertical-align: middle; text-align: center;"><code>""</code></td>
<!-- /id:propsTable.contents.default -->
<!-- id:propsTable.contents.desciption -->
<td style="vertical-align: middle;">The new file contents.</td>
<!-- /id:propsTable.contents.desciption -->
</tr>
<!-- /id:propsTable.contents -->
<!-- id:propsTable.beforeReplace -->
<tr>
<!-- id:propsTable.beforeReplace.name -->
<td style="vertical-align: middle;"><code>beforeReplace</code></td>
<!-- /id:propsTable.beforeReplace.name -->
<!-- id:propsTable.beforeReplace.type -->
<td style="vertical-align: middle; text-align: center;"><code>(() => Promise<void>) | undefined</code></td>
<!-- /id:propsTable.beforeReplace.type -->
<!-- id:propsTable.beforeReplace.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.beforeReplace.req -->
<!-- id:propsTable.beforeReplace.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.beforeReplace.default -->
<!-- id:propsTable.beforeReplace.desciption -->
<td style="vertical-align: middle;">An optional check to run before replacing the file.</td>
<!-- /id:propsTable.beforeReplace.desciption -->
</tr>
<!-- /id:propsTable.beforeReplace -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;string&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The absolute destination path.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:6e5e6233b06d8d494b3bed1233811a5482d7ffc5b45c9d3a6278d928c6c4a286 -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
const result = await updateFile(root, relFile, extension, contents, beforeReplace);
// result: string
```
<!-- /id:example -->
<!-- odm:example-hash:ffa60b4a3643252a11186b760c6a0a19a60a8d77949dc7c36e7cdfcd726ab295 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `resInRoot`, `repExt`, `fs.lstat`, `stats.isFile`, `stats.isSymbolicLink`, `createSiblingTempPath`, `fs.writeFile`, `beforeReplace`, `replaceFileWithStagedRename`, `fs.rm`, `isMissingPathError`, `console.error`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:ad4307b372f558bf0f7c8a06478ea2985fdb846c7727048607528454681175e7 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `../paths`, `fs/promises`, `.`, `../errorHandling`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:7d5c7ef16d01110691725bed39d887a461e823bae0d3efc2d6bd6d94d6555084 -->



---
<br>
<br>


# createMDFile
---
<!-- id:functionDescription -->
Creates a Markdown file inside a managed root if it does not already exist.
<!-- /id:functionDescription -->
<!-- odm:description-hash:e73eb769e8a7c44a6790109ff7c3ed5d1544f71b108c78ee2846dca8e4d4a8cb -->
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
<td style="vertical-align: middle;">The managed root directory.</td>
<!-- /id:propsTable.root.desciption -->
</tr>
<!-- /id:propsTable.root -->
<!-- id:propsTable.relFile -->
<tr>
<!-- id:propsTable.relFile.name -->
<td style="vertical-align: middle;"><code>relFile</code></td>
<!-- /id:propsTable.relFile.name -->
<!-- id:propsTable.relFile.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.relFile.type -->
<!-- id:propsTable.relFile.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.relFile.req -->
<!-- id:propsTable.relFile.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.relFile.default -->
<!-- id:propsTable.relFile.desciption -->
<td style="vertical-align: middle;">The relative source or Markdown file path.</td>
<!-- /id:propsTable.relFile.desciption -->
</tr>
<!-- /id:propsTable.relFile -->
<!-- id:propsTable.contents -->
<tr>
<!-- id:propsTable.contents.name -->
<td style="vertical-align: middle;"><code>contents</code></td>
<!-- /id:propsTable.contents.name -->
<!-- id:propsTable.contents.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.contents.type -->
<!-- id:propsTable.contents.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.contents.req -->
<!-- id:propsTable.contents.default -->
<td style="vertical-align: middle; text-align: center;"><code>""</code></td>
<!-- /id:propsTable.contents.default -->
<!-- id:propsTable.contents.desciption -->
<td style="vertical-align: middle;">The initial file contents.</td>
<!-- /id:propsTable.contents.desciption -->
</tr>
<!-- /id:propsTable.contents -->
<!-- id:propsTable.beforeCreate -->
<tr>
<!-- id:propsTable.beforeCreate.name -->
<td style="vertical-align: middle;"><code>beforeCreate</code></td>
<!-- /id:propsTable.beforeCreate.name -->
<!-- id:propsTable.beforeCreate.type -->
<td style="vertical-align: middle; text-align: center;"><code>(() => Promise<void>) | undefined</code></td>
<!-- /id:propsTable.beforeCreate.type -->
<!-- id:propsTable.beforeCreate.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.beforeCreate.req -->
<!-- id:propsTable.beforeCreate.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.beforeCreate.default -->
<!-- id:propsTable.beforeCreate.desciption -->
<td style="vertical-align: middle;">An optional check immediately before creating the file.</td>
<!-- /id:propsTable.beforeCreate.desciption -->
</tr>
<!-- /id:propsTable.beforeCreate -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;string | undefined&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The absolute path of the new file, or undefined if it already exists.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:ec5d48e96202e5c47ab87ea0acb368858107e2b23ef0d3dc25bee66e0c2f9ee6 -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
const result = await createMDFile(root, relFile, contents, beforeCreate);
// result: string | undefined
```
<!-- /id:example -->
<!-- odm:example-hash:822173f8c7eb473c53c50c2d609ca99feeca32cf27f9a40f14e9723c95103c1f -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `createDir`, `resInRoot`, `repExt`, `getDirName`, `beforeCreate`, `fs.writeFile`, `errorCode`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:19c4ee499811b4c546174040fe75bda0e16fd2815e5c272567683f9fc6c58091 -->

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


# remove
---
<!-- id:functionDescription -->
Removes a managed file or directory when it matches the expected type.
<!-- /id:functionDescription -->
<!-- odm:description-hash:1e02298f505a66a89721e39d1cbd625591451b53d1033257e73684e289eaf9ca -->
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
<td style="vertical-align: middle;">The managed root directory.</td>
<!-- /id:propsTable.root.desciption -->
</tr>
<!-- /id:propsTable.root -->
<!-- id:propsTable.relPath -->
<tr>
<!-- id:propsTable.relPath.name -->
<td style="vertical-align: middle;"><code>relPath</code></td>
<!-- /id:propsTable.relPath.name -->
<!-- id:propsTable.relPath.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.relPath.type -->
<!-- id:propsTable.relPath.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.relPath.req -->
<!-- id:propsTable.relPath.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.relPath.default -->
<!-- id:propsTable.relPath.desciption -->
<td style="vertical-align: middle;">The relative target path.</td>
<!-- /id:propsTable.relPath.desciption -->
</tr>
<!-- /id:propsTable.relPath -->
<!-- id:propsTable.kind -->
<tr>
<!-- id:propsTable.kind.name -->
<td style="vertical-align: middle;"><code>kind</code></td>
<!-- /id:propsTable.kind.name -->
<!-- id:propsTable.kind.type -->
<td style="vertical-align: middle; text-align: center;"><code>TargetType</code></td>
<!-- /id:propsTable.kind.type -->
<!-- id:propsTable.kind.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.kind.req -->
<!-- id:propsTable.kind.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.kind.default -->
<!-- id:propsTable.kind.desciption -->
<td style="vertical-align: middle;">The expected target type.</td>
<!-- /id:propsTable.kind.desciption -->
</tr>
<!-- /id:propsTable.kind -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;boolean&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
Whether a matching target was removed.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:7abef35bbf24b7bddde78e4cc9c51f619a8d349c75aaa48a4f6455d77bb035e0 -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
const result = await remove(root, relPath, kind);
// result: boolean
```
<!-- /id:example -->
<!-- odm:example-hash:f278f37eff7f38a8f0bd70e2fb69f7da3f2ce1ba78ab8e10df2e9ec516f49633 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `resPath`, `targType`, `fs.rm`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:2e8bdb50ca8ce4ec384e114b7d41842f24ebed31ffea0cd4993b7a62507262b0 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `../paths`, `.`, `fs/promises`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:ff1f612b265258132ff3735d8805cfae99c3ed77f23158075c726a01b1777e13 -->



---
<br>
<br>


# rename
---
<!-- id:functionDescription -->
Renames a managed file or directory, replacing existing regular files.
<!-- /id:functionDescription -->
<!-- odm:description-hash:7cb75b5e43e08bd6075010a6b9f65ab990fef2da535f44bdc5aff25ed330403a -->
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
<td style="vertical-align: middle;">The managed root directory.</td>
<!-- /id:propsTable.root.desciption -->
</tr>
<!-- /id:propsTable.root -->
<!-- id:propsTable.fromRelativePath -->
<tr>
<!-- id:propsTable.fromRelativePath.name -->
<td style="vertical-align: middle;"><code>fromRelativePath</code></td>
<!-- /id:propsTable.fromRelativePath.name -->
<!-- id:propsTable.fromRelativePath.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.fromRelativePath.type -->
<!-- id:propsTable.fromRelativePath.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.fromRelativePath.req -->
<!-- id:propsTable.fromRelativePath.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.fromRelativePath.default -->
<!-- id:propsTable.fromRelativePath.desciption -->
<td style="vertical-align: middle;">The source path relative to the root.</td>
<!-- /id:propsTable.fromRelativePath.desciption -->
</tr>
<!-- /id:propsTable.fromRelativePath -->
<!-- id:propsTable.toRelativePath -->
<tr>
<!-- id:propsTable.toRelativePath.name -->
<td style="vertical-align: middle;"><code>toRelativePath</code></td>
<!-- /id:propsTable.toRelativePath.name -->
<!-- id:propsTable.toRelativePath.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.toRelativePath.type -->
<!-- id:propsTable.toRelativePath.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.toRelativePath.req -->
<!-- id:propsTable.toRelativePath.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.toRelativePath.default -->
<!-- id:propsTable.toRelativePath.desciption -->
<td style="vertical-align: middle;">The destination path relative to the root.</td>
<!-- /id:propsTable.toRelativePath.desciption -->
</tr>
<!-- /id:propsTable.toRelativePath -->
<!-- id:propsTable.kind -->
<tr>
<!-- id:propsTable.kind.name -->
<td style="vertical-align: middle;"><code>kind</code></td>
<!-- /id:propsTable.kind.name -->
<!-- id:propsTable.kind.type -->
<td style="vertical-align: middle; text-align: center;"><code>TargetType</code></td>
<!-- /id:propsTable.kind.type -->
<!-- id:propsTable.kind.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.kind.req -->
<!-- id:propsTable.kind.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.kind.default -->
<!-- id:propsTable.kind.desciption -->
<td style="vertical-align: middle;">The target type.</td>
<!-- /id:propsTable.kind.desciption -->
</tr>
<!-- /id:propsTable.kind -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;string | false&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The destination path, or false if the source does not exist.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:0c687554c82e205c8927970cc7129a2dd916ac60f19737120a43f2e327151eb8 -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
const result = await rename(root, fromRelativePath, toRelativePath, kind);
// result: string | false
```
<!-- /id:example -->
<!-- odm:example-hash:0c06daa69d255569c613177cebd2bcb156e1daa195e872d85b8212eca505e491 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `getAbsPath`, `resPath`, `isInsideRoot`, `safeLstat`, `console.log`, `ensureRegFileDest`, `replaceFileWithStagedRename`, `fs.mkdir`, `getDirName`, `ensurePathDoesNotExist`, `fs.rename`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:02892e4c3b867d7268488372b6f940b4672193241a0d7f6f13d22fed01c1818a -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review. Observed throw messages: `Path must stay inside root`.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:32a379f4266ea913342c1d9a287a7d2f361f44697a8ab9538da919877dc180f9 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `../paths`, `.`, `fs/promises`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:ff1f612b265258132ff3735d8805cfae99c3ed77f23158075c726a01b1777e13 -->



---
<br>
<br>


# readStableHash
---
<!-- id:functionDescription -->
Hashes a file after verifying that its metadata did not change during the read.
<!-- /id:functionDescription -->
<!-- odm:description-hash:e90efd3c9bc98254b27f8baf81dace78a3f30364e9e859140a895c9ba83f8636 -->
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
<td style="vertical-align: middle;">The file to hash.</td>
<!-- /id:propsTable.filePath.desciption -->
</tr>
<!-- /id:propsTable.filePath -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;string&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The hash of the stable file snapshot.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:25c28dad42bc713f807a4fe170bc575ae7c2562336f2b157055b3319751d981b -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
const result = await readStableHash(filePath);
// result: string
```
<!-- /id:example -->
<!-- odm:example-hash:e800fe2eb0f49cdc1c013cbc7dd8f5b18390de4d33b9fea059baed52a76691f4 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `fs.stat`, `computeFileHash`, `hasSameSnapshot`, `delay`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:27f5b4203ba744faf2a2b45fa89c7fed6814991dcd52c70d16987e3afdc931b8 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `../../config`, `fs/promises`, `../fileWatchers`, `node:timers/promises`, `.`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:8ff95c192b4c8e71deeafc254ae3fefab7f4f9c6a2f80a7e930881177de52600 -->



---
<br>
<br>


# readFile
---
<!-- id:functionDescription -->
Reads a file as text.
<!-- /id:functionDescription -->
<!-- odm:description-hash:c072c0b54d214ee739f8f20ca16763fe33c49efed63bc046a7dc53b1d66f7d6d -->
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
<td style="vertical-align: middle;">The path to read.</td>
<!-- /id:propsTable.filePath.desciption -->
</tr>
<!-- /id:propsTable.filePath -->
<!-- id:propsTable.options -->
<tr>
<!-- id:propsTable.options.name -->
<td style="vertical-align: middle;"><code>options</code></td>
<!-- /id:propsTable.options.name -->
<!-- id:propsTable.options.type -->
<td style="vertical-align: middle; text-align: center;"><code>(ObjectEncodingOptions & { flag?: OpenMode; }) | BufferEncoding</code></td>
<!-- /id:propsTable.options.type -->
<!-- id:propsTable.options.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.options.req -->
<!-- id:propsTable.options.default -->
<td style="vertical-align: middle; text-align: center;"><code>"utf8"</code></td>
<!-- /id:propsTable.options.default -->
<!-- id:propsTable.options.desciption -->
<td style="vertical-align: middle;">The encoding or file reading options.</td>
<!-- /id:propsTable.options.desciption -->
</tr>
<!-- /id:propsTable.options -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;string&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The file contents.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:f46f74043ac461140ef72c59dc38b9ed251578515060b371a7e3ade7ef2dbc83 -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
const result = await readFile(filePath, options);
// result: string
```
<!-- /id:example -->
<!-- odm:example-hash:48b885143549c4253c0ebc5fc9410e463177c0685790e5fce7780344e9468b53 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `fs.readFile`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:c2716a794db5cbd3f78a6ae9f493173b4e701033e80cf04cb84e14a5c3f05e60 -->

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


# fsStat
---
<!-- id:functionDescription -->
Reads file statistics, treating a missing path as unavailable.
<!-- /id:functionDescription -->
<!-- odm:description-hash:9ed4eea19ee99083aff7e9073da25269d5f36d4e5de1b1e5219f2e2f6bfcda18 -->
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
<!-- id:propsTable.target -->
<tr>
<!-- id:propsTable.target.name -->
<td style="vertical-align: middle;"><code>target</code></td>
<!-- /id:propsTable.target.name -->
<!-- id:propsTable.target.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.target.type -->
<!-- id:propsTable.target.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.target.req -->
<!-- id:propsTable.target.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.target.default -->
<!-- id:propsTable.target.desciption -->
<td style="vertical-align: middle;">The path to inspect.</td>
<!-- /id:propsTable.target.desciption -->
</tr>
<!-- /id:propsTable.target -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;Stats | undefined&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The file statistics, or undefined if the path is missing.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:75814cf4c6a07f1c77a9649fdd2bd8efc00b3cb8528455532f8c6e6e5db9bbf1 -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
const result = await fsStat(target);
// result: Stats | undefined
```
<!-- /id:example -->
<!-- odm:example-hash:809bba2ff2751e01cca2bc5f83be41d79ef9385996c154d540e0edc0150922d2 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `fs.stat`, `isMissingPathError`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:609f25c4bb898a0c0071b434fe8be99e59fdfaa7c0d412eb8b607a6259bf3d9e -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `fs/promises`, `../errorHandling`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:c47275d95400074e4de7debd29d6ecada3fed49f310e9398265c474f5d176bd4 -->



---
<br>
<br>


# tryHandleRename
---
<!-- id:functionDescription -->
Handles a detected source rename and remaps its documentation and indexes.
<!-- /id:functionDescription -->
<!-- odm:description-hash:05dcb8044210d09ea01bfbaccee224f6d61a67cedf750652f997ec5831b9e68e -->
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
<td style="vertical-align: middle;">The new source path.</td>
<!-- /id:propsTable.targetPath.desciption -->
</tr>
<!-- /id:propsTable.targetPath -->
<!-- id:propsTable.stats -->
<tr>
<!-- id:propsTable.stats.name -->
<td style="vertical-align: middle;"><code>stats</code></td>
<!-- /id:propsTable.stats.name -->
<!-- id:propsTable.stats.type -->
<td style="vertical-align: middle; text-align: center;"><code>Stats</code></td>
<!-- /id:propsTable.stats.type -->
<!-- id:propsTable.stats.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.stats.req -->
<!-- id:propsTable.stats.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.stats.default -->
<!-- id:propsTable.stats.desciption -->
<td style="vertical-align: middle;">The new path's file statistics.</td>
<!-- /id:propsTable.stats.desciption -->
</tr>
<!-- /id:propsTable.stats -->
<!-- id:propsTable.inodeId -->
<tr>
<!-- id:propsTable.inodeId.name -->
<td style="vertical-align: middle;"><code>inodeId</code></td>
<!-- /id:propsTable.inodeId.name -->
<!-- id:propsTable.inodeId.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.inodeId.type -->
<!-- id:propsTable.inodeId.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.inodeId.req -->
<!-- id:propsTable.inodeId.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.inodeId.default -->
<!-- id:propsTable.inodeId.desciption -->
<td style="vertical-align: middle;">The identifier used to find the previous path.</td>
<!-- /id:propsTable.inodeId.desciption -->
</tr>
<!-- /id:propsTable.inodeId -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;boolean&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
Whether an existing documentation entry was renamed.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:637c7db08e5db450ac6abd237c640b8ebd96777bcc696243cba359806fa73037 -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
const result = await tryHandleRename(targetPath, stats, inodeId);
// result: boolean
```
<!-- /id:example -->
<!-- odm:example-hash:48337451ebd6cb3ee7eaead7efa6ba5b9ef1408be5f20a142e30ac5808c1bc2f -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `findRenameSource`, `stats.isDirectory`, `[...knownFiles.keys()].filter`, `knownFiles.keys`, `getFuncBugDependents`, `clearPendingDelete`, `rename`, `getDocRelativePath`, `removeFuncBugDependencies`, `remapKnownSubtree`, `remapDirectImportsSubtree`, `markRenamedDir`, `safeLstat`, `getAbsPath`, `fileStats?.isFile`, `deleteKnownHash`, `handleFile`, `refreshWhereUsedField`, `refreshSourceAcrossProjects`, `refreshFuncBugCallers`, `affectedCallers.map`, `deleteKnownFile`, `console.log`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:daa74809d44e9f432c5e6db07fa3a2d7351a0b5784755abe59116a2267adaff9 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `.`, `../scheduling`, `../../config`, `../paths`, `../indexing`, `../fileParsing`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:236a0f8e9eddf2ecbfb7bede8602576af5eb35d6ec05990010a486d5a1e9b7ef -->



---
<br>
<br>


# handleFile
---
<!-- id:functionDescription -->
Synchronizes a changed source file and its dependent documentation.
<!-- /id:functionDescription -->
<!-- odm:description-hash:b16158aca25c3fb009012e6b9a5fea26b5b33fd7735b04ce727986ce78fdc0b4 -->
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
<td style="vertical-align: middle;">The source path relative to the project root.</td>
<!-- /id:propsTable.targetPath.desciption -->
</tr>
<!-- /id:propsTable.targetPath -->
<!-- id:propsTable.detectCopies -->
<tr>
<!-- id:propsTable.detectCopies.name -->
<td style="vertical-align: middle;"><code>detectCopies</code></td>
<!-- /id:propsTable.detectCopies.name -->
<!-- id:propsTable.detectCopies.type -->
<td style="vertical-align: middle; text-align: center;"><code>boolean</code></td>
<!-- /id:propsTable.detectCopies.type -->
<!-- id:propsTable.detectCopies.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.detectCopies.req -->
<!-- id:propsTable.detectCopies.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.detectCopies.default -->
<!-- id:propsTable.detectCopies.desciption -->
<td style="vertical-align: middle;">Whether to check for another file with the same hash.</td>
<!-- /id:propsTable.detectCopies.desciption -->
</tr>
<!-- /id:propsTable.detectCopies -->
<!-- id:propsTable.force -->
<tr>
<!-- id:propsTable.force.name -->
<td style="vertical-align: middle;"><code>force</code></td>
<!-- /id:propsTable.force.name -->
<!-- id:propsTable.force.type -->
<td style="vertical-align: middle; text-align: center;"><code>boolean</code></td>
<!-- /id:propsTable.force.type -->
<!-- id:propsTable.force.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.force.req -->
<!-- id:propsTable.force.default -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.force.default -->
<!-- id:propsTable.force.desciption -->
<td style="vertical-align: middle;">Whether to force handling the file even if its content hash matches the known hash.</td>
<!-- /id:propsTable.force.desciption -->
</tr>
<!-- /id:propsTable.force -->
<!-- id:propsTable.refreshCallers -->
<tr>
<!-- id:propsTable.refreshCallers.name -->
<td style="vertical-align: middle;"><code>refreshCallers</code></td>
<!-- /id:propsTable.refreshCallers.name -->
<!-- id:propsTable.refreshCallers.type -->
<td style="vertical-align: middle; text-align: center;"><code>boolean</code></td>
<!-- /id:propsTable.refreshCallers.type -->
<!-- id:propsTable.refreshCallers.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.refreshCallers.req -->
<!-- id:propsTable.refreshCallers.default -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.refreshCallers.default -->
<!-- id:propsTable.refreshCallers.desciption -->
<td style="vertical-align: middle;">Whether to refresh the callers of the file after handling it.</td>
<!-- /id:propsTable.refreshCallers.desciption -->
</tr>
<!-- /id:propsTable.refreshCallers -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;void&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
A promise that resolves after processing the file.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:2a4ef25c826221d29fbe1aff060ac042f17d68cdea5578c7b0b10de2ba9399b6 -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
await handleFile(targetPath, detectCopies, force, refreshCallers);
```
<!-- /id:example -->
<!-- odm:example-hash:ec08797f55ed011fc347eb469a365114ec52410a78e0293aa9767fad0fd00a7a -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `getAbsPath`, `readStableHash`, `findOtherPathByHash`, `isUnderRecentlyRenamedDir`, `console.log`, `knownHashes.get`, `parseFile`, `syncDependentWhereUsed`, `metadata.map`, `getFuncBugState`, `updateDoc`, `deleteKnownHash`, `refreshFuncBugCallers`, `getFuncBugDependents`, `setFuncBugState`, `setKnownHash`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:31fa032994a5ebf3e74e058e8fbd589b15b6b35b22ce9304b6b464350e5e68cb -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `../paths`, `../../config`, `../indexing`, `.`, `../tsParsing`, `../fileParsing`, `../markdown`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:b4d43345da903cb663d3e878959e56cc6f0dbbcecd6bc9619208f9c5e921f532 -->



---
<br>
<br>


# refreshFuncBugCallers
---
<!-- id:functionDescription -->
Resynchronizes callers after a dependency changes without recursively scheduling callers.
<!-- /id:functionDescription -->
<!-- odm:description-hash:69b509412bc993ca07ee5b630a1fbe1461f3f69e18a1aafc795dd4a4b16e4f1e -->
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
<!-- id:propsTable.callers -->
<tr>
<!-- id:propsTable.callers.name -->
<td style="vertical-align: middle;"><code>callers</code></td>
<!-- /id:propsTable.callers.name -->
<!-- id:propsTable.callers.type -->
<td style="vertical-align: middle; text-align: center;"><code>Iterable<string></code></td>
<!-- /id:propsTable.callers.type -->
<!-- id:propsTable.callers.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.callers.req -->
<!-- id:propsTable.callers.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.callers.default -->
<!-- id:propsTable.callers.desciption -->
<td style="vertical-align: middle;">The project-relative caller paths.</td>
<!-- /id:propsTable.callers.desciption -->
</tr>
<!-- /id:propsTable.callers -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;void&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
A promise that resolves when the callers are synchronized.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:310e54dd9f440faa7bfde717609e0caf627d8d066453e0c2a0cdbe4710d31277 -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
await refreshFuncBugCallers(callers);
```
<!-- /id:example -->
<!-- odm:example-hash:2a416368731fbab63f189c411fc386b795edb2312a2050614fe7f3ef2a58d559 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `forcePendingFileEvent`, `fsStat`, `getAbsPath`, `stats?.isFile`, `handleFile`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:f1977b12f110ea349fa77ce7f7e4d0bc72177227058a243d771e85f423aae66a -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `../scheduling`, `../paths`, `../../config`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:25266e64f26388dd0b79cea630c7ec50606e9dcdaedebb834986eda2e759741b -->



---
<br>
<br>

<!-- odm:excluded-functions:W1sicmVmcmVzaEZ1bmN0aW9uQnVnQ2FsbGVycyIsIiMgcmVmcmVzaEZ1bmN0aW9uQnVnQ2FsbGVyc1xuLS0tXG48IS0tIGlkOmZ1bmN0aW9uRGVzY3JpcHRpb24gLS0-XG5SZXN5bmNocm9uaXplcyBjYWxsZXJzIGFmdGVyIGEgZGVwZW5kZW5jeSBjaGFuZ2VzIHdpdGhvdXQgcmVjdXJzaXZlbHkgc2NoZWR1bGluZyBjYWxsZXJzLlxuPCEtLSAvaWQ6ZnVuY3Rpb25EZXNjcmlwdGlvbiAtLT5cbjwhLS0gb2RtOmRlc2NyaXB0aW9uLWhhc2g6NjliNTA5NDEyYmM5OTNjYTA3ZWU1YjYzMGExZmJlMTQ2MWYzZjY5ZTE4YTFhYWZjNzk1ZGQ0YTRiMTZlNGYxZSAtLT5cbiMjIEFyZ3VtZW50c1xuLS0tXG48IS0tIGlkOmV4dGVuZHMgLS0-XG5cbjwhLS0gL2lkOmV4dGVuZHMgLS0-XG48IS0tIGlkOnByb3BzVGFibGUgLS0-XG48dGFibGU-XG48IS0tIGlkOnByb3BzVGFibGUuaGVhZGVyIC0tPlxuPHRyPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWRlci5uYW1lIC0tPlxuPHRoIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTtcIj5OYW1lPC90aD5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhZGVyLm5hbWUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuaGVhZGVyLnR5cGUgLS0-XG48dGggc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-VHlwZTwvdGg-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmhlYWRlci50eXBlIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWRlci5yZXF1aXJlZCAtLT5cbjx0aCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj5SZXF1aXJlZDwvdGg-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmhlYWRlci5yZXF1aXJlZCAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFkZXIuZGVmYXVsdCAtLT5cbjx0aCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj5EZWZhdWx0PC90aD5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhZGVyLmRlZmF1bHQgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuaGVhZGVyLmRlc2NyaXB0aW9uIC0tPlxuPHRoIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTtcIj5EZXNjcmlwdGlvbjwvdGg-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmhlYWRlci5kZXNjcmlwdGlvbiAtLT5cbjwvdHI-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmhlYWRlciAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5jYWxsZXJzIC0tPlxuPHRyPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmNhbGxlcnMubmFtZSAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-PGNvZGU-Y2FsbGVyczwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5jYWxsZXJzLm5hbWUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuY2FsbGVycy50eXBlIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPkl0ZXJhYmxlPHN0cmluZz48L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUuY2FsbGVycy50eXBlIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmNhbGxlcnMucmVxIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPnRydWU8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUuY2FsbGVycy5yZXEgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuY2FsbGVycy5kZWZhdWx0IC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPi08L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUuY2FsbGVycy5kZWZhdWx0IC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmNhbGxlcnMuZGVzY2lwdGlvbiAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-VGhlIHByb2plY3QtcmVsYXRpdmUgY2FsbGVyIHBhdGhzLjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmNhbGxlcnMuZGVzY2lwdGlvbiAtLT5cbjwvdHI-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmNhbGxlcnMgLS0-XG48L3RhYmxlPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZSAtLT5cblxuPCEtLSBpZDpyZXR1cm5zIC0tPlxuIyMjIFJldHVybnM6IFByb21pc2UmbHQ7dm9pZCZndDtcbjwhLS0gL2lkOnJldHVybnMgLS0-XG48IS0tIGlkOmZ1bmN0aW9uLXJldHVybkRldGFpbHMgLS0-XG5BIHByb21pc2UgdGhhdCByZXNvbHZlcyB3aGVuIHRoZSBjYWxsZXJzIGFyZSBzeW5jaHJvbml6ZWQuXG48IS0tIC9pZDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzIC0tPlxuPCEtLSBvZG06ZnVuY3Rpb24tZGV0YWlsLWhhc2g6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsczozMTBlNTRkZDlmNDQwZmFhN2JmZGU3MTc2MDllMGNhZjYyN2Q4ZDA2NjQ1M2UwYzJhMGNkYmU0NzEwZDMxMjc3IC0tPlxuXG48IS0tIGlkOmV4YW1wbGUgLS0-XG4jIyMgVXNhZ2UgZXhhbXBsZVxuXG5gYGB0c1xuLy8gUnVuIGluc2lkZSBhbiBhc3luYyBmdW5jdGlvbi5cbi8vIFJlcGxhY2UgYXJndW1lbnQgcGxhY2Vob2xkZXJzIHdpdGggdmFsdWVzIGZyb20geW91ciBhcHBsaWNhdGlvbi5cbmF3YWl0IHJlZnJlc2hGdW5jdGlvbkJ1Z0NhbGxlcnMoY2FsbGVycyk7XG5gYGBcbjwhLS0gL2lkOmV4YW1wbGUgLS0-XG48IS0tIG9kbTpleGFtcGxlLWhhc2g6NjMzNDkyNWVhZGY4NTE0ZWQ2MmNmNTg4MmQ5MzYzOWI3NGYyMzgyZTJkOGMxNjY1MDEzNjUwMmUyMjE4YzE2YiAtLT5cblxuIyMjIFNpZGUgZWZmZWN0c1xuXG48IS0tIGlkOmZ1bmN0aW9uLXNpZGVFZmZlY3RzIC0tPlxuTmVlZHMgcmV2aWV3LiBPYnNlcnZlZCBjYWxsczogYGZvcmNlUGVuZGluZ0ZpbGVFdmVudGAsIGBmc1N0YXRgLCBgZ2V0QWJzUGF0aGAsIGBzdGF0cz8uaXNGaWxlYCwgYGhhbmRsZUZpbGVgLlxuPCEtLSAvaWQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHMgLS0-XG48IS0tIG9kbTpmdW5jdGlvbi1kZXRhaWwtaGFzaDpmdW5jdGlvbi1zaWRlRWZmZWN0czpmMTk3N2IxMmYxMTBlYTM0OWZhNzdjZTdmN2U0ZDBiYzcyMTc3MjI3MDU4YTI0M2Q3NzFlODVmNDIzYWFlNjZhIC0tPlxuXG4jIyMgRmFpbHVyZSBiZWhhdmlvclxuXG48IS0tIGlkOmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvciAtLT5cbk5lZWRzIHJldmlldy5cbjwhLS0gL2lkOmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvciAtLT5cbjwhLS0gb2RtOmZ1bmN0aW9uLWRldGFpbC1oYXNoOmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvcjpjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIC0tPlxuXG4jIyMgRW52aXJvbm1lbnRcblxuPCEtLSBpZDpmdW5jdGlvbi1lbnZpcm9ubWVudCAtLT5cbk5lZWRzIHJldmlldy4gT2JzZXJ2ZWQgaW1wb3J0czogYC4uL3NjaGVkdWxpbmdgLCBgLi4vcGF0aHNgLCBgLi4vLi4vY29uZmlnYC5cbjwhLS0gL2lkOmZ1bmN0aW9uLWVudmlyb25tZW50IC0tPlxuPCEtLSBvZG06ZnVuY3Rpb24tZGV0YWlsLWhhc2g6ZnVuY3Rpb24tZW52aXJvbm1lbnQ6MjUyNjZlNjRmMjYzODhkZDBiNzljZWE2MzBjN2VjNTA2MDZlOWRjZGFlZGViYjgzNDk4NmVkYTJlNzU5NzQxYiAtLT5cblxuIyMjIEJ1Z3NcblxuXG4tLS1cbjxicj5cbjxicj5cblxuIl1d -->
<!-- component-type:generic -->

<!-- odm:generated-baseline:eyJbXCJjcmVhdGVEaXJcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiJlYjZhMzllOWRhYWUzMTNhYWEzOWU2NTFkMTEzYzhlNzg2YzJkNDQxMjBhNmI0ZWY3N2VjZjRjNzM2NTljOTE3Iiwic2VsZWN0ZWQiOiJlYjZhMzllOWRhYWUzMTNhYWEzOWU2NTFkMTEzYzhlNzg2YzJkNDQxMjBhNmI0ZWY3N2VjZjRjNzM2NTljOTE3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY3JlYXRlRGlyXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImQ4NzE3YTE4M2ZhZWIyZTRiMWI4NjdkMThiNWEwZWNkMDA2ZTJhYTQ3ZDJiNGJkY2QxN2NlN2E1Mzg5ZmQ2ZjkiLCJzZWxlY3RlZCI6ImQ4NzE3YTE4M2ZhZWIyZTRiMWI4NjdkMThiNWEwZWNkMDA2ZTJhYTQ3ZDJiNGJkY2QxN2NlN2E1Mzg5ZmQ2ZjkiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjcmVhdGVEaXJcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjcmVhdGVEaXJcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNyZWF0ZURpclwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNyZWF0ZURpclwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI4ZWViMmJiMzViY2YxNmQxNzRhMWFmZjI3MTZlZjY2YmEwNWE3MmY3NTU5NzNjYzJmN2E0NzhiMGExNzlhZTRlIiwic2VsZWN0ZWQiOiI4ZWViMmJiMzViY2YxNmQxNzRhMWFmZjI3MTZlZjY2YmEwNWE3MmY3NTU5NzNjYzJmN2E0NzhiMGExNzlhZTRlIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY3JlYXRlRGlyXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY3JlYXRlRGlyXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjRhMTMxYTU4ZTBhODI0Njc5NDBkYWNiMGQ1YTE4MTNlMTBhOTUxN2E5ZDk2ZDMwMWYxZTJjMTkwZTNkZTIxZTEiLCJzZWxlY3RlZCI6IjRhMTMxYTU4ZTBhODI0Njc5NDBkYWNiMGQ1YTE4MTNlMTBhOTUxN2E5ZDk2ZDMwMWYxZTJjMTkwZTNkZTIxZTEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjcmVhdGVEaXJcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjcmVhdGVEaXJcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiOTRlZWMwYzA2ZDY3YjgxZDZiMGQ2MjE1OTJlNDY4NTgyNzM3ZjA1N2JkNTU4OWZhOWVkNmMwNjcwNmYwOGIzYSIsInNlbGVjdGVkIjoiOTRlZWMwYzA2ZDY3YjgxZDZiMGQ2MjE1OTJlNDY4NTgyNzM3ZjA1N2JkNTU4OWZhOWVkNmMwNjcwNmYwOGIzYSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNyZWF0ZURpclwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNyZWF0ZURpclwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIzMWY2NmZhNTJjMWRlMzBkNDY3ZTU0ZWQ4M2EyYjEyN2RlZDAxYzViM2VjYTE4NDFmZTE4MDk5YTA5MGExOTIxIiwic2VsZWN0ZWQiOiIzMWY2NmZhNTJjMWRlMzBkNDY3ZTU0ZWQ4M2EyYjEyN2RlZDAxYzViM2VjYTE4NDFmZTE4MDk5YTA5MGExOTIxIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY3JlYXRlRGlyXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY3JlYXRlRGlyXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiI2NzM2MWEzOTFjZGJhY2ZlZjlkMTgwZmVkZWI3N2U0OWQxMjdkNmFhNzJiYTY0MWYxMDdhY2FlYjMzZGNiMjVjIiwic2VsZWN0ZWQiOiI2NzM2MWEzOTFjZGJhY2ZlZjlkMTgwZmVkZWI3N2U0OWQxMjdkNmFhNzJiYTY0MWYxMDdhY2FlYjMzZGNiMjVjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY3JlYXRlRGlyXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNyZWF0ZURpclwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjcmVhdGVEaXJcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNyZWF0ZURpclwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiZmE5YjhhMGE0YjZkODc2MGIzZmU4ODM3MjViYTk4ZjNiN2JhZjcxOTEyODI0ODdhNTcyNjExNjRmNDFkMTNiMyIsInNlbGVjdGVkIjoiZmE5YjhhMGE0YjZkODc2MGIzZmU4ODM3MjViYTk4ZjNiN2JhZjcxOTEyODI0ODdhNTcyNjExNjRmNDFkMTNiMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNyZWF0ZURpclwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJzZWxlY3RlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWFkRGlyXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiNWJiOTE5NmViNjQ1OThhMmY4Y2M2MmYwZDVlYmYzM2U5Y2QxYjhlODRiNmNjMDAyNDRlZjg5ZDc5MGZjNjI5NiIsInNlbGVjdGVkIjoiNWJiOTE5NmViNjQ1OThhMmY4Y2M2MmYwZDVlYmYzM2U5Y2QxYjhlODRiNmNjMDAyNDRlZjg5ZDc5MGZjNjI5NiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlYWREaXJcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZWRkYjdhYTkxNzJjZTg4MGM2YjEyYWUyNzE4YzNiYWQ2NGIyNWQ3MzU5YWJjYzg4NzRjOTUwNmMzNDViMzUxYyIsInNlbGVjdGVkIjoiZWRkYjdhYTkxNzJjZTg4MGM2YjEyYWUyNzE4YzNiYWQ2NGIyNWQ3MzU5YWJjYzg4NzRjOTUwNmMzNDViMzUxYyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlYWREaXJcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWFkRGlyXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWFkRGlyXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVhZERpclwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI4MzE0ZDRmYjVmNDQ0ZDk1OWUxOGVmMTAwNmJiMDA0NjVjZGE4ZTgyYmRjYzExNjg4ZWU3M2M2YjFlZDFhN2Y1Iiwic2VsZWN0ZWQiOiI4MzE0ZDRmYjVmNDQ0ZDk1OWUxOGVmMTAwNmJiMDA0NjVjZGE4ZTgyYmRjYzExNjg4ZWU3M2M2YjFlZDFhN2Y1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVhZERpclwiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlYWREaXJcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiYzc1MTRlOTFjM2Y4N2FhNzhiODY4ZDJmNTNkYjVmOTFiMDY5NDE4MDAwYTczNTc1YzQ1OTQ5NGU1NTNmNjM3ZSIsInNlbGVjdGVkIjoiYzc1MTRlOTFjM2Y4N2FhNzhiODY4ZDJmNTNkYjVmOTFiMDY5NDE4MDAwYTczNTc1YzQ1OTQ5NGU1NTNmNjM3ZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlYWREaXJcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWFkRGlyXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6IjUwNDBhOTA1ZGVkODA4ZTFiYmU1NmQ5Yzc3OWQ5OWY4ZThkOWY2NGQ3OGE5MzY0MjQyYzY0M2I0NGI4MGUzNTciLCJzZWxlY3RlZCI6IjUwNDBhOTA1ZGVkODA4ZTFiYmU1NmQ5Yzc3OWQ5OWY4ZThkOWY2NGQ3OGE5MzY0MjQyYzY0M2I0NGI4MGUzNTciLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWFkRGlyXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVhZERpclwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJlY2IwMGFiMzZmZGE1NDhjNTI1MTA0ZDlmZjM2Yjk5Y2IzNGM4MDE2MzM1YzM3YTI2MTMwNDk0ZWM0NmYxYTlkIiwic2VsZWN0ZWQiOiJlY2IwMGFiMzZmZGE1NDhjNTI1MTA0ZDlmZjM2Yjk5Y2IzNGM4MDE2MzM1YzM3YTI2MTMwNDk0ZWM0NmYxYTlkIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVhZERpclwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlYWREaXJcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjJmMWFjNDgwNzNkZWY4MmI2ZjIyYzk5Y2FhZjZmNWU5ZGEwZTEzMjBhYmRiNjYzNThlZDRlNjU4MTJhOGIyOWYiLCJzZWxlY3RlZCI6IjJmMWFjNDgwNzNkZWY4MmI2ZjIyYzk5Y2FhZjZmNWU5ZGEwZTEzMjBhYmRiNjYzNThlZDRlNjU4MTJhOGIyOWYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWFkRGlyXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlYWREaXJcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVhZERpclwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVhZERpclwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYzQ3Mjc1ZDk1NDAwMDc0ZTRkZTdkZWJkMjlkNmVjYWRhM2ZlZDQ5ZjMxMGU5Mzk4MjY1YzQ3NGY1ZDE3NmJkNCIsInNlbGVjdGVkIjoiYzQ3Mjc1ZDk1NDAwMDc0ZTRkZTdkZWJkMjlkNmVjYWRhM2ZlZDQ5ZjMxMGU5Mzk4MjY1YzQ3NGY1ZDE3NmJkNCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlYWREaXJcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4Iiwic2VsZWN0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4IiwiY29uZmlybWVkIjp0cnVlfSwiW1widXBkYXRlRmlsZVwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6ImI0YzZjYzM4YWJhZjAyZDFhZGI0OTkxZjFjNmE2ZWExZTIwZWNhODQ5NDQ5M2M3MGEzODgwMmQ5MTYzYWY1ZDYiLCJzZWxlY3RlZCI6ImI0YzZjYzM4YWJhZjAyZDFhZGI0OTkxZjFjNmE2ZWExZTIwZWNhODQ5NDQ5M2M3MGEzODgwMmQ5MTYzYWY1ZDYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ1cGRhdGVGaWxlXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6Ijc2YTdlMDFjOTFmOWZjNmI4N2JhNDExOThhZjQ5NzVmN2ZjNTZmZDYxYWY2MjFhOWUxNTkyMThiODI3YjZlM2MiLCJzZWxlY3RlZCI6Ijc2YTdlMDFjOTFmOWZjNmI4N2JhNDExOThhZjQ5NzVmN2ZjNTZmZDYxYWY2MjFhOWUxNTkyMThiODI3YjZlM2MiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ1cGRhdGVGaWxlXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1widXBkYXRlRmlsZVwiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1widXBkYXRlRmlsZVwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInVwZGF0ZUZpbGVcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDc5MDQ3MTFkZmMyYzYxOTVmZDFmNmI4YjI3MmI1ZGNjYTc2NzMxODVlYjRkNTBkMWI4OGI5OTNlNzliZTMwYiIsInNlbGVjdGVkIjoiMDc5MDQ3MTFkZmMyYzYxOTVmZDFmNmI4YjI3MmI1ZGNjYTc2NzMxODVlYjRkNTBkMWI4OGI5OTNlNzliZTMwYiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInVwZGF0ZUZpbGVcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ1cGRhdGVGaWxlXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjRhMTMxYTU4ZTBhODI0Njc5NDBkYWNiMGQ1YTE4MTNlMTBhOTUxN2E5ZDk2ZDMwMWYxZTJjMTkwZTNkZTIxZTEiLCJzZWxlY3RlZCI6IjRhMTMxYTU4ZTBhODI0Njc5NDBkYWNiMGQ1YTE4MTNlMTBhOTUxN2E5ZDk2ZDMwMWYxZTJjMTkwZTNkZTIxZTEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ1cGRhdGVGaWxlXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1widXBkYXRlRmlsZVwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI2ZTVlNjIzM2IwNmQ4ZDQ5NGIzYmVkMTIzMzgxMWE1NDgyZDdmZmM1YjQ1YzlkM2E2Mjc4ZDkyOGM2YzRhMjg2Iiwic2VsZWN0ZWQiOiI2ZTVlNjIzM2IwNmQ4ZDQ5NGIzYmVkMTIzMzgxMWE1NDgyZDdmZmM1YjQ1YzlkM2E2Mjc4ZDkyOGM2YzRhMjg2IiwiY29uZmlybWVkIjp0cnVlfSwiW1widXBkYXRlRmlsZVwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInVwZGF0ZUZpbGVcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiZmZhNjBiNGEzNjQzMjUyYTExMTg2Yjc2MGM2YTBhMTlhNjBhOGQ3Nzk0OWRjN2MzNmU3Y2RmY2Q3MjZhYjI5NSIsInNlbGVjdGVkIjoiZmZhNjBiNGEzNjQzMjUyYTExMTg2Yjc2MGM2YTBhMTlhNjBhOGQ3Nzk0OWRjN2MzNmU3Y2RmY2Q3MjZhYjI5NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInVwZGF0ZUZpbGVcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ1cGRhdGVGaWxlXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJhZDQzMDdiMzcyZjU1OGJmMGY3YzhhMDY0NzhlYTI5ODVmZGI4NDZjNzcyNzA0ODYwNzUyODQ1NDY4MTE3NWU3Iiwic2VsZWN0ZWQiOiJhZDQzMDdiMzcyZjU1OGJmMGY3YzhhMDY0NzhlYTI5ODVmZGI4NDZjNzcyNzA0ODYwNzUyODQ1NDY4MTE3NWU3IiwiY29uZmlybWVkIjp0cnVlfSwiW1widXBkYXRlRmlsZVwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ1cGRhdGVGaWxlXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInVwZGF0ZUZpbGVcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInVwZGF0ZUZpbGVcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjdkNWM3ZWYxNmQwMTExMDY5MTcyNWJlZDM5ZDg4N2E0NjFlODIzYmFlMGQzZWZjMmQ2YmQ2ZDk0ZDY1NTUwODQiLCJzZWxlY3RlZCI6IjdkNWM3ZWYxNmQwMTExMDY5MTcyNWJlZDM5ZDg4N2E0NjFlODIzYmFlMGQzZWZjMmQ2YmQ2ZDk0ZDY1NTUwODQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ1cGRhdGVGaWxlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsInNlbGVjdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNyZWF0ZU1ERmlsZVwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjJiZGFiMzcyNjc2ZTgzYTY1MGU1MzM4MzU3MmVmMjljMWM3MjQ2YTYwYTY4MWFmZDc2OGMyYWRiMDUxZWNjMGQiLCJzZWxlY3RlZCI6IjJiZGFiMzcyNjc2ZTgzYTY1MGU1MzM4MzU3MmVmMjljMWM3MjQ2YTYwYTY4MWFmZDc2OGMyYWRiMDUxZWNjMGQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjcmVhdGVNREZpbGVcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTczZWI3NjllOGE3YzQ0YTY3OTAxMDlmZjdjM2VkNWQxNTQ0ZjcxYjEwOGM3OGVlMjg0NmRjYThlNGQ0YThjYiIsInNlbGVjdGVkIjoiZTczZWI3NjllOGE3YzQ0YTY3OTAxMDlmZjdjM2VkNWQxNTQ0ZjcxYjEwOGM3OGVlMjg0NmRjYThlNGQ0YThjYiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNyZWF0ZU1ERmlsZVwiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNyZWF0ZU1ERmlsZVwiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY3JlYXRlTURGaWxlXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY3JlYXRlTURGaWxlXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6ImE3ZWMzZTI3NTEzMjA4MDI1NTI0YmRmODhhN2I0NDQ3NzZlN2Q2MTg0ZWM4YTQ2OTI1NWQ3ZDVmZTU0ODU4NGIiLCJzZWxlY3RlZCI6ImE3ZWMzZTI3NTEzMjA4MDI1NTI0YmRmODhhN2I0NDQ3NzZlN2Q2MTg0ZWM4YTQ2OTI1NWQ3ZDVmZTU0ODU4NGIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjcmVhdGVNREZpbGVcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjcmVhdGVNREZpbGVcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMjNiMjIzZjVlYjgzMzQwYzY1Zjk2NjQ5MzdmM2EyNTdjNDZlYzdiZjQwNDRhOGIxOGVlYWFiODEzMWFiNDNkYSIsInNlbGVjdGVkIjoiMjNiMjIzZjVlYjgzMzQwYzY1Zjk2NjQ5MzdmM2EyNTdjNDZlYzdiZjQwNDRhOGIxOGVlYWFiODEzMWFiNDNkYSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNyZWF0ZU1ERmlsZVwiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNyZWF0ZU1ERmlsZVwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiJlYzVkNDhlOTYyMDJlNWM0N2FiODdlYTBhY2IzNjg4NTgxMDdlMmIyM2VmMGQzZGMyNWJlZTY2ZTBjMmY5ZWU2Iiwic2VsZWN0ZWQiOiJlYzVkNDhlOTYyMDJlNWM0N2FiODdlYTBhY2IzNjg4NTgxMDdlMmIyM2VmMGQzZGMyNWJlZTY2ZTBjMmY5ZWU2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY3JlYXRlTURGaWxlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY3JlYXRlTURGaWxlXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjgyMjE3M2Y4YzdlYjQ3M2M1M2M1MGMyZDYwOWNhOTlmZWVjYTMyY2YyN2Y5YTQwZjE0ZTk3MjNjOTUxMDNjMWYiLCJzZWxlY3RlZCI6IjgyMjE3M2Y4YzdlYjQ3M2M1M2M1MGMyZDYwOWNhOTlmZWVjYTMyY2YyN2Y5YTQwZjE0ZTk3MjNjOTUxMDNjMWYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjcmVhdGVNREZpbGVcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjcmVhdGVNREZpbGVcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjE5YzRlZTQ5OTgxMWI0YzU0NjE3NDA0MGZlNzViZGEwZTE2ZmQyODE1ZTVjMjcyNTY3NjgzZjlmYzZjNTgwOTEiLCJzZWxlY3RlZCI6IjE5YzRlZTQ5OTgxMWI0YzU0NjE3NDA0MGZlNzViZGEwZTE2ZmQyODE1ZTVjMjcyNTY3NjgzZjlmYzZjNTgwOTEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjcmVhdGVNREZpbGVcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY3JlYXRlTURGaWxlXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNyZWF0ZU1ERmlsZVwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY3JlYXRlTURGaWxlXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJmMWMwM2FlZmI5YTEyMzE4NzlkYjg4NGMwZGFiMWU3NmY3ZDMyZDcxMWNmN2IwYThlNjQyNjcwZDlhMjg3MTNhIiwic2VsZWN0ZWQiOiJmMWMwM2FlZmI5YTEyMzE4NzlkYjg4NGMwZGFiMWU3NmY3ZDMyZDcxMWNmN2IwYThlNjQyNjcwZDlhMjg3MTNhIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY3JlYXRlTURGaWxlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsInNlbGVjdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbW92ZVwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6ImM5MWYxMWQ3MzY4NTMxNTAzNzgwNTU5M2IxODRiZmY2NTQ1ZmZkNGQ4MDk3YmI4MWU4ODZjODVmNGY1ZmVjNGIiLCJzZWxlY3RlZCI6ImM5MWYxMWQ3MzY4NTMxNTAzNzgwNTU5M2IxODRiZmY2NTQ1ZmZkNGQ4MDk3YmI4MWU4ODZjODVmNGY1ZmVjNGIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW1vdmVcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiMWUwMjI5OGY1MDVhNjZhODk3MjFlMzlkMWNiZDYyNTU5MTQ1MWI1M2QxMDMzMjU3ZTczNjg0ZTI4OWVhZjljYSIsInNlbGVjdGVkIjoiMWUwMjI5OGY1MDVhNjZhODk3MjFlMzlkMWNiZDYyNTU5MTQ1MWI1M2QxMDMzMjU3ZTczNjg0ZTI4OWVhZjljYSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbW92ZVwiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbW92ZVwiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVtb3ZlXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVtb3ZlXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6ImMxNGU3ZDAyNDhkZTc0MTlhZGE5M2ZjZGNiMDg0MmVlMGE5N2M1ZWNhNjg1MmM0MDUxYTViYWRkMzk4MzBkMzgiLCJzZWxlY3RlZCI6ImMxNGU3ZDAyNDhkZTc0MTlhZGE5M2ZjZGNiMDg0MmVlMGE5N2M1ZWNhNjg1MmM0MDUxYTViYWRkMzk4MzBkMzgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW1vdmVcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW1vdmVcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiOTJhOWE4ZjBhMzU5NGUwYzQzM2ExMzRkMmUyNGNlMGE4ODNkZjkxODdmYTlkMTQ5ZmI4ZDRmM2ZhNDY3OTA0ZSIsInNlbGVjdGVkIjoiOTJhOWE4ZjBhMzU5NGUwYzQzM2ExMzRkMmUyNGNlMGE4ODNkZjkxODdmYTlkMTQ5ZmI4ZDRmM2ZhNDY3OTA0ZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbW92ZVwiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbW92ZVwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3YWJlZjM1YmJmMjRiN2JkZGRlNzhlNGNjOWM1MWY2MTlhOGQzNDljNzVhYWE0OGE0ZjY0NTVkNzdiYjAzNWUwIiwic2VsZWN0ZWQiOiI3YWJlZjM1YmJmMjRiN2JkZGRlNzhlNGNjOWM1MWY2MTlhOGQzNDljNzVhYWE0OGE0ZjY0NTVkNzdiYjAzNWUwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVtb3ZlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVtb3ZlXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6ImYyNzhmMzdlZmY3ZjM4YThmMGJkNzBlMmZiNjlmN2RhM2YyY2UxYmE3OGFiOGUxMGRmMmU5ZWM1MTZmNDk2MzMiLCJzZWxlY3RlZCI6ImYyNzhmMzdlZmY3ZjM4YThmMGJkNzBlMmZiNjlmN2RhM2YyY2UxYmE3OGFiOGUxMGRmMmU5ZWM1MTZmNDk2MzMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW1vdmVcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW1vdmVcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjJlOGJkYjUwY2E4Y2U0ZWMzODRlMTE0YjdkNDE4NDJmMjRlYmVkMzFmZmVhMGNkNDk5M2I3YTYyNTA3MjYyYjAiLCJzZWxlY3RlZCI6IjJlOGJkYjUwY2E4Y2U0ZWMzODRlMTE0YjdkNDE4NDJmMjRlYmVkMzFmZmVhMGNkNDk5M2I3YTYyNTA3MjYyYjAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW1vdmVcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVtb3ZlXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbW92ZVwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVtb3ZlXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJmZjFmNjEyYjI2NTI1ODEzMmZmMzczNWQ4ODA1Y2ZhZTk5YzNlZDc3ZjIzMTU4MDc1YzcyNmEwMWIxNzc3ZTEzIiwic2VsZWN0ZWQiOiJmZjFmNjEyYjI2NTI1ODEzMmZmMzczNWQ4ODA1Y2ZhZTk5YzNlZDc3ZjIzMTU4MDc1YzcyNmEwMWIxNzc3ZTEzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVtb3ZlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsInNlbGVjdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbmFtZVwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjAzZjIyZDdhNGU1MDNkZDE3NjMyNWQyNTYzNWY0YmZkYzE5YTA4YjQ0Njk1ZjMzYTU0ZDNhMTY3YTMxZGQwN2YiLCJzZWxlY3RlZCI6IjAzZjIyZDdhNGU1MDNkZDE3NjMyNWQyNTYzNWY0YmZkYzE5YTA4YjQ0Njk1ZjMzYTU0ZDNhMTY3YTMxZGQwN2YiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW5hbWVcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiN2NiNzViNWU0M2UwOGJkNjA3NTAxMGE2YjlmNjVhYjk5MGZlZjJkYTUzNWY0NGJkYzVhZmYyNWVkMzMwNDAzYSIsInNlbGVjdGVkIjoiN2NiNzViNWU0M2UwOGJkNjA3NTAxMGE2YjlmNjVhYjk5MGZlZjJkYTUzNWY0NGJkYzVhZmYyNWVkMzMwNDAzYSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbmFtZVwiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbmFtZVwiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVuYW1lXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVuYW1lXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6ImQyMjU1MGFmNzg3NGI4NDcxNzBiZWZkOThhNThhN2M3NzJjYTdkYzA4NmNiYmY3YThjYjlkZDY2ZDU2YzRiZDYiLCJzZWxlY3RlZCI6ImQyMjU1MGFmNzg3NGI4NDcxNzBiZWZkOThhNThhN2M3NzJjYTdkYzA4NmNiYmY3YThjYjlkZDY2ZDU2YzRiZDYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW5hbWVcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW5hbWVcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiZDRhOTc0OTM0MGRlOTgzMzAyYjM2YmU0MDdmNDRhYWZlOTVjMWNkMGZmNDgzY2FiMjNkZWUyYjlhOGJmMjcxMyIsInNlbGVjdGVkIjoiZDRhOTc0OTM0MGRlOTgzMzAyYjM2YmU0MDdmNDRhYWZlOTVjMWNkMGZmNDgzY2FiMjNkZWUyYjlhOGJmMjcxMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbmFtZVwiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbmFtZVwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiIwYzY4NzU1NGM4MmUyMDVjODkyNzk3MGNjNzEyOWEyZGQ5MTZhYzYwZjE5NzM3MTIwYTQzZjJlMzI3MTUxZWI4Iiwic2VsZWN0ZWQiOiIwYzY4NzU1NGM4MmUyMDVjODkyNzk3MGNjNzEyOWEyZGQ5MTZhYzYwZjE5NzM3MTIwYTQzZjJlMzI3MTUxZWI4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVuYW1lXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVuYW1lXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjBjMDZkYWE2OWQyNTU1NjljNjEzMTc3Y2ViZDJiY2IxNTZlMWRhYTE5NWU4NzJkODViODIxMmVjYTUwNWU0OTEiLCJzZWxlY3RlZCI6IjBjMDZkYWE2OWQyNTU1NjljNjEzMTc3Y2ViZDJiY2IxNTZlMWRhYTE5NWU4NzJkODViODIxMmVjYTUwNWU0OTEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW5hbWVcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW5hbWVcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAyODkyZTRjM2I4NjdkNzI2ODQ4ODM3MmI2Zjk0MGI0NjcyMTkzMjQxYTBkN2Y2ZjEzZDIyZmVkMDFjMTgxOGEiLCJzZWxlY3RlZCI6IjAyODkyZTRjM2I4NjdkNzI2ODQ4ODM3MmI2Zjk0MGI0NjcyMTkzMjQxYTBkN2Y2ZjEzZDIyZmVkMDFjMTgxOGEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW5hbWVcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVuYW1lXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMzJhMzc5ZjQyNjZlYTkxMzM0MmMxZDlhMjg3YTdkMmYzNjFmNDQ2OTdhOGFiOTUzOGRhOTE5ODc3ZGMxODBmOSIsInNlbGVjdGVkIjoiMzJhMzc5ZjQyNjZlYTkxMzM0MmMxZDlhMjg3YTdkMmYzNjFmNDQ2OTdhOGFiOTUzOGRhOTE5ODc3ZGMxODBmOSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbmFtZVwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVuYW1lXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJmZjFmNjEyYjI2NTI1ODEzMmZmMzczNWQ4ODA1Y2ZhZTk5YzNlZDc3ZjIzMTU4MDc1YzcyNmEwMWIxNzc3ZTEzIiwic2VsZWN0ZWQiOiJmZjFmNjEyYjI2NTI1ODEzMmZmMzczNWQ4ODA1Y2ZhZTk5YzNlZDc3ZjIzMTU4MDc1YzcyNmEwMWIxNzc3ZTEzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVuYW1lXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsInNlbGVjdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlYWRTdGFibGVIYXNoXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiY2M4NmE3YzllNWI0MDE4ZmRkMDEzOTMyZGU2ZmJiOTg4NDBmYzQwMWU3ZTM2YzA5NWFmY2ZlNjk5MTQwNzAwMiIsInNlbGVjdGVkIjoiY2M4NmE3YzllNWI0MDE4ZmRkMDEzOTMyZGU2ZmJiOTg4NDBmYzQwMWU3ZTM2YzA5NWFmY2ZlNjk5MTQwNzAwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlYWRTdGFibGVIYXNoXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImU5MGVmZDNjOWJjOTgyNTRiMjdmOGJhZjgxZGFjZTc4YTNmMzAzNjRlOWU4NTkxNDBhODk1YzliYTgzZjg2MzYiLCJzZWxlY3RlZCI6ImU5MGVmZDNjOWJjOTgyNTRiMjdmOGJhZjgxZGFjZTc4YTNmMzAzNjRlOWU4NTkxNDBhODk1YzliYTgzZjg2MzYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWFkU3RhYmxlSGFzaFwiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlYWRTdGFibGVIYXNoXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWFkU3RhYmxlSGFzaFwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlYWRTdGFibGVIYXNoXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6IjNmMTg3M2FiZTY1ZjNhYjE3YjViM2MwNDcwYjJiMjJjODM3MGFjODY2YjYzYTI1OTIyYzA2NDYzNmRiNTY5NGQiLCJzZWxlY3RlZCI6IjNmMTg3M2FiZTY1ZjNhYjE3YjViM2MwNDcwYjJiMjJjODM3MGFjODY2YjYzYTI1OTIyYzA2NDYzNmRiNTY5NGQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWFkU3RhYmxlSGFzaFwiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlYWRTdGFibGVIYXNoXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjRhMTMxYTU4ZTBhODI0Njc5NDBkYWNiMGQ1YTE4MTNlMTBhOTUxN2E5ZDk2ZDMwMWYxZTJjMTkwZTNkZTIxZTEiLCJzZWxlY3RlZCI6IjRhMTMxYTU4ZTBhODI0Njc5NDBkYWNiMGQ1YTE4MTNlMTBhOTUxN2E5ZDk2ZDMwMWYxZTJjMTkwZTNkZTIxZTEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWFkU3RhYmxlSGFzaFwiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlYWRTdGFibGVIYXNoXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6IjI1YzI4ZGFkNDJiYzcxM2Y4MDdhNGZlMTcwYmM1NzVhZTdjMjU2MjMzNmYyYjE1NzA1NWIzMzE5NzUxZDk4MWIiLCJzZWxlY3RlZCI6IjI1YzI4ZGFkNDJiYzcxM2Y4MDdhNGZlMTcwYmM1NzVhZTdjMjU2MjMzNmYyYjE1NzA1NWIzMzE5NzUxZDk4MWIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWFkU3RhYmxlSGFzaFwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlYWRTdGFibGVIYXNoXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6ImU4MDBmZTJlYjBmNDljZGMxYzAxM2NiYzdkZDhmNWIxODM5MGRlNGQzM2I5ZmVhMDU5YmFlZDUyYTc2NjkxZjQiLCJzZWxlY3RlZCI6ImU4MDBmZTJlYjBmNDljZGMxYzAxM2NiYzdkZDhmNWIxODM5MGRlNGQzM2I5ZmVhMDU5YmFlZDUyYTc2NjkxZjQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWFkU3RhYmxlSGFzaFwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlYWRTdGFibGVIYXNoXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIyN2Y1YjQyMDNiYTc0NGZhZjJhMmI0NWZhODljN2ZlZDY4MTQ5OTFkY2Q1MmM3MGQxNjk4N2UzYWZkYzkzMWI4Iiwic2VsZWN0ZWQiOiIyN2Y1YjQyMDNiYTc0NGZhZjJhMmI0NWZhODljN2ZlZDY4MTQ5OTFkY2Q1MmM3MGQxNjk4N2UzYWZkYzkzMWI4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVhZFN0YWJsZUhhc2hcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVhZFN0YWJsZUhhc2hcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVhZFN0YWJsZUhhc2hcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlYWRTdGFibGVIYXNoXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI4ZmY5NWMxOTJiNGM4ZTcxZGVlYWZjMjU0YWUzZmVmYWI3ZjRmOWM2YTJmODBhN2U5MzA4ODExNzdkZTUyNjAwIiwic2VsZWN0ZWQiOiI4ZmY5NWMxOTJiNGM4ZTcxZGVlYWZjMjU0YWUzZmVmYWI3ZjRmOWM2YTJmODBhN2U5MzA4ODExNzdkZTUyNjAwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVhZFN0YWJsZUhhc2hcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4Iiwic2VsZWN0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVhZEZpbGVcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiIzNTJmZGYyMDJlNGMyNmRkYzRjMzM2ZTNjN2Q1ODlkNzVkNzEwOWNmNWI1MzBmZDBhNjMxYTBiZTg3MTZlYTAwIiwic2VsZWN0ZWQiOiIzNTJmZGYyMDJlNGMyNmRkYzRjMzM2ZTNjN2Q1ODlkNzVkNzEwOWNmNWI1MzBmZDBhNjMxYTBiZTg3MTZlYTAwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVhZEZpbGVcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiYzA3MmMwYjU0ZDIxNGVlNzM5ZjhmMjBjYTE2NzYzZmUzM2M0OWVmZWQ2M2JjMDQ2YTdkYzUzYjFkNjZmN2Q2ZCIsInNlbGVjdGVkIjoiYzA3MmMwYjU0ZDIxNGVlNzM5ZjhmMjBjYTE2NzYzZmUzM2M0OWVmZWQ2M2JjMDQ2YTdkYzUzYjFkNjZmN2Q2ZCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlYWRGaWxlXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVhZEZpbGVcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlYWRGaWxlXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVhZEZpbGVcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiYjI2NDFmOWNhYmJlZjQ5OTkwOTBmY2NhNzMxNGQ1YjI0MDhjYTcyN2NiNmEwNjg0OTkzM2Y1NTA0MzY5Yzc4ZSIsInNlbGVjdGVkIjoiYjI2NDFmOWNhYmJlZjQ5OTkwOTBmY2NhNzMxNGQ1YjI0MDhjYTcyN2NiNmEwNjg0OTkzM2Y1NTA0MzY5Yzc4ZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlYWRGaWxlXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVhZEZpbGVcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiNGExMzFhNThlMGE4MjQ2Nzk0MGRhY2IwZDVhMTgxM2UxMGE5NTE3YTlkOTZkMzAxZjFlMmMxOTBlM2RlMjFlMSIsInNlbGVjdGVkIjoiNGExMzFhNThlMGE4MjQ2Nzk0MGRhY2IwZDVhMTgxM2UxMGE5NTE3YTlkOTZkMzAxZjFlMmMxOTBlM2RlMjFlMSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlYWRGaWxlXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVhZEZpbGVcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiZjQ2Zjc0MDQzYWM0NjExNDBlZjcyYzU5ZGMzOGI5ZWQyNTE1Nzg1MTUwNjBiMzcxYTdlM2FkZTdlZjJkYmM4MyIsInNlbGVjdGVkIjoiZjQ2Zjc0MDQzYWM0NjExNDBlZjcyYzU5ZGMzOGI5ZWQyNTE1Nzg1MTUwNjBiMzcxYTdlM2FkZTdlZjJkYmM4MyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlYWRGaWxlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVhZEZpbGVcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiNDhiODg1MTQzNTQ5YzQyNTNjMGViYzVmYzk0MTBlNDYzMTc3YzA2ODU3OTBlNWZjZTc3ODAzNDRlOTQ2OGI1MyIsInNlbGVjdGVkIjoiNDhiODg1MTQzNTQ5YzQyNTNjMGViYzVmYzk0MTBlNDYzMTc3YzA2ODU3OTBlNWZjZTc3ODAzNDRlOTQ2OGI1MyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlYWRGaWxlXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVhZEZpbGVcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6ImMyNzE2YTc5NGRiNWNiZDNmNzhhNmFlOWY0OTMxNzNiNGU3MDEwMzNlODBjZjA0Y2I4NGUxNGE1YzNmMDVlNjAiLCJzZWxlY3RlZCI6ImMyNzE2YTc5NGRiNWNiZDNmNzhhNmFlOWY0OTMxNzNiNGU3MDEwMzNlODBjZjA0Y2I4NGUxNGE1YzNmMDVlNjAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWFkRmlsZVwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWFkRmlsZVwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWFkRmlsZVwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVhZEZpbGVcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjA2NTExY2VhMjFmYzdkNTE1ODM0NjIwNDNmYmQ4ZjhhZGYzMGIwMDE5ZDNkOGJhN2FkNzc2MjA4ZjFmMzk3ODgiLCJzZWxlY3RlZCI6IjA2NTExY2VhMjFmYzdkNTE1ODM0NjIwNDNmYmQ4ZjhhZGYzMGIwMDE5ZDNkOGJhN2FkNzc2MjA4ZjFmMzk3ODgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWFkRmlsZVwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJzZWxlY3RlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJmc1N0YXRcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiIwNGY4YWUxNGMzNDk5OGEyZTk5ZWNjMmIyYTkzMTliMjc4YjdlNDgzNTIzZjg1NTY4ZDQ5ZDZmYjBkM2ZlOTBiIiwic2VsZWN0ZWQiOiIwNGY4YWUxNGMzNDk5OGEyZTk5ZWNjMmIyYTkzMTliMjc4YjdlNDgzNTIzZjg1NTY4ZDQ5ZDZmYjBkM2ZlOTBiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZnNTdGF0XCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjllZDRlZWExOWVlOTkwODNhZmY3ZTkwNzNkYTI1MjY5ZDVmMzZkNGU1ZGUxYjFlNTIxOWYyZTJmNmJmY2RhMTgiLCJzZWxlY3RlZCI6IjllZDRlZWExOWVlOTkwODNhZmY3ZTkwNzNkYTI1MjY5ZDVmMzZkNGU1ZGUxYjFlNTIxOWYyZTJmNmJmY2RhMTgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJmc1N0YXRcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJmc1N0YXRcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImZzU3RhdFwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImZzU3RhdFwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiIxZjI5NzQ0OTE0NTQ0OTYwN2U0MzcxM2NiZmM5MGYxZDJlYmY2YjcxNDJkMjAwMTk0NTBiMWFhZDlkMDBlNTk0Iiwic2VsZWN0ZWQiOiIxZjI5NzQ0OTE0NTQ0OTYwN2U0MzcxM2NiZmM5MGYxZDJlYmY2YjcxNDJkMjAwMTk0NTBiMWFhZDlkMDBlNTk0IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZnNTdGF0XCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZnNTdGF0XCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjViMDkxZjZmZjJkYjY2NTA0NDBmYjRiZTkyOTk3ZTI3MmVmOTJjMzVkNzJlZjY3MzRjMWE1Yjk0YzViMGJmZjgiLCJzZWxlY3RlZCI6IjViMDkxZjZmZjJkYjY2NTA0NDBmYjRiZTkyOTk3ZTI3MmVmOTJjMzVkNzJlZjY3MzRjMWE1Yjk0YzViMGJmZjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJmc1N0YXRcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJmc1N0YXRcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzU4MTRjZjRjNmEwN2YxYzc3YTk2NDlmZGQyYmQ4ZWZjMDBiM2NiODUyODQ1NTUzMmY4YzZlNmU1ZGI5YmJmMSIsInNlbGVjdGVkIjoiNzU4MTRjZjRjNmEwN2YxYzc3YTk2NDlmZGQyYmQ4ZWZjMDBiM2NiODUyODQ1NTUzMmY4YzZlNmU1ZGI5YmJmMSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImZzU3RhdFwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImZzU3RhdFwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiI4MDliYmEyZmYyNzUxZTAxY2NhMmJjNWY4M2JlNDFkNzllZjkzODU5OTZjMTU0ZDU0MGUwZWRjMDE1MDkyMmQyIiwic2VsZWN0ZWQiOiI4MDliYmEyZmYyNzUxZTAxY2NhMmJjNWY4M2JlNDFkNzllZjkzODU5OTZjMTU0ZDU0MGUwZWRjMDE1MDkyMmQyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZnNTdGF0XCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZnNTdGF0XCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiI2MDlmMjVjNGJiODk4YTBjMDA3MWI0MzRmZThiZTk5ZTU5ZmRmYWE3YzBkNDEyZWI4YjYwN2E2MjU5YmYzZDllIiwic2VsZWN0ZWQiOiI2MDlmMjVjNGJiODk4YTBjMDA3MWI0MzRmZThiZTk5ZTU5ZmRmYWE3YzBkNDEyZWI4YjYwN2E2MjU5YmYzZDllIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZnNTdGF0XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImZzU3RhdFwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJmc1N0YXRcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImZzU3RhdFwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYzQ3Mjc1ZDk1NDAwMDc0ZTRkZTdkZWJkMjlkNmVjYWRhM2ZlZDQ5ZjMxMGU5Mzk4MjY1YzQ3NGY1ZDE3NmJkNCIsInNlbGVjdGVkIjoiYzQ3Mjc1ZDk1NDAwMDc0ZTRkZTdkZWJkMjlkNmVjYWRhM2ZlZDQ5ZjMxMGU5Mzk4MjY1YzQ3NGY1ZDE3NmJkNCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImZzU3RhdFwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJzZWxlY3RlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ0cnlIYW5kbGVSZW5hbWVcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiI4NzVjMmIwOTk0Zjk3OGVkN2MyMjg3NzA3YTY5NmNiMTc2MjA4NTM4MmY3ZWY5MjYwOTc5MmQ3NTRkNmQ5ZTYwIiwic2VsZWN0ZWQiOiI4NzVjMmIwOTk0Zjk3OGVkN2MyMjg3NzA3YTY5NmNiMTc2MjA4NTM4MmY3ZWY5MjYwOTc5MmQ3NTRkNmQ5ZTYwIiwiY29uZmlybWVkIjp0cnVlfSwiW1widHJ5SGFuZGxlUmVuYW1lXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjA1ZGNiODA0NDIxMGQwOWVhMDFiZmJhY2NlZTIyNGY2ZDYxYTY3Y2VkZjc1MDY1MmY5OTdlYzU4MzFiOWU2OGUiLCJzZWxlY3RlZCI6IjA1ZGNiODA0NDIxMGQwOWVhMDFiZmJhY2NlZTIyNGY2ZDYxYTY3Y2VkZjc1MDY1MmY5OTdlYzU4MzFiOWU2OGUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ0cnlIYW5kbGVSZW5hbWVcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ0cnlIYW5kbGVSZW5hbWVcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInRyeUhhbmRsZVJlbmFtZVwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInRyeUhhbmRsZVJlbmFtZVwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiJlZjEzNGMwNmQyMWJkMGNmODVjZWM4NmIwYjQxZTE1MDBjZGEzMjA1MDZhNGU2ZmQyYTlmYmY4Zjc4Nzk3NTc2Iiwic2VsZWN0ZWQiOiJlZjEzNGMwNmQyMWJkMGNmODVjZWM4NmIwYjQxZTE1MDBjZGEzMjA1MDZhNGU2ZmQyYTlmYmY4Zjc4Nzk3NTc2IiwiY29uZmlybWVkIjp0cnVlfSwiW1widHJ5SGFuZGxlUmVuYW1lXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1widHJ5SGFuZGxlUmVuYW1lXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjkyYTlhOGYwYTM1OTRlMGM0MzNhMTM0ZDJlMjRjZTBhODgzZGY5MTg3ZmE5ZDE0OWZiOGQ0ZjNmYTQ2NzkwNGUiLCJzZWxlY3RlZCI6IjkyYTlhOGYwYTM1OTRlMGM0MzNhMTM0ZDJlMjRjZTBhODgzZGY5MTg3ZmE5ZDE0OWZiOGQ0ZjNmYTQ2NzkwNGUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ0cnlIYW5kbGVSZW5hbWVcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ0cnlIYW5kbGVSZW5hbWVcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNjM3YzdkYjA4ZTVkYjQ1MGFjNmFiZDIzN2M2NDBiOGViZDk2Nzc3YmNjNjk2MjQzY2JhMzU5ODA2ZmE3MzAzNyIsInNlbGVjdGVkIjoiNjM3YzdkYjA4ZTVkYjQ1MGFjNmFiZDIzN2M2NDBiOGViZDk2Nzc3YmNjNjk2MjQzY2JhMzU5ODA2ZmE3MzAzNyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInRyeUhhbmRsZVJlbmFtZVwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInRyeUhhbmRsZVJlbmFtZVwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiI0ODMzNzQ1MWViZDZjYjNlZTdlYWVhZDdlZmE2YmE1YjllZjE0MDhiZTVmMjBhMTQyZTMwYWM1ODA4YzFiYzJmIiwic2VsZWN0ZWQiOiI0ODMzNzQ1MWViZDZjYjNlZTdlYWVhZDdlZmE2YmE1YjllZjE0MDhiZTVmMjBhMTQyZTMwYWM1ODA4YzFiYzJmIiwiY29uZmlybWVkIjp0cnVlfSwiW1widHJ5SGFuZGxlUmVuYW1lXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1widHJ5SGFuZGxlUmVuYW1lXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJkYWE3NDgwOWQ0NGU5ZjQzMmM1ZTZkYjA3ZmEzYTJkNzM1MWEwYjU3ODQ3NTVhYmU1OTExNmEyMjY3YWRhZmY5Iiwic2VsZWN0ZWQiOiJkYWE3NDgwOWQ0NGU5ZjQzMmM1ZTZkYjA3ZmEzYTJkNzM1MWEwYjU3ODQ3NTVhYmU1OTExNmEyMjY3YWRhZmY5IiwiY29uZmlybWVkIjp0cnVlfSwiW1widHJ5SGFuZGxlUmVuYW1lXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInRyeUhhbmRsZVJlbmFtZVwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ0cnlIYW5kbGVSZW5hbWVcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInRyeUhhbmRsZVJlbmFtZVwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjM2YTBmOGU5ZWRkZjJlY2JmYjdiZWRlODYwMjU3NmFmNWViMzVkNmVjMDU5OTAwMTBhNDg2ZDVhMWU5YjdlZiIsInNlbGVjdGVkIjoiMjM2YTBmOGU5ZWRkZjJlY2JmYjdiZWRlODYwMjU3NmFmNWViMzVkNmVjMDU5OTAwMTBhNDg2ZDVhMWU5YjdlZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInRyeUhhbmRsZVJlbmFtZVwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJzZWxlY3RlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJoYW5kbGVGaWxlXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiZDJkYThkOWU2MzdkZmEyM2UwMDM5NDhjZjMzNTQ3MWJhNmZhNTllMDBkZjExZGQ0NjU1YzQzOGM3MzhmMDljNSIsInNlbGVjdGVkIjoiZDJkYThkOWU2MzdkZmEyM2UwMDM5NDhjZjMzNTQ3MWJhNmZhNTllMDBkZjExZGQ0NjU1YzQzOGM3MzhmMDljNSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImhhbmRsZUZpbGVcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiYjE2MTU4YWNhMjVjM2ZiMDA5MDEyZTZiOWE1ZmVhMjZiNWIzM2ZkNzczNWIwNGNlNzI3OTg2Y2U3OGZkYzBiNCIsInNlbGVjdGVkIjoiYjE2MTU4YWNhMjVjM2ZiMDA5MDEyZTZiOWE1ZmVhMjZiNWIzM2ZkNzczNWIwNGNlNzI3OTg2Y2U3OGZkYzBiNCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImhhbmRsZUZpbGVcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJoYW5kbGVGaWxlXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJoYW5kbGVGaWxlXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaGFuZGxlRmlsZVwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI4NmI1MmIxN2NjN2Y5MWY5MDFmNTcxMGE1ZGNkOTQwZWFlZTk1Mjc2MWM3OGE0YTQ5ZGQ2NjczMzNmMTFiNTU1Iiwic2VsZWN0ZWQiOiI4NmI1MmIxN2NjN2Y5MWY5MDFmNTcxMGE1ZGNkOTQwZWFlZTk1Mjc2MWM3OGE0YTQ5ZGQ2NjczMzNmMTFiNTU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaGFuZGxlRmlsZVwiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImhhbmRsZUZpbGVcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiNTNkNzg5YTA3MjlmMzRiODFiZDM2ZTA4ZjU3Y2EzMGY4NmJjNDYyMjc0MzM1YTkyMTI1M2VmZTNiMTJmZmUyNyIsInNlbGVjdGVkIjoiNTNkNzg5YTA3MjlmMzRiODFiZDM2ZTA4ZjU3Y2EzMGY4NmJjNDYyMjc0MzM1YTkyMTI1M2VmZTNiMTJmZmUyNyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImhhbmRsZUZpbGVcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJoYW5kbGVGaWxlXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6IjJhNGVmMjVjODI2MjIxZDI5ZmJlMWFmZjA2MGFjMDQyZjE3ZDY4Y2RlYTU1NzhjN2IwYjEwZGUyYmE5Mzk5YjYiLCJzZWxlY3RlZCI6IjJhNGVmMjVjODI2MjIxZDI5ZmJlMWFmZjA2MGFjMDQyZjE3ZDY4Y2RlYTU1NzhjN2IwYjEwZGUyYmE5Mzk5YjYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJoYW5kbGVGaWxlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaGFuZGxlRmlsZVwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJlYzA4Nzk3ZjU1ZWQwMTFmYzM0N2ViNDY5YTM2NTExNGVjNTI0MTBhNzhlMDI5M2FhOTc2N2ZhZDBmZDAwYTdhIiwic2VsZWN0ZWQiOiJlYzA4Nzk3ZjU1ZWQwMTFmYzM0N2ViNDY5YTM2NTExNGVjNTI0MTBhNzhlMDI5M2FhOTc2N2ZhZDBmZDAwYTdhIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaGFuZGxlRmlsZVwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImhhbmRsZUZpbGVcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjMxZmEwMzI5OTRhNWViZjNlNzRlMDU4ZThmYmQ1ODliMTViNmIzNWIyMmNlOTMwNGI2YjQ2NDM1MGU1ZTY4Y2IiLCJzZWxlY3RlZCI6IjMxZmEwMzI5OTRhNWViZjNlNzRlMDU4ZThmYmQ1ODliMTViNmIzNWIyMmNlOTMwNGI2YjQ2NDM1MGU1ZTY4Y2IiLCJjb25maXJtZWQiOnRydWV9LCJbXCJoYW5kbGVGaWxlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImhhbmRsZUZpbGVcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaGFuZGxlRmlsZVwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaGFuZGxlRmlsZVwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYjRkNDMzNDVkYTkwM2NiNjYzZDNlODc4OTU5ZTU2Y2M2ZjBkYmJjZWNkNmJjOTYxOTIwOGY5YzVlOTIxZjUzMiIsInNlbGVjdGVkIjoiYjRkNDMzNDVkYTkwM2NiNjYzZDNlODc4OTU5ZTU2Y2M2ZjBkYmJjZWNkNmJjOTYxOTIwOGY5YzVlOTIxZjUzMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImhhbmRsZUZpbGVcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4Iiwic2VsZWN0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVmcmVzaEZ1bmN0aW9uQnVnQ2FsbGVyc1wiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjYzZmY2MGQ0NDhmNWJkYjgzYzY0MzQ3ZTI1Mjg1MzM0NzAxZDMyNmZhNmI1Mjc5NThiNjNjZjAxOGJiMWY3OTQiLCJzZWxlY3RlZCI6IjYzZmY2MGQ0NDhmNWJkYjgzYzY0MzQ3ZTI1Mjg1MzM0NzAxZDMyNmZhNmI1Mjc5NThiNjNjZjAxOGJiMWY3OTQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWZyZXNoRnVuY3Rpb25CdWdDYWxsZXJzXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjY5YjUwOTQxMmJjOTkzY2EwN2VlNWI2MzBhMWZiZTE0NjFmM2Y2OWUxOGExYWFmYzc5NWRkNGE0YjE2ZTRmMWUiLCJzZWxlY3RlZCI6IjY5YjUwOTQxMmJjOTkzY2EwN2VlNWI2MzBhMWZiZTE0NjFmM2Y2OWUxOGExYWFmYzc5NWRkNGE0YjE2ZTRmMWUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWZyZXNoRnVuY3Rpb25CdWdDYWxsZXJzXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVmcmVzaEZ1bmN0aW9uQnVnQ2FsbGVyc1wiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVmcmVzaEZ1bmN0aW9uQnVnQ2FsbGVyc1wiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlZnJlc2hGdW5jdGlvbkJ1Z0NhbGxlcnNcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiZGFjYmI5MjExMTkyMjFmMTg2OTZhZTBkNTFmZDNlZDMyZWM4MGRhNDNiMDNhZTI2YzgwNThlY2EyYzQyZGFiOCIsInNlbGVjdGVkIjoiZGFjYmI5MjExMTkyMjFmMTg2OTZhZTBkNTFmZDNlZDMyZWM4MGRhNDNiMDNhZTI2YzgwNThlY2EyYzQyZGFiOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlZnJlc2hGdW5jdGlvbkJ1Z0NhbGxlcnNcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWZyZXNoRnVuY3Rpb25CdWdDYWxsZXJzXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjUzZDc4OWEwNzI5ZjM0YjgxYmQzNmUwOGY1N2NhMzBmODZiYzQ2MjI3NDMzNWE5MjEyNTNlZmUzYjEyZmZlMjciLCJzZWxlY3RlZCI6IjUzZDc4OWEwNzI5ZjM0YjgxYmQzNmUwOGY1N2NhMzBmODZiYzQ2MjI3NDMzNWE5MjEyNTNlZmUzYjEyZmZlMjciLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWZyZXNoRnVuY3Rpb25CdWdDYWxsZXJzXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVmcmVzaEZ1bmN0aW9uQnVnQ2FsbGVyc1wiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiIzMTBlNTRkZDlmNDQwZmFhN2JmZGU3MTc2MDllMGNhZjYyN2Q4ZDA2NjQ1M2UwYzJhMGNkYmU0NzEwZDMxMjc3Iiwic2VsZWN0ZWQiOiIzMTBlNTRkZDlmNDQwZmFhN2JmZGU3MTc2MDllMGNhZjYyN2Q4ZDA2NjQ1M2UwYzJhMGNkYmU0NzEwZDMxMjc3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVmcmVzaEZ1bmN0aW9uQnVnQ2FsbGVyc1wiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlZnJlc2hGdW5jdGlvbkJ1Z0NhbGxlcnNcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiNjMzNDkyNWVhZGY4NTE0ZWQ2MmNmNTg4MmQ5MzYzOWI3NGYyMzgyZTJkOGMxNjY1MDEzNjUwMmUyMjE4YzE2YiIsInNlbGVjdGVkIjoiNjMzNDkyNWVhZGY4NTE0ZWQ2MmNmNTg4MmQ5MzYzOWI3NGYyMzgyZTJkOGMxNjY1MDEzNjUwMmUyMjE4YzE2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlZnJlc2hGdW5jdGlvbkJ1Z0NhbGxlcnNcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWZyZXNoRnVuY3Rpb25CdWdDYWxsZXJzXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJmMTk3N2IxMmYxMTBlYTM0OWZhNzdjZTdmN2U0ZDBiYzcyMTc3MjI3MDU4YTI0M2Q3NzFlODVmNDIzYWFlNjZhIiwic2VsZWN0ZWQiOiJmMTk3N2IxMmYxMTBlYTM0OWZhNzdjZTdmN2U0ZDBiYzcyMTc3MjI3MDU4YTI0M2Q3NzFlODVmNDIzYWFlNjZhIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVmcmVzaEZ1bmN0aW9uQnVnQ2FsbGVyc1wiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWZyZXNoRnVuY3Rpb25CdWdDYWxsZXJzXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlZnJlc2hGdW5jdGlvbkJ1Z0NhbGxlcnNcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlZnJlc2hGdW5jdGlvbkJ1Z0NhbGxlcnNcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjI1MjY2ZTY0ZjI2Mzg4ZGQwYjc5Y2VhNjMwYzdlYzUwNjA2ZTlkY2RhZWRlYmI4MzQ5ODZlZGEyZTc1OTc0MWIiLCJzZWxlY3RlZCI6IjI1MjY2ZTY0ZjI2Mzg4ZGQwYjc5Y2VhNjMwYzdlYzUwNjA2ZTlkY2RhZWRlYmI4MzQ5ODZlZGEyZTc1OTc0MWIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWZyZXNoRnVuY3Rpb25CdWdDYWxsZXJzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNjY3NWYwOWQ0ODBiMDhkZDcyZmY5MmNlZTdlMGQyZmZiMzE4YTM4NzJmNzY5ZjQ1NTlmNTA5NTczMmYyNDBiOSIsInNlbGVjdGVkIjoiNjY3NWYwOWQ0ODBiMDhkZDcyZmY5MmNlZTdlMGQyZmZiMzE4YTM4NzJmNzY5ZjQ1NTlmNTA5NTczMmYyNDBiOSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlZnJlc2hGdW5jQnVnQ2FsbGVyc1wiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjMwOGYwODY1ZGU1MThkN2E0M2Q0ZDJlZjRiMjFiNWY1Y2VkNmMzM2QwYTNkZGFlZWM0OGViOTQ2YjgyODcxMWIiLCJzZWxlY3RlZCI6IjMwOGYwODY1ZGU1MThkN2E0M2Q0ZDJlZjRiMjFiNWY1Y2VkNmMzM2QwYTNkZGFlZWM0OGViOTQ2YjgyODcxMWIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWZyZXNoRnVuY0J1Z0NhbGxlcnNcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiNjliNTA5NDEyYmM5OTNjYTA3ZWU1YjYzMGExZmJlMTQ2MWYzZjY5ZTE4YTFhYWZjNzk1ZGQ0YTRiMTZlNGYxZSIsInNlbGVjdGVkIjoiNjliNTA5NDEyYmM5OTNjYTA3ZWU1YjYzMGExZmJlMTQ2MWYzZjY5ZTE4YTFhYWZjNzk1ZGQ0YTRiMTZlNGYxZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlZnJlc2hGdW5jQnVnQ2FsbGVyc1wiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlZnJlc2hGdW5jQnVnQ2FsbGVyc1wiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVmcmVzaEZ1bmNCdWdDYWxsZXJzXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVmcmVzaEZ1bmNCdWdDYWxsZXJzXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6ImRhY2JiOTIxMTE5MjIxZjE4Njk2YWUwZDUxZmQzZWQzMmVjODBkYTQzYjAzYWUyNmM4MDU4ZWNhMmM0MmRhYjgiLCJzZWxlY3RlZCI6ImRhY2JiOTIxMTE5MjIxZjE4Njk2YWUwZDUxZmQzZWQzMmVjODBkYTQzYjAzYWUyNmM4MDU4ZWNhMmM0MmRhYjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWZyZXNoRnVuY0J1Z0NhbGxlcnNcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWZyZXNoRnVuY0J1Z0NhbGxlcnNcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiNTNkNzg5YTA3MjlmMzRiODFiZDM2ZTA4ZjU3Y2EzMGY4NmJjNDYyMjc0MzM1YTkyMTI1M2VmZTNiMTJmZmUyNyIsInNlbGVjdGVkIjoiNTNkNzg5YTA3MjlmMzRiODFiZDM2ZTA4ZjU3Y2EzMGY4NmJjNDYyMjc0MzM1YTkyMTI1M2VmZTNiMTJmZmUyNyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlZnJlc2hGdW5jQnVnQ2FsbGVyc1wiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlZnJlc2hGdW5jQnVnQ2FsbGVyc1wiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiIzMTBlNTRkZDlmNDQwZmFhN2JmZGU3MTc2MDllMGNhZjYyN2Q4ZDA2NjQ1M2UwYzJhMGNkYmU0NzEwZDMxMjc3Iiwic2VsZWN0ZWQiOiIzMTBlNTRkZDlmNDQwZmFhN2JmZGU3MTc2MDllMGNhZjYyN2Q4ZDA2NjQ1M2UwYzJhMGNkYmU0NzEwZDMxMjc3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVmcmVzaEZ1bmNCdWdDYWxsZXJzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVmcmVzaEZ1bmNCdWdDYWxsZXJzXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjJhNDE2MzY4NzMxZmJhYjYzZjE4OWM0MTFmYzM4NmI3OTVlZGIyMzEyYTIwNTA2MTRmZTdmM2VmMmE1OGQ1NTkiLCJzZWxlY3RlZCI6IjJhNDE2MzY4NzMxZmJhYjYzZjE4OWM0MTFmYzM4NmI3OTVlZGIyMzEyYTIwNTA2MTRmZTdmM2VmMmE1OGQ1NTkiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWZyZXNoRnVuY0J1Z0NhbGxlcnNcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWZyZXNoRnVuY0J1Z0NhbGxlcnNcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6ImYxOTc3YjEyZjExMGVhMzQ5ZmE3N2NlN2Y3ZTRkMGJjNzIxNzcyMjcwNThhMjQzZDc3MWU4NWY0MjNhYWU2NmEiLCJzZWxlY3RlZCI6ImYxOTc3YjEyZjExMGVhMzQ5ZmE3N2NlN2Y3ZTRkMGJjNzIxNzcyMjcwNThhMjQzZDc3MWU4NWY0MjNhYWU2NmEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWZyZXNoRnVuY0J1Z0NhbGxlcnNcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVmcmVzaEZ1bmNCdWdDYWxsZXJzXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlZnJlc2hGdW5jQnVnQ2FsbGVyc1wiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVmcmVzaEZ1bmNCdWdDYWxsZXJzXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIyNTI2NmU2NGYyNjM4OGRkMGI3OWNlYTYzMGM3ZWM1MDYwNmU5ZGNkYWVkZWJiODM0OTg2ZWRhMmU3NTk3NDFiIiwic2VsZWN0ZWQiOiIyNTI2NmU2NGYyNjM4OGRkMGI3OWNlYTYzMGM3ZWM1MDYwNmU5ZGNkYWVkZWJiODM0OTg2ZWRhMmU3NTk3NDFiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVmcmVzaEZ1bmNCdWdDYWxsZXJzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNjY3NWYwOWQ0ODBiMDhkZDcyZmY5MmNlZTdlMGQyZmZiMzE4YTM4NzJmNzY5ZjQ1NTlmNTA5NTczMmYyNDBiOSIsInNlbGVjdGVkIjoiNjY3NWYwOWQ0ODBiMDhkZDcyZmY5MmNlZTdlMGQyZmZiMzE4YTM4NzJmNzY5ZjQ1NTlmNTA5NTczMmYyNDBiOSIsImNvbmZpcm1lZCI6dHJ1ZX19 -->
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
