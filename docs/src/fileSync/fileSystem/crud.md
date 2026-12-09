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
<!-- id:example -->
### Usage example

```ts
createDir(root, relDir);
```
<!-- /id:example -->


# readDir
---
<!-- id:functionDescription -->
Reads directory entries, treating a missing directory as empty.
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
<!-- id:example -->
### Usage example

```ts
readDir(target, options);
```
<!-- /id:example -->


# updateFile
---
<!-- id:functionDescription -->
Replaces an existing regular file using a staged write.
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
<!-- id:example -->
### Usage example

```ts
updateFile(root, relFile, extension, contents, beforeReplace);
```
<!-- /id:example -->


# createMDFile
---
<!-- id:functionDescription -->
Creates a Markdown file inside a managed root if it does not already exist.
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
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;string | undefined&gt;
<!-- /id:returns -->
<!-- id:example -->
### Usage example

```ts
createMDFile(root, relFile, contents);
```
<!-- /id:example -->


# remove
---
<!-- id:functionDescription -->
Removes a managed file or directory when it matches the expected type.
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
<!-- id:example -->
### Usage example

```ts
remove(root, relPath, kind);
```
<!-- /id:example -->


# rename
---
<!-- id:functionDescription -->
Renames a managed file or directory, replacing existing regular files.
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
<!-- id:example -->
### Usage example

```ts
rename(root, fromRelativePath, toRelativePath, kind);
```
<!-- /id:example -->


# readStableHash
---
<!-- id:functionDescription -->
Hashes a file after verifying that its metadata did not change during the read.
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
<!-- id:example -->
### Usage example

```ts
readStableHash(filePath);
```
<!-- /id:example -->


# readFile
---
<!-- id:functionDescription -->
Reads a file as text.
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
<td style="vertical-align: middle; text-align: center;"><code>BufferEncoding | (ObjectEncodingOptions & { flag?: OpenMode; })</code></td>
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
<!-- id:example -->
### Usage example

```ts
readFile(filePath, options);
```
<!-- /id:example -->


# fsStat
---
<!-- id:functionDescription -->
Reads file statistics, treating a missing path as unavailable.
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
<!-- id:example -->
### Usage example

```ts
fsStat(target);
```
<!-- /id:example -->


# tryHandleRename
---
<!-- id:functionDescription -->
Handles a detected source rename and remaps its documentation and indexes.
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
<!-- id:example -->
### Usage example

```ts
tryHandleRename(targetPath, stats, inodeId);
```
<!-- /id:example -->


# handleFile
---
<!-- id:functionDescription -->
Synchronizes a changed source file and its dependent documentation.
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
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;void&gt;
<!-- /id:returns -->
<!-- id:example -->
### Usage example

```ts
handleFile(targetPath, detectCopies);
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
