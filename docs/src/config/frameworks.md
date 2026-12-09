---
fileName: "[frameworks.ts](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/config/frameworks.ts)"
componentType: generic
Status: alpha
Platforms: Both
lastReviewed: 2026-12-08
reviewedBy: ""
Author:
  - deadman
whereUsed:
  - "[startupSync](src/commands/startupSync.md)"
  - "[config](src/config/config.md)"
  - "[dashboardSettings](src/views/dashboardSettings.md)"
  - "[documentationPanel](src/views/documentationPanel.md)"
  - "[srcWatcher](src/fileSync/fileWatchers/srcWatcher.md)"
  - "[crud](src/fileSync/markdown/crud.md)"
  - "[componentInference](src/fileSync/tsParsing/componentInference.md)"
---
# getFrameworkDefinitions
---
<!-- id:functionDescription -->
Validates custom framework definitions and combines them with built-in definitions.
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
<!-- id:propsTable.value -->
<tr>
<!-- id:propsTable.value.name -->
<td style="vertical-align: middle;"><code>value</code></td>
<!-- /id:propsTable.value.name -->
<!-- id:propsTable.value.type -->
<td style="vertical-align: middle; text-align: center;"><code>unknown</code></td>
<!-- /id:propsTable.value.type -->
<!-- id:propsTable.value.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.value.req -->
<!-- id:propsTable.value.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.value.default -->
<!-- id:propsTable.value.desciption -->
<td style="vertical-align: middle;">The configured framework definitions.</td>
<!-- /id:propsTable.value.desciption -->
</tr>
<!-- /id:propsTable.value -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Record&lt;string, FrameworkDefinition&gt;
<!-- /id:returns -->
<!-- id:example -->
### Usage example

```ts
getFrameworkDefinitions(value);
```
<!-- /id:example -->


# getRootFrameworks
---
<!-- id:functionDescription -->
Validates framework overrides for source roots.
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
<!-- id:propsTable.value -->
<tr>
<!-- id:propsTable.value.name -->
<td style="vertical-align: middle;"><code>value</code></td>
<!-- /id:propsTable.value.name -->
<!-- id:propsTable.value.type -->
<td style="vertical-align: middle; text-align: center;"><code>unknown</code></td>
<!-- /id:propsTable.value.type -->
<!-- id:propsTable.value.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.value.req -->
<!-- id:propsTable.value.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.value.default -->
<!-- id:propsTable.value.desciption -->
<td style="vertical-align: middle;">The configured root overrides.</td>
<!-- /id:propsTable.value.desciption -->
</tr>
<!-- /id:propsTable.value -->
<!-- id:propsTable.definitions -->
<tr>
<!-- id:propsTable.definitions.name -->
<td style="vertical-align: middle;"><code>definitions</code></td>
<!-- /id:propsTable.definitions.name -->
<!-- id:propsTable.definitions.type -->
<td style="vertical-align: middle; text-align: center;"><code>Record<string, FrameworkDefinition></code></td>
<!-- /id:propsTable.definitions.type -->
<!-- id:propsTable.definitions.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.definitions.req -->
<!-- id:propsTable.definitions.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.definitions.default -->
<!-- id:propsTable.definitions.desciption -->
<td style="vertical-align: middle;">The available framework definitions.</td>
<!-- /id:propsTable.definitions.desciption -->
</tr>
<!-- /id:propsTable.definitions -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Record&lt;string, string&gt;
<!-- /id:returns -->
<!-- id:example -->
### Usage example

```ts
getRootFrameworks(value, definitions);
```
<!-- /id:example -->


# getFrameworkManifestPaths
---
<!-- id:functionDescription -->
Collects package manifest paths between each source root and the project root.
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
<!-- id:propsTable.projectRoot -->
<tr>
<!-- id:propsTable.projectRoot.name -->
<td style="vertical-align: middle;"><code>projectRoot</code></td>
<!-- /id:propsTable.projectRoot.name -->
<!-- id:propsTable.projectRoot.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.projectRoot.type -->
<!-- id:propsTable.projectRoot.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.projectRoot.req -->
<!-- id:propsTable.projectRoot.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.projectRoot.default -->
<!-- id:propsTable.projectRoot.desciption -->
<td style="vertical-align: middle;">The project root directory.</td>
<!-- /id:propsTable.projectRoot.desciption -->
</tr>
<!-- /id:propsTable.projectRoot -->
<!-- id:propsTable.sourceRoots -->
<tr>
<!-- id:propsTable.sourceRoots.name -->
<td style="vertical-align: middle;"><code>sourceRoots</code></td>
<!-- /id:propsTable.sourceRoots.name -->
<!-- id:propsTable.sourceRoots.type -->
<td style="vertical-align: middle; text-align: center;"><code>string[]</code></td>
<!-- /id:propsTable.sourceRoots.type -->
<!-- id:propsTable.sourceRoots.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.sourceRoots.req -->
<!-- id:propsTable.sourceRoots.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.sourceRoots.default -->
<!-- id:propsTable.sourceRoots.desciption -->
<td style="vertical-align: middle;">The configured source root paths.</td>
<!-- /id:propsTable.sourceRoots.desciption -->
</tr>
<!-- /id:propsTable.sourceRoots -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: string[]
<!-- /id:returns -->
<!-- id:example -->
### Usage example

```ts
getFrameworkManifestPaths(projectRoot, sourceRoots);
```
<!-- /id:example -->


# invalidateFrameworkManifest
---
<!-- id:functionDescription -->
Invalidates a cached package manifest after it changes.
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
<td style="vertical-align: middle;">The manifest path.</td>
<!-- /id:propsTable.filePath.desciption -->
</tr>
<!-- /id:propsTable.filePath -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: void
<!-- /id:returns -->
<!-- id:example -->
### Usage example

```ts
invalidateFrameworkManifest(filePath);
```
<!-- /id:example -->


# detectFileFrameworks
---
<!-- id:functionDescription -->
Detects frameworks for a source file from imports, overrides, and package dependencies.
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
<td style="vertical-align: middle;">The source file path.</td>
<!-- /id:propsTable.targetPath.desciption -->
</tr>
<!-- /id:propsTable.targetPath -->
<!-- id:propsTable.projectRoot -->
<tr>
<!-- id:propsTable.projectRoot.name -->
<td style="vertical-align: middle;"><code>projectRoot</code></td>
<!-- /id:propsTable.projectRoot.name -->
<!-- id:propsTable.projectRoot.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.projectRoot.type -->
<!-- id:propsTable.projectRoot.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.projectRoot.req -->
<!-- id:propsTable.projectRoot.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.projectRoot.default -->
<!-- id:propsTable.projectRoot.desciption -->
<td style="vertical-align: middle;">The project root directory.</td>
<!-- /id:propsTable.projectRoot.desciption -->
</tr>
<!-- /id:propsTable.projectRoot -->
<!-- id:propsTable.sourceRoots -->
<tr>
<!-- id:propsTable.sourceRoots.name -->
<td style="vertical-align: middle;"><code>sourceRoots</code></td>
<!-- /id:propsTable.sourceRoots.name -->
<!-- id:propsTable.sourceRoots.type -->
<td style="vertical-align: middle; text-align: center;"><code>string[]</code></td>
<!-- /id:propsTable.sourceRoots.type -->
<!-- id:propsTable.sourceRoots.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.sourceRoots.req -->
<!-- id:propsTable.sourceRoots.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.sourceRoots.default -->
<!-- id:propsTable.sourceRoots.desciption -->
<td style="vertical-align: middle;">The configured source roots.</td>
<!-- /id:propsTable.sourceRoots.desciption -->
</tr>
<!-- /id:propsTable.sourceRoots -->
<!-- id:propsTable.overrides -->
<tr>
<!-- id:propsTable.overrides.name -->
<td style="vertical-align: middle;"><code>overrides</code></td>
<!-- /id:propsTable.overrides.name -->
<!-- id:propsTable.overrides.type -->
<td style="vertical-align: middle; text-align: center;"><code>Record<string, string></code></td>
<!-- /id:propsTable.overrides.type -->
<!-- id:propsTable.overrides.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.overrides.req -->
<!-- id:propsTable.overrides.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.overrides.default -->
<!-- id:propsTable.overrides.desciption -->
<td style="vertical-align: middle;">Framework overrides keyed by source root.</td>
<!-- /id:propsTable.overrides.desciption -->
</tr>
<!-- /id:propsTable.overrides -->
<!-- id:propsTable.definitions -->
<tr>
<!-- id:propsTable.definitions.name -->
<td style="vertical-align: middle;"><code>definitions</code></td>
<!-- /id:propsTable.definitions.name -->
<!-- id:propsTable.definitions.type -->
<td style="vertical-align: middle; text-align: center;"><code>Record<string, FrameworkDefinition></code></td>
<!-- /id:propsTable.definitions.type -->
<!-- id:propsTable.definitions.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.definitions.req -->
<!-- id:propsTable.definitions.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.definitions.default -->
<!-- id:propsTable.definitions.desciption -->
<td style="vertical-align: middle;">The available framework definitions.</td>
<!-- /id:propsTable.definitions.desciption -->
</tr>
<!-- /id:propsTable.definitions -->
<!-- id:propsTable.templateFramework -->
<tr>
<!-- id:propsTable.templateFramework.name -->
<td style="vertical-align: middle;"><code>templateFramework</code></td>
<!-- /id:propsTable.templateFramework.name -->
<!-- id:propsTable.templateFramework.type -->
<td style="vertical-align: middle; text-align: center;"><code>string | undefined</code></td>
<!-- /id:propsTable.templateFramework.type -->
<!-- id:propsTable.templateFramework.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.templateFramework.req -->
<!-- id:propsTable.templateFramework.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.templateFramework.default -->
<!-- id:propsTable.templateFramework.desciption -->
<td style="vertical-align: middle;">An optional framework required by the active template.</td>
<!-- /id:propsTable.templateFramework.desciption -->
</tr>
<!-- /id:propsTable.templateFramework -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;string[]&gt;
<!-- /id:returns -->
<!-- id:example -->
### Usage example

```ts
detectFileFrameworks(targetPath, projectRoot, sourceRoots, overrides, definitions, templateFramework);
```
<!-- /id:example -->


# detectRootFrameworks
---
<!-- id:functionDescription -->
Detects frameworks for a source root from its override or package dependencies.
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
<td style="vertical-align: middle;">A source path used to select the root.</td>
<!-- /id:propsTable.targetPath.desciption -->
</tr>
<!-- /id:propsTable.targetPath -->
<!-- id:propsTable.projectRoot -->
<tr>
<!-- id:propsTable.projectRoot.name -->
<td style="vertical-align: middle;"><code>projectRoot</code></td>
<!-- /id:propsTable.projectRoot.name -->
<!-- id:propsTable.projectRoot.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.projectRoot.type -->
<!-- id:propsTable.projectRoot.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.projectRoot.req -->
<!-- id:propsTable.projectRoot.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.projectRoot.default -->
<!-- id:propsTable.projectRoot.desciption -->
<td style="vertical-align: middle;">The project root directory.</td>
<!-- /id:propsTable.projectRoot.desciption -->
</tr>
<!-- /id:propsTable.projectRoot -->
<!-- id:propsTable.sourceRoots -->
<tr>
<!-- id:propsTable.sourceRoots.name -->
<td style="vertical-align: middle;"><code>sourceRoots</code></td>
<!-- /id:propsTable.sourceRoots.name -->
<!-- id:propsTable.sourceRoots.type -->
<td style="vertical-align: middle; text-align: center;"><code>string[]</code></td>
<!-- /id:propsTable.sourceRoots.type -->
<!-- id:propsTable.sourceRoots.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.sourceRoots.req -->
<!-- id:propsTable.sourceRoots.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.sourceRoots.default -->
<!-- id:propsTable.sourceRoots.desciption -->
<td style="vertical-align: middle;">The configured source roots.</td>
<!-- /id:propsTable.sourceRoots.desciption -->
</tr>
<!-- /id:propsTable.sourceRoots -->
<!-- id:propsTable.overrides -->
<tr>
<!-- id:propsTable.overrides.name -->
<td style="vertical-align: middle;"><code>overrides</code></td>
<!-- /id:propsTable.overrides.name -->
<!-- id:propsTable.overrides.type -->
<td style="vertical-align: middle; text-align: center;"><code>Record<string, string></code></td>
<!-- /id:propsTable.overrides.type -->
<!-- id:propsTable.overrides.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.overrides.req -->
<!-- id:propsTable.overrides.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.overrides.default -->
<!-- id:propsTable.overrides.desciption -->
<td style="vertical-align: middle;">Framework overrides keyed by source root.</td>
<!-- /id:propsTable.overrides.desciption -->
</tr>
<!-- /id:propsTable.overrides -->
<!-- id:propsTable.definitions -->
<tr>
<!-- id:propsTable.definitions.name -->
<td style="vertical-align: middle;"><code>definitions</code></td>
<!-- /id:propsTable.definitions.name -->
<!-- id:propsTable.definitions.type -->
<td style="vertical-align: middle; text-align: center;"><code>Record<string, FrameworkDefinition></code></td>
<!-- /id:propsTable.definitions.type -->
<!-- id:propsTable.definitions.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.definitions.req -->
<!-- id:propsTable.definitions.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.definitions.default -->
<!-- id:propsTable.definitions.desciption -->
<td style="vertical-align: middle;">The available framework definitions.</td>
<!-- /id:propsTable.definitions.desciption -->
</tr>
<!-- /id:propsTable.definitions -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;string[]&gt;
<!-- /id:returns -->
<!-- id:example -->
### Usage example

```ts
detectRootFrameworks(targetPath, projectRoot, sourceRoots, overrides, definitions);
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
