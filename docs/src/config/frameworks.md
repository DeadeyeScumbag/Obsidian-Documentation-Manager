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
<!-- odm:description-hash:eccfae0405ab96d8db17c7b4d8553134806bdd99c86c367bd2c2e0818b8e011c -->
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
<!-- id:function-returnDetails -->
The combined definitions keyed by framework name.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:5fc41273d49fca81376c82360c56466bf4322965950f65605cd716a6896baece -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
// value: unknown (required) - The configured framework definitions.
const result = getFrameworkDefinitions(value);
// result: Record<string, FrameworkDefinition>
```
<!-- /id:example -->
<!-- odm:example-hash:b6227ca006b15ae78af60708b2bdb61f356c433afef754cc1c52715f0b623f56 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `Array.isArray`, `Object.entries`, `/^[A-Za-z0-9_-]+$/.test`, `[...fields.dependencies, ...fields.imports].every`, `Object.keys(fields).some`, `Object.keys`, `definitions.set`, `Object.fromEntries`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:164afeda62749e5ae4bd21d78cda1f23e36363c9d1743b2fbe70d4da3ae95086 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review. Observed throw messages: `Framework definitions must be an object.`.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:60c19c14266cb299e6f7073bf5c54444870f5d2216ccc53cbcabcca0eecbd150 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `./frameworkRegistry`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:c4abbe5f2b98420b0a5be0b164784af4a7ac810bc9ffe334572e73f00f16dac9 -->


---
<br>
<br>


# getRootFrameworks
---
<!-- id:functionDescription -->
Validates framework overrides for source roots.
<!-- /id:functionDescription -->
<!-- odm:description-hash:fd634cd33ecf0270fabb6ca26cb2eb9234a137cb975f446d96787122d1e5cd8c -->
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
<!-- id:function-returnDetails -->
The validated framework names keyed by source root.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:54120b46c3df218b03884106bdac742198798d3b0dbf48087f422e5c67dbf973 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
// value: unknown (required) - The configured root overrides.
// definitions: Record<string, FrameworkDefinition> (required) - The available framework definitions.
const result = getRootFrameworks(value, definitions);
// result: Record<string, string>
```
<!-- /id:example -->
<!-- odm:example-hash:3c99a9909a4db910249d361367937ab7e4fd9342e1fcf939e3e4530f829b7581 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `Array.isArray`, `Object.entries`, `root.trim`, `Object.hasOwn`, `overrides.push`, `Object.fromEntries`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:89eae0c5748ba625c9a497d1d929e2c994d7753a2091eeb2942b1d2398149a80 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review. Observed throw messages: `Source root frameworks must be an object.`.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:bab644aef72705d4dab4d48a970e1c4b6540ae00dde0319ef673853bdc8fe502 -->

### Environment

<!-- id:function-environment -->
Needs review.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->


---
<br>
<br>


# getFrameworkManifestPaths
---
<!-- id:functionDescription -->
Collects package manifest paths between each source root and the project root.
<!-- /id:functionDescription -->
<!-- odm:description-hash:808ec511667f837bed72f47ba04ff1e825fb6cd2eb7a8603239d83ea4e51a0c8 -->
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
<!-- id:function-returnDetails -->
The unique package manifest paths to monitor.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:11af3b28668cf22053f45295c90bdd635c280f3fc5a5b789c80e0e85ede14b83 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
// projectRoot: string (required) - The project root directory.
// sourceRoots: string[] (required) - The configured source root paths.
const result = getFrameworkManifestPaths(projectRoot, sourceRoots);
// result: string[]
```
<!-- /id:example -->
<!-- odm:example-hash:fe9f66084bd32d6c2495e8d0475ed7d7af82baa09ae9ac00dd0c4bd9b8d3fbad -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `path.resolve`, `isSourceEntryRoot`, `path.dirname`, `isInside`, `manifests.add`, `path.join`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:29dace56b628999b9b457e74369a4978eb6a8779b49212682347e131b4b8ce13 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `node:path`, `./sourceEntries`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:e9dd3b0b9b6e37bc61f105f6c4e313809df1f845f3882b44132c13146d1cabdb -->


---
<br>
<br>


# invalidateFrameworkManifest
---
<!-- id:functionDescription -->
Invalidates a cached package manifest after it changes.
<!-- /id:functionDescription -->
<!-- odm:description-hash:104012a601e2ca167b1a81fb8c0c381da04bda2a54d3bc90c9fa43aa251af471 -->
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
<td style="vertical-align: middle;">The manifest path.</td>
<!-- /id:propsTable.filePath.desciption -->
</tr>
<!-- /id:propsTable.filePath -->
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
// filePath: string (required) - The manifest path.
invalidateFrameworkManifest(filePath);
```
<!-- /id:example -->
<!-- odm:example-hash:4cbcfc71dfcce7ba77008fb4d40bf5d2faa912280654e1ecf5f174e9b3c75c98 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `manifestCache.delete`, `path.resolve`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:373191fd43e6183978e97c03a27c9c83fd33f8284de91ef0dc5993e4c349e2ab -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `node:path`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:fd3b9254f6b190dbb6ed8e9979a9a3f290df78aded74faf5fc4089792b5552b8 -->


---
<br>
<br>


# detectFileFrameworks
---
<!-- id:functionDescription -->
Detects frameworks for a source file from imports, overrides, and package dependencies.
<!-- /id:functionDescription -->
<!-- odm:description-hash:09772e587f486ecaf133bb2735f237a08626d30cc2b992b324f044c97737eb59 -->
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
<!-- id:function-returnDetails -->
The detected framework names.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:5f553ac2701513a9eec5a99e96b92a644f91911d6530a1465b829d964c700b20 -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
// targetPath: string (required) - The source file path.
// projectRoot: string (required) - The project root directory.
// sourceRoots: string[] (required) - The configured source roots.
// overrides: Record<string, string> (required) - Framework overrides keyed by source root.
// definitions: Record<string, FrameworkDefinition> (required) - The available framework definitions.
// templateFramework: string | undefined (optional) - An optional framework required by the active template.
const result = await detectFileFrameworks(targetPath, projectRoot, sourceRoots, overrides, definitions, templateFramework);
// result: string[]
```
<!-- /id:example -->
<!-- odm:example-hash:8e4523335587620a952ae4835f1efadbbe2b4b05fddcf577cee6b73ef0b5bb8e -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `getFrameworkRoot`, `getImports`, `fs.readFile`, `Object.entries(definitions)
    .filter(([, definition]) =>
      definition.imports.some((module) =>
        imports.some((item) => matchesModule(item, module)),
      ),
    )
    .map`, `Object.entries(definitions)
    .filter`, `Object.entries`, `Object.hasOwn`, `matches.includes`, `matches.push`, `getFrameworkOverride`, `getManifestDependencies`, `Object.entries(definitions)
    .filter(([, definition]) =>
      definition.dependencies.some((dependency) =>
        dependencies.has(dependency),
      ),
    )
    .map`, `detected.filter`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:8a6bb6556ea8c73a3008ca815138eade617df6528d5add306ac1c225af33149c -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `node:fs/promises`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:0969f076a776236d69f475682ecc14061eb1c08f96f9e074c2a5cc023dd0d63b -->


---
<br>
<br>


# detectRootFrameworks
---
<!-- id:functionDescription -->
Detects frameworks for a source root from its override or package dependencies.
<!-- /id:functionDescription -->
<!-- odm:description-hash:113d8bd875af424d16db7b92080f2f2b1e92275e4e8477db5e534e0cf1919dea -->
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
<!-- id:function-returnDetails -->
The matching framework names.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:2fc67f067f3de1a5003578636fb8206f453b0137d43d0a497c2404cad76aa40e -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
// targetPath: string (required) - A source path used to select the root.
// projectRoot: string (required) - The project root directory.
// sourceRoots: string[] (required) - The configured source roots.
// overrides: Record<string, string> (required) - Framework overrides keyed by source root.
// definitions: Record<string, FrameworkDefinition> (required) - The available framework definitions.
const result = await detectRootFrameworks(targetPath, projectRoot, sourceRoots, overrides, definitions);
// result: string[]
```
<!-- /id:example -->
<!-- odm:example-hash:10ed2c1b764f47c2f13372881587ddcc0927247e821f0dcd90b2e6f6c7c79641 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `getFrameworkRoot`, `getFrameworkOverride`, `getManifestDependencies`, `Object.entries(definitions)
    .filter(([, definition]) =>
      definition.dependencies.some((dependency) =>
        dependencies.has(dependency),
      ),
    )
    .map`, `Object.entries(definitions)
    .filter`, `Object.entries`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:15c5f3e46df6437bd78bd34a3359ddb6b2deb8872fe89ded73e5677d0489886e -->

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

<!-- odm:generated-baseline:eyJbXCJnZXRGcmFtZXdvcmtEZWZpbml0aW9uc1wiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6Ijk3MzhlY2NhZWQxNjMzZjMyZTgzODM1YzYyN2RmOGM5NTA2ZDM0NjA0OWVlMzU5Mjc1MjEzZGNjNTU5NDdmZWEiLCJzZWxlY3RlZCI6Ijk3MzhlY2NhZWQxNjMzZjMyZTgzODM1YzYyN2RmOGM5NTA2ZDM0NjA0OWVlMzU5Mjc1MjEzZGNjNTU5NDdmZWEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGcmFtZXdvcmtEZWZpbml0aW9uc1wiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlY2NmYWUwNDA1YWI5NmQ4ZGIxN2M3YjRkODU1MzEzNDgwNmJkZDk5Yzg2YzM2N2JkMmMyZTA4MThiOGUwMTFjIiwic2VsZWN0ZWQiOiJlY2NmYWUwNDA1YWI5NmQ4ZGIxN2M3YjRkODU1MzEzNDgwNmJkZDk5Yzg2YzM2N2JkMmMyZTA4MThiOGUwMTFjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnJhbWV3b3JrRGVmaW5pdGlvbnNcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGcmFtZXdvcmtEZWZpbml0aW9uc1wiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnJhbWV3b3JrRGVmaW5pdGlvbnNcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGcmFtZXdvcmtEZWZpbml0aW9uc1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiJiZDUyMmJjYjQ2MjI4ODg4YTYwY2FkOTQzYjg0OTQ1MmFkNGVlOTBhNjE0OTIwODg1NGRlY2ZkN2ZmYmUzYjljIiwic2VsZWN0ZWQiOiJiZDUyMmJjYjQ2MjI4ODg4YTYwY2FkOTQzYjg0OTQ1MmFkNGVlOTBhNjE0OTIwODg1NGRlY2ZkN2ZmYmUzYjljIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnJhbWV3b3JrRGVmaW5pdGlvbnNcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGcmFtZXdvcmtEZWZpbml0aW9uc1wiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiI1OGIxODU4ZTY0NWI1NWVlZThiMGMxZTQ4MzIxNDljNTQzNDRjZmMxZTQxN2UwMmMxNzQyMzgzYmEwZGI0OTZkIiwic2VsZWN0ZWQiOiI1OGIxODU4ZTY0NWI1NWVlZThiMGMxZTQ4MzIxNDljNTQzNDRjZmMxZTQxN2UwMmMxNzQyMzgzYmEwZGI0OTZkIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnJhbWV3b3JrRGVmaW5pdGlvbnNcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGcmFtZXdvcmtEZWZpbml0aW9uc1wiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI1ZmM0MTI3M2Q0OWZjYTgxMzc2YzgyMzYwYzU2NDY2YmY0MzIyOTY1OTUwZjY1NjA1Y2Q3MTZhNjg5NmJhZWNlIiwic2VsZWN0ZWQiOiI1ZmM0MTI3M2Q0OWZjYTgxMzc2YzgyMzYwYzU2NDY2YmY0MzIyOTY1OTUwZjY1NjA1Y2Q3MTZhNjg5NmJhZWNlIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnJhbWV3b3JrRGVmaW5pdGlvbnNcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGcmFtZXdvcmtEZWZpbml0aW9uc1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJiNjIyN2NhMDA2YjE1YWU3OGFmNjA3MDhiMmJkYjYxZjM1NmM0MzNhZmVmNzU0Y2MxYzUyNzE1ZjBiNjIzZjU2Iiwic2VsZWN0ZWQiOiJiNjIyN2NhMDA2YjE1YWU3OGFmNjA3MDhiMmJkYjYxZjM1NmM0MzNhZmVmNzU0Y2MxYzUyNzE1ZjBiNjIzZjU2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnJhbWV3b3JrRGVmaW5pdGlvbnNcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGcmFtZXdvcmtEZWZpbml0aW9uc1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMTY0YWZlZGE2Mjc0OWU1YWU0YmQyMWQ3OGNkYTFmMjNlMzYzNjNjOWQxNzQzYjJmYmU3MGQ0ZGEzYWU5NTA4NiIsInNlbGVjdGVkIjoiMTY0YWZlZGE2Mjc0OWU1YWU0YmQyMWQ3OGNkYTFmMjNlMzYzNjNjOWQxNzQzYjJmYmU3MGQ0ZGEzYWU5NTA4NiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZyYW1ld29ya0RlZmluaXRpb25zXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZyYW1ld29ya0RlZmluaXRpb25zXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiNjBjMTljMTQyNjZjYjI5OWU2ZjcwNzNiZjVjNTQ0NDQ4NzBmNWQyMjE2Y2NjNTNjYmNhYmNjYTBlZWNiZDE1MCIsInNlbGVjdGVkIjoiNjBjMTljMTQyNjZjYjI5OWU2ZjcwNzNiZjVjNTQ0NDQ4NzBmNWQyMjE2Y2NjNTNjYmNhYmNjYTBlZWNiZDE1MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZyYW1ld29ya0RlZmluaXRpb25zXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGcmFtZXdvcmtEZWZpbml0aW9uc1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYzRhYmJlNWYyYjk4NDIwYjBhNWJlMGIxNjQ3ODRhZjRhN2FjODEwYmM5ZmZlMzM0NTcyZTczZjAwZjE2ZGFjOSIsInNlbGVjdGVkIjoiYzRhYmJlNWYyYjk4NDIwYjBhNWJlMGIxNjQ3ODRhZjRhN2FjODEwYmM5ZmZlMzM0NTcyZTczZjAwZjE2ZGFjOSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZyYW1ld29ya0RlZmluaXRpb25zXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiY2MzMmQ5ODBiOTc1NmE2NWI3MzFhYjRjYTI0ZTk0YjM4Zjk5N2YzNGM0ODNiODlmZDFhOTFjOGVjYjA3ODMwMyIsInNlbGVjdGVkIjoiY2MzMmQ5ODBiOTc1NmE2NWI3MzFhYjRjYTI0ZTk0YjM4Zjk5N2YzNGM0ODNiODlmZDFhOTFjOGVjYjA3ODMwMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFJvb3RGcmFtZXdvcmtzXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiMmQ5ZGNkZjVlMGRiYjVlZGFkMDI3MmRkOGY5N2I2NTk2YmNjZTNmYzZkMmQ3ZGZmYjczNjRjNjNmNmQ2MjQ2NCIsInNlbGVjdGVkIjoiMmQ5ZGNkZjVlMGRiYjVlZGFkMDI3MmRkOGY5N2I2NTk2YmNjZTNmYzZkMmQ3ZGZmYjczNjRjNjNmNmQ2MjQ2NCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFJvb3RGcmFtZXdvcmtzXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImZkNjM0Y2QzM2VjZjAyNzBmYWJiNmNhMjZjYjJlYjkyMzRhMTM3Y2I5NzVmNDQ2ZDk2Nzg3MTIyZDFlNWNkOGMiLCJzZWxlY3RlZCI6ImZkNjM0Y2QzM2VjZjAyNzBmYWJiNmNhMjZjYjJlYjkyMzRhMTM3Y2I5NzVmNDQ2ZDk2Nzg3MTIyZDFlNWNkOGMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRSb290RnJhbWV3b3Jrc1wiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFJvb3RGcmFtZXdvcmtzXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRSb290RnJhbWV3b3Jrc1wiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFJvb3RGcmFtZXdvcmtzXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6ImU5MGZmZWY3ZmUyY2YxYWRjZTE2MGY1MDBiODA5MjBmM2UyMzYyMjY1NWNjMGU1YTQ2ODg0MWM0YjgzMDVmNzkiLCJzZWxlY3RlZCI6ImU5MGZmZWY3ZmUyY2YxYWRjZTE2MGY1MDBiODA5MjBmM2UyMzYyMjY1NWNjMGU1YTQ2ODg0MWM0YjgzMDVmNzkiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRSb290RnJhbWV3b3Jrc1wiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFJvb3RGcmFtZXdvcmtzXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjFmMmRjZDk3NWEzZjRhZjFjM2Q1NGVlY2FlYmFlYzA4MzEwNTY4YzlkN2E0MzI4YjUxYTA3OGFmM2ExYjQxZGYiLCJzZWxlY3RlZCI6IjFmMmRjZDk3NWEzZjRhZjFjM2Q1NGVlY2FlYmFlYzA4MzEwNTY4YzlkN2E0MzI4YjUxYTA3OGFmM2ExYjQxZGYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRSb290RnJhbWV3b3Jrc1wiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFJvb3RGcmFtZXdvcmtzXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6IjU0MTIwYjQ2YzNkZjIxOGIwMzg4NDEwNmJkYWM3NDIxOTg3OThkM2IwZGJmNDgwODdmNDIyZTVjNjdkYmY5NzMiLCJzZWxlY3RlZCI6IjU0MTIwYjQ2YzNkZjIxOGIwMzg4NDEwNmJkYWM3NDIxOTg3OThkM2IwZGJmNDgwODdmNDIyZTVjNjdkYmY5NzMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRSb290RnJhbWV3b3Jrc1wiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFJvb3RGcmFtZXdvcmtzXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjNjOTlhOTkwOWE0ZGI5MTAyNDlkMzYxMzY3OTM3YWI3ZTRmZDkzNDJlMWZjZjkzOWUzZTQ1MzBmODI5Yjc1ODEiLCJzZWxlY3RlZCI6IjNjOTlhOTkwOWE0ZGI5MTAyNDlkMzYxMzY3OTM3YWI3ZTRmZDkzNDJlMWZjZjkzOWUzZTQ1MzBmODI5Yjc1ODEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRSb290RnJhbWV3b3Jrc1wiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFJvb3RGcmFtZXdvcmtzXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiI4OWVhZTBjNTc0OGJhNjI1YzlhNDk3ZDFkOTI5ZTJjOTk0ZDc3NTNhMjA5MWVlYjI5NDJiMWQyMzk4MTQ5YTgwIiwic2VsZWN0ZWQiOiI4OWVhZTBjNTc0OGJhNjI1YzlhNDk3ZDFkOTI5ZTJjOTk0ZDc3NTNhMjA5MWVlYjI5NDJiMWQyMzk4MTQ5YTgwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0Um9vdEZyYW1ld29ya3NcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0Um9vdEZyYW1ld29ya3NcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJiYWI2NDRhZWY3MjcwNWQ0ZGFiNGQ0OGE5NzBlMWM0YjY1NDBhZTAwZGRlMDMxOWVmNjczODUzYmRjOGZlNTAyIiwic2VsZWN0ZWQiOiJiYWI2NDRhZWY3MjcwNWQ0ZGFiNGQ0OGE5NzBlMWM0YjY1NDBhZTAwZGRlMDMxOWVmNjczODUzYmRjOGZlNTAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0Um9vdEZyYW1ld29ya3NcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFJvb3RGcmFtZXdvcmtzXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0Um9vdEZyYW1ld29ya3NcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJjYzMyZDk4MGI5NzU2YTY1YjczMWFiNGNhMjRlOTRiMzhmOTk3ZjM0YzQ4M2I4OWZkMWE5MWM4ZWNiMDc4MzAzIiwic2VsZWN0ZWQiOiJjYzMyZDk4MGI5NzU2YTY1YjczMWFiNGNhMjRlOTRiMzhmOTk3ZjM0YzQ4M2I4OWZkMWE5MWM4ZWNiMDc4MzAzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnJhbWV3b3JrTWFuaWZlc3RQYXRoc1wiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjY5NTFiOWI3YTk3MDA4ZTdmMDM0Y2I4YmVjNWY0ODU4Yzc5MWQ0ZmFhMjNkZjk4NWExNmM1MWQyNzc4ZWFjNjMiLCJzZWxlY3RlZCI6IjY5NTFiOWI3YTk3MDA4ZTdmMDM0Y2I4YmVjNWY0ODU4Yzc5MWQ0ZmFhMjNkZjk4NWExNmM1MWQyNzc4ZWFjNjMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGcmFtZXdvcmtNYW5pZmVzdFBhdGhzXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjgwOGVjNTExNjY3ZjgzN2JlZDcyZjQ3YmEwNGZmMWU4MjVmYjZjZDJlYjdhODYwMzIzOWQ4M2VhNGU1MWEwYzgiLCJzZWxlY3RlZCI6IjgwOGVjNTExNjY3ZjgzN2JlZDcyZjQ3YmEwNGZmMWU4MjVmYjZjZDJlYjdhODYwMzIzOWQ4M2VhNGU1MWEwYzgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGcmFtZXdvcmtNYW5pZmVzdFBhdGhzXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnJhbWV3b3JrTWFuaWZlc3RQYXRoc1wiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnJhbWV3b3JrTWFuaWZlc3RQYXRoc1wiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZyYW1ld29ya01hbmlmZXN0UGF0aHNcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiZTdlMmQxMDAxNmFjZDhlYzNhMTlkNTIzNDZiZmMwNWEyOTc0YjllYzVhY2UwMmVjZTJjMTA2YzIzYTE5MTMyOSIsInNlbGVjdGVkIjoiZTdlMmQxMDAxNmFjZDhlYzNhMTlkNTIzNDZiZmMwNWEyOTc0YjllYzVhY2UwMmVjZTJjMTA2YzIzYTE5MTMyOSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZyYW1ld29ya01hbmlmZXN0UGF0aHNcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGcmFtZXdvcmtNYW5pZmVzdFBhdGhzXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6ImRkYjRiZTRkMmUyNDhhZmRmMzc5ZTRiYjlhZjRmYjYyYjAyM2NlZTU0YWRhZjE2ODZiNTE2MTVmMDg1ZTk5ODMiLCJzZWxlY3RlZCI6ImRkYjRiZTRkMmUyNDhhZmRmMzc5ZTRiYjlhZjRmYjYyYjAyM2NlZTU0YWRhZjE2ODZiNTE2MTVmMDg1ZTk5ODMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGcmFtZXdvcmtNYW5pZmVzdFBhdGhzXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnJhbWV3b3JrTWFuaWZlc3RQYXRoc1wiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiIxMWFmM2IyODY2OGNmMjIwNTNmNDUyOTVjOTBiZGQ2MzVjMjgwZjNmYzVhNWI3ODljODBlMGU4NWVkZTE0YjgzIiwic2VsZWN0ZWQiOiIxMWFmM2IyODY2OGNmMjIwNTNmNDUyOTVjOTBiZGQ2MzVjMjgwZjNmYzVhNWI3ODljODBlMGU4NWVkZTE0YjgzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnJhbWV3b3JrTWFuaWZlc3RQYXRoc1wiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZyYW1ld29ya01hbmlmZXN0UGF0aHNcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiZmU5ZjY2MDg0YmQzMmQ2YzI0OTVlOGQwNDc1ZWQ3ZDdhZjgyYmFhMDlhZTlhYzAwZGQwYzRiZDliOGQzZmJhZCIsInNlbGVjdGVkIjoiZmU5ZjY2MDg0YmQzMmQ2YzI0OTVlOGQwNDc1ZWQ3ZDdhZjgyYmFhMDlhZTlhYzAwZGQwYzRiZDliOGQzZmJhZCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZyYW1ld29ya01hbmlmZXN0UGF0aHNcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGcmFtZXdvcmtNYW5pZmVzdFBhdGhzXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIyOWRhY2U1NmI2Mjg5OTliOWI0NTdlNzQzNjlhNDk3OGViNmE4Nzc5YjQ5MjEyNjgyMzQ3ZTEzMWI0YjhjZTEzIiwic2VsZWN0ZWQiOiIyOWRhY2U1NmI2Mjg5OTliOWI0NTdlNzQzNjlhNDk3OGViNmE4Nzc5YjQ5MjEyNjgyMzQ3ZTEzMWI0YjhjZTEzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnJhbWV3b3JrTWFuaWZlc3RQYXRoc1wiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGcmFtZXdvcmtNYW5pZmVzdFBhdGhzXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZyYW1ld29ya01hbmlmZXN0UGF0aHNcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZyYW1ld29ya01hbmlmZXN0UGF0aHNcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImU5ZGQzYjBiOWI2ZTM3YmM2MWYxMDVmNmM0ZTMxMzgwOWRmMWY4NDVmMzg4MmI0NDEzMmMxMzE0NmQxY2FiZGIiLCJzZWxlY3RlZCI6ImU5ZGQzYjBiOWI2ZTM3YmM2MWYxMDVmNmM0ZTMxMzgwOWRmMWY4NDVmMzg4MmI0NDEzMmMxMzE0NmQxY2FiZGIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGcmFtZXdvcmtNYW5pZmVzdFBhdGhzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiY2MzMmQ5ODBiOTc1NmE2NWI3MzFhYjRjYTI0ZTk0YjM4Zjk5N2YzNGM0ODNiODlmZDFhOTFjOGVjYjA3ODMwMyIsInNlbGVjdGVkIjoiY2MzMmQ5ODBiOTc1NmE2NWI3MzFhYjRjYTI0ZTk0YjM4Zjk5N2YzNGM0ODNiODlmZDFhOTFjOGVjYjA3ODMwMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImludmFsaWRhdGVGcmFtZXdvcmtNYW5pZmVzdFwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjRhZDVmOTg2ZmIyNWYzNWJiNmU2ZjM1YTYwNWE1YjZmODgyZjMzNzIyNzJjOGI2OWJhODUyZTlhYjM5Y2M1YzMiLCJzZWxlY3RlZCI6IjRhZDVmOTg2ZmIyNWYzNWJiNmU2ZjM1YTYwNWE1YjZmODgyZjMzNzIyNzJjOGI2OWJhODUyZTlhYjM5Y2M1YzMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbnZhbGlkYXRlRnJhbWV3b3JrTWFuaWZlc3RcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiMTA0MDEyYTYwMWUyY2ExNjdiMWE4MWZiOGMwYzM4MWRhMDRiZGEyYTU0ZDNiYzkwYzlmYTQzYWEyNTFhZjQ3MSIsInNlbGVjdGVkIjoiMTA0MDEyYTYwMWUyY2ExNjdiMWE4MWZiOGMwYzM4MWRhMDRiZGEyYTU0ZDNiYzkwYzlmYTQzYWEyNTFhZjQ3MSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImludmFsaWRhdGVGcmFtZXdvcmtNYW5pZmVzdFwiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImludmFsaWRhdGVGcmFtZXdvcmtNYW5pZmVzdFwiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW52YWxpZGF0ZUZyYW1ld29ya01hbmlmZXN0XCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW52YWxpZGF0ZUZyYW1ld29ya01hbmlmZXN0XCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6IjY0MDM4NjUzMTExNTVkNGI3YjJkYWI2YmNiYzFlZGE4OWYyYzc2YTZhNTMzYzg4NWNmYzM3NTIxYzQxMWM5MTgiLCJzZWxlY3RlZCI6IjY0MDM4NjUzMTExNTVkNGI3YjJkYWI2YmNiYzFlZGE4OWYyYzc2YTZhNTMzYzg4NWNmYzM3NTIxYzQxMWM5MTgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbnZhbGlkYXRlRnJhbWV3b3JrTWFuaWZlc3RcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbnZhbGlkYXRlRnJhbWV3b3JrTWFuaWZlc3RcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMzY4NGQ0M2U1NGFlOWI0MTJkMWExYWE1YjM4N2YxYzU3ZWZmMmMwMzY4ZjgyYjJkOTY3MjlhZjZkMmY3ZjIxMSIsInNlbGVjdGVkIjoiMzY4NGQ0M2U1NGFlOWI0MTJkMWExYWE1YjM4N2YxYzU3ZWZmMmMwMzY4ZjgyYjJkOTY3MjlhZjZkMmY3ZjIxMSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImludmFsaWRhdGVGcmFtZXdvcmtNYW5pZmVzdFwiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImludmFsaWRhdGVGcmFtZXdvcmtNYW5pZmVzdFwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW52YWxpZGF0ZUZyYW1ld29ya01hbmlmZXN0XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW52YWxpZGF0ZUZyYW1ld29ya01hbmlmZXN0XCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjRjYmNmYzcxZGZjY2U3YmE3NzAwOGZiNGQ0MGJmNWQyZmFhOTEyMjgwNjU0ZTFlY2Y1ZjE3NGU5YjNjNzVjOTgiLCJzZWxlY3RlZCI6IjRjYmNmYzcxZGZjY2U3YmE3NzAwOGZiNGQ0MGJmNWQyZmFhOTEyMjgwNjU0ZTFlY2Y1ZjE3NGU5YjNjNzVjOTgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbnZhbGlkYXRlRnJhbWV3b3JrTWFuaWZlc3RcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbnZhbGlkYXRlRnJhbWV3b3JrTWFuaWZlc3RcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjM3MzE5MWZkNDNlNjE4Mzk3OGU5N2MwM2EyN2M5YzgzZmQzM2Y4Mjg0ZGU5MWVmMGRjNTk5M2U0YzM0OWUyYWIiLCJzZWxlY3RlZCI6IjM3MzE5MWZkNDNlNjE4Mzk3OGU5N2MwM2EyN2M5YzgzZmQzM2Y4Mjg0ZGU5MWVmMGRjNTk5M2U0YzM0OWUyYWIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbnZhbGlkYXRlRnJhbWV3b3JrTWFuaWZlc3RcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW52YWxpZGF0ZUZyYW1ld29ya01hbmlmZXN0XCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImludmFsaWRhdGVGcmFtZXdvcmtNYW5pZmVzdFwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW52YWxpZGF0ZUZyYW1ld29ya01hbmlmZXN0XCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJmZDNiOTI1NGY2YjE5MGRiYjZlZDhlOTk3OWE5YTNmMjkwZGY3OGFkZWQ3NGZhZjVmYzQwODk3OTJiNTU1MmI4Iiwic2VsZWN0ZWQiOiJmZDNiOTI1NGY2YjE5MGRiYjZlZDhlOTk3OWE5YTNmMjkwZGY3OGFkZWQ3NGZhZjVmYzQwODk3OTJiNTU1MmI4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW52YWxpZGF0ZUZyYW1ld29ya01hbmlmZXN0XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiY2MzMmQ5ODBiOTc1NmE2NWI3MzFhYjRjYTI0ZTk0YjM4Zjk5N2YzNGM0ODNiODlmZDFhOTFjOGVjYjA3ODMwMyIsInNlbGVjdGVkIjoiY2MzMmQ5ODBiOTc1NmE2NWI3MzFhYjRjYTI0ZTk0YjM4Zjk5N2YzNGM0ODNiODlmZDFhOTFjOGVjYjA3ODMwMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImRldGVjdEZpbGVGcmFtZXdvcmtzXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiMzliNDQzZjczMTUzYWEyZTMxYzFhNWNkYzFhY2I1NzA2ZWY2MzUwY2I1ODQxYzBhZmVmNTRkM2UwY2UxOTg0NyIsInNlbGVjdGVkIjoiMzliNDQzZjczMTUzYWEyZTMxYzFhNWNkYzFhY2I1NzA2ZWY2MzUwY2I1ODQxYzBhZmVmNTRkM2UwY2UxOTg0NyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImRldGVjdEZpbGVGcmFtZXdvcmtzXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjA5NzcyZTU4N2Y0ODZlY2FmMTMzYmIyNzM1ZjIzN2EwODYyNmQzMGNjMmI5OTJiMzI0ZjA0NGM5NzczN2ViNTkiLCJzZWxlY3RlZCI6IjA5NzcyZTU4N2Y0ODZlY2FmMTMzYmIyNzM1ZjIzN2EwODYyNmQzMGNjMmI5OTJiMzI0ZjA0NGM5NzczN2ViNTkiLCJjb25maXJtZWQiOnRydWV9LCJbXCJkZXRlY3RGaWxlRnJhbWV3b3Jrc1wiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImRldGVjdEZpbGVGcmFtZXdvcmtzXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJkZXRlY3RGaWxlRnJhbWV3b3Jrc1wiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImRldGVjdEZpbGVGcmFtZXdvcmtzXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6IjUxMzBhMjBkNTg1MTZjNzYzN2RmM2FkMDUxZmMwZmFiNGI4MWMzODAxZGI2ZWZiNzg0Yzg4NTNkNmFlMTc3MTgiLCJzZWxlY3RlZCI6IjUxMzBhMjBkNTg1MTZjNzYzN2RmM2FkMDUxZmMwZmFiNGI4MWMzODAxZGI2ZWZiNzg0Yzg4NTNkNmFlMTc3MTgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJkZXRlY3RGaWxlRnJhbWV3b3Jrc1wiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImRldGVjdEZpbGVGcmFtZXdvcmtzXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6ImNmMzkzYTVkNzkwMDIxY2M2OTg5NzBiNmJiZWU4MjkzZWM3NDFlN2JhYmJkMWU0ZDk4YTIzNmI4ZjFjYWIxNmYiLCJzZWxlY3RlZCI6ImNmMzkzYTVkNzkwMDIxY2M2OTg5NzBiNmJiZWU4MjkzZWM3NDFlN2JhYmJkMWU0ZDk4YTIzNmI4ZjFjYWIxNmYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJkZXRlY3RGaWxlRnJhbWV3b3Jrc1wiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImRldGVjdEZpbGVGcmFtZXdvcmtzXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6IjVmNTUzYWMyNzAxNTEzYTllZWM1YTk5ZTk2YjkyYTY0NGY5MTkxMWQ2NTMwYTE0NjViODI5ZDk2NGM3MDBiMjAiLCJzZWxlY3RlZCI6IjVmNTUzYWMyNzAxNTEzYTllZWM1YTk5ZTk2YjkyYTY0NGY5MTkxMWQ2NTMwYTE0NjViODI5ZDk2NGM3MDBiMjAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJkZXRlY3RGaWxlRnJhbWV3b3Jrc1wiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImRldGVjdEZpbGVGcmFtZXdvcmtzXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjhlNDUyMzMzNTU4NzYyMGE5NTJhZTQ4MzVmMWVmYWRiYmUyYjRiMDVmZGRjZjU3N2NlZTZiNzNlZjBiNWJiOGUiLCJzZWxlY3RlZCI6IjhlNDUyMzMzNTU4NzYyMGE5NTJhZTQ4MzVmMWVmYWRiYmUyYjRiMDVmZGRjZjU3N2NlZTZiNzNlZjBiNWJiOGUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJkZXRlY3RGaWxlRnJhbWV3b3Jrc1wiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImRldGVjdEZpbGVGcmFtZXdvcmtzXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiI4YTZiYjY1NTZlYThjNzNhMzAwOGNhODE1MTM4ZWFkZTYxN2RmNjUyOGQ1YWRkMzA2YWMxYzIyNWFmMzMxNDljIiwic2VsZWN0ZWQiOiI4YTZiYjY1NTZlYThjNzNhMzAwOGNhODE1MTM4ZWFkZTYxN2RmNjUyOGQ1YWRkMzA2YWMxYzIyNWFmMzMxNDljIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZGV0ZWN0RmlsZUZyYW1ld29ya3NcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZGV0ZWN0RmlsZUZyYW1ld29ya3NcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZGV0ZWN0RmlsZUZyYW1ld29ya3NcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImRldGVjdEZpbGVGcmFtZXdvcmtzXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIwOTY5ZjA3NmE3NzYyMzZkNjlmNDc1NjgyZWNjMTQwNjFlYjFjMDhmOTZmOWUwNzRjMmE1Y2MwMjNkZDBkNjNiIiwic2VsZWN0ZWQiOiIwOTY5ZjA3NmE3NzYyMzZkNjlmNDc1NjgyZWNjMTQwNjFlYjFjMDhmOTZmOWUwNzRjMmE1Y2MwMjNkZDBkNjNiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZGV0ZWN0RmlsZUZyYW1ld29ya3NcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJjYzMyZDk4MGI5NzU2YTY1YjczMWFiNGNhMjRlOTRiMzhmOTk3ZjM0YzQ4M2I4OWZkMWE5MWM4ZWNiMDc4MzAzIiwic2VsZWN0ZWQiOiJjYzMyZDk4MGI5NzU2YTY1YjczMWFiNGNhMjRlOTRiMzhmOTk3ZjM0YzQ4M2I4OWZkMWE5MWM4ZWNiMDc4MzAzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZGV0ZWN0Um9vdEZyYW1ld29ya3NcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiJlOTZkY2YzMDczZTgxZjY1NDQ0OGJiNTA1ZmNkMWZiMjg1NWI1OWQ2MTMwYzllOWIzNzUzNWM5MDYyN2QzZTlkIiwic2VsZWN0ZWQiOiJlOTZkY2YzMDczZTgxZjY1NDQ0OGJiNTA1ZmNkMWZiMjg1NWI1OWQ2MTMwYzllOWIzNzUzNWM5MDYyN2QzZTlkIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZGV0ZWN0Um9vdEZyYW1ld29ya3NcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiMTEzZDhiZDg3NWFmNDI0ZDE2ZGI3YjkyMDgwZjJmMmIxZTkyMjc1ZTRlODQ3N2RiNWU1MzRlMGNmMTkxOWRlYSIsInNlbGVjdGVkIjoiMTEzZDhiZDg3NWFmNDI0ZDE2ZGI3YjkyMDgwZjJmMmIxZTkyMjc1ZTRlODQ3N2RiNWU1MzRlMGNmMTkxOWRlYSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImRldGVjdFJvb3RGcmFtZXdvcmtzXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZGV0ZWN0Um9vdEZyYW1ld29ya3NcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImRldGVjdFJvb3RGcmFtZXdvcmtzXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZGV0ZWN0Um9vdEZyYW1ld29ya3NcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzlhNjRlNmIzNmVjOGUxZGNhNDk2ZjNhYzk1NDM1YzY5Zjk2MTU1MzEyYmM2NzA1NGFjMmVkNzRhYTNiNTM0ZiIsInNlbGVjdGVkIjoiNzlhNjRlNmIzNmVjOGUxZGNhNDk2ZjNhYzk1NDM1YzY5Zjk2MTU1MzEyYmM2NzA1NGFjMmVkNzRhYTNiNTM0ZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImRldGVjdFJvb3RGcmFtZXdvcmtzXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZGV0ZWN0Um9vdEZyYW1ld29ya3NcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiY2YzOTNhNWQ3OTAwMjFjYzY5ODk3MGI2YmJlZTgyOTNlYzc0MWU3YmFiYmQxZTRkOThhMjM2YjhmMWNhYjE2ZiIsInNlbGVjdGVkIjoiY2YzOTNhNWQ3OTAwMjFjYzY5ODk3MGI2YmJlZTgyOTNlYzc0MWU3YmFiYmQxZTRkOThhMjM2YjhmMWNhYjE2ZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImRldGVjdFJvb3RGcmFtZXdvcmtzXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZGV0ZWN0Um9vdEZyYW1ld29ya3NcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiMmZjNjdmMDY3ZjNkZTFhNTAwMzU3ODYzNmZiODIwNmY0NTNiMDEzN2Q0M2QwYTQ5N2MyNDA0Y2FkNzZhYTQwZSIsInNlbGVjdGVkIjoiMmZjNjdmMDY3ZjNkZTFhNTAwMzU3ODYzNmZiODIwNmY0NTNiMDEzN2Q0M2QwYTQ5N2MyNDA0Y2FkNzZhYTQwZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImRldGVjdFJvb3RGcmFtZXdvcmtzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZGV0ZWN0Um9vdEZyYW1ld29ya3NcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMTBlZDJjMWI3NjRmNDdjMmYxMzM3Mjg4MTU4N2RkY2MwOTI3MjQ3ZTgyMWYwZGNkOTBiMmU2ZjZjN2M3OTY0MSIsInNlbGVjdGVkIjoiMTBlZDJjMWI3NjRmNDdjMmYxMzM3Mjg4MTU4N2RkY2MwOTI3MjQ3ZTgyMWYwZGNkOTBiMmU2ZjZjN2M3OTY0MSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImRldGVjdFJvb3RGcmFtZXdvcmtzXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZGV0ZWN0Um9vdEZyYW1ld29ya3NcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjE1YzVmM2U0NmRmNjQzN2JkNzhiZDM0YTMzNTlkZGI2YjJkZWI4ODcyZmU4OWRlZDczZTU2NzdkMDQ4OTg4NmUiLCJzZWxlY3RlZCI6IjE1YzVmM2U0NmRmNjQzN2JkNzhiZDM0YTMzNTlkZGI2YjJkZWI4ODcyZmU4OWRlZDczZTU2NzdkMDQ4OTg4NmUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJkZXRlY3RSb290RnJhbWV3b3Jrc1wiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJkZXRlY3RSb290RnJhbWV3b3Jrc1wiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJkZXRlY3RSb290RnJhbWV3b3Jrc1wiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZGV0ZWN0Um9vdEZyYW1ld29ya3NcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJkZXRlY3RSb290RnJhbWV3b3Jrc1wiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6Ijk3ZmEyODJhNDU5NDYwOGZiMGM0OGVjMDc5NzJmMjVlNjRlMDljODFiYWVmZDliZTEwMTI1OWNmMDA0MTdjNmYiLCJzZWxlY3RlZCI6Ijk3ZmEyODJhNDU5NDYwOGZiMGM0OGVjMDc5NzJmMjVlNjRlMDljODFiYWVmZDliZTEwMTI1OWNmMDA0MTdjNmYiLCJjb25maXJtZWQiOnRydWV9fQ -->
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
