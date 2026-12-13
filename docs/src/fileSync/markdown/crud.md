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
const result = await updateComponentTemplate(componentType, markdownPath, targetPath, propTables);
// result: { markdown: string; verifyTemplate: () => Promise<void>; recordDependencies: (markdown: string) => void; } | undefined
```
<!-- /id:example -->
<!-- odm:example-hash:2ade72cda88b2095087d978b2aeb7da1c7816070cd6c9c30f025e08a0bf07abd -->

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



---
<br>
<br>


# scaffoldNewDoc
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
const result = await scaffoldNewDoc(targetPath, propTables, beforeCreate);
// result: boolean
```
<!-- /id:example -->
<!-- odm:example-hash:ad97f39b3a79013b1c36c132d0bc1d380443c9452fe7e4f6958209490053fe78 -->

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



---
<br>
<br>


# updateDoc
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
const result = await updateDoc(targetPath, propTables, verifySource);
// result: boolean
```
<!-- /id:example -->
<!-- odm:example-hash:21689a4d25e7977266a5ae168ede39b21bea06414fb0a54186b9931f6fa7b005 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `getDocRelativePath`, `resInRoot`, `repExt`, `fs.readFile`, `scaffoldNewDoc`, `guardDoc`, `existingContent.indexOf`, `existingContent.slice`, `readTemplateBaseline`, `readGeneratedBaseline`, `FRONT_MATTER_REGEX.exec`, `parseYamlHeader`, `extractDocProps`, `resolveComponentKind`, `getDefaultComponentType`, `readComponentTypeMarker`, `updateComponentTemplate`, `yamlDoc.set`, `getLineEnding`, `existingContent.replace`, `yamlDoc.toString(YAML_HEADER_OPTIONS).replace`, `yamlDoc.toString`, `verifyBeforeRestore`, `markInternalWrite`, `updateFile`, `prepareObsidianLinkUpdates`, `verifyBeforeWrite`, `saveDocBackup`, `linkUpdates.writeLinks`, `regenerated.recordDependencies`, `prepareFunctionSections`, `stripFunctionBugBlocks`, `ensureFileBugSection`, `buildSourceYamlProps`, `readSourceBugs`, `extractIdBlock`, `mdHeader`, `existingHeader.search`, `regeneratedHeader.search`, `existingHeader
      .slice(existingBugsIndex)
      .replace`, `existingHeader
      .slice`, `regeneratedHeader.slice`, `updateJsDocBugs`, `collisionSetting`, `mergeGeneratedSections`, `getFunctionSections(generated.header).map`, `getFunctionSections`, `[...sourceBugs.functionBugs].map`, `updateFunctionBugSections`, `mergePropDescriptions`, `extractExistingPropDescriptions`, `readComponentTemplate`, `prepareSharedTemplate`, `mergeTemplateBody`, `addComponentTypeMarker`, `addTemplateBaseline`, `addGeneratedBaseline`, `removeEmptyFileBugSection`, `sourceBugs.recordDependencies`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:6646cc4ba46b15bb98888a3b5d3f41af62810c4a21c511502c5771964b293a4b -->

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



---
<br>
<br>

<!-- odm:excluded-functions:W1sic2NhZmZvbGROZXdEb2N1bWVudGF0aW9uIiwiIyBzY2FmZm9sZE5ld0RvY3VtZW50YXRpb25cbi0tLVxuPCEtLSBpZDpmdW5jdGlvbkRlc2NyaXB0aW9uIC0tPlxuQ3JlYXRlcyBhIG5ldyBkb2N1bWVudCBmcm9tIHNvdXJjZSBtZXRhZGF0YSBhbmQgdGhlIHNlbGVjdGVkIGNvbXBvbmVudCB0ZW1wbGF0ZS5cbjwhLS0gL2lkOmZ1bmN0aW9uRGVzY3JpcHRpb24gLS0-XG48IS0tIG9kbTpkZXNjcmlwdGlvbi1oYXNoOmMyYTAzMmZjZTg1ODI1NDY1Y2M5ZTI1NDE5NzFjOTEzMGIzZWUxYThjNjliZjFmNjBlOTJiOTU2ZDcxYjEyOWQgLS0-XG4jIyBBcmd1bWVudHNcbi0tLVxuPCEtLSBpZDpleHRlbmRzIC0tPlxuXG48IS0tIC9pZDpleHRlbmRzIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlIC0tPlxuPHRhYmxlPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWRlciAtLT5cbjx0cj5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFkZXIubmFtZSAtLT5cbjx0aCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-TmFtZTwvdGg-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmhlYWRlci5uYW1lIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWRlci50eXBlIC0tPlxuPHRoIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPlR5cGU8L3RoPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIudHlwZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFkZXIucmVxdWlyZWQgLS0-XG48dGggc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-UmVxdWlyZWQ8L3RoPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIucmVxdWlyZWQgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuaGVhZGVyLmRlZmF1bHQgLS0-XG48dGggc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-RGVmYXVsdDwvdGg-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmhlYWRlci5kZWZhdWx0IC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWRlci5kZXNjcmlwdGlvbiAtLT5cbjx0aCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-RGVzY3JpcHRpb248L3RoPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIuZGVzY3JpcHRpb24gLS0-XG48L3RyPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIgLS0-XG48IS0tIGlkOnByb3BzVGFibGUudGFyZ2V0UGF0aCAtLT5cbjx0cj5cbjwhLS0gaWQ6cHJvcHNUYWJsZS50YXJnZXRQYXRoLm5hbWUgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPjxjb2RlPnRhcmdldFBhdGg8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUudGFyZ2V0UGF0aC5uYW1lIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLnRhcmdldFBhdGgudHlwZSAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj48Y29kZT5zdHJpbmc8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUudGFyZ2V0UGF0aC50eXBlIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLnRhcmdldFBhdGgucmVxIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPnRydWU8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUudGFyZ2V0UGF0aC5yZXEgLS0-XG48IS0tIGlkOnByb3BzVGFibGUudGFyZ2V0UGF0aC5kZWZhdWx0IC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPi08L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUudGFyZ2V0UGF0aC5kZWZhdWx0IC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLnRhcmdldFBhdGguZGVzY2lwdGlvbiAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-VGhlIHNvdXJjZSBmaWxlIHBhdGguPC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUudGFyZ2V0UGF0aC5kZXNjaXB0aW9uIC0tPlxuPC90cj5cbjwhLS0gL2lkOnByb3BzVGFibGUudGFyZ2V0UGF0aCAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5wcm9wVGFibGVzIC0tPlxuPHRyPlxuPCEtLSBpZDpwcm9wc1RhYmxlLnByb3BUYWJsZXMubmFtZSAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-PGNvZGU-cHJvcFRhYmxlczwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5wcm9wVGFibGVzLm5hbWUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUucHJvcFRhYmxlcy50eXBlIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPlByb3BzVGFibGVbXTwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5wcm9wVGFibGVzLnR5cGUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUucHJvcFRhYmxlcy5yZXEgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-dHJ1ZTwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5wcm9wVGFibGVzLnJlcSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5wcm9wVGFibGVzLmRlZmF1bHQgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-LTwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5wcm9wVGFibGVzLmRlZmF1bHQgLS0-XG48IS0tIGlkOnByb3BzVGFibGUucHJvcFRhYmxlcy5kZXNjaXB0aW9uIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTtcIj5UaGUgZ2VuZXJhdGVkIGZ1bmN0aW9uIHRhYmxlcy48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5wcm9wVGFibGVzLmRlc2NpcHRpb24gLS0-XG48L3RyPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5wcm9wVGFibGVzIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmJlZm9yZUNyZWF0ZSAtLT5cbjx0cj5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5iZWZvcmVDcmVhdGUubmFtZSAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-PGNvZGU-YmVmb3JlQ3JlYXRlPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmJlZm9yZUNyZWF0ZS5uYW1lIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmJlZm9yZUNyZWF0ZS50eXBlIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPigoKSA9PiBQcm9taXNlPHZvaWQ-KSB8IHVuZGVmaW5lZDwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5iZWZvcmVDcmVhdGUudHlwZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5iZWZvcmVDcmVhdGUucmVxIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPmZhbHNlPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmJlZm9yZUNyZWF0ZS5yZXEgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuYmVmb3JlQ3JlYXRlLmRlZmF1bHQgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-LTwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5iZWZvcmVDcmVhdGUuZGVmYXVsdCAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5iZWZvcmVDcmVhdGUuZGVzY2lwdGlvbiAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-QW4gb3B0aW9uYWwgY2hlY2sgaW1tZWRpYXRlbHkgYmVmb3JlIGNyZWF0aW5nIHRoZSBmaWxlLjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmJlZm9yZUNyZWF0ZS5kZXNjaXB0aW9uIC0tPlxuPC90cj5cbjwhLS0gL2lkOnByb3BzVGFibGUuYmVmb3JlQ3JlYXRlIC0tPlxuPC90YWJsZT5cbjwhLS0gL2lkOnByb3BzVGFibGUgLS0-XG5cbjwhLS0gaWQ6cmV0dXJucyAtLT5cbiMjIyBSZXR1cm5zOiBQcm9taXNlJmx0O2Jvb2xlYW4mZ3Q7XG48IS0tIC9pZDpyZXR1cm5zIC0tPlxuPCEtLSBpZDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzIC0tPlxuV2hldGhlciB0aGUgZG9jdW1lbnQgd2FzIGNyZWF0ZWQuXG48IS0tIC9pZDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzIC0tPlxuPCEtLSBvZG06ZnVuY3Rpb24tZGV0YWlsLWhhc2g6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsczo5NTU3YjdiMzFiMDg4ZTQ3YzRlNGZlNGZiYjBlM2MwN2ZiOTAxOGRhNTYyMDllNWZlN2IxMDFhYTYxODI0YTUwIC0tPlxuXG48IS0tIGlkOmV4YW1wbGUgLS0-XG4jIyMgVXNhZ2UgZXhhbXBsZVxuXG5gYGB0c1xuLy8gUnVuIGluc2lkZSBhbiBhc3luYyBmdW5jdGlvbi5cbi8vIFJlcGxhY2UgYXJndW1lbnQgcGxhY2Vob2xkZXJzIHdpdGggdmFsdWVzIGZyb20geW91ciBhcHBsaWNhdGlvbi5cbmNvbnN0IHJlc3VsdCA9IGF3YWl0IHNjYWZmb2xkTmV3RG9jdW1lbnRhdGlvbih0YXJnZXRQYXRoLCBwcm9wVGFibGVzLCBiZWZvcmVDcmVhdGUpO1xuLy8gcmVzdWx0OiBib29sZWFuXG5gYGBcbjwhLS0gL2lkOmV4YW1wbGUgLS0-XG48IS0tIG9kbTpleGFtcGxlLWhhc2g6YWQ1ZGFmZTNjYTU0OWRhNjc0MzQxZWFiMmFhM2VmMWY5MDMxODM4NTk2ZTNmNDFlYTIyNTI1ZDlhOGI0YzlkZSAtLT5cblxuIyMjIFNpZGUgZWZmZWN0c1xuXG48IS0tIGlkOmZ1bmN0aW9uLXNpZGVFZmZlY3RzIC0tPlxuTmVlZHMgcmV2aWV3LiBPYnNlcnZlZCBjYWxsczogYGdldERvY1JlbGF0aXZlUGF0aGAsIGBidWlsZEluaXRpYWxEb2NQcm9wc2AsIGByZWFkU291cmNlQnVnc2AsIGBhZGRDb21wb25lbnRUeXBlTWFya2VyYCwgYHVwZGF0ZUpzRG9jQnVnc2AsIGBtZEhlYWRlcmAsIGByZWFkQ29tcG9uZW50VGVtcGxhdGVgLCBgcHJlcGFyZVNoYXJlZFRlbXBsYXRlYCwgYHJlc0luUm9vdGAsIGByZXBFeHRgLCBgYWRkVGVtcGxhdGVCYXNlbGluZWAsIGBhZGRHZW5lcmF0ZWRCYXNlbGluZWAsIGBjcmVhdGVUZW1wbGF0ZUJhc2VsaW5lYCwgYHJlbW92ZUVtcHR5RmlsZUJ1Z1NlY3Rpb25gLCBgdXBkYXRlRnVuY3Rpb25CdWdTZWN0aW9uc2AsIGBjcmVhdGVNREZpbGVgLCBgc291cmNlQnVncy5yZWNvcmREZXBlbmRlbmNpZXNgLlxuPCEtLSAvaWQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHMgLS0-XG48IS0tIG9kbTpmdW5jdGlvbi1kZXRhaWwtaGFzaDpmdW5jdGlvbi1zaWRlRWZmZWN0czplZDYwODMzZjY2NTA2MzFlMDE0MWM0YjllMmJlNjk4YmRlYjJmOGRmYWYxN2M1YTBlNTE5ZTBlNjJhNjk0ZWNhIC0tPlxuXG4jIyMgRmFpbHVyZSBiZWhhdmlvclxuXG48IS0tIGlkOmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvciAtLT5cbk5lZWRzIHJldmlldy5cbjwhLS0gL2lkOmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvciAtLT5cbjwhLS0gb2RtOmZ1bmN0aW9uLWRldGFpbC1oYXNoOmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvcjpjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIC0tPlxuXG4jIyMgRW52aXJvbm1lbnRcblxuPCEtLSBpZDpmdW5jdGlvbi1lbnZpcm9ubWVudCAtLT5cbk5lZWRzIHJldmlldy4gT2JzZXJ2ZWQgaW1wb3J0czogYC4uLy4uL2NvbmZpZ2AsIGAuLi9wYXRoc2AsIGAuYCwgYC4vdGVtcGxhdGVTZWN0aW9uc2AsIGAuL2RvY3VtZW50R3VhcmRgLCBgLi4vc2NoZWR1bGluZ2AsIGAuLi9maWxlU3lzdGVtYC5cbjwhLS0gL2lkOmZ1bmN0aW9uLWVudmlyb25tZW50IC0tPlxuPCEtLSBvZG06ZnVuY3Rpb24tZGV0YWlsLWhhc2g6ZnVuY3Rpb24tZW52aXJvbm1lbnQ6ZDE3ZDMyZmZjMGUwZmU0YTI4YTAyN2ZkNTU4ZGY3NWIyYmY4OTc2ZGJlZjY5ZmNlMDc1NTE5NDViNGJkOGZjYSAtLT5cblxuIyMjIEJ1Z3NcblxuXG4tLS1cbjxicj5cbjxicj5cblxuXG4iXSxbInVwZGF0ZURvY3VtZW50YXRpb24iLCIjIHVwZGF0ZURvY3VtZW50YXRpb25cbi0tLVxuPCEtLSBpZDpmdW5jdGlvbkRlc2NyaXB0aW9uIC0tPlxuQ3JlYXRlcyBvciBzeW5jaHJvbml6ZXMgYSBzb3VyY2UgZmlsZSdzIGRvY3VtZW50YXRpb24sIHByZXNlcnZpbmcgc3VwcG9ydGVkIGVkaXRzLlxuPCEtLSAvaWQ6ZnVuY3Rpb25EZXNjcmlwdGlvbiAtLT5cbjwhLS0gb2RtOmRlc2NyaXB0aW9uLWhhc2g6MWVlOWY1MzE1ZmQxMmFkMmFmZTMyNzNmMTkyNDVlZDIyMmY3YjhhOTA3MTM5ZTk1ZTI5M2FhMjkyNWJkNmM4NSAtLT5cbiMjIEFyZ3VtZW50c1xuLS0tXG48IS0tIGlkOmV4dGVuZHMgLS0-XG5cbjwhLS0gL2lkOmV4dGVuZHMgLS0-XG48IS0tIGlkOnByb3BzVGFibGUgLS0-XG48dGFibGU-XG48IS0tIGlkOnByb3BzVGFibGUuaGVhZGVyIC0tPlxuPHRyPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWRlci5uYW1lIC0tPlxuPHRoIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTtcIj5OYW1lPC90aD5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhZGVyLm5hbWUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuaGVhZGVyLnR5cGUgLS0-XG48dGggc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-VHlwZTwvdGg-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmhlYWRlci50eXBlIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWRlci5yZXF1aXJlZCAtLT5cbjx0aCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj5SZXF1aXJlZDwvdGg-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmhlYWRlci5yZXF1aXJlZCAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFkZXIuZGVmYXVsdCAtLT5cbjx0aCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj5EZWZhdWx0PC90aD5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhZGVyLmRlZmF1bHQgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuaGVhZGVyLmRlc2NyaXB0aW9uIC0tPlxuPHRoIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTtcIj5EZXNjcmlwdGlvbjwvdGg-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmhlYWRlci5kZXNjcmlwdGlvbiAtLT5cbjwvdHI-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmhlYWRlciAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS50YXJnZXRQYXRoIC0tPlxuPHRyPlxuPCEtLSBpZDpwcm9wc1RhYmxlLnRhcmdldFBhdGgubmFtZSAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-PGNvZGU-dGFyZ2V0UGF0aDwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS50YXJnZXRQYXRoLm5hbWUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUudGFyZ2V0UGF0aC50eXBlIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPnN0cmluZzwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS50YXJnZXRQYXRoLnR5cGUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUudGFyZ2V0UGF0aC5yZXEgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-dHJ1ZTwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS50YXJnZXRQYXRoLnJlcSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS50YXJnZXRQYXRoLmRlZmF1bHQgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-LTwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS50YXJnZXRQYXRoLmRlZmF1bHQgLS0-XG48IS0tIGlkOnByb3BzVGFibGUudGFyZ2V0UGF0aC5kZXNjaXB0aW9uIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTtcIj5UaGUgc291cmNlIGZpbGUgcGF0aC48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS50YXJnZXRQYXRoLmRlc2NpcHRpb24gLS0-XG48L3RyPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS50YXJnZXRQYXRoIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLnByb3BUYWJsZXMgLS0-XG48dHI-XG48IS0tIGlkOnByb3BzVGFibGUucHJvcFRhYmxlcy5uYW1lIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTtcIj48Y29kZT5wcm9wVGFibGVzPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLnByb3BUYWJsZXMubmFtZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5wcm9wVGFibGVzLnR5cGUgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-UHJvcHNUYWJsZVtdPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLnByb3BUYWJsZXMudHlwZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5wcm9wVGFibGVzLnJlcSAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj48Y29kZT50cnVlPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLnByb3BUYWJsZXMucmVxIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLnByb3BUYWJsZXMuZGVmYXVsdCAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj48Y29kZT4tPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLnByb3BUYWJsZXMuZGVmYXVsdCAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5wcm9wVGFibGVzLmRlc2NpcHRpb24gLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPlRoZSBnZW5lcmF0ZWQgZnVuY3Rpb24gdGFibGVzLjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLnByb3BUYWJsZXMuZGVzY2lwdGlvbiAtLT5cbjwvdHI-XG48IS0tIC9pZDpwcm9wc1RhYmxlLnByb3BUYWJsZXMgLS0-XG48IS0tIGlkOnByb3BzVGFibGUudmVyaWZ5U291cmNlIC0tPlxuPHRyPlxuPCEtLSBpZDpwcm9wc1RhYmxlLnZlcmlmeVNvdXJjZS5uYW1lIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTtcIj48Y29kZT52ZXJpZnlTb3VyY2U8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUudmVyaWZ5U291cmNlLm5hbWUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUudmVyaWZ5U291cmNlLnR5cGUgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-KCgpID0-IFByb21pc2U8dm9pZD4pIHwgdW5kZWZpbmVkPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLnZlcmlmeVNvdXJjZS50eXBlIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLnZlcmlmeVNvdXJjZS5yZXEgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-ZmFsc2U8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUudmVyaWZ5U291cmNlLnJlcSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS52ZXJpZnlTb3VyY2UuZGVmYXVsdCAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj48Y29kZT4tPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLnZlcmlmeVNvdXJjZS5kZWZhdWx0IC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLnZlcmlmeVNvdXJjZS5kZXNjaXB0aW9uIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTtcIj5SZWNoZWNrcyB0aGUgc291cmNlIHNuYXBzaG90IGFmdGVyIGFuIGludGVyYWN0aXZlIGNvbGxpc2lvbi48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS52ZXJpZnlTb3VyY2UuZGVzY2lwdGlvbiAtLT5cbjwvdHI-XG48IS0tIC9pZDpwcm9wc1RhYmxlLnZlcmlmeVNvdXJjZSAtLT5cbjwvdGFibGU-XG48IS0tIC9pZDpwcm9wc1RhYmxlIC0tPlxuXG48IS0tIGlkOnJldHVybnMgLS0-XG4jIyMgUmV0dXJuczogUHJvbWlzZSZsdDtib29sZWFuJmd0O1xuPCEtLSAvaWQ6cmV0dXJucyAtLT5cbjwhLS0gaWQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlscyAtLT5cbldoZXRoZXIgc3luY2hyb25pemF0aW9uIGNvbXBsZXRlZCwgb3IgZmFsc2UgaWYgYW4gdXBkYXRlIHdhcyBza2lwcGVkLlxuPCEtLSAvaWQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlscyAtLT5cbjwhLS0gb2RtOmZ1bmN0aW9uLWRldGFpbC1oYXNoOmZ1bmN0aW9uLXJldHVybkRldGFpbHM6NmM1Y2QxMWYyYTI3YjExNTRmNWYxNmU1ZWM1YzJhNTQ3MTAwNjQ2YzNlYjBlMDk3YjcwYzEwNzUyNTZmOTFkNCAtLT5cblxuPCEtLSBpZDpleGFtcGxlIC0tPlxuIyMjIFVzYWdlIGV4YW1wbGVcblxuYGBgdHNcbi8vIFJ1biBpbnNpZGUgYW4gYXN5bmMgZnVuY3Rpb24uXG4vLyBSZXBsYWNlIGFyZ3VtZW50IHBsYWNlaG9sZGVycyB3aXRoIHZhbHVlcyBmcm9tIHlvdXIgYXBwbGljYXRpb24uXG5jb25zdCByZXN1bHQgPSBhd2FpdCB1cGRhdGVEb2N1bWVudGF0aW9uKHRhcmdldFBhdGgsIHByb3BUYWJsZXMsIHZlcmlmeVNvdXJjZSk7XG4vLyByZXN1bHQ6IGJvb2xlYW5cbmBgYFxuPCEtLSAvaWQ6ZXhhbXBsZSAtLT5cbjwhLS0gb2RtOmV4YW1wbGUtaGFzaDowNWRlNGQ0MzZkOGRjNTFmMzI3NmI4MzNmNWIxZWI3ZjM1Mzk2MjUzZDcxMDE4ODZiMmY5OTJmOTQzZDljZDllIC0tPlxuXG4jIyMgU2lkZSBlZmZlY3RzXG5cbjwhLS0gaWQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHMgLS0-XG5OZWVkcyByZXZpZXcuIE9ic2VydmVkIGNhbGxzOiBgZ2V0RG9jUmVsYXRpdmVQYXRoYCwgYHJlc0luUm9vdGAsIGByZXBFeHRgLCBgZnMucmVhZEZpbGVgLCBgc2NhZmZvbGROZXdEb2N1bWVudGF0aW9uYCwgYGd1YXJkRG9jdW1lbnRhdGlvbmAsIGBleGlzdGluZ0NvbnRlbnQuaW5kZXhPZmAsIGBleGlzdGluZ0NvbnRlbnQuc2xpY2VgLCBgcmVhZFRlbXBsYXRlQmFzZWxpbmVgLCBgcmVhZEdlbmVyYXRlZEJhc2VsaW5lYCwgYEZST05UX01BVFRFUl9SRUdFWC5leGVjYCwgYHBhcnNlWWFtbEhlYWRlcmAsIGBleHRyYWN0RG9jUHJvcHNgLCBgcmVzb2x2ZUNvbXBvbmVudEtpbmRgLCBgZ2V0RGVmYXVsdENvbXBvbmVudFR5cGVgLCBgcmVhZENvbXBvbmVudFR5cGVNYXJrZXJgLCBgdXBkYXRlQ29tcG9uZW50VGVtcGxhdGVgLCBgeWFtbERvY3VtZW50LnNldGAsIGBnZXRMaW5lRW5kaW5nYCwgYGV4aXN0aW5nQ29udGVudC5yZXBsYWNlYCwgYHlhbWxEb2N1bWVudC50b1N0cmluZyhZQU1MX0hFQURFUl9PUFRJT05TKS5yZXBsYWNlYCwgYHlhbWxEb2N1bWVudC50b1N0cmluZ2AsIGB2ZXJpZnlCZWZvcmVSZXN0b3JlYCwgYG1hcmtJbnRlcm5hbFdyaXRlYCwgYHVwZGF0ZUZpbGVgLCBgcHJlcGFyZU9ic2lkaWFuTGlua1VwZGF0ZXNgLCBgdmVyaWZ5QmVmb3JlV3JpdGVgLCBgc2F2ZURvY3VtZW50QmFja3VwYCwgYGxpbmtVcGRhdGVzLndyaXRlTGlua3NgLCBgcmVnZW5lcmF0ZWQucmVjb3JkRGVwZW5kZW5jaWVzYCwgYHByZXBhcmVGdW5jdGlvblNlY3Rpb25zYCwgYHN0cmlwRnVuY3Rpb25CdWdCbG9ja3NgLCBgZW5zdXJlRmlsZUJ1Z1NlY3Rpb25gLCBgYnVpbGRTb3VyY2VZYW1sUHJvcHNgLCBgcmVhZFNvdXJjZUJ1Z3NgLCBgZXh0cmFjdElkQmxvY2tgLCBgbWRIZWFkZXJgLCBgZXhpc3RpbmdIZWFkZXIuc2VhcmNoYCwgYHJlZ2VuZXJhdGVkSGVhZGVyLnNlYXJjaGAsIGBleGlzdGluZ0hlYWRlclxuICAgICAgLnNsaWNlKGV4aXN0aW5nQnVnc0luZGV4KVxuICAgICAgLnJlcGxhY2VgLCBgZXhpc3RpbmdIZWFkZXJcbiAgICAgIC5zbGljZWAsIGByZWdlbmVyYXRlZEhlYWRlci5zbGljZWAsIGB1cGRhdGVKc0RvY0J1Z3NgLCBgY29sbGlzaW9uU2V0dGluZ2AsIGBtZXJnZUdlbmVyYXRlZFNlY3Rpb25zYCwgYGdldEZ1bmN0aW9uU2VjdGlvbnMoZ2VuZXJhdGVkLmhlYWRlcikubWFwYCwgYGdldEZ1bmN0aW9uU2VjdGlvbnNgLCBgWy4uLnNvdXJjZUJ1Z3MuZnVuY3Rpb25CdWdzXS5tYXBgLCBgdXBkYXRlRnVuY3Rpb25CdWdTZWN0aW9uc2AsIGBtZXJnZVByb3BEZXNjcmlwdGlvbnNgLCBgZXh0cmFjdEV4aXN0aW5nUHJvcERlc2NyaXB0aW9uc2AsIGByZWFkQ29tcG9uZW50VGVtcGxhdGVgLCBgcHJlcGFyZVNoYXJlZFRlbXBsYXRlYCwgYG1lcmdlVGVtcGxhdGVCb2R5YCwgYGFkZENvbXBvbmVudFR5cGVNYXJrZXJgLCBgYWRkVGVtcGxhdGVCYXNlbGluZWAsIGBhZGRHZW5lcmF0ZWRCYXNlbGluZWAsIGByZW1vdmVFbXB0eUZpbGVCdWdTZWN0aW9uYCwgYHNvdXJjZUJ1Z3MucmVjb3JkRGVwZW5kZW5jaWVzYC5cbjwhLS0gL2lkOmZ1bmN0aW9uLXNpZGVFZmZlY3RzIC0tPlxuPCEtLSBvZG06ZnVuY3Rpb24tZGV0YWlsLWhhc2g6ZnVuY3Rpb24tc2lkZUVmZmVjdHM6NTBiMTFmYzRmZDhlYWQwMTc0YWJjODNkOTU5YjhkM2JjMjM0YTU3Njk1NTExZjU3YmUzNTdhMTk1ODIzNjM5NCAtLT5cblxuIyMjIEZhaWx1cmUgYmVoYXZpb3JcblxuPCEtLSBpZDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3IgLS0-XG5OZWVkcyByZXZpZXcuXG48IS0tIC9pZDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3IgLS0-XG48IS0tIG9kbTpmdW5jdGlvbi1kZXRhaWwtaGFzaDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3I6YzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiAtLT5cblxuIyMjIEVudmlyb25tZW50XG5cbjwhLS0gaWQ6ZnVuY3Rpb24tZW52aXJvbm1lbnQgLS0-XG5OZWVkcyByZXZpZXcuIE9ic2VydmVkIGltcG9ydHM6IGAuLi8uLi9jb25maWdgLCBgLi4vcGF0aHNgLCBgbm9kZTpmcy9wcm9taXNlc2AsIGAuL2RvY3VtZW50R3VhcmRgLCBgLi90ZW1wbGF0ZVNlY3Rpb25zYCwgYC4vYmxvY2tzL3lhbWxIZWFkZXJgLCBgLmAsIGAuLi9zY2hlZHVsaW5nYCwgYC4uL2ZpbGVTeXN0ZW1gLCBgLi9vYnNpZGlhbkxpbmtVcGRhdGVzYCwgYC4vYmxvY2tzL3Byb3BUYWJsZXNgLCBgLi90ZW1wbGF0ZU1lcmdlYCwgYC4vdGVtcGxhdGVDb25mbGljdFByb21wdGAuXG48IS0tIC9pZDpmdW5jdGlvbi1lbnZpcm9ubWVudCAtLT5cbjwhLS0gb2RtOmZ1bmN0aW9uLWRldGFpbC1oYXNoOmZ1bmN0aW9uLWVudmlyb25tZW50OmFhMjRiOGYzZDM0ZWE4ODU0NmYzNTU1YWJhMjA3YzYxMmM5ZWY3ODQ0ZTIwY2M1ZTk0ZTk5ODVjNGMzYTk0NzcgLS0-XG5cbiMjIyBCdWdzXG5cblxuLS0tXG48YnI-XG48YnI-XG5cbiJdXQ -->
<!-- component-type:generic -->

<!-- odm:generated-baseline:eyJbXCJ1cGRhdGVDb21wb25lbnRUZW1wbGF0ZVwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjVmYTQ3OThjYzVjNWJkMDI0YjA4NTVmMGFjMjA3ZTQ1OTE4ODg5MjkwYjVmNTA3Zjk3NzYyMjMzOTljYTc2OGQiLCJzZWxlY3RlZCI6IjVmYTQ3OThjYzVjNWJkMDI0YjA4NTVmMGFjMjA3ZTQ1OTE4ODg5MjkwYjVmNTA3Zjk3NzYyMjMzOTljYTc2OGQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ1cGRhdGVDb21wb25lbnRUZW1wbGF0ZVwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJjZWRhMGIxZDg0Yzg4MmI5ZjUzMTZiYmVlNTcxOGM5NDdjZGE0ZjA3M2FlOGYyMDlhYWM0ZDAzZmQ4OWEwZDZiIiwic2VsZWN0ZWQiOiJjZWRhMGIxZDg0Yzg4MmI5ZjUzMTZiYmVlNTcxOGM5NDdjZGE0ZjA3M2FlOGYyMDlhYWM0ZDAzZmQ4OWEwZDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1widXBkYXRlQ29tcG9uZW50VGVtcGxhdGVcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ1cGRhdGVDb21wb25lbnRUZW1wbGF0ZVwiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1widXBkYXRlQ29tcG9uZW50VGVtcGxhdGVcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ1cGRhdGVDb21wb25lbnRUZW1wbGF0ZVwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiJhZDEwY2M3NGYzM2UzYTI5YzExMWY4ZDAzZmVhODcxYzA1NTE3OTc3ZGIzNmYzNzUyNTkzM2Y2MTFkY2RiYWFmIiwic2VsZWN0ZWQiOiJhZDEwY2M3NGYzM2UzYTI5YzExMWY4ZDAzZmVhODcxYzA1NTE3OTc3ZGIzNmYzNzUyNTkzM2Y2MTFkY2RiYWFmIiwiY29uZmlybWVkIjp0cnVlfSwiW1widXBkYXRlQ29tcG9uZW50VGVtcGxhdGVcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ1cGRhdGVDb21wb25lbnRUZW1wbGF0ZVwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiI0NjFlNjVlODVkMTNjOTkzMTI2ZWNlOWU3MjZjMzBhMzZhMGY2NTg0ZTk0ZTY1ODA4OWU5MTJkMTJhNzgxMDNmIiwic2VsZWN0ZWQiOiI0NjFlNjVlODVkMTNjOTkzMTI2ZWNlOWU3MjZjMzBhMzZhMGY2NTg0ZTk0ZTY1ODA4OWU5MTJkMTJhNzgxMDNmIiwiY29uZmlybWVkIjp0cnVlfSwiW1widXBkYXRlQ29tcG9uZW50VGVtcGxhdGVcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ1cGRhdGVDb21wb25lbnRUZW1wbGF0ZVwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiJjYzQwZTk4YTQ3NTg2OWE5NmQ2OTE5OWFkOTFkNjMxMGJjMjgxZmUwM2FiMGRlZjFkYWVkNDZkMjAxNTI2Zjk0Iiwic2VsZWN0ZWQiOiJjYzQwZTk4YTQ3NTg2OWE5NmQ2OTE5OWFkOTFkNjMxMGJjMjgxZmUwM2FiMGRlZjFkYWVkNDZkMjAxNTI2Zjk0IiwiY29uZmlybWVkIjp0cnVlfSwiW1widXBkYXRlQ29tcG9uZW50VGVtcGxhdGVcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ1cGRhdGVDb21wb25lbnRUZW1wbGF0ZVwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIyYWRlNzJjZGE4OGIyMDk1MDg3ZDk3OGIyYWViN2RhMWM3ODE2MDcwY2Q2YzljMzBmMDI1ZTA4YTBiZjA3YWJkIiwic2VsZWN0ZWQiOiIyYWRlNzJjZGE4OGIyMDk1MDg3ZDk3OGIyYWViN2RhMWM3ODE2MDcwY2Q2YzljMzBmMDI1ZTA4YTBiZjA3YWJkIiwiY29uZmlybWVkIjp0cnVlfSwiW1widXBkYXRlQ29tcG9uZW50VGVtcGxhdGVcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ1cGRhdGVDb21wb25lbnRUZW1wbGF0ZVwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiYTRiNTEwMjcwYjIzODFlMzM4ODIwYTM2ZjEzNzljMzE3OGUyZTYyMWQ1NGJmODcyMWFjY2JmNjY5NWQwNTBhOSIsInNlbGVjdGVkIjoiYTRiNTEwMjcwYjIzODFlMzM4ODIwYTM2ZjEzNzljMzE3OGUyZTYyMWQ1NGJmODcyMWFjY2JmNjY5NWQwNTBhOSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInVwZGF0ZUNvbXBvbmVudFRlbXBsYXRlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInVwZGF0ZUNvbXBvbmVudFRlbXBsYXRlXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInVwZGF0ZUNvbXBvbmVudFRlbXBsYXRlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ1cGRhdGVDb21wb25lbnRUZW1wbGF0ZVwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMDg1OWVhN2ZhNWMzMzNlYTRhZTkzYjYxNzcyMmI0YjZjNWRjMTZlZWQxMGU5YjJkMGUyZmQ5ZjE0MDZhYTkyOSIsInNlbGVjdGVkIjoiMDg1OWVhN2ZhNWMzMzNlYTRhZTkzYjYxNzcyMmI0YjZjNWRjMTZlZWQxMGU5YjJkMGUyZmQ5ZjE0MDZhYTkyOSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInVwZGF0ZUNvbXBvbmVudFRlbXBsYXRlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsInNlbGVjdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNjYWZmb2xkTmV3RG9jdW1lbnRhdGlvblwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6ImYzNTc4ODg1ODAyMGY4NzFlMTZiODkxNmEwZDEwZjAxMzA2YzRlZTBmMDJlYTkzYWQzMjNmY2Q4YjkxYzA0Y2YiLCJzZWxlY3RlZCI6ImYzNTc4ODg1ODAyMGY4NzFlMTZiODkxNmEwZDEwZjAxMzA2YzRlZTBmMDJlYTkzYWQzMjNmY2Q4YjkxYzA0Y2YiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzY2FmZm9sZE5ld0RvY3VtZW50YXRpb25cIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiYzJhMDMyZmNlODU4MjU0NjVjYzllMjU0MTk3MWM5MTMwYjNlZTFhOGM2OWJmMWY2MGU5MmI5NTZkNzFiMTI5ZCIsInNlbGVjdGVkIjoiYzJhMDMyZmNlODU4MjU0NjVjYzllMjU0MTk3MWM5MTMwYjNlZTFhOGM2OWJmMWY2MGU5MmI5NTZkNzFiMTI5ZCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNjYWZmb2xkTmV3RG9jdW1lbnRhdGlvblwiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNjYWZmb2xkTmV3RG9jdW1lbnRhdGlvblwiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2NhZmZvbGROZXdEb2N1bWVudGF0aW9uXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2NhZmZvbGROZXdEb2N1bWVudGF0aW9uXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6IjQ2MmU0MTM4ZjJmNjNjYTZiNTgyYmNlNGUzMWVhOTc3OTE5MTU4Yzc1MGNhNWMyYzVmZGFmZWY0NThhYWNhNTgiLCJzZWxlY3RlZCI6IjQ2MmU0MTM4ZjJmNjNjYTZiNTgyYmNlNGUzMWVhOTc3OTE5MTU4Yzc1MGNhNWMyYzVmZGFmZWY0NThhYWNhNTgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzY2FmZm9sZE5ld0RvY3VtZW50YXRpb25cIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzY2FmZm9sZE5ld0RvY3VtZW50YXRpb25cIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiOTJhOWE4ZjBhMzU5NGUwYzQzM2ExMzRkMmUyNGNlMGE4ODNkZjkxODdmYTlkMTQ5ZmI4ZDRmM2ZhNDY3OTA0ZSIsInNlbGVjdGVkIjoiOTJhOWE4ZjBhMzU5NGUwYzQzM2ExMzRkMmUyNGNlMGE4ODNkZjkxODdmYTlkMTQ5ZmI4ZDRmM2ZhNDY3OTA0ZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNjYWZmb2xkTmV3RG9jdW1lbnRhdGlvblwiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNjYWZmb2xkTmV3RG9jdW1lbnRhdGlvblwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI5NTU3YjdiMzFiMDg4ZTQ3YzRlNGZlNGZiYjBlM2MwN2ZiOTAxOGRhNTYyMDllNWZlN2IxMDFhYTYxODI0YTUwIiwic2VsZWN0ZWQiOiI5NTU3YjdiMzFiMDg4ZTQ3YzRlNGZlNGZiYjBlM2MwN2ZiOTAxOGRhNTYyMDllNWZlN2IxMDFhYTYxODI0YTUwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2NhZmZvbGROZXdEb2N1bWVudGF0aW9uXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2NhZmZvbGROZXdEb2N1bWVudGF0aW9uXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6ImFkNWRhZmUzY2E1NDlkYTY3NDM0MWVhYjJhYTNlZjFmOTAzMTgzODU5NmUzZjQxZWEyMjUyNWQ5YThiNGM5ZGUiLCJzZWxlY3RlZCI6ImFkNWRhZmUzY2E1NDlkYTY3NDM0MWVhYjJhYTNlZjFmOTAzMTgzODU5NmUzZjQxZWEyMjUyNWQ5YThiNGM5ZGUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzY2FmZm9sZE5ld0RvY3VtZW50YXRpb25cIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzY2FmZm9sZE5ld0RvY3VtZW50YXRpb25cIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6ImVkNjA4MzNmNjY1MDYzMWUwMTQxYzRiOWUyYmU2OThiZGViMmY4ZGZhZjE3YzVhMGU1MTllMGU2MmE2OTRlY2EiLCJzZWxlY3RlZCI6ImVkNjA4MzNmNjY1MDYzMWUwMTQxYzRiOWUyYmU2OThiZGViMmY4ZGZhZjE3YzVhMGU1MTllMGU2MmE2OTRlY2EiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzY2FmZm9sZE5ld0RvY3VtZW50YXRpb25cIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2NhZmZvbGROZXdEb2N1bWVudGF0aW9uXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNjYWZmb2xkTmV3RG9jdW1lbnRhdGlvblwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2NhZmZvbGROZXdEb2N1bWVudGF0aW9uXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJkMTdkMzJmZmMwZTBmZTRhMjhhMDI3ZmQ1NThkZjc1YjJiZjg5NzZkYmVmNjlmY2UwNzU1MTk0NWI0YmQ4ZmNhIiwic2VsZWN0ZWQiOiJkMTdkMzJmZmMwZTBmZTRhMjhhMDI3ZmQ1NThkZjc1YjJiZjg5NzZkYmVmNjlmY2UwNzU1MTk0NWI0YmQ4ZmNhIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2NhZmZvbGROZXdEb2N1bWVudGF0aW9uXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsInNlbGVjdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInVwZGF0ZURvY3VtZW50YXRpb25cIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiJhMTUyYjY4MjUzMTA5OWZlZjBhMjcwZTYyNDhkZDQxYmU2NTI3NjM1ZGYzNWI0YjE1M2EwYjhjNWY0MTZiZjc4Iiwic2VsZWN0ZWQiOiJhMTUyYjY4MjUzMTA5OWZlZjBhMjcwZTYyNDhkZDQxYmU2NTI3NjM1ZGYzNWI0YjE1M2EwYjhjNWY0MTZiZjc4IiwiY29uZmlybWVkIjp0cnVlfSwiW1widXBkYXRlRG9jdW1lbnRhdGlvblwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiIxZWU5ZjUzMTVmZDEyYWQyYWZlMzI3M2YxOTI0NWVkMjIyZjdiOGE5MDcxMzllOTVlMjkzYWEyOTI1YmQ2Yzg1Iiwic2VsZWN0ZWQiOiIxZWU5ZjUzMTVmZDEyYWQyYWZlMzI3M2YxOTI0NWVkMjIyZjdiOGE5MDcxMzllOTVlMjkzYWEyOTI1YmQ2Yzg1IiwiY29uZmlybWVkIjp0cnVlfSwiW1widXBkYXRlRG9jdW1lbnRhdGlvblwiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInVwZGF0ZURvY3VtZW50YXRpb25cIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInVwZGF0ZURvY3VtZW50YXRpb25cIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ1cGRhdGVEb2N1bWVudGF0aW9uXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6IjNlNmY4NmIyYTYyY2U4OTExZjQxNjY0OWIxYjA0NWUyMmM4NzEwZGJmMmY2Y2U2NTY0ZDUxM2MzYzdhMGIzMjIiLCJzZWxlY3RlZCI6IjNlNmY4NmIyYTYyY2U4OTExZjQxNjY0OWIxYjA0NWUyMmM4NzEwZGJmMmY2Y2U2NTY0ZDUxM2MzYzdhMGIzMjIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ1cGRhdGVEb2N1bWVudGF0aW9uXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1widXBkYXRlRG9jdW1lbnRhdGlvblwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiI5MmE5YThmMGEzNTk0ZTBjNDMzYTEzNGQyZTI0Y2UwYTg4M2RmOTE4N2ZhOWQxNDlmYjhkNGYzZmE0Njc5MDRlIiwic2VsZWN0ZWQiOiI5MmE5YThmMGEzNTk0ZTBjNDMzYTEzNGQyZTI0Y2UwYTg4M2RmOTE4N2ZhOWQxNDlmYjhkNGYzZmE0Njc5MDRlIiwiY29uZmlybWVkIjp0cnVlfSwiW1widXBkYXRlRG9jdW1lbnRhdGlvblwiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInVwZGF0ZURvY3VtZW50YXRpb25cIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNmM1Y2QxMWYyYTI3YjExNTRmNWYxNmU1ZWM1YzJhNTQ3MTAwNjQ2YzNlYjBlMDk3YjcwYzEwNzUyNTZmOTFkNCIsInNlbGVjdGVkIjoiNmM1Y2QxMWYyYTI3YjExNTRmNWYxNmU1ZWM1YzJhNTQ3MTAwNjQ2YzNlYjBlMDk3YjcwYzEwNzUyNTZmOTFkNCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInVwZGF0ZURvY3VtZW50YXRpb25cIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ1cGRhdGVEb2N1bWVudGF0aW9uXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjA1ZGU0ZDQzNmQ4ZGM1MWYzMjc2YjgzM2Y1YjFlYjdmMzUzOTYyNTNkNzEwMTg4NmIyZjk5MmY5NDNkOWNkOWUiLCJzZWxlY3RlZCI6IjA1ZGU0ZDQzNmQ4ZGM1MWYzMjc2YjgzM2Y1YjFlYjdmMzUzOTYyNTNkNzEwMTg4NmIyZjk5MmY5NDNkOWNkOWUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ1cGRhdGVEb2N1bWVudGF0aW9uXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1widXBkYXRlRG9jdW1lbnRhdGlvblwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiNTBiMTFmYzRmZDhlYWQwMTc0YWJjODNkOTU5YjhkM2JjMjM0YTU3Njk1NTExZjU3YmUzNTdhMTk1ODIzNjM5NCIsInNlbGVjdGVkIjoiNTBiMTFmYzRmZDhlYWQwMTc0YWJjODNkOTU5YjhkM2JjMjM0YTU3Njk1NTExZjU3YmUzNTdhMTk1ODIzNjM5NCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInVwZGF0ZURvY3VtZW50YXRpb25cIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1widXBkYXRlRG9jdW1lbnRhdGlvblwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ1cGRhdGVEb2N1bWVudGF0aW9uXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ1cGRhdGVEb2N1bWVudGF0aW9uXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJhYTI0YjhmM2QzNGVhODg1NDZmMzU1NWFiYTIwN2M2MTJjOWVmNzg0NGUyMGNjNWU5NGU5OTg1YzRjM2E5NDc3Iiwic2VsZWN0ZWQiOiJhYTI0YjhmM2QzNGVhODg1NDZmMzU1NWFiYTIwN2M2MTJjOWVmNzg0NGUyMGNjNWU5NGU5OTg1YzRjM2E5NDc3IiwiY29uZmlybWVkIjp0cnVlfSwiW1widXBkYXRlRG9jdW1lbnRhdGlvblwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjY2NzVmMDlkNDgwYjA4ZGQ3MmZmOTJjZWU3ZTBkMmZmYjMxOGEzODcyZjc2OWY0NTU5ZjUwOTU3MzJmMjQwYjkiLCJzZWxlY3RlZCI6IjY2NzVmMDlkNDgwYjA4ZGQ3MmZmOTJjZWU3ZTBkMmZmYjMxOGEzODcyZjc2OWY0NTU5ZjUwOTU3MzJmMjQwYjkiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzY2FmZm9sZE5ld0RvY1wiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6ImViMGVlMWQzYTQyZTMyZDgyNTlmYmMxMWNlMzg3ZjRiNjdlNGEwMjQyMTBmOGFkMTA5NjM5ZGNmMGI0Y2Y0MGIiLCJzZWxlY3RlZCI6ImViMGVlMWQzYTQyZTMyZDgyNTlmYmMxMWNlMzg3ZjRiNjdlNGEwMjQyMTBmOGFkMTA5NjM5ZGNmMGI0Y2Y0MGIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzY2FmZm9sZE5ld0RvY1wiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJjMmEwMzJmY2U4NTgyNTQ2NWNjOWUyNTQxOTcxYzkxMzBiM2VlMWE4YzY5YmYxZjYwZTkyYjk1NmQ3MWIxMjlkIiwic2VsZWN0ZWQiOiJjMmEwMzJmY2U4NTgyNTQ2NWNjOWUyNTQxOTcxYzkxMzBiM2VlMWE4YzY5YmYxZjYwZTkyYjk1NmQ3MWIxMjlkIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2NhZmZvbGROZXdEb2NcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzY2FmZm9sZE5ld0RvY1wiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2NhZmZvbGROZXdEb2NcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzY2FmZm9sZE5ld0RvY1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI0NjJlNDEzOGYyZjYzY2E2YjU4MmJjZTRlMzFlYTk3NzkxOTE1OGM3NTBjYTVjMmM1ZmRhZmVmNDU4YWFjYTU4Iiwic2VsZWN0ZWQiOiI0NjJlNDEzOGYyZjYzY2E2YjU4MmJjZTRlMzFlYTk3NzkxOTE1OGM3NTBjYTVjMmM1ZmRhZmVmNDU4YWFjYTU4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2NhZmZvbGROZXdEb2NcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzY2FmZm9sZE5ld0RvY1wiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiI5MmE5YThmMGEzNTk0ZTBjNDMzYTEzNGQyZTI0Y2UwYTg4M2RmOTE4N2ZhOWQxNDlmYjhkNGYzZmE0Njc5MDRlIiwic2VsZWN0ZWQiOiI5MmE5YThmMGEzNTk0ZTBjNDMzYTEzNGQyZTI0Y2UwYTg4M2RmOTE4N2ZhOWQxNDlmYjhkNGYzZmE0Njc5MDRlIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2NhZmZvbGROZXdEb2NcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzY2FmZm9sZE5ld0RvY1wiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI5NTU3YjdiMzFiMDg4ZTQ3YzRlNGZlNGZiYjBlM2MwN2ZiOTAxOGRhNTYyMDllNWZlN2IxMDFhYTYxODI0YTUwIiwic2VsZWN0ZWQiOiI5NTU3YjdiMzFiMDg4ZTQ3YzRlNGZlNGZiYjBlM2MwN2ZiOTAxOGRhNTYyMDllNWZlN2IxMDFhYTYxODI0YTUwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2NhZmZvbGROZXdEb2NcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzY2FmZm9sZE5ld0RvY1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJhZDk3ZjM5YjNhNzkwMTNiMWMzNmMxMzJkMGJjMWQzODA0NDNjOTQ1MmZlN2U0ZjY5NTgyMDk0OTAwNTNmZTc4Iiwic2VsZWN0ZWQiOiJhZDk3ZjM5YjNhNzkwMTNiMWMzNmMxMzJkMGJjMWQzODA0NDNjOTQ1MmZlN2U0ZjY5NTgyMDk0OTAwNTNmZTc4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2NhZmZvbGROZXdEb2NcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzY2FmZm9sZE5ld0RvY1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiZWQ2MDgzM2Y2NjUwNjMxZTAxNDFjNGI5ZTJiZTY5OGJkZWIyZjhkZmFmMTdjNWEwZTUxOWUwZTYyYTY5NGVjYSIsInNlbGVjdGVkIjoiZWQ2MDgzM2Y2NjUwNjMxZTAxNDFjNGI5ZTJiZTY5OGJkZWIyZjhkZmFmMTdjNWEwZTUxOWUwZTYyYTY5NGVjYSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNjYWZmb2xkTmV3RG9jXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNjYWZmb2xkTmV3RG9jXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNjYWZmb2xkTmV3RG9jXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzY2FmZm9sZE5ld0RvY1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiZDE3ZDMyZmZjMGUwZmU0YTI4YTAyN2ZkNTU4ZGY3NWIyYmY4OTc2ZGJlZjY5ZmNlMDc1NTE5NDViNGJkOGZjYSIsInNlbGVjdGVkIjoiZDE3ZDMyZmZjMGUwZmU0YTI4YTAyN2ZkNTU4ZGY3NWIyYmY4OTc2ZGJlZjY5ZmNlMDc1NTE5NDViNGJkOGZjYSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNjYWZmb2xkTmV3RG9jXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsInNlbGVjdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInVwZGF0ZURvY1wiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6ImRjNWM2YTExOWVjZDEyN2EwYzliNzUwM2Q2NTgzMmFlNmViNDAwNTdiMjIxMTZjZmIyODdlODU1YmM0NTkwZmUiLCJzZWxlY3RlZCI6ImRjNWM2YTExOWVjZDEyN2EwYzliNzUwM2Q2NTgzMmFlNmViNDAwNTdiMjIxMTZjZmIyODdlODU1YmM0NTkwZmUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ1cGRhdGVEb2NcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiMWVlOWY1MzE1ZmQxMmFkMmFmZTMyNzNmMTkyNDVlZDIyMmY3YjhhOTA3MTM5ZTk1ZTI5M2FhMjkyNWJkNmM4NSIsInNlbGVjdGVkIjoiMWVlOWY1MzE1ZmQxMmFkMmFmZTMyNzNmMTkyNDVlZDIyMmY3YjhhOTA3MTM5ZTk1ZTI5M2FhMjkyNWJkNmM4NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInVwZGF0ZURvY1wiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInVwZGF0ZURvY1wiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1widXBkYXRlRG9jXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1widXBkYXRlRG9jXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6IjNlNmY4NmIyYTYyY2U4OTExZjQxNjY0OWIxYjA0NWUyMmM4NzEwZGJmMmY2Y2U2NTY0ZDUxM2MzYzdhMGIzMjIiLCJzZWxlY3RlZCI6IjNlNmY4NmIyYTYyY2U4OTExZjQxNjY0OWIxYjA0NWUyMmM4NzEwZGJmMmY2Y2U2NTY0ZDUxM2MzYzdhMGIzMjIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ1cGRhdGVEb2NcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ1cGRhdGVEb2NcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiOTJhOWE4ZjBhMzU5NGUwYzQzM2ExMzRkMmUyNGNlMGE4ODNkZjkxODdmYTlkMTQ5ZmI4ZDRmM2ZhNDY3OTA0ZSIsInNlbGVjdGVkIjoiOTJhOWE4ZjBhMzU5NGUwYzQzM2ExMzRkMmUyNGNlMGE4ODNkZjkxODdmYTlkMTQ5ZmI4ZDRmM2ZhNDY3OTA0ZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInVwZGF0ZURvY1wiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInVwZGF0ZURvY1wiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI2YzVjZDExZjJhMjdiMTE1NGY1ZjE2ZTVlYzVjMmE1NDcxMDA2NDZjM2ViMGUwOTdiNzBjMTA3NTI1NmY5MWQ0Iiwic2VsZWN0ZWQiOiI2YzVjZDExZjJhMjdiMTE1NGY1ZjE2ZTVlYzVjMmE1NDcxMDA2NDZjM2ViMGUwOTdiNzBjMTA3NTI1NmY5MWQ0IiwiY29uZmlybWVkIjp0cnVlfSwiW1widXBkYXRlRG9jXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1widXBkYXRlRG9jXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjIxNjg5YTRkMjVlNzk3NzI2NmE1YWUxNjhlZGUzOWIyMWJlYTA2NDE0ZmIwYTU0MTg2Yjk5MzFmNmZhN2IwMDUiLCJzZWxlY3RlZCI6IjIxNjg5YTRkMjVlNzk3NzI2NmE1YWUxNjhlZGUzOWIyMWJlYTA2NDE0ZmIwYTU0MTg2Yjk5MzFmNmZhN2IwMDUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ1cGRhdGVEb2NcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ1cGRhdGVEb2NcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjY2NDZjYzRiYTQ2YjE1YmI5ODg4OGEzYjVkM2Y0MWFmNjI4MTBjNGEyMWM1MTE1MDJjNTc3MTk2NGIyOTNhNGIiLCJzZWxlY3RlZCI6IjY2NDZjYzRiYTQ2YjE1YmI5ODg4OGEzYjVkM2Y0MWFmNjI4MTBjNGEyMWM1MTE1MDJjNTc3MTk2NGIyOTNhNGIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ1cGRhdGVEb2NcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1widXBkYXRlRG9jXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInVwZGF0ZURvY1wiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1widXBkYXRlRG9jXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJhYTI0YjhmM2QzNGVhODg1NDZmMzU1NWFiYTIwN2M2MTJjOWVmNzg0NGUyMGNjNWU5NGU5OTg1YzRjM2E5NDc3Iiwic2VsZWN0ZWQiOiJhYTI0YjhmM2QzNGVhODg1NDZmMzU1NWFiYTIwN2M2MTJjOWVmNzg0NGUyMGNjNWU5NGU5OTg1YzRjM2E5NDc3IiwiY29uZmlybWVkIjp0cnVlfSwiW1widXBkYXRlRG9jXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNjY3NWYwOWQ0ODBiMDhkZDcyZmY5MmNlZTdlMGQyZmZiMzE4YTM4NzJmNzY5ZjQ1NTlmNTA5NTczMmYyNDBiOSIsInNlbGVjdGVkIjoiNjY3NWYwOWQ0ODBiMDhkZDcyZmY5MmNlZTdlMGQyZmZiMzE4YTM4NzJmNzY5ZjQ1NTlmNTA5NTczMmYyNDBiOSIsImNvbmZpcm1lZCI6dHJ1ZX19 -->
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
