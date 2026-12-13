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
  - "[documentProperties](src/views/documentProperties.md)"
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
const result = getFrameworkDefinitions(value);
// result: Record<string, FrameworkDefinition>
```
<!-- /id:example -->
<!-- odm:example-hash:afa0073984419438aafc97b38b3bc25449e11c6366d8ee9ac54b73bfbd475cdf -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `isRecord`, `Object.entries`, `/^[A-Za-z0-9_-]+$/.test`, `Array.isArray`, `[...fields.dependencies, ...fields.imports].every`, `Object.keys(fields).some`, `Object.keys`, `definitions.set`, `Object.fromEntries`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:838a89518e22acacf4aafb32d6e1c8c0f7c8c2cf7d94e9aac06915e2644ac8b7 -->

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
const result = getRootFrameworks(value, definitions);
// result: Record<string, string>
```
<!-- /id:example -->
<!-- odm:example-hash:6c86cff75434673ae470eb8595c888974df1c38c1b5334db15d2c16a87378f79 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `isRecord`, `Object.entries`, `root.trim`, `Object.hasOwn`, `overrides.push`, `Object.fromEntries`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:448dcf86823d3f0565a0b2b8707be51f870012364f0f5bed9dbd769f5c1d3f40 -->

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
const result = getFrameworkManifestPaths(projectRoot, sourceRoots);
// result: string[]
```
<!-- /id:example -->
<!-- odm:example-hash:69b76bfc9540f5a262ac7c4ccb7fc7e6fd71351a5cba5b9e3f3a5b92516e3de2 -->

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
invalidateFrameworkManifest(filePath);
```
<!-- /id:example -->
<!-- odm:example-hash:0a0f6e19312f3a94669d6786ec5647c7d776465c890d0c785477c4787955cb17 -->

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
const result = await detectFileFrameworks(targetPath, projectRoot, sourceRoots, overrides, definitions, templateFramework);
// result: string[]
```
<!-- /id:example -->
<!-- odm:example-hash:8c08cb27d8f06337c06464c45385add428d433f6021899d14e72fadb779f80af -->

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
const result = await detectRootFrameworks(targetPath, projectRoot, sourceRoots, overrides, definitions);
// result: string[]
```
<!-- /id:example -->
<!-- odm:example-hash:3fef634255ffd2b029d471c45e226fef5c80a83f58dbb32195549a3c3bd02693 -->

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

<!-- component-type:generic -->

<!-- odm:generated-baseline:eyJbXCJnZXRGcmFtZXdvcmtEZWZpbml0aW9uc1wiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6Ijk3MzhlY2NhZWQxNjMzZjMyZTgzODM1YzYyN2RmOGM5NTA2ZDM0NjA0OWVlMzU5Mjc1MjEzZGNjNTU5NDdmZWEiLCJzZWxlY3RlZCI6Ijk3MzhlY2NhZWQxNjMzZjMyZTgzODM1YzYyN2RmOGM5NTA2ZDM0NjA0OWVlMzU5Mjc1MjEzZGNjNTU5NDdmZWEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGcmFtZXdvcmtEZWZpbml0aW9uc1wiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlY2NmYWUwNDA1YWI5NmQ4ZGIxN2M3YjRkODU1MzEzNDgwNmJkZDk5Yzg2YzM2N2JkMmMyZTA4MThiOGUwMTFjIiwic2VsZWN0ZWQiOiJlY2NmYWUwNDA1YWI5NmQ4ZGIxN2M3YjRkODU1MzEzNDgwNmJkZDk5Yzg2YzM2N2JkMmMyZTA4MThiOGUwMTFjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnJhbWV3b3JrRGVmaW5pdGlvbnNcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGcmFtZXdvcmtEZWZpbml0aW9uc1wiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnJhbWV3b3JrRGVmaW5pdGlvbnNcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGcmFtZXdvcmtEZWZpbml0aW9uc1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiJiZDUyMmJjYjQ2MjI4ODg4YTYwY2FkOTQzYjg0OTQ1MmFkNGVlOTBhNjE0OTIwODg1NGRlY2ZkN2ZmYmUzYjljIiwic2VsZWN0ZWQiOiJiZDUyMmJjYjQ2MjI4ODg4YTYwY2FkOTQzYjg0OTQ1MmFkNGVlOTBhNjE0OTIwODg1NGRlY2ZkN2ZmYmUzYjljIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnJhbWV3b3JrRGVmaW5pdGlvbnNcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGcmFtZXdvcmtEZWZpbml0aW9uc1wiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiI1OGIxODU4ZTY0NWI1NWVlZThiMGMxZTQ4MzIxNDljNTQzNDRjZmMxZTQxN2UwMmMxNzQyMzgzYmEwZGI0OTZkIiwic2VsZWN0ZWQiOiI1OGIxODU4ZTY0NWI1NWVlZThiMGMxZTQ4MzIxNDljNTQzNDRjZmMxZTQxN2UwMmMxNzQyMzgzYmEwZGI0OTZkIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnJhbWV3b3JrRGVmaW5pdGlvbnNcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGcmFtZXdvcmtEZWZpbml0aW9uc1wiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI1ZmM0MTI3M2Q0OWZjYTgxMzc2YzgyMzYwYzU2NDY2YmY0MzIyOTY1OTUwZjY1NjA1Y2Q3MTZhNjg5NmJhZWNlIiwic2VsZWN0ZWQiOiI1ZmM0MTI3M2Q0OWZjYTgxMzc2YzgyMzYwYzU2NDY2YmY0MzIyOTY1OTUwZjY1NjA1Y2Q3MTZhNjg5NmJhZWNlIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnJhbWV3b3JrRGVmaW5pdGlvbnNcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGcmFtZXdvcmtEZWZpbml0aW9uc1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJhZmEwMDczOTg0NDE5NDM4YWFmYzk3YjM4YjNiYzI1NDQ5ZTExYzYzNjZkOGVlOWFjNTRiNzNiZmJkNDc1Y2RmIiwic2VsZWN0ZWQiOiJhZmEwMDczOTg0NDE5NDM4YWFmYzk3YjM4YjNiYzI1NDQ5ZTExYzYzNjZkOGVlOWFjNTRiNzNiZmJkNDc1Y2RmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnJhbWV3b3JrRGVmaW5pdGlvbnNcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGcmFtZXdvcmtEZWZpbml0aW9uc1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiODM4YTg5NTE4ZTIyYWNhY2Y0YWFmYjMyZDZlMWM4YzBmN2M4YzJjZjdkOTRlOWFhYzA2OTE1ZTI2NDRhYzhiNyIsInNlbGVjdGVkIjoiODM4YTg5NTE4ZTIyYWNhY2Y0YWFmYjMyZDZlMWM4YzBmN2M4YzJjZjdkOTRlOWFhYzA2OTE1ZTI2NDRhYzhiNyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZyYW1ld29ya0RlZmluaXRpb25zXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZyYW1ld29ya0RlZmluaXRpb25zXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiNjBjMTljMTQyNjZjYjI5OWU2ZjcwNzNiZjVjNTQ0NDQ4NzBmNWQyMjE2Y2NjNTNjYmNhYmNjYTBlZWNiZDE1MCIsInNlbGVjdGVkIjoiNjBjMTljMTQyNjZjYjI5OWU2ZjcwNzNiZjVjNTQ0NDQ4NzBmNWQyMjE2Y2NjNTNjYmNhYmNjYTBlZWNiZDE1MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZyYW1ld29ya0RlZmluaXRpb25zXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGcmFtZXdvcmtEZWZpbml0aW9uc1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYzRhYmJlNWYyYjk4NDIwYjBhNWJlMGIxNjQ3ODRhZjRhN2FjODEwYmM5ZmZlMzM0NTcyZTczZjAwZjE2ZGFjOSIsInNlbGVjdGVkIjoiYzRhYmJlNWYyYjk4NDIwYjBhNWJlMGIxNjQ3ODRhZjRhN2FjODEwYmM5ZmZlMzM0NTcyZTczZjAwZjE2ZGFjOSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZyYW1ld29ya0RlZmluaXRpb25zXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsInNlbGVjdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFJvb3RGcmFtZXdvcmtzXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiMmQ5ZGNkZjVlMGRiYjVlZGFkMDI3MmRkOGY5N2I2NTk2YmNjZTNmYzZkMmQ3ZGZmYjczNjRjNjNmNmQ2MjQ2NCIsInNlbGVjdGVkIjoiMmQ5ZGNkZjVlMGRiYjVlZGFkMDI3MmRkOGY5N2I2NTk2YmNjZTNmYzZkMmQ3ZGZmYjczNjRjNjNmNmQ2MjQ2NCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFJvb3RGcmFtZXdvcmtzXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImZkNjM0Y2QzM2VjZjAyNzBmYWJiNmNhMjZjYjJlYjkyMzRhMTM3Y2I5NzVmNDQ2ZDk2Nzg3MTIyZDFlNWNkOGMiLCJzZWxlY3RlZCI6ImZkNjM0Y2QzM2VjZjAyNzBmYWJiNmNhMjZjYjJlYjkyMzRhMTM3Y2I5NzVmNDQ2ZDk2Nzg3MTIyZDFlNWNkOGMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRSb290RnJhbWV3b3Jrc1wiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFJvb3RGcmFtZXdvcmtzXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRSb290RnJhbWV3b3Jrc1wiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFJvb3RGcmFtZXdvcmtzXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6ImU5MGZmZWY3ZmUyY2YxYWRjZTE2MGY1MDBiODA5MjBmM2UyMzYyMjY1NWNjMGU1YTQ2ODg0MWM0YjgzMDVmNzkiLCJzZWxlY3RlZCI6ImU5MGZmZWY3ZmUyY2YxYWRjZTE2MGY1MDBiODA5MjBmM2UyMzYyMjY1NWNjMGU1YTQ2ODg0MWM0YjgzMDVmNzkiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRSb290RnJhbWV3b3Jrc1wiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFJvb3RGcmFtZXdvcmtzXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjFmMmRjZDk3NWEzZjRhZjFjM2Q1NGVlY2FlYmFlYzA4MzEwNTY4YzlkN2E0MzI4YjUxYTA3OGFmM2ExYjQxZGYiLCJzZWxlY3RlZCI6IjFmMmRjZDk3NWEzZjRhZjFjM2Q1NGVlY2FlYmFlYzA4MzEwNTY4YzlkN2E0MzI4YjUxYTA3OGFmM2ExYjQxZGYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRSb290RnJhbWV3b3Jrc1wiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFJvb3RGcmFtZXdvcmtzXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6IjU0MTIwYjQ2YzNkZjIxOGIwMzg4NDEwNmJkYWM3NDIxOTg3OThkM2IwZGJmNDgwODdmNDIyZTVjNjdkYmY5NzMiLCJzZWxlY3RlZCI6IjU0MTIwYjQ2YzNkZjIxOGIwMzg4NDEwNmJkYWM3NDIxOTg3OThkM2IwZGJmNDgwODdmNDIyZTVjNjdkYmY5NzMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRSb290RnJhbWV3b3Jrc1wiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFJvb3RGcmFtZXdvcmtzXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjZjODZjZmY3NTQzNDY3M2FlNDcwZWI4NTk1Yzg4ODk3NGRmMWMzOGMxYjUzMzRkYjE1ZDJjMTZhODczNzhmNzkiLCJzZWxlY3RlZCI6IjZjODZjZmY3NTQzNDY3M2FlNDcwZWI4NTk1Yzg4ODk3NGRmMWMzOGMxYjUzMzRkYjE1ZDJjMTZhODczNzhmNzkiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRSb290RnJhbWV3b3Jrc1wiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFJvb3RGcmFtZXdvcmtzXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiI0NDhkY2Y4NjgyM2QzZjA1NjVhMGIyYjg3MDdiZTUxZjg3MDAxMjM2NGYwZjViZWQ5ZGJkNzY5ZjVjMWQzZjQwIiwic2VsZWN0ZWQiOiI0NDhkY2Y4NjgyM2QzZjA1NjVhMGIyYjg3MDdiZTUxZjg3MDAxMjM2NGYwZjViZWQ5ZGJkNzY5ZjVjMWQzZjQwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0Um9vdEZyYW1ld29ya3NcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0Um9vdEZyYW1ld29ya3NcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJiYWI2NDRhZWY3MjcwNWQ0ZGFiNGQ0OGE5NzBlMWM0YjY1NDBhZTAwZGRlMDMxOWVmNjczODUzYmRjOGZlNTAyIiwic2VsZWN0ZWQiOiJiYWI2NDRhZWY3MjcwNWQ0ZGFiNGQ0OGE5NzBlMWM0YjY1NDBhZTAwZGRlMDMxOWVmNjczODUzYmRjOGZlNTAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0Um9vdEZyYW1ld29ya3NcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFJvb3RGcmFtZXdvcmtzXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0Um9vdEZyYW1ld29ya3NcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4Iiwic2VsZWN0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnJhbWV3b3JrTWFuaWZlc3RQYXRoc1wiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjY5NTFiOWI3YTk3MDA4ZTdmMDM0Y2I4YmVjNWY0ODU4Yzc5MWQ0ZmFhMjNkZjk4NWExNmM1MWQyNzc4ZWFjNjMiLCJzZWxlY3RlZCI6IjY5NTFiOWI3YTk3MDA4ZTdmMDM0Y2I4YmVjNWY0ODU4Yzc5MWQ0ZmFhMjNkZjk4NWExNmM1MWQyNzc4ZWFjNjMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGcmFtZXdvcmtNYW5pZmVzdFBhdGhzXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjgwOGVjNTExNjY3ZjgzN2JlZDcyZjQ3YmEwNGZmMWU4MjVmYjZjZDJlYjdhODYwMzIzOWQ4M2VhNGU1MWEwYzgiLCJzZWxlY3RlZCI6IjgwOGVjNTExNjY3ZjgzN2JlZDcyZjQ3YmEwNGZmMWU4MjVmYjZjZDJlYjdhODYwMzIzOWQ4M2VhNGU1MWEwYzgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGcmFtZXdvcmtNYW5pZmVzdFBhdGhzXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnJhbWV3b3JrTWFuaWZlc3RQYXRoc1wiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnJhbWV3b3JrTWFuaWZlc3RQYXRoc1wiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZyYW1ld29ya01hbmlmZXN0UGF0aHNcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiZTdlMmQxMDAxNmFjZDhlYzNhMTlkNTIzNDZiZmMwNWEyOTc0YjllYzVhY2UwMmVjZTJjMTA2YzIzYTE5MTMyOSIsInNlbGVjdGVkIjoiZTdlMmQxMDAxNmFjZDhlYzNhMTlkNTIzNDZiZmMwNWEyOTc0YjllYzVhY2UwMmVjZTJjMTA2YzIzYTE5MTMyOSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZyYW1ld29ya01hbmlmZXN0UGF0aHNcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGcmFtZXdvcmtNYW5pZmVzdFBhdGhzXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6ImRkYjRiZTRkMmUyNDhhZmRmMzc5ZTRiYjlhZjRmYjYyYjAyM2NlZTU0YWRhZjE2ODZiNTE2MTVmMDg1ZTk5ODMiLCJzZWxlY3RlZCI6ImRkYjRiZTRkMmUyNDhhZmRmMzc5ZTRiYjlhZjRmYjYyYjAyM2NlZTU0YWRhZjE2ODZiNTE2MTVmMDg1ZTk5ODMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGcmFtZXdvcmtNYW5pZmVzdFBhdGhzXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnJhbWV3b3JrTWFuaWZlc3RQYXRoc1wiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiIxMWFmM2IyODY2OGNmMjIwNTNmNDUyOTVjOTBiZGQ2MzVjMjgwZjNmYzVhNWI3ODljODBlMGU4NWVkZTE0YjgzIiwic2VsZWN0ZWQiOiIxMWFmM2IyODY2OGNmMjIwNTNmNDUyOTVjOTBiZGQ2MzVjMjgwZjNmYzVhNWI3ODljODBlMGU4NWVkZTE0YjgzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnJhbWV3b3JrTWFuaWZlc3RQYXRoc1wiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZyYW1ld29ya01hbmlmZXN0UGF0aHNcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiNjliNzZiZmM5NTQwZjVhMjYyYWM3YzRjY2I3ZmM3ZTZmZDcxMzUxYTVjYmE1YjllM2YzYTViOTI1MTZlM2RlMiIsInNlbGVjdGVkIjoiNjliNzZiZmM5NTQwZjVhMjYyYWM3YzRjY2I3ZmM3ZTZmZDcxMzUxYTVjYmE1YjllM2YzYTViOTI1MTZlM2RlMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZyYW1ld29ya01hbmlmZXN0UGF0aHNcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGcmFtZXdvcmtNYW5pZmVzdFBhdGhzXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIyOWRhY2U1NmI2Mjg5OTliOWI0NTdlNzQzNjlhNDk3OGViNmE4Nzc5YjQ5MjEyNjgyMzQ3ZTEzMWI0YjhjZTEzIiwic2VsZWN0ZWQiOiIyOWRhY2U1NmI2Mjg5OTliOWI0NTdlNzQzNjlhNDk3OGViNmE4Nzc5YjQ5MjEyNjgyMzQ3ZTEzMWI0YjhjZTEzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnJhbWV3b3JrTWFuaWZlc3RQYXRoc1wiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGcmFtZXdvcmtNYW5pZmVzdFBhdGhzXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZyYW1ld29ya01hbmlmZXN0UGF0aHNcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZyYW1ld29ya01hbmlmZXN0UGF0aHNcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImU5ZGQzYjBiOWI2ZTM3YmM2MWYxMDVmNmM0ZTMxMzgwOWRmMWY4NDVmMzg4MmI0NDEzMmMxMzE0NmQxY2FiZGIiLCJzZWxlY3RlZCI6ImU5ZGQzYjBiOWI2ZTM3YmM2MWYxMDVmNmM0ZTMxMzgwOWRmMWY4NDVmMzg4MmI0NDEzMmMxMzE0NmQxY2FiZGIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGcmFtZXdvcmtNYW5pZmVzdFBhdGhzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsInNlbGVjdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImludmFsaWRhdGVGcmFtZXdvcmtNYW5pZmVzdFwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjRhZDVmOTg2ZmIyNWYzNWJiNmU2ZjM1YTYwNWE1YjZmODgyZjMzNzIyNzJjOGI2OWJhODUyZTlhYjM5Y2M1YzMiLCJzZWxlY3RlZCI6IjRhZDVmOTg2ZmIyNWYzNWJiNmU2ZjM1YTYwNWE1YjZmODgyZjMzNzIyNzJjOGI2OWJhODUyZTlhYjM5Y2M1YzMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbnZhbGlkYXRlRnJhbWV3b3JrTWFuaWZlc3RcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiMTA0MDEyYTYwMWUyY2ExNjdiMWE4MWZiOGMwYzM4MWRhMDRiZGEyYTU0ZDNiYzkwYzlmYTQzYWEyNTFhZjQ3MSIsInNlbGVjdGVkIjoiMTA0MDEyYTYwMWUyY2ExNjdiMWE4MWZiOGMwYzM4MWRhMDRiZGEyYTU0ZDNiYzkwYzlmYTQzYWEyNTFhZjQ3MSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImludmFsaWRhdGVGcmFtZXdvcmtNYW5pZmVzdFwiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImludmFsaWRhdGVGcmFtZXdvcmtNYW5pZmVzdFwiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW52YWxpZGF0ZUZyYW1ld29ya01hbmlmZXN0XCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW52YWxpZGF0ZUZyYW1ld29ya01hbmlmZXN0XCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6IjY0MDM4NjUzMTExNTVkNGI3YjJkYWI2YmNiYzFlZGE4OWYyYzc2YTZhNTMzYzg4NWNmYzM3NTIxYzQxMWM5MTgiLCJzZWxlY3RlZCI6IjY0MDM4NjUzMTExNTVkNGI3YjJkYWI2YmNiYzFlZGE4OWYyYzc2YTZhNTMzYzg4NWNmYzM3NTIxYzQxMWM5MTgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbnZhbGlkYXRlRnJhbWV3b3JrTWFuaWZlc3RcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbnZhbGlkYXRlRnJhbWV3b3JrTWFuaWZlc3RcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMzY4NGQ0M2U1NGFlOWI0MTJkMWExYWE1YjM4N2YxYzU3ZWZmMmMwMzY4ZjgyYjJkOTY3MjlhZjZkMmY3ZjIxMSIsInNlbGVjdGVkIjoiMzY4NGQ0M2U1NGFlOWI0MTJkMWExYWE1YjM4N2YxYzU3ZWZmMmMwMzY4ZjgyYjJkOTY3MjlhZjZkMmY3ZjIxMSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImludmFsaWRhdGVGcmFtZXdvcmtNYW5pZmVzdFwiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImludmFsaWRhdGVGcmFtZXdvcmtNYW5pZmVzdFwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW52YWxpZGF0ZUZyYW1ld29ya01hbmlmZXN0XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW52YWxpZGF0ZUZyYW1ld29ya01hbmlmZXN0XCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjBhMGY2ZTE5MzEyZjNhOTQ2NjlkNjc4NmVjNTY0N2M3ZDc3NjQ2NWM4OTBkMGM3ODU0NzdjNDc4Nzk1NWNiMTciLCJzZWxlY3RlZCI6IjBhMGY2ZTE5MzEyZjNhOTQ2NjlkNjc4NmVjNTY0N2M3ZDc3NjQ2NWM4OTBkMGM3ODU0NzdjNDc4Nzk1NWNiMTciLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbnZhbGlkYXRlRnJhbWV3b3JrTWFuaWZlc3RcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbnZhbGlkYXRlRnJhbWV3b3JrTWFuaWZlc3RcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjM3MzE5MWZkNDNlNjE4Mzk3OGU5N2MwM2EyN2M5YzgzZmQzM2Y4Mjg0ZGU5MWVmMGRjNTk5M2U0YzM0OWUyYWIiLCJzZWxlY3RlZCI6IjM3MzE5MWZkNDNlNjE4Mzk3OGU5N2MwM2EyN2M5YzgzZmQzM2Y4Mjg0ZGU5MWVmMGRjNTk5M2U0YzM0OWUyYWIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbnZhbGlkYXRlRnJhbWV3b3JrTWFuaWZlc3RcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW52YWxpZGF0ZUZyYW1ld29ya01hbmlmZXN0XCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImludmFsaWRhdGVGcmFtZXdvcmtNYW5pZmVzdFwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW52YWxpZGF0ZUZyYW1ld29ya01hbmlmZXN0XCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJmZDNiOTI1NGY2YjE5MGRiYjZlZDhlOTk3OWE5YTNmMjkwZGY3OGFkZWQ3NGZhZjVmYzQwODk3OTJiNTU1MmI4Iiwic2VsZWN0ZWQiOiJmZDNiOTI1NGY2YjE5MGRiYjZlZDhlOTk3OWE5YTNmMjkwZGY3OGFkZWQ3NGZhZjVmYzQwODk3OTJiNTU1MmI4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW52YWxpZGF0ZUZyYW1ld29ya01hbmlmZXN0XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsInNlbGVjdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImRldGVjdEZpbGVGcmFtZXdvcmtzXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiMzliNDQzZjczMTUzYWEyZTMxYzFhNWNkYzFhY2I1NzA2ZWY2MzUwY2I1ODQxYzBhZmVmNTRkM2UwY2UxOTg0NyIsInNlbGVjdGVkIjoiMzliNDQzZjczMTUzYWEyZTMxYzFhNWNkYzFhY2I1NzA2ZWY2MzUwY2I1ODQxYzBhZmVmNTRkM2UwY2UxOTg0NyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImRldGVjdEZpbGVGcmFtZXdvcmtzXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjA5NzcyZTU4N2Y0ODZlY2FmMTMzYmIyNzM1ZjIzN2EwODYyNmQzMGNjMmI5OTJiMzI0ZjA0NGM5NzczN2ViNTkiLCJzZWxlY3RlZCI6IjA5NzcyZTU4N2Y0ODZlY2FmMTMzYmIyNzM1ZjIzN2EwODYyNmQzMGNjMmI5OTJiMzI0ZjA0NGM5NzczN2ViNTkiLCJjb25maXJtZWQiOnRydWV9LCJbXCJkZXRlY3RGaWxlRnJhbWV3b3Jrc1wiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImRldGVjdEZpbGVGcmFtZXdvcmtzXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJkZXRlY3RGaWxlRnJhbWV3b3Jrc1wiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImRldGVjdEZpbGVGcmFtZXdvcmtzXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6IjUxMzBhMjBkNTg1MTZjNzYzN2RmM2FkMDUxZmMwZmFiNGI4MWMzODAxZGI2ZWZiNzg0Yzg4NTNkNmFlMTc3MTgiLCJzZWxlY3RlZCI6IjUxMzBhMjBkNTg1MTZjNzYzN2RmM2FkMDUxZmMwZmFiNGI4MWMzODAxZGI2ZWZiNzg0Yzg4NTNkNmFlMTc3MTgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJkZXRlY3RGaWxlRnJhbWV3b3Jrc1wiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImRldGVjdEZpbGVGcmFtZXdvcmtzXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6ImNmMzkzYTVkNzkwMDIxY2M2OTg5NzBiNmJiZWU4MjkzZWM3NDFlN2JhYmJkMWU0ZDk4YTIzNmI4ZjFjYWIxNmYiLCJzZWxlY3RlZCI6ImNmMzkzYTVkNzkwMDIxY2M2OTg5NzBiNmJiZWU4MjkzZWM3NDFlN2JhYmJkMWU0ZDk4YTIzNmI4ZjFjYWIxNmYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJkZXRlY3RGaWxlRnJhbWV3b3Jrc1wiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImRldGVjdEZpbGVGcmFtZXdvcmtzXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6IjVmNTUzYWMyNzAxNTEzYTllZWM1YTk5ZTk2YjkyYTY0NGY5MTkxMWQ2NTMwYTE0NjViODI5ZDk2NGM3MDBiMjAiLCJzZWxlY3RlZCI6IjVmNTUzYWMyNzAxNTEzYTllZWM1YTk5ZTk2YjkyYTY0NGY5MTkxMWQ2NTMwYTE0NjViODI5ZDk2NGM3MDBiMjAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJkZXRlY3RGaWxlRnJhbWV3b3Jrc1wiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImRldGVjdEZpbGVGcmFtZXdvcmtzXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjhjMDhjYjI3ZDhmMDYzMzdjMDY0NjRjNDUzODVhZGQ0MjhkNDMzZjYwMjE4OTlkMTRlNzJmYWRiNzc5ZjgwYWYiLCJzZWxlY3RlZCI6IjhjMDhjYjI3ZDhmMDYzMzdjMDY0NjRjNDUzODVhZGQ0MjhkNDMzZjYwMjE4OTlkMTRlNzJmYWRiNzc5ZjgwYWYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJkZXRlY3RGaWxlRnJhbWV3b3Jrc1wiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImRldGVjdEZpbGVGcmFtZXdvcmtzXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiI4YTZiYjY1NTZlYThjNzNhMzAwOGNhODE1MTM4ZWFkZTYxN2RmNjUyOGQ1YWRkMzA2YWMxYzIyNWFmMzMxNDljIiwic2VsZWN0ZWQiOiI4YTZiYjY1NTZlYThjNzNhMzAwOGNhODE1MTM4ZWFkZTYxN2RmNjUyOGQ1YWRkMzA2YWMxYzIyNWFmMzMxNDljIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZGV0ZWN0RmlsZUZyYW1ld29ya3NcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZGV0ZWN0RmlsZUZyYW1ld29ya3NcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZGV0ZWN0RmlsZUZyYW1ld29ya3NcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImRldGVjdEZpbGVGcmFtZXdvcmtzXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIwOTY5ZjA3NmE3NzYyMzZkNjlmNDc1NjgyZWNjMTQwNjFlYjFjMDhmOTZmOWUwNzRjMmE1Y2MwMjNkZDBkNjNiIiwic2VsZWN0ZWQiOiIwOTY5ZjA3NmE3NzYyMzZkNjlmNDc1NjgyZWNjMTQwNjFlYjFjMDhmOTZmOWUwNzRjMmE1Y2MwMjNkZDBkNjNiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZGV0ZWN0RmlsZUZyYW1ld29ya3NcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4Iiwic2VsZWN0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZGV0ZWN0Um9vdEZyYW1ld29ya3NcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiJlOTZkY2YzMDczZTgxZjY1NDQ0OGJiNTA1ZmNkMWZiMjg1NWI1OWQ2MTMwYzllOWIzNzUzNWM5MDYyN2QzZTlkIiwic2VsZWN0ZWQiOiJlOTZkY2YzMDczZTgxZjY1NDQ0OGJiNTA1ZmNkMWZiMjg1NWI1OWQ2MTMwYzllOWIzNzUzNWM5MDYyN2QzZTlkIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZGV0ZWN0Um9vdEZyYW1ld29ya3NcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiMTEzZDhiZDg3NWFmNDI0ZDE2ZGI3YjkyMDgwZjJmMmIxZTkyMjc1ZTRlODQ3N2RiNWU1MzRlMGNmMTkxOWRlYSIsInNlbGVjdGVkIjoiMTEzZDhiZDg3NWFmNDI0ZDE2ZGI3YjkyMDgwZjJmMmIxZTkyMjc1ZTRlODQ3N2RiNWU1MzRlMGNmMTkxOWRlYSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImRldGVjdFJvb3RGcmFtZXdvcmtzXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZGV0ZWN0Um9vdEZyYW1ld29ya3NcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImRldGVjdFJvb3RGcmFtZXdvcmtzXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZGV0ZWN0Um9vdEZyYW1ld29ya3NcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzlhNjRlNmIzNmVjOGUxZGNhNDk2ZjNhYzk1NDM1YzY5Zjk2MTU1MzEyYmM2NzA1NGFjMmVkNzRhYTNiNTM0ZiIsInNlbGVjdGVkIjoiNzlhNjRlNmIzNmVjOGUxZGNhNDk2ZjNhYzk1NDM1YzY5Zjk2MTU1MzEyYmM2NzA1NGFjMmVkNzRhYTNiNTM0ZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImRldGVjdFJvb3RGcmFtZXdvcmtzXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZGV0ZWN0Um9vdEZyYW1ld29ya3NcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiY2YzOTNhNWQ3OTAwMjFjYzY5ODk3MGI2YmJlZTgyOTNlYzc0MWU3YmFiYmQxZTRkOThhMjM2YjhmMWNhYjE2ZiIsInNlbGVjdGVkIjoiY2YzOTNhNWQ3OTAwMjFjYzY5ODk3MGI2YmJlZTgyOTNlYzc0MWU3YmFiYmQxZTRkOThhMjM2YjhmMWNhYjE2ZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImRldGVjdFJvb3RGcmFtZXdvcmtzXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZGV0ZWN0Um9vdEZyYW1ld29ya3NcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiMmZjNjdmMDY3ZjNkZTFhNTAwMzU3ODYzNmZiODIwNmY0NTNiMDEzN2Q0M2QwYTQ5N2MyNDA0Y2FkNzZhYTQwZSIsInNlbGVjdGVkIjoiMmZjNjdmMDY3ZjNkZTFhNTAwMzU3ODYzNmZiODIwNmY0NTNiMDEzN2Q0M2QwYTQ5N2MyNDA0Y2FkNzZhYTQwZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImRldGVjdFJvb3RGcmFtZXdvcmtzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZGV0ZWN0Um9vdEZyYW1ld29ya3NcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiM2ZlZjYzNDI1NWZmZDJiMDI5ZDQ3MWM0NWUyMjZmZWY1YzgwYTgzZjU4ZGJiMzIxOTU1NDlhM2MzYmQwMjY5MyIsInNlbGVjdGVkIjoiM2ZlZjYzNDI1NWZmZDJiMDI5ZDQ3MWM0NWUyMjZmZWY1YzgwYTgzZjU4ZGJiMzIxOTU1NDlhM2MzYmQwMjY5MyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImRldGVjdFJvb3RGcmFtZXdvcmtzXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZGV0ZWN0Um9vdEZyYW1ld29ya3NcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjE1YzVmM2U0NmRmNjQzN2JkNzhiZDM0YTMzNTlkZGI2YjJkZWI4ODcyZmU4OWRlZDczZTU2NzdkMDQ4OTg4NmUiLCJzZWxlY3RlZCI6IjE1YzVmM2U0NmRmNjQzN2JkNzhiZDM0YTMzNTlkZGI2YjJkZWI4ODcyZmU4OWRlZDczZTU2NzdkMDQ4OTg4NmUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJkZXRlY3RSb290RnJhbWV3b3Jrc1wiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJkZXRlY3RSb290RnJhbWV3b3Jrc1wiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJkZXRlY3RSb290RnJhbWV3b3Jrc1wiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZGV0ZWN0Um9vdEZyYW1ld29ya3NcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJkZXRlY3RSb290RnJhbWV3b3Jrc1wiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjY2NzVmMDlkNDgwYjA4ZGQ3MmZmOTJjZWU3ZTBkMmZmYjMxOGEzODcyZjc2OWY0NTU5ZjUwOTU3MzJmMjQwYjkiLCJzZWxlY3RlZCI6IjY2NzVmMDlkNDgwYjA4ZGQ3MmZmOTJjZWU3ZTBkMmZmYjMxOGEzODcyZjc2OWY0NTU5ZjUwOTU3MzJmMjQwYjkiLCJjb25maXJtZWQiOnRydWV9fQ -->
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
