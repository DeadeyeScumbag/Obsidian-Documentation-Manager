---
fileName: "[dashboardDocumentMessages.ts](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/views/dashboardDocumentMessages.ts)"
componentType: generic
Status: alpha
Platforms: Both
lastReviewed: 2026-12-13
reviewedBy: ""
Author:
  - deadman
whereUsed:
  - "[documentationPanel](src/views/documentationPanel.md)"
---
# handleDashboardDocMessage
---
<!-- id:functionDescription -->
Handles messages sent from the dashboard related to document actions.
<!-- /id:functionDescription -->
<!-- odm:description-hash:2a87f3cb2841aa0076fe38fd5c8c20186274373f95698cd81921ffb3ad2eadec -->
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
<!-- id:propsTable.type -->
<tr>
<!-- id:propsTable.type.name -->
<td style="vertical-align: middle;"><code>type</code></td>
<!-- /id:propsTable.type.name -->
<!-- id:propsTable.type.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.type.type -->
<!-- id:propsTable.type.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.type.req -->
<!-- id:propsTable.type.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.type.default -->
<!-- id:propsTable.type.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.type.desciption -->
</tr>
<!-- /id:propsTable.type -->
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
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.filePath.desciption -->
</tr>
<!-- /id:propsTable.filePath -->
<!-- id:propsTable.context -->
<tr>
<!-- id:propsTable.context.name -->
<td style="vertical-align: middle;"><code>context</code></td>
<!-- /id:propsTable.context.name -->
<!-- id:propsTable.context.type -->
<td style="vertical-align: middle; text-align: center;"><code>WebviewMessageContext</code></td>
<!-- /id:propsTable.context.type -->
<!-- id:propsTable.context.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.context.req -->
<!-- id:propsTable.context.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.context.default -->
<!-- id:propsTable.context.desciption -->
<td style="vertical-align: middle;">The context of the webview message, including state and utility functions.</td>
<!-- /id:propsTable.context.desciption -->
</tr>
<!-- /id:propsTable.context -->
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
handleDashboardDocMessage(message, context);
```
<!-- /id:example -->
<!-- odm:example-hash:b5674ac8eb82fe4c12a39b6ab5a657765e9a63716672e8f6f9016cbe429e79a1 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `openInObsidian(message.filePath)
      .then(() =>
        view.webview.postMessage({ type: "openResult", success: true }),
      )
      .catch`, `openInObsidian(message.filePath)
      .then`, `openInObsidian`, `state.saveQueue
      .then(async () => {
        const pair = await getActiveDocPair();
        if (!pair || pair.markdownPath !== filePath)
          throw new Error("The active file changed. Refresh the panel.");
        const activeDoc = vscode.window.activeTextEditor?.document;
        const source =
          activeDoc?.uri.fsPath === pair.sourcePath
            ? activeDoc
            : await vscode.workspace.openTextDocument(
                vscode.Uri.file(pair.sourcePath),
              );
        const currentPair = await getActiveDocPair();
        if (!matchesDocPair(currentPair, pair.sourcePath, filePath))
          throw new Error("The active file changed. Refresh the panel.");
        await syncFileDoc(source);
        await view.webview.postMessage({
          type: "syncDocumentResult",
          filePath,
          success: true,
        });
      })
      .catch`, `state.saveQueue
      .then`, `state.saveQueue
      .then(async () => {
        if (!storage)
          throw new Error("Document backup storage is unavailable.");
        const pair = await restoreDoc(filePath, storage);
        if (pair) {
          refreshHealthFinding(pair.sourcePath, filePath);
          refreshRoot(filePath);
          update(true);
        }
        await view.webview.postMessage({
          type: "restoreDocumentResult",
          filePath,
          success: true,
          cancelled: !pair,
        });
      })
      .catch`, ``state.saveQueue
      .then(async () => {
        if (!storage)
          throw new Error("Component suggestion storage is unavailable.");
        const pair = await getActiveDocPair();
        if (!pair || pair.markdownPath !== filePath)
          throw new Error("The active file changed.");
        const current = await getActivePropertiesState(getAccountName, storage);
        if (current.componentSuggestion !== suggestion)
          throw new Error(
            "The component suggestion changed. Refresh the panel.",
          );
        const currentPair = await getActiveDocPair();
        if (!matchesDocPair(currentPair, pair.sourcePath, filePath))
          throw new Error("The active file changed.");
        const cancelled = accept
          ? await saveProperties(filePath, { componentType: suggestion })
          : undefined;
        if (!accept)
          await storage.update(
            `componentSuggestion:${pair.sourcePath}`,
            suggestion,
          );
        update(true);
        await view.webview.postMessage({
          type: "componentSuggestionResult",
          filePath,
          success: true,
          cancelled: cancelled !== undefined,
        });
      })
      .catch``, `Number.isInteger`, `state.saveQueue
      .then(() => saveTask(filePath, line, source, checked))
      .then(async () => {
        state.editorVersion++;
        const task = state.cachedPropertiesState.completionTasks?.find(
          (item) => item.line === line && item.source === source,
        );
        if (task) {
          state.cachedPropertiesState = applyPendingTask(
            state.cachedPropertiesState,
            { filePath, task, checked },
          );
        }
        update(true);
        if (
          state.activeDocumentationRoot &&
          isInsideRoot(state.activeDocumentationRoot, filePath)
        ) {
          refreshRoot(filePath);
        }
        await view.webview.postMessage({
          type: "taskSaveResult",
          filePath,
          line,
          success: true,
        });
      })
      .catch`, `state.saveQueue
      .then(() => saveTask(filePath, line, source, checked))
      .then`, `isDocPropertyDefinition`, `state.saveQueue
      .then(() =>
        saveProperties(filePath, { [name]: field.default }, { name, field }),
      )
      .then(async () => {
        await view.webview.postMessage({
          type: "addPropertyResult",
          filePath,
          requestId,
          success: true,
        });
        update(true);
      })
      .catch`, `state.saveQueue
      .then(() =>
        saveProperties(filePath, { [name]: field.default }, { name, field }),
      )
      .then`, `state.saveQueue
      .then(() => saveProperties(filePath, {}, undefined, name))
      .then(async () => {
        await view.webview.postMessage({
          type: "removePropertyResult",
          filePath,
          requestId,
          success: true,
        });
        update(true);
      })
      .catch`, `state.saveQueue
      .then(() => saveProperties(filePath, {}, undefined, name))
      .then`, `isPropertyValues`, `state.saveQueue
    .then(() => saveProperties(filePath, values))
    .then(async (cancelledType) => {
      await view.webview.postMessage({
        type: "saveResult",
        revision,
        success: true,
        ...(cancelledType !== undefined
          ? { cancelled: true, previousComponentType: cancelledType }
          : {}),
      });
      update(true);
    })
    .catch`, `state.saveQueue
    .then(() => saveProperties(filePath, values))
    .then`, `state.saveQueue
    .then`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:86cae434ed45c3dafbbdf667db208a3052df08355048195872ad1922e01a9a00 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `./documentActions`, `vscode`, `./documentPair`, `../commands/docSync`, `./restoreDocument`, `./documentProperties`, `./taskChanges`, `../fileSync/paths`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:92f80a9e6f336fc4c202b65498f11a661f7d17fbff4699252b38c562f8574984 -->



---
<br>
<br>

<!-- odm:excluded-functions:W1siaGFuZGxlRGFzaGJvYXJkRG9jdW1lbnRNZXNzYWdlIiwiIyBoYW5kbGVEYXNoYm9hcmREb2N1bWVudE1lc3NhZ2Vcbi0tLVxuPCEtLSBpZDpmdW5jdGlvbkRlc2NyaXB0aW9uIC0tPlxuSGFuZGxlcyBtZXNzYWdlcyBzZW50IGZyb20gdGhlIGRhc2hib2FyZCByZWxhdGVkIHRvIGRvY3VtZW50IGFjdGlvbnMuXG48IS0tIC9pZDpmdW5jdGlvbkRlc2NyaXB0aW9uIC0tPlxuPCEtLSBvZG06ZGVzY3JpcHRpb24taGFzaDoyYTg3ZjNjYjI4NDFhYTAwNzZmZTM4ZmQ1YzhjMjAxODYyNzQzNzNmOTU2OThjZDgxOTIxZmZiM2FkMmVhZGVjIC0tPlxuIyMgUHJvcGVydGllc1xuLS0tXG48IS0tIGlkOmV4dGVuZHMgLS0-XG5cbjwhLS0gL2lkOmV4dGVuZHMgLS0-XG48IS0tIGlkOnByb3BzVGFibGUgLS0-XG48dGFibGU-XG48IS0tIGlkOnByb3BzVGFibGUuaGVhZGVyIC0tPlxuPHRyPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWRlci5uYW1lIC0tPlxuPHRoIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTtcIj5OYW1lPC90aD5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhZGVyLm5hbWUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuaGVhZGVyLnR5cGUgLS0-XG48dGggc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-VHlwZTwvdGg-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmhlYWRlci50eXBlIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWRlci5yZXF1aXJlZCAtLT5cbjx0aCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj5SZXF1aXJlZDwvdGg-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmhlYWRlci5yZXF1aXJlZCAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFkZXIuZGVmYXVsdCAtLT5cbjx0aCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj5EZWZhdWx0PC90aD5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhZGVyLmRlZmF1bHQgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuaGVhZGVyLmRlc2NyaXB0aW9uIC0tPlxuPHRoIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTtcIj5EZXNjcmlwdGlvbjwvdGg-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmhlYWRlci5kZXNjcmlwdGlvbiAtLT5cbjwvdHI-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmhlYWRlciAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS50eXBlIC0tPlxuPHRyPlxuPCEtLSBpZDpwcm9wc1RhYmxlLnR5cGUubmFtZSAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-PGNvZGU-dHlwZTwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS50eXBlLm5hbWUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUudHlwZS50eXBlIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPnN0cmluZzwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS50eXBlLnR5cGUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUudHlwZS5yZXEgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-dHJ1ZTwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS50eXBlLnJlcSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS50eXBlLmRlZmF1bHQgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-LTwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS50eXBlLmRlZmF1bHQgLS0-XG48IS0tIGlkOnByb3BzVGFibGUudHlwZS5kZXNjaXB0aW9uIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTtcIj48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS50eXBlLmRlc2NpcHRpb24gLS0-XG48L3RyPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS50eXBlIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmZpbGVQYXRoIC0tPlxuPHRyPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmZpbGVQYXRoLm5hbWUgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPjxjb2RlPmZpbGVQYXRoPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmZpbGVQYXRoLm5hbWUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuZmlsZVBhdGgudHlwZSAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj48Y29kZT5zdHJpbmc8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUuZmlsZVBhdGgudHlwZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5maWxlUGF0aC5yZXEgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-dHJ1ZTwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5maWxlUGF0aC5yZXEgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuZmlsZVBhdGguZGVmYXVsdCAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj48Y29kZT4tPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmZpbGVQYXRoLmRlZmF1bHQgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuZmlsZVBhdGguZGVzY2lwdGlvbiAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUuZmlsZVBhdGguZGVzY2lwdGlvbiAtLT5cbjwvdHI-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmZpbGVQYXRoIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmNvbnRleHQgLS0-XG48dHI-XG48IS0tIGlkOnByb3BzVGFibGUuY29udGV4dC5uYW1lIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTtcIj48Y29kZT5jb250ZXh0PC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmNvbnRleHQubmFtZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5jb250ZXh0LnR5cGUgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-V2Vidmlld01lc3NhZ2VDb250ZXh0PC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmNvbnRleHQudHlwZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5jb250ZXh0LnJlcSAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj48Y29kZT50cnVlPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmNvbnRleHQucmVxIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmNvbnRleHQuZGVmYXVsdCAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj48Y29kZT4tPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmNvbnRleHQuZGVmYXVsdCAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5jb250ZXh0LmRlc2NpcHRpb24gLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPlRoZSBjb250ZXh0IG9mIHRoZSB3ZWJ2aWV3IG1lc3NhZ2UsIGluY2x1ZGluZyBzdGF0ZSBhbmQgdXRpbGl0eSBmdW5jdGlvbnMuPC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUuY29udGV4dC5kZXNjaXB0aW9uIC0tPlxuPC90cj5cbjwhLS0gL2lkOnByb3BzVGFibGUuY29udGV4dCAtLT5cbjwvdGFibGU-XG48IS0tIC9pZDpwcm9wc1RhYmxlIC0tPlxuXG48IS0tIGlkOnJldHVybnMgLS0-XG4jIyMgUmV0dXJuczogdm9pZFxuPCEtLSAvaWQ6cmV0dXJucyAtLT5cbjwhLS0gaWQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlscyAtLT5cbk5lZWRzIHJldmlldy5cbjwhLS0gL2lkOmZ1bmN0aW9uLXJldHVybkRldGFpbHMgLS0-XG48IS0tIG9kbTpmdW5jdGlvbi1kZXRhaWwtaGFzaDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzOmMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIgLS0-XG5cbjwhLS0gaWQ6ZXhhbXBsZSAtLT5cbiMjIyBVc2FnZSBleGFtcGxlXG5cbmBgYHRzXG4vLyBSZXBsYWNlIGFyZ3VtZW50IHBsYWNlaG9sZGVycyB3aXRoIHZhbHVlcyBmcm9tIHlvdXIgYXBwbGljYXRpb24uXG5oYW5kbGVEYXNoYm9hcmREb2N1bWVudE1lc3NhZ2UobWVzc2FnZSwgY29udGV4dCk7XG5gYGBcbjwhLS0gL2lkOmV4YW1wbGUgLS0-XG48IS0tIG9kbTpleGFtcGxlLWhhc2g6ZjkwNjgyYzgyMjU3NTY3YmJmNWY0ZjYwMjQwZWIyMjNkM2E5MGZlODhkOGU1OTc3ZDRlYzg4Yjk0OWRkMGFlNiAtLT5cblxuIyMjIFNpZGUgZWZmZWN0c1xuXG48IS0tIGlkOmZ1bmN0aW9uLXNpZGVFZmZlY3RzIC0tPlxuTmVlZHMgcmV2aWV3LiBPYnNlcnZlZCBjYWxsczogYG9wZW5Jbk9ic2lkaWFuKG1lc3NhZ2UuZmlsZVBhdGgpXG4gICAgICAudGhlbigoKSA9PlxuICAgICAgICB2aWV3LndlYnZpZXcucG9zdE1lc3NhZ2UoeyB0eXBlOiBcIm9wZW5SZXN1bHRcIiwgc3VjY2VzczogdHJ1ZSB9KSxcbiAgICAgIClcbiAgICAgIC5jYXRjaGAsIGBvcGVuSW5PYnNpZGlhbihtZXNzYWdlLmZpbGVQYXRoKVxuICAgICAgLnRoZW5gLCBgb3BlbkluT2JzaWRpYW5gLCBgc3RhdGUuc2F2ZVF1ZXVlXG4gICAgICAudGhlbihhc3luYyAoKSA9PiB7XG4gICAgICAgIGNvbnN0IHBhaXIgPSBhd2FpdCBnZXRBY3RpdmVEb2N1bWVudFBhaXIoKTtcbiAgICAgICAgaWYgKCFwYWlyIHx8IHBhaXIubWFya2Rvd25QYXRoICE9PSBmaWxlUGF0aClcbiAgICAgICAgICB0aHJvdyBuZXcgRXJyb3IoXCJUaGUgYWN0aXZlIGZpbGUgY2hhbmdlZC4gUmVmcmVzaCB0aGUgcGFuZWwuXCIpO1xuICAgICAgICBjb25zdCBhY3RpdmVEb2N1bWVudCA9IHZzY29kZS53aW5kb3cuYWN0aXZlVGV4dEVkaXRvcj8uZG9jdW1lbnQ7XG4gICAgICAgIGNvbnN0IHNvdXJjZSA9XG4gICAgICAgICAgYWN0aXZlRG9jdW1lbnQ_LnVyaS5mc1BhdGggPT09IHBhaXIuc291cmNlUGF0aFxuICAgICAgICAgICAgPyBhY3RpdmVEb2N1bWVudFxuICAgICAgICAgICAgOiBhd2FpdCB2c2NvZGUud29ya3NwYWNlLm9wZW5UZXh0RG9jdW1lbnQoXG4gICAgICAgICAgICAgICAgdnNjb2RlLlVyaS5maWxlKHBhaXIuc291cmNlUGF0aCksXG4gICAgICAgICAgICAgICk7XG4gICAgICAgIGNvbnN0IGN1cnJlbnRQYWlyID0gYXdhaXQgZ2V0QWN0aXZlRG9jdW1lbnRQYWlyKCk7XG4gICAgICAgIGlmICghbWF0Y2hlc0RvY3VtZW50UGFpcihjdXJyZW50UGFpciwgcGFpci5zb3VyY2VQYXRoLCBmaWxlUGF0aCkpXG4gICAgICAgICAgdGhyb3cgbmV3IEVycm9yKFwiVGhlIGFjdGl2ZSBmaWxlIGNoYW5nZWQuIFJlZnJlc2ggdGhlIHBhbmVsLlwiKTtcbiAgICAgICAgYXdhaXQgc3luY0ZpbGVEb2N1bWVudGF0aW9uKHNvdXJjZSk7XG4gICAgICAgIGF3YWl0IHZpZXcud2Vidmlldy5wb3N0TWVzc2FnZSh7XG4gICAgICAgICAgdHlwZTogXCJzeW5jRG9jdW1lbnRSZXN1bHRcIixcbiAgICAgICAgICBmaWxlUGF0aCxcbiAgICAgICAgICBzdWNjZXNzOiB0cnVlLFxuICAgICAgICB9KTtcbiAgICAgIH0pXG4gICAgICAuY2F0Y2hgLCBgc3RhdGUuc2F2ZVF1ZXVlXG4gICAgICAudGhlbmAsIGBzdGF0ZS5zYXZlUXVldWVcbiAgICAgIC50aGVuKGFzeW5jICgpID0-IHtcbiAgICAgICAgaWYgKCFzdG9yYWdlKVxuICAgICAgICAgIHRocm93IG5ldyBFcnJvcihcIkRvY3VtZW50IGJhY2t1cCBzdG9yYWdlIGlzIHVuYXZhaWxhYmxlLlwiKTtcbiAgICAgICAgY29uc3QgcGFpciA9IGF3YWl0IHJlc3RvcmVEb2N1bWVudChmaWxlUGF0aCwgc3RvcmFnZSk7XG4gICAgICAgIGlmIChwYWlyKSB7XG4gICAgICAgICAgcmVmcmVzaEhlYWx0aEZpbmRpbmcocGFpci5zb3VyY2VQYXRoLCBmaWxlUGF0aCk7XG4gICAgICAgICAgcmVmcmVzaFJvb3QoZmlsZVBhdGgpO1xuICAgICAgICAgIHVwZGF0ZSh0cnVlKTtcbiAgICAgICAgfVxuICAgICAgICBhd2FpdCB2aWV3LndlYnZpZXcucG9zdE1lc3NhZ2Uoe1xuICAgICAgICAgIHR5cGU6IFwicmVzdG9yZURvY3VtZW50UmVzdWx0XCIsXG4gICAgICAgICAgZmlsZVBhdGgsXG4gICAgICAgICAgc3VjY2VzczogdHJ1ZSxcbiAgICAgICAgICBjYW5jZWxsZWQ6ICFwYWlyLFxuICAgICAgICB9KTtcbiAgICAgIH0pXG4gICAgICAuY2F0Y2hgLCBgYHN0YXRlLnNhdmVRdWV1ZVxuICAgICAgLnRoZW4oYXN5bmMgKCkgPT4ge1xuICAgICAgICBpZiAoIXN0b3JhZ2UpXG4gICAgICAgICAgdGhyb3cgbmV3IEVycm9yKFwiQ29tcG9uZW50IHN1Z2dlc3Rpb24gc3RvcmFnZSBpcyB1bmF2YWlsYWJsZS5cIik7XG4gICAgICAgIGNvbnN0IHBhaXIgPSBhd2FpdCBnZXRBY3RpdmVEb2N1bWVudFBhaXIoKTtcbiAgICAgICAgaWYgKCFwYWlyIHx8IHBhaXIubWFya2Rvd25QYXRoICE9PSBmaWxlUGF0aClcbiAgICAgICAgICB0aHJvdyBuZXcgRXJyb3IoXCJUaGUgYWN0aXZlIGZpbGUgY2hhbmdlZC5cIik7XG4gICAgICAgIGNvbnN0IGN1cnJlbnQgPSBhd2FpdCBnZXRBY3RpdmVQcm9wZXJ0aWVzU3RhdGUoZ2V0QWNjb3VudE5hbWUsIHN0b3JhZ2UpO1xuICAgICAgICBpZiAoY3VycmVudC5jb21wb25lbnRTdWdnZXN0aW9uICE9PSBzdWdnZXN0aW9uKVxuICAgICAgICAgIHRocm93IG5ldyBFcnJvcihcbiAgICAgICAgICAgIFwiVGhlIGNvbXBvbmVudCBzdWdnZXN0aW9uIGNoYW5nZWQuIFJlZnJlc2ggdGhlIHBhbmVsLlwiLFxuICAgICAgICAgICk7XG4gICAgICAgIGNvbnN0IGN1cnJlbnRQYWlyID0gYXdhaXQgZ2V0QWN0aXZlRG9jdW1lbnRQYWlyKCk7XG4gICAgICAgIGlmICghbWF0Y2hlc0RvY3VtZW50UGFpcihjdXJyZW50UGFpciwgcGFpci5zb3VyY2VQYXRoLCBmaWxlUGF0aCkpXG4gICAgICAgICAgdGhyb3cgbmV3IEVycm9yKFwiVGhlIGFjdGl2ZSBmaWxlIGNoYW5nZWQuXCIpO1xuICAgICAgICBjb25zdCBjYW5jZWxsZWQgPSBhY2NlcHRcbiAgICAgICAgICA_IGF3YWl0IHNhdmVQcm9wZXJ0aWVzKGZpbGVQYXRoLCB7IGNvbXBvbmVudFR5cGU6IHN1Z2dlc3Rpb24gfSlcbiAgICAgICAgICA6IHVuZGVmaW5lZDtcbiAgICAgICAgaWYgKCFhY2NlcHQpXG4gICAgICAgICAgYXdhaXQgc3RvcmFnZS51cGRhdGUoXG4gICAgICAgICAgICBgY29tcG9uZW50U3VnZ2VzdGlvbjoke3BhaXIuc291cmNlUGF0aH1gLFxuICAgICAgICAgICAgc3VnZ2VzdGlvbixcbiAgICAgICAgICApO1xuICAgICAgICB1cGRhdGUodHJ1ZSk7XG4gICAgICAgIGF3YWl0IHZpZXcud2Vidmlldy5wb3N0TWVzc2FnZSh7XG4gICAgICAgICAgdHlwZTogXCJjb21wb25lbnRTdWdnZXN0aW9uUmVzdWx0XCIsXG4gICAgICAgICAgZmlsZVBhdGgsXG4gICAgICAgICAgc3VjY2VzczogdHJ1ZSxcbiAgICAgICAgICBjYW5jZWxsZWQ6IGNhbmNlbGxlZCAhPT0gdW5kZWZpbmVkLFxuICAgICAgICB9KTtcbiAgICAgIH0pXG4gICAgICAuY2F0Y2hgYCwgYE51bWJlci5pc0ludGVnZXJgLCBgc3RhdGUuc2F2ZVF1ZXVlXG4gICAgICAudGhlbigoKSA9PiBzYXZlVGFzayhmaWxlUGF0aCwgbGluZSwgc291cmNlLCBjaGVja2VkKSlcbiAgICAgIC50aGVuKGFzeW5jICgpID0-IHtcbiAgICAgICAgc3RhdGUuZWRpdG9yVmVyc2lvbisrO1xuICAgICAgICBjb25zdCB0YXNrID0gc3RhdGUuY2FjaGVkUHJvcGVydGllc1N0YXRlLmNvbXBsZXRpb25UYXNrcz8uZmluZChcbiAgICAgICAgICAoaXRlbSkgPT4gaXRlbS5saW5lID09PSBsaW5lICYmIGl0ZW0uc291cmNlID09PSBzb3VyY2UsXG4gICAgICAgICk7XG4gICAgICAgIGlmICh0YXNrKSB7XG4gICAgICAgICAgc3RhdGUuY2FjaGVkUHJvcGVydGllc1N0YXRlID0gYXBwbHlQZW5kaW5nVGFzayhcbiAgICAgICAgICAgIHN0YXRlLmNhY2hlZFByb3BlcnRpZXNTdGF0ZSxcbiAgICAgICAgICAgIHsgZmlsZVBhdGgsIHRhc2ssIGNoZWNrZWQgfSxcbiAgICAgICAgICApO1xuICAgICAgICB9XG4gICAgICAgIHVwZGF0ZSh0cnVlKTtcbiAgICAgICAgaWYgKFxuICAgICAgICAgIHN0YXRlLmFjdGl2ZURvY3VtZW50YXRpb25Sb290ICYmXG4gICAgICAgICAgaXNJbnNpZGVSb290KHN0YXRlLmFjdGl2ZURvY3VtZW50YXRpb25Sb290LCBmaWxlUGF0aClcbiAgICAgICAgKSB7XG4gICAgICAgICAgcmVmcmVzaFJvb3QoZmlsZVBhdGgpO1xuICAgICAgICB9XG4gICAgICAgIGF3YWl0IHZpZXcud2Vidmlldy5wb3N0TWVzc2FnZSh7XG4gICAgICAgICAgdHlwZTogXCJ0YXNrU2F2ZVJlc3VsdFwiLFxuICAgICAgICAgIGZpbGVQYXRoLFxuICAgICAgICAgIGxpbmUsXG4gICAgICAgICAgc3VjY2VzczogdHJ1ZSxcbiAgICAgICAgfSk7XG4gICAgICB9KVxuICAgICAgLmNhdGNoYCwgYHN0YXRlLnNhdmVRdWV1ZVxuICAgICAgLnRoZW4oKCkgPT4gc2F2ZVRhc2soZmlsZVBhdGgsIGxpbmUsIHNvdXJjZSwgY2hlY2tlZCkpXG4gICAgICAudGhlbmAsIGBpc0RvY1Byb3BlcnR5RGVmaW5pdGlvbmAsIGBzdGF0ZS5zYXZlUXVldWVcbiAgICAgIC50aGVuKCgpID0-XG4gICAgICAgIHNhdmVQcm9wZXJ0aWVzKGZpbGVQYXRoLCB7IFtuYW1lXTogZmllbGQuZGVmYXVsdCB9LCB7IG5hbWUsIGZpZWxkIH0pLFxuICAgICAgKVxuICAgICAgLnRoZW4oYXN5bmMgKCkgPT4ge1xuICAgICAgICBhd2FpdCB2aWV3LndlYnZpZXcucG9zdE1lc3NhZ2Uoe1xuICAgICAgICAgIHR5cGU6IFwiYWRkUHJvcGVydHlSZXN1bHRcIixcbiAgICAgICAgICBmaWxlUGF0aCxcbiAgICAgICAgICByZXF1ZXN0SWQsXG4gICAgICAgICAgc3VjY2VzczogdHJ1ZSxcbiAgICAgICAgfSk7XG4gICAgICAgIHVwZGF0ZSh0cnVlKTtcbiAgICAgIH0pXG4gICAgICAuY2F0Y2hgLCBgc3RhdGUuc2F2ZVF1ZXVlXG4gICAgICAudGhlbigoKSA9PlxuICAgICAgICBzYXZlUHJvcGVydGllcyhmaWxlUGF0aCwgeyBbbmFtZV06IGZpZWxkLmRlZmF1bHQgfSwgeyBuYW1lLCBmaWVsZCB9KSxcbiAgICAgIClcbiAgICAgIC50aGVuYCwgYHN0YXRlLnNhdmVRdWV1ZVxuICAgICAgLnRoZW4oKCkgPT4gc2F2ZVByb3BlcnRpZXMoZmlsZVBhdGgsIHt9LCB1bmRlZmluZWQsIG5hbWUpKVxuICAgICAgLnRoZW4oYXN5bmMgKCkgPT4ge1xuICAgICAgICBhd2FpdCB2aWV3LndlYnZpZXcucG9zdE1lc3NhZ2Uoe1xuICAgICAgICAgIHR5cGU6IFwicmVtb3ZlUHJvcGVydHlSZXN1bHRcIixcbiAgICAgICAgICBmaWxlUGF0aCxcbiAgICAgICAgICByZXF1ZXN0SWQsXG4gICAgICAgICAgc3VjY2VzczogdHJ1ZSxcbiAgICAgICAgfSk7XG4gICAgICAgIHVwZGF0ZSh0cnVlKTtcbiAgICAgIH0pXG4gICAgICAuY2F0Y2hgLCBgc3RhdGUuc2F2ZVF1ZXVlXG4gICAgICAudGhlbigoKSA9PiBzYXZlUHJvcGVydGllcyhmaWxlUGF0aCwge30sIHVuZGVmaW5lZCwgbmFtZSkpXG4gICAgICAudGhlbmAsIGBpc1Byb3BlcnR5VmFsdWVzYCwgYHN0YXRlLnNhdmVRdWV1ZVxuICAgIC50aGVuKCgpID0-IHNhdmVQcm9wZXJ0aWVzKGZpbGVQYXRoLCB2YWx1ZXMpKVxuICAgIC50aGVuKGFzeW5jIChjYW5jZWxsZWRUeXBlKSA9PiB7XG4gICAgICBhd2FpdCB2aWV3LndlYnZpZXcucG9zdE1lc3NhZ2Uoe1xuICAgICAgICB0eXBlOiBcInNhdmVSZXN1bHRcIixcbiAgICAgICAgcmV2aXNpb24sXG4gICAgICAgIHN1Y2Nlc3M6IHRydWUsXG4gICAgICAgIC4uLihjYW5jZWxsZWRUeXBlICE9PSB1bmRlZmluZWRcbiAgICAgICAgICA_IHsgY2FuY2VsbGVkOiB0cnVlLCBwcmV2aW91c0NvbXBvbmVudFR5cGU6IGNhbmNlbGxlZFR5cGUgfVxuICAgICAgICAgIDoge30pLFxuICAgICAgfSk7XG4gICAgICB1cGRhdGUodHJ1ZSk7XG4gICAgfSlcbiAgICAuY2F0Y2hgLCBgc3RhdGUuc2F2ZVF1ZXVlXG4gICAgLnRoZW4oKCkgPT4gc2F2ZVByb3BlcnRpZXMoZmlsZVBhdGgsIHZhbHVlcykpXG4gICAgLnRoZW5gLCBgc3RhdGUuc2F2ZVF1ZXVlXG4gICAgLnRoZW5gLlxuPCEtLSAvaWQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHMgLS0-XG48IS0tIG9kbTpmdW5jdGlvbi1kZXRhaWwtaGFzaDpmdW5jdGlvbi1zaWRlRWZmZWN0czowNzRiMzdmYmJhZWQxOTE0YzgxODFjOWE0MjQ0YTAzN2U5MDljYmZiOTAzYTYxNzczOThmMDZhNDUwNDE3ODFhIC0tPlxuXG4jIyMgRmFpbHVyZSBiZWhhdmlvclxuXG48IS0tIGlkOmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvciAtLT5cbk5lZWRzIHJldmlldy5cbjwhLS0gL2lkOmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvciAtLT5cbjwhLS0gb2RtOmZ1bmN0aW9uLWRldGFpbC1oYXNoOmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvcjpjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIC0tPlxuXG4jIyMgRW52aXJvbm1lbnRcblxuPCEtLSBpZDpmdW5jdGlvbi1lbnZpcm9ubWVudCAtLT5cbk5lZWRzIHJldmlldy4gT2JzZXJ2ZWQgaW1wb3J0czogYC4vZG9jdW1lbnRBY3Rpb25zYCwgYHZzY29kZWAsIGAuL2RvY3VtZW50UGFpcmAsIGAuLi9jb21tYW5kcy9kb2NTeW5jYCwgYC4vcmVzdG9yZURvY3VtZW50YCwgYC4vZG9jdW1lbnRQcm9wZXJ0aWVzYCwgYC4vdGFza0NoYW5nZXNgLCBgLi4vZmlsZVN5bmMvcGF0aHNgLlxuPCEtLSAvaWQ6ZnVuY3Rpb24tZW52aXJvbm1lbnQgLS0-XG48IS0tIG9kbTpmdW5jdGlvbi1kZXRhaWwtaGFzaDpmdW5jdGlvbi1lbnZpcm9ubWVudDo5MmY4MGE5ZTZmMzM2ZmM0YzIwMmI2NTQ5OGYxMWE2NjFmN2QxN2ZiZmY0Njk5MjUyYjM4YzU2MmY4NTc0OTg0IC0tPlxuXG4jIyMgQnVnc1xuXG5cbi0tLVxuPGJyPlxuPGJyPlxuXG4iXV0 -->
<!-- component-type:generic -->

<!-- odm:generated-baseline:eyJbXCJoYW5kbGVEYXNoYm9hcmREb2N1bWVudE1lc3NhZ2VcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiI2NGQ5M2Q0Y2M2YjM1OGRiYTdmNTg5M2U2YjhlOTEyZGZjNjIwZWU4ZTRlODYwYjUwNTNhNGQzZmQzM2Q4YTlmIiwic2VsZWN0ZWQiOiI2NGQ5M2Q0Y2M2YjM1OGRiYTdmNTg5M2U2YjhlOTEyZGZjNjIwZWU4ZTRlODYwYjUwNTNhNGQzZmQzM2Q4YTlmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaGFuZGxlRGFzaGJvYXJkRG9jdW1lbnRNZXNzYWdlXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjJhODdmM2NiMjg0MWFhMDA3NmZlMzhmZDVjOGMyMDE4NjI3NDM3M2Y5NTY5OGNkODE5MjFmZmIzYWQyZWFkZWMiLCJzZWxlY3RlZCI6IjJhODdmM2NiMjg0MWFhMDA3NmZlMzhmZDVjOGMyMDE4NjI3NDM3M2Y5NTY5OGNkODE5MjFmZmIzYWQyZWFkZWMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJoYW5kbGVEYXNoYm9hcmREb2N1bWVudE1lc3NhZ2VcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJoYW5kbGVEYXNoYm9hcmREb2N1bWVudE1lc3NhZ2VcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImhhbmRsZURhc2hib2FyZERvY3VtZW50TWVzc2FnZVwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImhhbmRsZURhc2hib2FyZERvY3VtZW50TWVzc2FnZVwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiJkNDBhZWM3Yzc4YmQyZGRmNjUxMWNmYjEzOTM2NDgzMTQyMmUyODY4YmNlNjkzYjQ3ODI1YjNkNzllMjA4ZmNkIiwic2VsZWN0ZWQiOiJkNDBhZWM3Yzc4YmQyZGRmNjUxMWNmYjEzOTM2NDgzMTQyMmUyODY4YmNlNjkzYjQ3ODI1YjNkNzllMjA4ZmNkIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaGFuZGxlRGFzaGJvYXJkRG9jdW1lbnRNZXNzYWdlXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaGFuZGxlRGFzaGJvYXJkRG9jdW1lbnRNZXNzYWdlXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjM2ODRkNDNlNTRhZTliNDEyZDFhMWFhNWIzODdmMWM1N2VmZjJjMDM2OGY4MmIyZDk2NzI5YWY2ZDJmN2YyMTEiLCJzZWxlY3RlZCI6IjM2ODRkNDNlNTRhZTliNDEyZDFhMWFhNWIzODdmMWM1N2VmZjJjMDM2OGY4MmIyZDk2NzI5YWY2ZDJmN2YyMTEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJoYW5kbGVEYXNoYm9hcmREb2N1bWVudE1lc3NhZ2VcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJoYW5kbGVEYXNoYm9hcmREb2N1bWVudE1lc3NhZ2VcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImhhbmRsZURhc2hib2FyZERvY3VtZW50TWVzc2FnZVwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImhhbmRsZURhc2hib2FyZERvY3VtZW50TWVzc2FnZVwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJmOTA2ODJjODIyNTc1NjdiYmY1ZjRmNjAyNDBlYjIyM2QzYTkwZmU4OGQ4ZTU5NzdkNGVjODhiOTQ5ZGQwYWU2Iiwic2VsZWN0ZWQiOiJmOTA2ODJjODIyNTc1NjdiYmY1ZjRmNjAyNDBlYjIyM2QzYTkwZmU4OGQ4ZTU5NzdkNGVjODhiOTQ5ZGQwYWU2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaGFuZGxlRGFzaGJvYXJkRG9jdW1lbnRNZXNzYWdlXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaGFuZGxlRGFzaGJvYXJkRG9jdW1lbnRNZXNzYWdlXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwNzRiMzdmYmJhZWQxOTE0YzgxODFjOWE0MjQ0YTAzN2U5MDljYmZiOTAzYTYxNzczOThmMDZhNDUwNDE3ODFhIiwic2VsZWN0ZWQiOiIwNzRiMzdmYmJhZWQxOTE0YzgxODFjOWE0MjQ0YTAzN2U5MDljYmZiOTAzYTYxNzczOThmMDZhNDUwNDE3ODFhIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaGFuZGxlRGFzaGJvYXJkRG9jdW1lbnRNZXNzYWdlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImhhbmRsZURhc2hib2FyZERvY3VtZW50TWVzc2FnZVwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJoYW5kbGVEYXNoYm9hcmREb2N1bWVudE1lc3NhZ2VcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImhhbmRsZURhc2hib2FyZERvY3VtZW50TWVzc2FnZVwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiOTJmODBhOWU2ZjMzNmZjNGMyMDJiNjU0OThmMTFhNjYxZjdkMTdmYmZmNDY5OTI1MmIzOGM1NjJmODU3NDk4NCIsInNlbGVjdGVkIjoiOTJmODBhOWU2ZjMzNmZjNGMyMDJiNjU0OThmMTFhNjYxZjdkMTdmYmZmNDY5OTI1MmIzOGM1NjJmODU3NDk4NCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImhhbmRsZURhc2hib2FyZERvY3VtZW50TWVzc2FnZVwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjY2NzVmMDlkNDgwYjA4ZGQ3MmZmOTJjZWU3ZTBkMmZmYjMxOGEzODcyZjc2OWY0NTU5ZjUwOTU3MzJmMjQwYjkiLCJzZWxlY3RlZCI6IjY2NzVmMDlkNDgwYjA4ZGQ3MmZmOTJjZWU3ZTBkMmZmYjMxOGEzODcyZjc2OWY0NTU5ZjUwOTU3MzJmMjQwYjkiLCJjb25maXJtZWQiOnRydWV9LCJbXCJoYW5kbGVEYXNoYm9hcmREb2NNZXNzYWdlXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiMTljNjA0OGJjNzY1NTNhNzM5NDM5NzMyZDVlMGIyOWNkN2MxZjc1NWJkMzY1NDE0MWYxNDE4ZWQyNDdkMGFiZiIsInNlbGVjdGVkIjoiMTljNjA0OGJjNzY1NTNhNzM5NDM5NzMyZDVlMGIyOWNkN2MxZjc1NWJkMzY1NDE0MWYxNDE4ZWQyNDdkMGFiZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImhhbmRsZURhc2hib2FyZERvY01lc3NhZ2VcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiMmE4N2YzY2IyODQxYWEwMDc2ZmUzOGZkNWM4YzIwMTg2Mjc0MzczZjk1Njk4Y2Q4MTkyMWZmYjNhZDJlYWRlYyIsInNlbGVjdGVkIjoiMmE4N2YzY2IyODQxYWEwMDc2ZmUzOGZkNWM4YzIwMTg2Mjc0MzczZjk1Njk4Y2Q4MTkyMWZmYjNhZDJlYWRlYyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImhhbmRsZURhc2hib2FyZERvY01lc3NhZ2VcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJoYW5kbGVEYXNoYm9hcmREb2NNZXNzYWdlXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJoYW5kbGVEYXNoYm9hcmREb2NNZXNzYWdlXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaGFuZGxlRGFzaGJvYXJkRG9jTWVzc2FnZVwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiJkNDBhZWM3Yzc4YmQyZGRmNjUxMWNmYjEzOTM2NDgzMTQyMmUyODY4YmNlNjkzYjQ3ODI1YjNkNzllMjA4ZmNkIiwic2VsZWN0ZWQiOiJkNDBhZWM3Yzc4YmQyZGRmNjUxMWNmYjEzOTM2NDgzMTQyMmUyODY4YmNlNjkzYjQ3ODI1YjNkNzllMjA4ZmNkIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaGFuZGxlRGFzaGJvYXJkRG9jTWVzc2FnZVwiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImhhbmRsZURhc2hib2FyZERvY01lc3NhZ2VcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMzY4NGQ0M2U1NGFlOWI0MTJkMWExYWE1YjM4N2YxYzU3ZWZmMmMwMzY4ZjgyYjJkOTY3MjlhZjZkMmY3ZjIxMSIsInNlbGVjdGVkIjoiMzY4NGQ0M2U1NGFlOWI0MTJkMWExYWE1YjM4N2YxYzU3ZWZmMmMwMzY4ZjgyYjJkOTY3MjlhZjZkMmY3ZjIxMSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImhhbmRsZURhc2hib2FyZERvY01lc3NhZ2VcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJoYW5kbGVEYXNoYm9hcmREb2NNZXNzYWdlXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJoYW5kbGVEYXNoYm9hcmREb2NNZXNzYWdlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaGFuZGxlRGFzaGJvYXJkRG9jTWVzc2FnZVwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJiNTY3NGFjOGViODJmZTRjMTJhMzliNmFiNWE2NTc3NjVlOWE2MzcxNjY3MmU4ZjZmOTAxNmNiZTQyOWU3OWExIiwic2VsZWN0ZWQiOiJiNTY3NGFjOGViODJmZTRjMTJhMzliNmFiNWE2NTc3NjVlOWE2MzcxNjY3MmU4ZjZmOTAxNmNiZTQyOWU3OWExIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaGFuZGxlRGFzaGJvYXJkRG9jTWVzc2FnZVwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImhhbmRsZURhc2hib2FyZERvY01lc3NhZ2VcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6Ijg2Y2FlNDM0ZWQ0NWMzZGFmYmJkZjY2N2RiMjA4YTMwNTJkZjA4MzU1MDQ4MTk1ODcyYWQxOTIyZTAxYTlhMDAiLCJzZWxlY3RlZCI6Ijg2Y2FlNDM0ZWQ0NWMzZGFmYmJkZjY2N2RiMjA4YTMwNTJkZjA4MzU1MDQ4MTk1ODcyYWQxOTIyZTAxYTlhMDAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJoYW5kbGVEYXNoYm9hcmREb2NNZXNzYWdlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImhhbmRsZURhc2hib2FyZERvY01lc3NhZ2VcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaGFuZGxlRGFzaGJvYXJkRG9jTWVzc2FnZVwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaGFuZGxlRGFzaGJvYXJkRG9jTWVzc2FnZVwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiOTJmODBhOWU2ZjMzNmZjNGMyMDJiNjU0OThmMTFhNjYxZjdkMTdmYmZmNDY5OTI1MmIzOGM1NjJmODU3NDk4NCIsInNlbGVjdGVkIjoiOTJmODBhOWU2ZjMzNmZjNGMyMDJiNjU0OThmMTFhNjYxZjdkMTdmYmZmNDY5OTI1MmIzOGM1NjJmODU3NDk4NCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImhhbmRsZURhc2hib2FyZERvY01lc3NhZ2VcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI2Njc1ZjA5ZDQ4MGIwOGRkNzJmZjkyY2VlN2UwZDJmZmIzMThhMzg3MmY3NjlmNDU1OWY1MDk1NzMyZjI0MGI5Iiwic2VsZWN0ZWQiOiI2Njc1ZjA5ZDQ4MGIwOGRkNzJmZjkyY2VlN2UwZDJmZmIzMThhMzg3MmY3NjlmNDU1OWY1MDk1NzMyZjI0MGI5IiwiY29uZmlybWVkIjp0cnVlfX0 -->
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
