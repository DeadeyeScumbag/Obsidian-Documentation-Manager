---
fileName: "[documentProperties.ts](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/views/documentProperties.ts)"
componentType: generic
Status: alpha
Platforms: Both
lastReviewed: 2026-12-13
reviewedBy: ""
Author:
  - deadman
whereUsed:
  - "[dashboardDocumentMessages](src/views/dashboardDocumentMessages.md)"
  - "[documentationPanel](src/views/documentationPanel.md)"
---
# getPropertiesFingerprint
---
<!-- id:functionDescription -->
Computes a fingerprint for the document properties based on the current state, file versions, and health revision.
<!-- /id:functionDescription -->
<!-- odm:description-hash:0b9b9d5411fd5bbe0520eb1f2be4e5b0e62eb8071572b4b5fc56605aaadcddd4 -->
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
<!-- id:propsTable.state -->
<tr>
<!-- id:propsTable.state.name -->
<td style="vertical-align: middle;"><code>state</code></td>
<!-- /id:propsTable.state.name -->
<!-- id:propsTable.state.type -->
<td style="vertical-align: middle; text-align: center;"><code>Pick<PanelState, "properties" | "propertiesFile"></code></td>
<!-- /id:propsTable.state.type -->
<!-- id:propsTable.state.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.state.req -->
<!-- id:propsTable.state.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.state.default -->
<!-- id:propsTable.state.desciption -->
<td style="vertical-align: middle;">The current panel state containing the properties file and properties.</td>
<!-- /id:propsTable.state.desciption -->
</tr>
<!-- /id:propsTable.state -->
<!-- id:propsTable.storage -->
<tr>
<!-- id:propsTable.storage.name -->
<td style="vertical-align: middle;"><code>storage</code></td>
<!-- /id:propsTable.storage.name -->
<!-- id:propsTable.storage.type -->
<td style="vertical-align: middle; text-align: center;"><code>vscode.Memento | undefined</code></td>
<!-- /id:propsTable.storage.type -->
<!-- id:propsTable.storage.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.storage.req -->
<!-- id:propsTable.storage.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.storage.default -->
<!-- id:propsTable.storage.desciption -->
<td style="vertical-align: middle;">The VS Code memento storage for persisting state.</td>
<!-- /id:propsTable.storage.desciption -->
</tr>
<!-- /id:propsTable.storage -->
<!-- id:propsTable.getHealthRevision -->
<tr>
<!-- id:propsTable.getHealthRevision.name -->
<td style="vertical-align: middle;"><code>getHealthRevision</code></td>
<!-- /id:propsTable.getHealthRevision.name -->
<!-- id:propsTable.getHealthRevision.type -->
<td style="vertical-align: middle; text-align: center;"><code>() => number</code></td>
<!-- /id:propsTable.getHealthRevision.type -->
<!-- id:propsTable.getHealthRevision.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.getHealthRevision.req -->
<!-- id:propsTable.getHealthRevision.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.getHealthRevision.default -->
<!-- id:propsTable.getHealthRevision.desciption -->
<td style="vertical-align: middle;">A function that returns the current health revision.</td>
<!-- /id:propsTable.getHealthRevision.desciption -->
</tr>
<!-- /id:propsTable.getHealthRevision -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;string | undefined&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
A promise that resolves to a string representing the fingerprint, or undefined if the properties file is not available.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:d15e6b727baef0cb627ea30d8d9be4173b75c9005dd2b1ce905b5ddcfe559c84 -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
const result = await getPropertiesFingerprint(state, storage, getHealthRevision);
// result: string | undefined
```
<!-- /id:example -->
<!-- odm:example-hash:ce639ae6327c765f5641c479f82c54719240e166cbaa1e8832de7aa3b217bb7f -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `getDashboardDocPair`, `state.properties?.find`, `[...getSrcRoots()]
    .filter((root) => isInsideRoot(root, sourcePath))
    .sort`, `[...getSrcRoots()]
    .filter`, `getSrcRoots`, `getDefaultComponentType`, `getFrameworkManifestPaths`, `getProjectRoot`, `Promise.all`, `files.map`, `JSON.stringify`, `getDocRoot`, `[...getComponentKinds()].sort`, `getComponentKinds`, `getHealthRevision`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:b583005a0376a95019caa36dae98770a28a703dee8dfb60f8fc44de34889ea42 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `./documentActions`, `../fileSync/paths`, `../fileSync/markdown`, `../config/frameworks`, `node:fs/promises`, `../fileSync/errorHandling`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:8f1b9b49aab1c53bb51711e7a40add94566830e31db22bcb266beb04ea4a840f -->



---
<br>
<br>


# getActivePropertiesState
---
<!-- id:functionDescription -->
Reads dashboard properties, completion, and health for the active document pair.
<!-- /id:functionDescription -->
<!-- odm:description-hash:8418d1da4728cf7cb1283b5bf9ab5e364d9b5344b199add52e2c996158780c53 -->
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
<!-- id:propsTable.getAccountName -->
<tr>
<!-- id:propsTable.getAccountName.name -->
<td style="vertical-align: middle;"><code>getAccountName</code></td>
<!-- /id:propsTable.getAccountName.name -->
<!-- id:propsTable.getAccountName.type -->
<td style="vertical-align: middle; text-align: center;"><code>() => Promise<string></code></td>
<!-- /id:propsTable.getAccountName.type -->
<!-- id:propsTable.getAccountName.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.getAccountName.req -->
<!-- id:propsTable.getAccountName.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.getAccountName.default -->
<!-- id:propsTable.getAccountName.desciption -->
<td style="vertical-align: middle;">Retrieves the signed-in account name.</td>
<!-- /id:propsTable.getAccountName.desciption -->
</tr>
<!-- /id:propsTable.getAccountName -->
<!-- id:propsTable.storage -->
<tr>
<!-- id:propsTable.storage.name -->
<td style="vertical-align: middle;"><code>storage</code></td>
<!-- /id:propsTable.storage.name -->
<!-- id:propsTable.storage.type -->
<td style="vertical-align: middle; text-align: center;"><code>vscode.Memento | undefined</code></td>
<!-- /id:propsTable.storage.type -->
<!-- id:propsTable.storage.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.storage.req -->
<!-- id:propsTable.storage.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.storage.default -->
<!-- id:propsTable.storage.desciption -->
<td style="vertical-align: middle;">Optional workspace storage for document state.</td>
<!-- /id:propsTable.storage.desciption -->
</tr>
<!-- /id:propsTable.storage -->
<!-- id:propsTable.getDocHealth -->
<tr>
<!-- id:propsTable.getDocHealth.name -->
<td style="vertical-align: middle;"><code>getDocHealth</code></td>
<!-- /id:propsTable.getDocHealth.name -->
<!-- id:propsTable.getDocHealth.type -->
<td style="vertical-align: middle; text-align: center;"><code>GetDocumentHealth | undefined</code></td>
<!-- /id:propsTable.getDocHealth.type -->
<!-- id:propsTable.getDocHealth.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.getDocHealth.req -->
<!-- id:propsTable.getDocHealth.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.getDocHealth.default -->
<!-- id:propsTable.getDocHealth.desciption -->
<td style="vertical-align: middle;">Optional callback for auditing document health.</td>
<!-- /id:propsTable.getDocHealth.desciption -->
</tr>
<!-- /id:propsTable.getDocHealth -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;Pick&lt;PanelState, "properties" | "propertiesFile" | "propertiesError" | "completionStats" | "completionTasks" | "documentName" | "documentationRoot" | "documentationRootName" | ... 5 more ... | "documentHealthError"&gt;&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The active document's dashboard state.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:227e7f84e12e8b59388eda389703d6885478dd469db6567994ddb06320103161 -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
const result = await getActivePropertiesState(getAccountName, storage, getDocHealth);
// result: Pick<PanelState, "properties" | "propertiesFile" | "propertiesError" | "completionStats" | "completionTasks" | "documentName" | "documentationRoot" | "documentationRootName" | ... 5 more ... | "documentHealthError">
```
<!-- /id:example -->
<!-- odm:example-hash:2f04720122ddfde616e0f5d1d1db7019c119d26957c399504940ff3f28e1e90b -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `getDashboardDocPair`, `getErrorMessage`, `getBaseName`, `getExt`, `getDocRootForSourceFile`, `getRelPath`, `getProjectRoot`, `fs
      .readFile(mdPath, "utf8")
      .catch`, `fs
      .readFile`, `Promise.all`, `getAccountName`, `getDocHealth`, `console.error`, `countCompletionStats`, `getCompletionTasks`, `getDocBackup`, `FRONT_MATTER_REGEX.exec`, `YAML.parse`, `isRecord`, `readDocPropDefinitions`, `md.slice`, `Object.keys`, `hasCaseInsensitiveName`, `getDocPropDefinitions`, `getCustomDocProps`, `getCustomDocDefaults`, `Object.fromEntries`, `Object.entries(docDefinitions).map`, `Object.entries`, `getDefaultComponentType`, `getPropOptions("componentType").filter`, `getPropOptions`, `inferComponentType`, `storage.get`, `Array.isArray`, `authorValue.every`, `entries.filter`, `HIDDEN_DOC_PROPS.has`, `Object.hasOwn`, `isDocPropValue`, `isUntypedDocPropValue`, `state.properties.push`, `YAML.stringify(value).trimEnd`, `YAML.stringify`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:b0785b75e9e69c46ba885aed201d375748ffc70867733d6bd4860ed16dfc7e71 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `./documentActions`, `../errorMessage`, `../fileSync/paths`, `../editorFeatures`, `node:fs/promises`, `../fileSync/errorHandling`, `../fileSync/markdown/documentBackups`, `../config`, `yaml`, `../isRecord`, `./documentPropertyMetadata`, `../fileSync/markdown`, `../fileSync/tsParsing/componentInference`, `../config/docProperties`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:15672168fb42189921b49782b153b89dec978b93fadfb0e268bcc1dfc0efb0c7 -->



---
<br>
<br>


# saveProperties
---
<!-- id:functionDescription -->
Validates and saves properties in the active document pair.
<!-- /id:functionDescription -->
<!-- odm:description-hash:719e79d2aafe13807bab72520a35ceb027fd07aed917e347f87a8c5e49443741 -->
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
<td style="vertical-align: middle;">The paired Markdown path.</td>
<!-- /id:propsTable.targetPath.desciption -->
</tr>
<!-- /id:propsTable.targetPath -->
<!-- id:propsTable.values -->
<tr>
<!-- id:propsTable.values.name -->
<td style="vertical-align: middle;"><code>values</code></td>
<!-- /id:propsTable.values.name -->
<!-- id:propsTable.values.type -->
<td style="vertical-align: middle; text-align: center;"><code>Record<string, DocPropValue></code></td>
<!-- /id:propsTable.values.type -->
<!-- id:propsTable.values.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.values.req -->
<!-- id:propsTable.values.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.values.default -->
<!-- id:propsTable.values.desciption -->
<td style="vertical-align: middle;">The property values to save.</td>
<!-- /id:propsTable.values.desciption -->
</tr>
<!-- /id:propsTable.values -->
<!-- id:propsTable.newProp -->
<tr>
<!-- id:propsTable.newProp.name -->
<td style="vertical-align: middle;"><code>newProp</code></td>
<!-- /id:propsTable.newProp.name -->
<!-- id:propsTable.newProp.type -->
<td style="vertical-align: middle; text-align: center;"><code>{ name: string; field: DocPropDefinition; } | undefined</code></td>
<!-- /id:propsTable.newProp.type -->
<!-- id:propsTable.newProp.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.newProp.req -->
<!-- id:propsTable.newProp.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.newProp.default -->
<!-- id:propsTable.newProp.desciption -->
<td style="vertical-align: middle;">An optional custom property definition to add.</td>
<!-- /id:propsTable.newProp.desciption -->
</tr>
<!-- /id:propsTable.newProp -->
<!-- id:propsTable.removedProp -->
<tr>
<!-- id:propsTable.removedProp.name -->
<td style="vertical-align: middle;"><code>removedProp</code></td>
<!-- /id:propsTable.removedProp.name -->
<!-- id:propsTable.removedProp.type -->
<td style="vertical-align: middle; text-align: center;"><code>string | undefined</code></td>
<!-- /id:propsTable.removedProp.type -->
<!-- id:propsTable.removedProp.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.removedProp.req -->
<!-- id:propsTable.removedProp.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.removedProp.default -->
<!-- id:propsTable.removedProp.desciption -->
<td style="vertical-align: middle;">An optional custom property name to remove.</td>
<!-- /id:propsTable.removedProp.desciption -->
</tr>
<!-- /id:propsTable.removedProp -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;string | undefined&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The previous component type if a component change is cancelled, otherwise undefined.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:c4c769ea655f185d1b3ddd6798ce5185eb746a841f3b96e25afd16603c03cf55 -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
const result = await saveProperties(targetPath, values, newProp, removedProp);
// result: string | undefined
```
<!-- /id:example -->
<!-- odm:example-hash:050a37386ef9aa2d5ae77cf2a7bb9b3af7e845ff892d7add00975ac323bf545c -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `getActiveDocPair`, `getDocRoot`, `getRelPath`, `isInsideRoot`, `fs.readFile`, `guardDoc`, `FRONT_MATTER_REGEX.exec`, `YAML.parse`, `isRecord`, `readDocPropDefinitions`, `md.slice`, `Object.keys`, `hasCaseInsensitiveName`, `getDocPropDefinitions`, `getCustomDocProps`, `Object.entries`, `key.trim`, `isReservedDocPropName`, `Object.hasOwn`, `validateDocPropDefinition`, `isDocPropValue`, `READ_ONLY_PROPS.has`, `HIDDEN_DOC_PROPS.has`, `getPropOptions`, `getPropOptions(key).includes`, `YAML.stringify`, `updateComponentTemplate`, `getDefaultComponentType`, `prepareObsidianLinkUpdates`, `updatedMD.slice`, `writeDocPropDefinition`, `removeDocPropDefinition`, `verifyBeforeWrite`, `markInternalWrite`, `updateFile`, `linkUpdates?.writeLinks`, `recordDependencies`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:a3eed34816c65027b45daa3e77f79335ce86994ffee2d75724605db796327c09 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review. Observed throw messages: `The active file changed. Reload the properties.`, `The paired Markdown file is outside the documentation root.`, `The Markdown file has no YAML frontmatter.`, `The YAML frontmatter must contain an object.`, `The selected component type has no matching template.`, `Link update cancelled; no changes were saved.`, `The updated Markdown file has no YAML frontmatter.`.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:664e7f81dda1ab4186b97aa1273a00a0e0a38f7fb7a0213a2061942f218dea0c -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `./documentActions`, `../fileSync/paths`, `node:fs/promises`, `../fileSync/markdown/documentGuard`, `../config`, `yaml`, `../isRecord`, `./documentPropertyMetadata`, `../config/docProperties`, `../fileSync/markdown/blocks/yamlHeader`, `../fileSync/markdown`, `../fileSync/markdown/obsidianLinkUpdates`, `./documentPair`, `../fileSync/scheduling`, `../fileSync/fileSystem`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:434f988b429ad35297791437531ebd0544db1fe19aac9d5e20dbe3cfe4859142 -->



---
<br>
<br>

<!-- component-type:generic -->

<!-- odm:generated-baseline:eyJbXCJnZXRBY3RpdmVQcm9wZXJ0aWVzU3RhdGVcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiJjZjYyOWM0MTVlNjRmYjYxOTM2YWRmY2ZlMTZkMGY0ZTJmYjMxNDM5YjE5YjYxYWIyYjc5OGNiYjRjMzdlOWZiIiwic2VsZWN0ZWQiOiJjZjYyOWM0MTVlNjRmYjYxOTM2YWRmY2ZlMTZkMGY0ZTJmYjMxNDM5YjE5YjYxYWIyYjc5OGNiYjRjMzdlOWZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0QWN0aXZlUHJvcGVydGllc1N0YXRlXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6Ijg0MThkMWRhNDcyOGNmN2NiMTI4M2I1YmY5YWI1ZTM2NGQ5YjUzNDRiMTk5YWRkNTJlMmM5OTYxNTg3ODBjNTMiLCJzZWxlY3RlZCI6Ijg0MThkMWRhNDcyOGNmN2NiMTI4M2I1YmY5YWI1ZTM2NGQ5YjUzNDRiMTk5YWRkNTJlMmM5OTYxNTg3ODBjNTMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRBY3RpdmVQcm9wZXJ0aWVzU3RhdGVcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRBY3RpdmVQcm9wZXJ0aWVzU3RhdGVcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEFjdGl2ZVByb3BlcnRpZXNTdGF0ZVwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEFjdGl2ZVByb3BlcnRpZXNTdGF0ZVwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiJjYTViYTk0MDlhYmE3ZTE3ZDEzZTAwZDdiZWFjODNmN2NiOWMxM2MyOGI0ZjQwYTRlYTE2NDcxN2E0NDlhNWMwIiwic2VsZWN0ZWQiOiJjYTViYTk0MDlhYmE3ZTE3ZDEzZTAwZDdiZWFjODNmN2NiOWMxM2MyOGI0ZjQwYTRlYTE2NDcxN2E0NDlhNWMwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0QWN0aXZlUHJvcGVydGllc1N0YXRlXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0QWN0aXZlUHJvcGVydGllc1N0YXRlXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjUyYzljM2UyZGI3MjEyNTdkMWJmY2Y1MzY5ODYwMDAyYjI0YmMyNmQ3N2E3ZTRiYWFjOGFlMWU3N2ZmODU2OWQiLCJzZWxlY3RlZCI6IjUyYzljM2UyZGI3MjEyNTdkMWJmY2Y1MzY5ODYwMDAyYjI0YmMyNmQ3N2E3ZTRiYWFjOGFlMWU3N2ZmODU2OWQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRBY3RpdmVQcm9wZXJ0aWVzU3RhdGVcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRBY3RpdmVQcm9wZXJ0aWVzU3RhdGVcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiMjI3ZTdmODRlMTJlOGI1OTM4OGVkYTM4OTcwM2Q2ODg1NDc4ZGQ0NjlkYjY1Njc5OTRkZGIwNjMyMDEwMzE2MSIsInNlbGVjdGVkIjoiMjI3ZTdmODRlMTJlOGI1OTM4OGVkYTM4OTcwM2Q2ODg1NDc4ZGQ0NjlkYjY1Njc5OTRkZGIwNjMyMDEwMzE2MSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEFjdGl2ZVByb3BlcnRpZXNTdGF0ZVwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEFjdGl2ZVByb3BlcnRpZXNTdGF0ZVwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIyZjA0NzIwMTIyZGRmZGU2MTZlMGY1ZDFkMWRiNzAxOWMxMTlkMjY5NTdjMzk5NTA0OTQwZmYzZjI4ZTFlOTBiIiwic2VsZWN0ZWQiOiIyZjA0NzIwMTIyZGRmZGU2MTZlMGY1ZDFkMWRiNzAxOWMxMTlkMjY5NTdjMzk5NTA0OTQwZmYzZjI4ZTFlOTBiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0QWN0aXZlUHJvcGVydGllc1N0YXRlXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0QWN0aXZlUHJvcGVydGllc1N0YXRlXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJiMDc4NWI3NWU5ZTY5YzQ2YmE4ODVhZWQyMDFkMzc1NzQ4ZmZjNzA4Njc3MzNkNmJkNDg2MGVkMTZkZmM3ZTcxIiwic2VsZWN0ZWQiOiJiMDc4NWI3NWU5ZTY5YzQ2YmE4ODVhZWQyMDFkMzc1NzQ4ZmZjNzA4Njc3MzNkNmJkNDg2MGVkMTZkZmM3ZTcxIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0QWN0aXZlUHJvcGVydGllc1N0YXRlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEFjdGl2ZVByb3BlcnRpZXNTdGF0ZVwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRBY3RpdmVQcm9wZXJ0aWVzU3RhdGVcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEFjdGl2ZVByb3BlcnRpZXNTdGF0ZVwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMTU2NzIxNjhmYjQyMTg5OTIxYjQ5NzgyYjE1M2I4OWRlYzk3OGI5M2ZhZGZiMGUyNjhiY2MxZGZjMGVmYjBjNyIsInNlbGVjdGVkIjoiMTU2NzIxNjhmYjQyMTg5OTIxYjQ5NzgyYjE1M2I4OWRlYzk3OGI5M2ZhZGZiMGUyNjhiY2MxZGZjMGVmYjBjNyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEFjdGl2ZVByb3BlcnRpZXNTdGF0ZVwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJzZWxlY3RlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzYXZlUHJvcGVydGllc1wiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6ImY4NmEzYTdhOWMwNDZkZWRkODY1YmYzYTcxYTQ1M2FhZWZjZTk5MDQ2ZDIzZDk1NDAxODA5OWNiNjIyMGU4NmIiLCJzZWxlY3RlZCI6ImY4NmEzYTdhOWMwNDZkZWRkODY1YmYzYTcxYTQ1M2FhZWZjZTk5MDQ2ZDIzZDk1NDAxODA5OWNiNjIyMGU4NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzYXZlUHJvcGVydGllc1wiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiI3MTllNzlkMmFhZmUxMzgwN2JhYjcyNTIwYTM1Y2ViMDI3ZmQwN2FlZDkxN2UzNDdmODdhOGM1ZTQ5NDQzNzQxIiwic2VsZWN0ZWQiOiI3MTllNzlkMmFhZmUxMzgwN2JhYjcyNTIwYTM1Y2ViMDI3ZmQwN2FlZDkxN2UzNDdmODdhOGM1ZTQ5NDQzNzQxIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2F2ZVByb3BlcnRpZXNcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzYXZlUHJvcGVydGllc1wiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2F2ZVByb3BlcnRpZXNcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzYXZlUHJvcGVydGllc1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiJlOTNkZDVjMDYzMmM4NWNkOWUwNGY0NzljOTJhMjE3ZTg3YzY2MzQzNDU1ZjA5ZDgyOWZiMjVjYmI4OWQ0ODhmIiwic2VsZWN0ZWQiOiJlOTNkZDVjMDYzMmM4NWNkOWUwNGY0NzljOTJhMjE3ZTg3YzY2MzQzNDU1ZjA5ZDgyOWZiMjVjYmI4OWQ0ODhmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2F2ZVByb3BlcnRpZXNcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzYXZlUHJvcGVydGllc1wiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIyM2IyMjNmNWViODMzNDBjNjVmOTY2NDkzN2YzYTI1N2M0NmVjN2JmNDA0NGE4YjE4ZWVhYWI4MTMxYWI0M2RhIiwic2VsZWN0ZWQiOiIyM2IyMjNmNWViODMzNDBjNjVmOTY2NDkzN2YzYTI1N2M0NmVjN2JmNDA0NGE4YjE4ZWVhYWI4MTMxYWI0M2RhIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2F2ZVByb3BlcnRpZXNcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzYXZlUHJvcGVydGllc1wiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiJjNGM3NjllYTY1NWYxODVkMWIzZGRkNjc5OGNlNTE4NWViNzQ2YTg0MWYzYjk2ZTI1YWZkMTY2MDNjMDNjZjU1Iiwic2VsZWN0ZWQiOiJjNGM3NjllYTY1NWYxODVkMWIzZGRkNjc5OGNlNTE4NWViNzQ2YTg0MWYzYjk2ZTI1YWZkMTY2MDNjMDNjZjU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2F2ZVByb3BlcnRpZXNcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzYXZlUHJvcGVydGllc1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwNTBhMzczODZlZjlhYTJkNWFlNzdjZjJhN2JiOWIzYWY3ZTg0NWZmODkyZDdhZGQwMDk3NWFjMzIzYmY1NDVjIiwic2VsZWN0ZWQiOiIwNTBhMzczODZlZjlhYTJkNWFlNzdjZjJhN2JiOWIzYWY3ZTg0NWZmODkyZDdhZGQwMDk3NWFjMzIzYmY1NDVjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2F2ZVByb3BlcnRpZXNcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzYXZlUHJvcGVydGllc1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiYTNlZWQzNDgxNmM2NTAyN2I0NWRhYTNlNzdmNzkzMzVjZTg2OTk0ZmZlZTJkNzU3MjQ2MDVkYjc5NjMyN2MwOSIsInNlbGVjdGVkIjoiYTNlZWQzNDgxNmM2NTAyN2I0NWRhYTNlNzdmNzkzMzVjZTg2OTk0ZmZlZTJkNzU3MjQ2MDVkYjc5NjMyN2MwOSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNhdmVQcm9wZXJ0aWVzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNhdmVQcm9wZXJ0aWVzXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiNjY0ZTdmODFkZGExYWI0MTg2Yjk3YWExMjczYTAwYTBlMGEzOGY3ZmI3YTAyMTNhMjA2MTk0MmYyMThkZWEwYyIsInNlbGVjdGVkIjoiNjY0ZTdmODFkZGExYWI0MTg2Yjk3YWExMjczYTAwYTBlMGEzOGY3ZmI3YTAyMTNhMjA2MTk0MmYyMThkZWEwYyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNhdmVQcm9wZXJ0aWVzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzYXZlUHJvcGVydGllc1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNDM0Zjk4OGI0MjlhZDM1Mjk3NzkxNDM3NTMxZWJkMDU0NGRiMWZlMTlhYWM5ZDVlMjBkYmUzY2ZlNDg1OTE0MiIsInNlbGVjdGVkIjoiNDM0Zjk4OGI0MjlhZDM1Mjk3NzkxNDM3NTMxZWJkMDU0NGRiMWZlMTlhYWM5ZDVlMjBkYmUzY2ZlNDg1OTE0MiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNhdmVQcm9wZXJ0aWVzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNjY3NWYwOWQ0ODBiMDhkZDcyZmY5MmNlZTdlMGQyZmZiMzE4YTM4NzJmNzY5ZjQ1NTlmNTA5NTczMmYyNDBiOSIsInNlbGVjdGVkIjoiNjY3NWYwOWQ0ODBiMDhkZDcyZmY5MmNlZTdlMGQyZmZiMzE4YTM4NzJmNzY5ZjQ1NTlmNTA5NTczMmYyNDBiOSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFByb3BlcnRpZXNGaW5nZXJwcmludFwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjA1YmYzNmY1NDVjZTZlNmVjOTFjZWE3ODczNDJhMGEyNTZlODAxNmI5MmJmMjIyMGU5Mzg5OGYzNjNhZTNmNDkiLCJzZWxlY3RlZCI6IjA1YmYzNmY1NDVjZTZlNmVjOTFjZWE3ODczNDJhMGEyNTZlODAxNmI5MmJmMjIyMGU5Mzg5OGYzNjNhZTNmNDkiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRQcm9wZXJ0aWVzRmluZ2VycHJpbnRcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiMGI5YjlkNTQxMWZkNWJiZTA1MjBlYjFmMmJlNGU1YjBlNjJlYjgwNzE1NzJiNGI1ZmM1NjYwNWFhYWRjZGRkNCIsInNlbGVjdGVkIjoiMGI5YjlkNTQxMWZkNWJiZTA1MjBlYjFmMmJlNGU1YjBlNjJlYjgwNzE1NzJiNGI1ZmM1NjYwNWFhYWRjZGRkNCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFByb3BlcnRpZXNGaW5nZXJwcmludFwiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFByb3BlcnRpZXNGaW5nZXJwcmludFwiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0UHJvcGVydGllc0ZpbmdlcnByaW50XCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0UHJvcGVydGllc0ZpbmdlcnByaW50XCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6IjQ1YjE0OWY4ZmQ1YjkwNmY5NWQwYjdjMzI0YWJlMmIyY2IxY2YzN2FkNDQyYTM2MGQ3NWRlMGI3OTIyY2I1NzciLCJzZWxlY3RlZCI6IjQ1YjE0OWY4ZmQ1YjkwNmY5NWQwYjdjMzI0YWJlMmIyY2IxY2YzN2FkNDQyYTM2MGQ3NWRlMGI3OTIyY2I1NzciLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRQcm9wZXJ0aWVzRmluZ2VycHJpbnRcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRQcm9wZXJ0aWVzRmluZ2VycHJpbnRcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMjNiMjIzZjVlYjgzMzQwYzY1Zjk2NjQ5MzdmM2EyNTdjNDZlYzdiZjQwNDRhOGIxOGVlYWFiODEzMWFiNDNkYSIsInNlbGVjdGVkIjoiMjNiMjIzZjVlYjgzMzQwYzY1Zjk2NjQ5MzdmM2EyNTdjNDZlYzdiZjQwNDRhOGIxOGVlYWFiODEzMWFiNDNkYSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFByb3BlcnRpZXNGaW5nZXJwcmludFwiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFByb3BlcnRpZXNGaW5nZXJwcmludFwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiJkMTVlNmI3MjdiYWVmMGNiNjI3ZWEzMGQ4ZDliZTQxNzNiNzVjOTAwNWRkMmIxY2U5MDViNWRkY2ZlNTU5Yzg0Iiwic2VsZWN0ZWQiOiJkMTVlNmI3MjdiYWVmMGNiNjI3ZWEzMGQ4ZDliZTQxNzNiNzVjOTAwNWRkMmIxY2U5MDViNWRkY2ZlNTU5Yzg0IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0UHJvcGVydGllc0ZpbmdlcnByaW50XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0UHJvcGVydGllc0ZpbmdlcnByaW50XCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6ImNlNjM5YWU2MzI3Yzc2NWY1NjQxYzQ3OWY4MmM1NDcxOTI0MGUxNjZjYmFhMWU4ODMyZGU3YWEzYjIxN2JiN2YiLCJzZWxlY3RlZCI6ImNlNjM5YWU2MzI3Yzc2NWY1NjQxYzQ3OWY4MmM1NDcxOTI0MGUxNjZjYmFhMWU4ODMyZGU3YWEzYjIxN2JiN2YiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRQcm9wZXJ0aWVzRmluZ2VycHJpbnRcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRQcm9wZXJ0aWVzRmluZ2VycHJpbnRcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6ImI1ODMwMDVhMDM3NmE5NTAxOWNhYTM2ZGFlOTg3NzBhMjhhNzAzZGVlOGRmYjYwZjhmYzQ0ZGUzNDg4OWVhNDIiLCJzZWxlY3RlZCI6ImI1ODMwMDVhMDM3NmE5NTAxOWNhYTM2ZGFlOTg3NzBhMjhhNzAzZGVlOGRmYjYwZjhmYzQ0ZGUzNDg4OWVhNDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRQcm9wZXJ0aWVzRmluZ2VycHJpbnRcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0UHJvcGVydGllc0ZpbmdlcnByaW50XCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFByb3BlcnRpZXNGaW5nZXJwcmludFwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0UHJvcGVydGllc0ZpbmdlcnByaW50XCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI4ZjFiOWI0OWFhYjFjNTNiYjUxNzExZTdhNDBhZGQ5NDU2NjgzMGUzMWRiMjJiY2IyNjZiZWIwNGVhNGE4NDBmIiwic2VsZWN0ZWQiOiI4ZjFiOWI0OWFhYjFjNTNiYjUxNzExZTdhNDBhZGQ5NDU2NjgzMGUzMWRiMjJiY2IyNjZiZWIwNGVhNGE4NDBmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0UHJvcGVydGllc0ZpbmdlcnByaW50XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsInNlbGVjdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsImNvbmZpcm1lZCI6dHJ1ZX19 -->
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
