---
fileName: "[crud.ts](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/fileSync/markdown/crud.ts)"
componentType: generic
Status: alpha
Platforms: Both
lastReviewed: 2026-12-08
reviewedBy: ""
Author:
  - deadman
whereUsed:
  - "[propsEditor](src/commands/propsEditor.md)"
---
# updateComponentTemplate
---
<!-- id:functionDescription -->
Prompts to regenerate a document from a different component template.
<!-- /id:functionDescription -->
<!-- odm:description-hash:ceda0b1d84c882b9f5316bbee5718c947cda4f073ae8f209aac4d03fd89a0d6b -->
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
<!-- id:propsTable.componentType -->
<tr>
<!-- id:propsTable.componentType.name -->
<td style="vertical-align: middle;"><code>componentType</code></td>
<!-- /id:propsTable.componentType.name -->
<!-- id:propsTable.componentType.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.componentType.type -->
<!-- id:propsTable.componentType.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.componentType.req -->
<!-- id:propsTable.componentType.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.componentType.default -->
<!-- id:propsTable.componentType.desciption -->
<td style="vertical-align: middle;">The component kind to generate.</td>
<!-- /id:propsTable.componentType.desciption -->
</tr>
<!-- /id:propsTable.componentType -->
<!-- id:propsTable.markdownPath -->
<tr>
<!-- id:propsTable.markdownPath.name -->
<td style="vertical-align: middle;"><code>markdownPath</code></td>
<!-- /id:propsTable.markdownPath.name -->
<!-- id:propsTable.markdownPath.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.markdownPath.type -->
<!-- id:propsTable.markdownPath.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.markdownPath.req -->
<!-- id:propsTable.markdownPath.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.markdownPath.default -->
<!-- id:propsTable.markdownPath.desciption -->
<td style="vertical-align: middle;">The destination document path.</td>
<!-- /id:propsTable.markdownPath.desciption -->
</tr>
<!-- /id:propsTable.markdownPath -->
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
<td style="vertical-align: middle;">The corresponding source file path.</td>
<!-- /id:propsTable.targetPath.desciption -->
</tr>
<!-- /id:propsTable.targetPath -->
<!-- id:propsTable.propTables -->
<tr>
<!-- id:propsTable.propTables.name -->
<td style="vertical-align: middle;"><code>propTables</code></td>
<!-- /id:propsTable.propTables.name -->
<!-- id:propsTable.propTables.type -->
<td style="vertical-align: middle; text-align: center;"><code>PropsTable[] | undefined</code></td>
<!-- /id:propsTable.propTables.type -->
<!-- id:propsTable.propTables.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.propTables.req -->
<!-- id:propsTable.propTables.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.propTables.default -->
<!-- id:propsTable.propTables.desciption -->
<td style="vertical-align: middle;">Optional precomputed function tables.</td>
<!-- /id:propsTable.propTables.desciption -->
</tr>
<!-- /id:propsTable.propTables -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;{ markdown: string; verifyTemplate: () =&gt; Promise&lt;void&gt;; recordDependencies: (markdown: string) =&gt; void; } | undefined&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The generated Markdown and verification/persistence callbacks, or undefined if cancelled.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:cc40e98a475869a96d69199ad91d6310bc281fe03ab0def1daed46d201526f94 -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
// componentType: string (required) - The component kind to generate.
// markdownPath: string (required) - The destination document path.
// targetPath: string (required) - The corresponding source file path.
// propTables: PropsTable[] | undefined (optional) - Optional precomputed function tables.
const result = await updateComponentTemplate(componentType, markdownPath, targetPath, propTables);
// result: { markdown: string; verifyTemplate: () => Promise<void>; recordDependencies: (markdown: string) => void; } | undefined
```
<!-- /id:example -->
<!-- odm:example-hash:454146837040496daa716cfd2b2ca867d10df35f0b26c2ad5e72e0df515c53d4 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `vscode.window.showWarningMessage`, `readComponentTemplate`, `readSourceBugs`, `parseFile`, `metadata.map`, `buildInitialDocProps`, `prepareSharedTemplate`, `addTemplateBaseline`, `addGeneratedBaseline`, `addComponentTypeMarker`, `updateJsDocBugs`, `mdHeader`, `createTemplateBaseline`, `removeEmptyFileBugSection`, `updateFunctionBugSections`, `verifyTemplate`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:a4b510270b2381e338820a36f1379c3178e2e621d54bf8721accbf6695d050a9 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `../../config`, `vscode`, `./documentGuard`, `../tsParsing`, `.`, `./templateSections`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:0859ea7fa5c333ea4ae93b617722b4b6c5dc16eed10e9b2d0e2fd9f1406aa929 -->

### Bugs
<!-- odm:function-bugs:8a75eb7e53675670b94cbe25333027e518f0fe8e22b893c7a57ee7357625f1e1 -->
- [ ] The optional bugs to render. - [[src/fileSync/markdown/blocks/header.md#mdHeader]]
<!-- /odm:function-bugs -->


---
<br>
<br>


# scaffoldNewDocumentation
---
<!-- id:functionDescription -->
Creates a new document from source metadata and the selected component template.
<!-- /id:functionDescription -->
<!-- odm:description-hash:c2a032fce85825465cc9e2541971c9130b3ee1a8c69bf1f60e92b956d71b129d -->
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
<!-- id:propsTable.propTables -->
<tr>
<!-- id:propsTable.propTables.name -->
<td style="vertical-align: middle;"><code>propTables</code></td>
<!-- /id:propsTable.propTables.name -->
<!-- id:propsTable.propTables.type -->
<td style="vertical-align: middle; text-align: center;"><code>PropsTable[]</code></td>
<!-- /id:propsTable.propTables.type -->
<!-- id:propsTable.propTables.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.propTables.req -->
<!-- id:propsTable.propTables.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.propTables.default -->
<!-- id:propsTable.propTables.desciption -->
<td style="vertical-align: middle;">The generated function tables.</td>
<!-- /id:propsTable.propTables.desciption -->
</tr>
<!-- /id:propsTable.propTables -->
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
### Returns: Promise&lt;boolean&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
Whether the document was created.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:9557b7b31b088e47c4e4fe4fbb0e3c07fb9018da56209e5fe7b101aa61824a50 -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
// targetPath: string (required) - The source file path.
// propTables: PropsTable[] (required) - The generated function tables.
// beforeCreate: (() => Promise<void>) | undefined (optional) - An optional check immediately before creating the file.
const result = await scaffoldNewDocumentation(targetPath, propTables, beforeCreate);
// result: boolean
```
<!-- /id:example -->
<!-- odm:example-hash:216aebbdaab4ba3d670d7ef0c49c20ebebcb30f8e7dcff3f6ed7d0ef6909551e -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `getDocRelativePath`, `buildInitialDocProps`, `readSourceBugs`, `addComponentTypeMarker`, `updateJsDocBugs`, `mdHeader`, `readComponentTemplate`, `prepareSharedTemplate`, `resInRoot`, `repExt`, `addTemplateBaseline`, `addGeneratedBaseline`, `createTemplateBaseline`, `removeEmptyFileBugSection`, `updateFunctionBugSections`, `createMDFile`, `sourceBugs.recordDependencies`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:ed60833f6650631e0141c4b9e2be698bdeb2f8dfaf17c5a0e519e0e62a694eca -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `../../config`, `../paths`, `.`, `./templateSections`, `./documentGuard`, `../scheduling`, `../fileSystem`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:d17d32ffc0e0fe4a28a027fd558df75b2bf8976dbef69fce07551945b4bd8fca -->

### Bugs
<!-- odm:function-bugs:8a75eb7e53675670b94cbe25333027e518f0fe8e22b893c7a57ee7357625f1e1 -->
- [ ] The optional bugs to render. - [[src/fileSync/markdown/blocks/header.md#mdHeader]]
<!-- /odm:function-bugs -->


---
<br>
<br>


# updateDocumentation
---
<!-- id:functionDescription -->
Creates or synchronizes a source file's documentation, preserving supported edits.
<!-- /id:functionDescription -->
<!-- odm:description-hash:1ee9f5315fd12ad2afe3273f19245ed222f7b8a907139e95e293aa2925bd6c85 -->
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
<!-- id:propsTable.propTables -->
<tr>
<!-- id:propsTable.propTables.name -->
<td style="vertical-align: middle;"><code>propTables</code></td>
<!-- /id:propsTable.propTables.name -->
<!-- id:propsTable.propTables.type -->
<td style="vertical-align: middle; text-align: center;"><code>PropsTable[]</code></td>
<!-- /id:propsTable.propTables.type -->
<!-- id:propsTable.propTables.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.propTables.req -->
<!-- id:propsTable.propTables.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.propTables.default -->
<!-- id:propsTable.propTables.desciption -->
<td style="vertical-align: middle;">The generated function tables.</td>
<!-- /id:propsTable.propTables.desciption -->
</tr>
<!-- /id:propsTable.propTables -->
<!-- id:propsTable.verifySource -->
<tr>
<!-- id:propsTable.verifySource.name -->
<td style="vertical-align: middle;"><code>verifySource</code></td>
<!-- /id:propsTable.verifySource.name -->
<!-- id:propsTable.verifySource.type -->
<td style="vertical-align: middle; text-align: center;"><code>(() => Promise<void>) | undefined</code></td>
<!-- /id:propsTable.verifySource.type -->
<!-- id:propsTable.verifySource.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.verifySource.req -->
<!-- id:propsTable.verifySource.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.verifySource.default -->
<!-- id:propsTable.verifySource.desciption -->
<td style="vertical-align: middle;">Rechecks the source snapshot after an interactive collision.</td>
<!-- /id:propsTable.verifySource.desciption -->
</tr>
<!-- /id:propsTable.verifySource -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;boolean&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
Whether synchronization completed, or false if an update was skipped.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:6c5cd11f2a27b1154f5f16e5ec5c2a547100646c3eb0e097b70c1075256f91d4 -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
// targetPath: string (required) - The source file path.
// propTables: PropsTable[] (required) - The generated function tables.
// verifySource: (() => Promise<void>) | undefined (optional) - Rechecks the source snapshot after an interactive collision.
const result = await updateDocumentation(targetPath, propTables, verifySource);
// result: boolean
```
<!-- /id:example -->
<!-- odm:example-hash:afce02ed3362a504ddeaf392a1f654eabeced2b7beacbf618cd7803e47714495 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `getDocRelativePath`, `resInRoot`, `repExt`, `fs.readFile`, `scaffoldNewDocumentation`, `guardDocumentation`, `existingContent.indexOf`, `existingContent.slice`, `readTemplateBaseline`, `readGeneratedBaseline`, `FRONT_MATTER_REGEX.exec`, `parseYamlHeader`, `extractDocProps`, `resolveComponentKind`, `getDefaultComponentType`, `readComponentTypeMarker`, `updateComponentTemplate`, `yamlDocument.set`, `getLineEnding`, `existingContent.replace`, `yamlDocument.toString(YAML_HEADER_OPTIONS).replace`, `yamlDocument.toString`, `verifyBeforeRestore`, `markInternalWrite`, `updateFile`, `prepareObsidianLinkUpdates`, `verifyBeforeWrite`, `saveDocumentBackup`, `linkUpdates.writeLinks`, `regenerated.recordDependencies`, `prepareFunctionSections`, `stripFunctionBugBlocks`, `ensureFileBugSection`, `buildSourceYamlProps`, `readSourceBugs`, `extractIdBlock`, `mdHeader`, `existingHeader.search`, `regeneratedHeader.search`, `existingHeader
      .slice(existingBugsIndex)
      .replace`, `existingHeader
      .slice`, `regeneratedHeader.slice`, `updateJsDocBugs`, `collisionSetting`, `mergeGeneratedSections`, `getFunctionSections(generated.header).map`, `getFunctionSections`, `[...sourceBugs.functionBugs].map`, `updateFunctionBugSections`, `mergePropDescriptions`, `extractExistingPropDescriptions`, `readComponentTemplate`, `prepareSharedTemplate`, `mergeTemplateBody`, `addComponentTypeMarker`, `addTemplateBaseline`, `addGeneratedBaseline`, `removeEmptyFileBugSection`, `sourceBugs.recordDependencies`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:50b11fc4fd8ead0174abc83d959b8d3bc234a57695511f57be357a1958236394 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `../../config`, `../paths`, `node:fs/promises`, `./documentGuard`, `./templateSections`, `./blocks/yamlHeader`, `.`, `../scheduling`, `../fileSystem`, `./obsidianLinkUpdates`, `./blocks/propTables`, `./templateMerge`, `./templateConflictPrompt`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:aa24b8f3d34ea88546f3555aba207c612c9ef7844e20cc5e94e9985c4c3a9477 -->

### Bugs
<!-- odm:function-bugs:8a75eb7e53675670b94cbe25333027e518f0fe8e22b893c7a57ee7357625f1e1 -->
- [ ] The optional bugs to render. - [[src/fileSync/markdown/blocks/header.md#mdHeader]]
<!-- /odm:function-bugs -->


---
<br>
<br>

<!-- component-type:generic -->

<!-- odm:generated-baseline:eyJbXCJ1cGRhdGVDb21wb25lbnRUZW1wbGF0ZVwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjVmYTQ3OThjYzVjNWJkMDI0YjA4NTVmMGFjMjA3ZTQ1OTE4ODg5MjkwYjVmNTA3Zjk3NzYyMjMzOTljYTc2OGQiLCJzZWxlY3RlZCI6IjVmYTQ3OThjYzVjNWJkMDI0YjA4NTVmMGFjMjA3ZTQ1OTE4ODg5MjkwYjVmNTA3Zjk3NzYyMjMzOTljYTc2OGQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ1cGRhdGVDb21wb25lbnRUZW1wbGF0ZVwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJjZWRhMGIxZDg0Yzg4MmI5ZjUzMTZiYmVlNTcxOGM5NDdjZGE0ZjA3M2FlOGYyMDlhYWM0ZDAzZmQ4OWEwZDZiIiwic2VsZWN0ZWQiOiJjZWRhMGIxZDg0Yzg4MmI5ZjUzMTZiYmVlNTcxOGM5NDdjZGE0ZjA3M2FlOGYyMDlhYWM0ZDAzZmQ4OWEwZDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1widXBkYXRlQ29tcG9uZW50VGVtcGxhdGVcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ1cGRhdGVDb21wb25lbnRUZW1wbGF0ZVwiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1widXBkYXRlQ29tcG9uZW50VGVtcGxhdGVcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ1cGRhdGVDb21wb25lbnRUZW1wbGF0ZVwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiJhZDEwY2M3NGYzM2UzYTI5YzExMWY4ZDAzZmVhODcxYzA1NTE3OTc3ZGIzNmYzNzUyNTkzM2Y2MTFkY2RiYWFmIiwic2VsZWN0ZWQiOiJhZDEwY2M3NGYzM2UzYTI5YzExMWY4ZDAzZmVhODcxYzA1NTE3OTc3ZGIzNmYzNzUyNTkzM2Y2MTFkY2RiYWFmIiwiY29uZmlybWVkIjp0cnVlfSwiW1widXBkYXRlQ29tcG9uZW50VGVtcGxhdGVcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ1cGRhdGVDb21wb25lbnRUZW1wbGF0ZVwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiI0NjFlNjVlODVkMTNjOTkzMTI2ZWNlOWU3MjZjMzBhMzZhMGY2NTg0ZTk0ZTY1ODA4OWU5MTJkMTJhNzgxMDNmIiwic2VsZWN0ZWQiOiI0NjFlNjVlODVkMTNjOTkzMTI2ZWNlOWU3MjZjMzBhMzZhMGY2NTg0ZTk0ZTY1ODA4OWU5MTJkMTJhNzgxMDNmIiwiY29uZmlybWVkIjp0cnVlfSwiW1widXBkYXRlQ29tcG9uZW50VGVtcGxhdGVcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ1cGRhdGVDb21wb25lbnRUZW1wbGF0ZVwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiJjYzQwZTk4YTQ3NTg2OWE5NmQ2OTE5OWFkOTFkNjMxMGJjMjgxZmUwM2FiMGRlZjFkYWVkNDZkMjAxNTI2Zjk0Iiwic2VsZWN0ZWQiOiJjYzQwZTk4YTQ3NTg2OWE5NmQ2OTE5OWFkOTFkNjMxMGJjMjgxZmUwM2FiMGRlZjFkYWVkNDZkMjAxNTI2Zjk0IiwiY29uZmlybWVkIjp0cnVlfSwiW1widXBkYXRlQ29tcG9uZW50VGVtcGxhdGVcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ1cGRhdGVDb21wb25lbnRUZW1wbGF0ZVwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiI0NTQxNDY4MzcwNDA0OTZkYWE3MTZjZmQyYjJjYTg2N2QxMGRmMzVmMGIyNmMyYWQ1ZTcyZTBkZjUxNWM1M2Q0Iiwic2VsZWN0ZWQiOiI0NTQxNDY4MzcwNDA0OTZkYWE3MTZjZmQyYjJjYTg2N2QxMGRmMzVmMGIyNmMyYWQ1ZTcyZTBkZjUxNWM1M2Q0IiwiY29uZmlybWVkIjp0cnVlfSwiW1widXBkYXRlQ29tcG9uZW50VGVtcGxhdGVcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ1cGRhdGVDb21wb25lbnRUZW1wbGF0ZVwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiYTRiNTEwMjcwYjIzODFlMzM4ODIwYTM2ZjEzNzljMzE3OGUyZTYyMWQ1NGJmODcyMWFjY2JmNjY5NWQwNTBhOSIsInNlbGVjdGVkIjoiYTRiNTEwMjcwYjIzODFlMzM4ODIwYTM2ZjEzNzljMzE3OGUyZTYyMWQ1NGJmODcyMWFjY2JmNjY5NWQwNTBhOSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInVwZGF0ZUNvbXBvbmVudFRlbXBsYXRlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInVwZGF0ZUNvbXBvbmVudFRlbXBsYXRlXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInVwZGF0ZUNvbXBvbmVudFRlbXBsYXRlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ1cGRhdGVDb21wb25lbnRUZW1wbGF0ZVwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMDg1OWVhN2ZhNWMzMzNlYTRhZTkzYjYxNzcyMmI0YjZjNWRjMTZlZWQxMGU5YjJkMGUyZmQ5ZjE0MDZhYTkyOSIsInNlbGVjdGVkIjoiMDg1OWVhN2ZhNWMzMzNlYTRhZTkzYjYxNzcyMmI0YjZjNWRjMTZlZWQxMGU5YjJkMGUyZmQ5ZjE0MDZhYTkyOSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInVwZGF0ZUNvbXBvbmVudFRlbXBsYXRlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsInNlbGVjdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNjYWZmb2xkTmV3RG9jdW1lbnRhdGlvblwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6ImYzNTc4ODg1ODAyMGY4NzFlMTZiODkxNmEwZDEwZjAxMzA2YzRlZTBmMDJlYTkzYWQzMjNmY2Q4YjkxYzA0Y2YiLCJzZWxlY3RlZCI6ImYzNTc4ODg1ODAyMGY4NzFlMTZiODkxNmEwZDEwZjAxMzA2YzRlZTBmMDJlYTkzYWQzMjNmY2Q4YjkxYzA0Y2YiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzY2FmZm9sZE5ld0RvY3VtZW50YXRpb25cIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiYzJhMDMyZmNlODU4MjU0NjVjYzllMjU0MTk3MWM5MTMwYjNlZTFhOGM2OWJmMWY2MGU5MmI5NTZkNzFiMTI5ZCIsInNlbGVjdGVkIjoiYzJhMDMyZmNlODU4MjU0NjVjYzllMjU0MTk3MWM5MTMwYjNlZTFhOGM2OWJmMWY2MGU5MmI5NTZkNzFiMTI5ZCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNjYWZmb2xkTmV3RG9jdW1lbnRhdGlvblwiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNjYWZmb2xkTmV3RG9jdW1lbnRhdGlvblwiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2NhZmZvbGROZXdEb2N1bWVudGF0aW9uXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2NhZmZvbGROZXdEb2N1bWVudGF0aW9uXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6IjQ2MmU0MTM4ZjJmNjNjYTZiNTgyYmNlNGUzMWVhOTc3OTE5MTU4Yzc1MGNhNWMyYzVmZGFmZWY0NThhYWNhNTgiLCJzZWxlY3RlZCI6IjQ2MmU0MTM4ZjJmNjNjYTZiNTgyYmNlNGUzMWVhOTc3OTE5MTU4Yzc1MGNhNWMyYzVmZGFmZWY0NThhYWNhNTgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzY2FmZm9sZE5ld0RvY3VtZW50YXRpb25cIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzY2FmZm9sZE5ld0RvY3VtZW50YXRpb25cIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiOTJhOWE4ZjBhMzU5NGUwYzQzM2ExMzRkMmUyNGNlMGE4ODNkZjkxODdmYTlkMTQ5ZmI4ZDRmM2ZhNDY3OTA0ZSIsInNlbGVjdGVkIjoiOTJhOWE4ZjBhMzU5NGUwYzQzM2ExMzRkMmUyNGNlMGE4ODNkZjkxODdmYTlkMTQ5ZmI4ZDRmM2ZhNDY3OTA0ZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNjYWZmb2xkTmV3RG9jdW1lbnRhdGlvblwiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNjYWZmb2xkTmV3RG9jdW1lbnRhdGlvblwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI5NTU3YjdiMzFiMDg4ZTQ3YzRlNGZlNGZiYjBlM2MwN2ZiOTAxOGRhNTYyMDllNWZlN2IxMDFhYTYxODI0YTUwIiwic2VsZWN0ZWQiOiI5NTU3YjdiMzFiMDg4ZTQ3YzRlNGZlNGZiYjBlM2MwN2ZiOTAxOGRhNTYyMDllNWZlN2IxMDFhYTYxODI0YTUwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2NhZmZvbGROZXdEb2N1bWVudGF0aW9uXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2NhZmZvbGROZXdEb2N1bWVudGF0aW9uXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjIxNmFlYmJkYWFiNGJhM2Q2NzBkN2VmMGM0OWMyMGViZWJjYjMwZjhlN2RjZmYzZjZlZDdkMGVmNjkwOTU1MWUiLCJzZWxlY3RlZCI6IjIxNmFlYmJkYWFiNGJhM2Q2NzBkN2VmMGM0OWMyMGViZWJjYjMwZjhlN2RjZmYzZjZlZDdkMGVmNjkwOTU1MWUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzY2FmZm9sZE5ld0RvY3VtZW50YXRpb25cIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzY2FmZm9sZE5ld0RvY3VtZW50YXRpb25cIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6ImVkNjA4MzNmNjY1MDYzMWUwMTQxYzRiOWUyYmU2OThiZGViMmY4ZGZhZjE3YzVhMGU1MTllMGU2MmE2OTRlY2EiLCJzZWxlY3RlZCI6ImVkNjA4MzNmNjY1MDYzMWUwMTQxYzRiOWUyYmU2OThiZGViMmY4ZGZhZjE3YzVhMGU1MTllMGU2MmE2OTRlY2EiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzY2FmZm9sZE5ld0RvY3VtZW50YXRpb25cIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2NhZmZvbGROZXdEb2N1bWVudGF0aW9uXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNjYWZmb2xkTmV3RG9jdW1lbnRhdGlvblwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2NhZmZvbGROZXdEb2N1bWVudGF0aW9uXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJkMTdkMzJmZmMwZTBmZTRhMjhhMDI3ZmQ1NThkZjc1YjJiZjg5NzZkYmVmNjlmY2UwNzU1MTk0NWI0YmQ4ZmNhIiwic2VsZWN0ZWQiOiJkMTdkMzJmZmMwZTBmZTRhMjhhMDI3ZmQ1NThkZjc1YjJiZjg5NzZkYmVmNjlmY2UwNzU1MTk0NWI0YmQ4ZmNhIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2NhZmZvbGROZXdEb2N1bWVudGF0aW9uXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsInNlbGVjdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInVwZGF0ZURvY3VtZW50YXRpb25cIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiJhMTUyYjY4MjUzMTA5OWZlZjBhMjcwZTYyNDhkZDQxYmU2NTI3NjM1ZGYzNWI0YjE1M2EwYjhjNWY0MTZiZjc4Iiwic2VsZWN0ZWQiOiJhMTUyYjY4MjUzMTA5OWZlZjBhMjcwZTYyNDhkZDQxYmU2NTI3NjM1ZGYzNWI0YjE1M2EwYjhjNWY0MTZiZjc4IiwiY29uZmlybWVkIjp0cnVlfSwiW1widXBkYXRlRG9jdW1lbnRhdGlvblwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiIxZWU5ZjUzMTVmZDEyYWQyYWZlMzI3M2YxOTI0NWVkMjIyZjdiOGE5MDcxMzllOTVlMjkzYWEyOTI1YmQ2Yzg1Iiwic2VsZWN0ZWQiOiIxZWU5ZjUzMTVmZDEyYWQyYWZlMzI3M2YxOTI0NWVkMjIyZjdiOGE5MDcxMzllOTVlMjkzYWEyOTI1YmQ2Yzg1IiwiY29uZmlybWVkIjp0cnVlfSwiW1widXBkYXRlRG9jdW1lbnRhdGlvblwiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInVwZGF0ZURvY3VtZW50YXRpb25cIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInVwZGF0ZURvY3VtZW50YXRpb25cIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ1cGRhdGVEb2N1bWVudGF0aW9uXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6IjNlNmY4NmIyYTYyY2U4OTExZjQxNjY0OWIxYjA0NWUyMmM4NzEwZGJmMmY2Y2U2NTY0ZDUxM2MzYzdhMGIzMjIiLCJzZWxlY3RlZCI6IjNlNmY4NmIyYTYyY2U4OTExZjQxNjY0OWIxYjA0NWUyMmM4NzEwZGJmMmY2Y2U2NTY0ZDUxM2MzYzdhMGIzMjIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ1cGRhdGVEb2N1bWVudGF0aW9uXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1widXBkYXRlRG9jdW1lbnRhdGlvblwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiI5MmE5YThmMGEzNTk0ZTBjNDMzYTEzNGQyZTI0Y2UwYTg4M2RmOTE4N2ZhOWQxNDlmYjhkNGYzZmE0Njc5MDRlIiwic2VsZWN0ZWQiOiI5MmE5YThmMGEzNTk0ZTBjNDMzYTEzNGQyZTI0Y2UwYTg4M2RmOTE4N2ZhOWQxNDlmYjhkNGYzZmE0Njc5MDRlIiwiY29uZmlybWVkIjp0cnVlfSwiW1widXBkYXRlRG9jdW1lbnRhdGlvblwiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInVwZGF0ZURvY3VtZW50YXRpb25cIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNmM1Y2QxMWYyYTI3YjExNTRmNWYxNmU1ZWM1YzJhNTQ3MTAwNjQ2YzNlYjBlMDk3YjcwYzEwNzUyNTZmOTFkNCIsInNlbGVjdGVkIjoiNmM1Y2QxMWYyYTI3YjExNTRmNWYxNmU1ZWM1YzJhNTQ3MTAwNjQ2YzNlYjBlMDk3YjcwYzEwNzUyNTZmOTFkNCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInVwZGF0ZURvY3VtZW50YXRpb25cIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ1cGRhdGVEb2N1bWVudGF0aW9uXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6ImFmY2UwMmVkMzM2MmE1MDRkZGVhZjM5MmExZjY1NGVhYmVjZWQyYjdiZWFjYmY2MThjZDc4MDNlNDc3MTQ0OTUiLCJzZWxlY3RlZCI6ImFmY2UwMmVkMzM2MmE1MDRkZGVhZjM5MmExZjY1NGVhYmVjZWQyYjdiZWFjYmY2MThjZDc4MDNlNDc3MTQ0OTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ1cGRhdGVEb2N1bWVudGF0aW9uXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1widXBkYXRlRG9jdW1lbnRhdGlvblwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiNTBiMTFmYzRmZDhlYWQwMTc0YWJjODNkOTU5YjhkM2JjMjM0YTU3Njk1NTExZjU3YmUzNTdhMTk1ODIzNjM5NCIsInNlbGVjdGVkIjoiNTBiMTFmYzRmZDhlYWQwMTc0YWJjODNkOTU5YjhkM2JjMjM0YTU3Njk1NTExZjU3YmUzNTdhMTk1ODIzNjM5NCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInVwZGF0ZURvY3VtZW50YXRpb25cIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1widXBkYXRlRG9jdW1lbnRhdGlvblwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ1cGRhdGVEb2N1bWVudGF0aW9uXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ1cGRhdGVEb2N1bWVudGF0aW9uXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJhYTI0YjhmM2QzNGVhODg1NDZmMzU1NWFiYTIwN2M2MTJjOWVmNzg0NGUyMGNjNWU5NGU5OTg1YzRjM2E5NDc3Iiwic2VsZWN0ZWQiOiJhYTI0YjhmM2QzNGVhODg1NDZmMzU1NWFiYTIwN2M2MTJjOWVmNzg0NGUyMGNjNWU5NGU5OTg1YzRjM2E5NDc3IiwiY29uZmlybWVkIjp0cnVlfSwiW1widXBkYXRlRG9jdW1lbnRhdGlvblwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjY2NzVmMDlkNDgwYjA4ZGQ3MmZmOTJjZWU3ZTBkMmZmYjMxOGEzODcyZjc2OWY0NTU5ZjUwOTU3MzJmMjQwYjkiLCJzZWxlY3RlZCI6IjY2NzVmMDlkNDgwYjA4ZGQ3MmZmOTJjZWU3ZTBkMmZmYjMxOGEzODcyZjc2OWY0NTU5ZjUwOTU3MzJmMjQwYjkiLCJjb25maXJtZWQiOnRydWV9fQ -->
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
