---
fileName: "[DocPropsEditor.tsx](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/views/components/forms/DocPropsEditor.tsx)"
componentType: reactComponent
Status: alpha
Platforms: Both
lastReviewed: 2026-12-08
reviewedBy: ""
Author:
  - deadman
whereUsed:
  - "[AddPropertyForm](src/views/components/forms/AddPropertyForm.md)"
  - "[SettingEditor](src/views/components/forms/SettingEditor.md)"
---
# DocPropCreationForm
---
<!-- id:functionDescription -->
Renders a form for creating a document property definition.
<!-- /id:functionDescription -->
<!-- odm:description-hash:7e2790516ac8e6d09c540b1abf4603febe7af3d692c61aa5b19b12aaa6c0c598 -->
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
<!-- id:propsTable.componentKinds -->
<tr>
<!-- id:propsTable.componentKinds.name -->
<td style="vertical-align: middle;"><code>componentKinds</code></td>
<!-- /id:propsTable.componentKinds.name -->
<!-- id:propsTable.componentKinds.type -->
<td style="vertical-align: middle; text-align: center;"><code>string[]</code></td>
<!-- /id:propsTable.componentKinds.type -->
<!-- id:propsTable.componentKinds.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.componentKinds.req -->
<!-- id:propsTable.componentKinds.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.componentKinds.default -->
<!-- id:propsTable.componentKinds.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.componentKinds.desciption -->
</tr>
<!-- /id:propsTable.componentKinds -->
<!-- id:propsTable.busy -->
<tr>
<!-- id:propsTable.busy.name -->
<td style="vertical-align: middle;"><code>busy</code></td>
<!-- /id:propsTable.busy.name -->
<!-- id:propsTable.busy.type -->
<td style="vertical-align: middle; text-align: center;"><code>boolean</code></td>
<!-- /id:propsTable.busy.type -->
<!-- id:propsTable.busy.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.busy.req -->
<!-- id:propsTable.busy.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.busy.default -->
<!-- id:propsTable.busy.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.busy.desciption -->
</tr>
<!-- /id:propsTable.busy -->
<!-- id:propsTable.dirty -->
<tr>
<!-- id:propsTable.dirty.name -->
<td style="vertical-align: middle;"><code>dirty</code></td>
<!-- /id:propsTable.dirty.name -->
<!-- id:propsTable.dirty.type -->
<td style="vertical-align: middle; text-align: center;"><code>boolean</code></td>
<!-- /id:propsTable.dirty.type -->
<!-- id:propsTable.dirty.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.dirty.req -->
<!-- id:propsTable.dirty.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.dirty.default -->
<!-- id:propsTable.dirty.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.dirty.desciption -->
</tr>
<!-- /id:propsTable.dirty -->
<!-- id:propsTable.onDirty -->
<tr>
<!-- id:propsTable.onDirty.name -->
<td style="vertical-align: middle;"><code>onDirty</code></td>
<!-- /id:propsTable.onDirty.name -->
<!-- id:propsTable.onDirty.type -->
<td style="vertical-align: middle; text-align: center;"><code>() => void</code></td>
<!-- /id:propsTable.onDirty.type -->
<!-- id:propsTable.onDirty.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.onDirty.req -->
<!-- id:propsTable.onDirty.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.onDirty.default -->
<!-- id:propsTable.onDirty.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.onDirty.desciption -->
</tr>
<!-- /id:propsTable.onDirty -->
<!-- id:propsTable.onValidateName -->
<tr>
<!-- id:propsTable.onValidateName.name -->
<td style="vertical-align: middle;"><code>onValidateName</code></td>
<!-- /id:propsTable.onValidateName.name -->
<!-- id:propsTable.onValidateName.type -->
<td style="vertical-align: middle; text-align: center;"><code>(name: string) => string | undefined</code></td>
<!-- /id:propsTable.onValidateName.type -->
<!-- id:propsTable.onValidateName.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.onValidateName.req -->
<!-- id:propsTable.onValidateName.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.onValidateName.default -->
<!-- id:propsTable.onValidateName.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.onValidateName.desciption -->
</tr>
<!-- /id:propsTable.onValidateName -->
<!-- id:propsTable.onSave -->
<tr>
<!-- id:propsTable.onSave.name -->
<td style="vertical-align: middle;"><code>onSave</code></td>
<!-- /id:propsTable.onSave.name -->
<!-- id:propsTable.onSave.type -->
<td style="vertical-align: middle; text-align: center;"><code>(name: string, field: DocPropDefinition, automatic?: boolean) => string | undefined</code></td>
<!-- /id:propsTable.onSave.type -->
<!-- id:propsTable.onSave.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.onSave.req -->
<!-- id:propsTable.onSave.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.onSave.default -->
<!-- id:propsTable.onSave.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.onSave.desciption -->
</tr>
<!-- /id:propsTable.onSave -->
<!-- id:propsTable.onCancel -->
<tr>
<!-- id:propsTable.onCancel.name -->
<td style="vertical-align: middle;"><code>onCancel</code></td>
<!-- /id:propsTable.onCancel.name -->
<!-- id:propsTable.onCancel.type -->
<td style="vertical-align: middle; text-align: center;"><code>() => void</code></td>
<!-- /id:propsTable.onCancel.type -->
<!-- id:propsTable.onCancel.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.onCancel.req -->
<!-- id:propsTable.onCancel.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.onCancel.default -->
<!-- id:propsTable.onCancel.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.onCancel.desciption -->
</tr>
<!-- /id:propsTable.onCancel -->
<!-- id:propsTable.submitLabel -->
<tr>
<!-- id:propsTable.submitLabel.name -->
<td style="vertical-align: middle;"><code>submitLabel</code></td>
<!-- /id:propsTable.submitLabel.name -->
<!-- id:propsTable.submitLabel.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.submitLabel.type -->
<!-- id:propsTable.submitLabel.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.submitLabel.req -->
<!-- id:propsTable.submitLabel.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.submitLabel.default -->
<!-- id:propsTable.submitLabel.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.submitLabel.desciption -->
</tr>
<!-- /id:propsTable.submitLabel -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: JSX.Element
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The property creation form.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:9a6b8526fdd2e0d8900e09e6f4bbe4dd3b5451e85875266a08074900c01e35a7 -->

<!-- id:example -->
### Usage example

```tsx
// Replace argument placeholders with values from your application.
<DocPropCreationForm componentKinds={componentKinds} busy={busy} dirty={dirty} onDirty={onDirty} onValidateName={onValidateName} onSave={onSave} onCancel={onCancel} submitLabel={submitLabel} />;
```

Returned component structure (schematic; props, HTML elements, and conditions omitted):

```text
<FieldGroup />
```
<!-- /id:example -->
<!-- odm:example-hash:c76e3aa7a59ee95ccf7700bd1bac46cfa8b65ac39aca7034e4e0971bba3abe4a -->

### Side effects

<!-- id:function-sideEffects -->
Needs review.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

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


# DocPropsEditor
---
<!-- id:functionDescription -->
Renders editors for configured document property definitions.
<!-- /id:functionDescription -->
<!-- odm:description-hash:fb978999f37dee371c2e237ad2a1401b245d7115af125bda875277195ecba2b0 -->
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
<!-- id:propsTable.fields -->
<tr>
<!-- id:propsTable.fields.name -->
<td style="vertical-align: middle;"><code>fields</code></td>
<!-- /id:propsTable.fields.name -->
<!-- id:propsTable.fields.type -->
<td style="vertical-align: middle; text-align: center;"><code>Record<string, DocPropDefinition></code></td>
<!-- /id:propsTable.fields.type -->
<!-- id:propsTable.fields.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.fields.req -->
<!-- id:propsTable.fields.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.fields.default -->
<!-- id:propsTable.fields.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.fields.desciption -->
</tr>
<!-- /id:propsTable.fields -->
<!-- id:propsTable.componentKinds -->
<tr>
<!-- id:propsTable.componentKinds.name -->
<td style="vertical-align: middle;"><code>componentKinds</code></td>
<!-- /id:propsTable.componentKinds.name -->
<!-- id:propsTable.componentKinds.type -->
<td style="vertical-align: middle; text-align: center;"><code>string[]</code></td>
<!-- /id:propsTable.componentKinds.type -->
<!-- id:propsTable.componentKinds.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.componentKinds.req -->
<!-- id:propsTable.componentKinds.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.componentKinds.default -->
<!-- id:propsTable.componentKinds.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.componentKinds.desciption -->
</tr>
<!-- /id:propsTable.componentKinds -->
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
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.sourceRoots.desciption -->
</tr>
<!-- /id:propsTable.sourceRoots -->
<!-- id:propsTable.busy -->
<tr>
<!-- id:propsTable.busy.name -->
<td style="vertical-align: middle;"><code>busy</code></td>
<!-- /id:propsTable.busy.name -->
<!-- id:propsTable.busy.type -->
<td style="vertical-align: middle; text-align: center;"><code>boolean</code></td>
<!-- /id:propsTable.busy.type -->
<!-- id:propsTable.busy.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.busy.req -->
<!-- id:propsTable.busy.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.busy.default -->
<!-- id:propsTable.busy.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.busy.desciption -->
</tr>
<!-- /id:propsTable.busy -->
<!-- id:propsTable.onSave -->
<tr>
<!-- id:propsTable.onSave.name -->
<td style="vertical-align: middle;"><code>onSave</code></td>
<!-- /id:propsTable.onSave.name -->
<!-- id:propsTable.onSave.type -->
<td style="vertical-align: middle; text-align: center;"><code>(fields: Record<string, DocPropDefinition>, automatic?: boolean) => void</code></td>
<!-- /id:propsTable.onSave.type -->
<!-- id:propsTable.onSave.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.onSave.req -->
<!-- id:propsTable.onSave.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.onSave.default -->
<!-- id:propsTable.onSave.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.onSave.desciption -->
</tr>
<!-- /id:propsTable.onSave -->
<!-- id:propsTable.onDirty -->
<tr>
<!-- id:propsTable.onDirty.name -->
<td style="vertical-align: middle;"><code>onDirty</code></td>
<!-- /id:propsTable.onDirty.name -->
<!-- id:propsTable.onDirty.type -->
<td style="vertical-align: middle; text-align: center;"><code>() => void</code></td>
<!-- /id:propsTable.onDirty.type -->
<!-- id:propsTable.onDirty.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.onDirty.req -->
<!-- id:propsTable.onDirty.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.onDirty.default -->
<!-- id:propsTable.onDirty.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.onDirty.desciption -->
</tr>
<!-- /id:propsTable.onDirty -->
<!-- id:propsTable.onClean -->
<tr>
<!-- id:propsTable.onClean.name -->
<td style="vertical-align: middle;"><code>onClean</code></td>
<!-- /id:propsTable.onClean.name -->
<!-- id:propsTable.onClean.type -->
<td style="vertical-align: middle; text-align: center;"><code>() => void</code></td>
<!-- /id:propsTable.onClean.type -->
<!-- id:propsTable.onClean.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.onClean.req -->
<!-- id:propsTable.onClean.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.onClean.default -->
<!-- id:propsTable.onClean.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.onClean.desciption -->
</tr>
<!-- /id:propsTable.onClean -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: JSX.Element
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The document property definitions editor.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:2caa905a674c5f88f878882dfb02bad83f3a27e67ea4dc91b5efa4604b9354c4 -->

<!-- id:example -->
### Usage example

```tsx
// Replace argument placeholders with values from your application.
<DocPropsEditor fields={fields} componentKinds={componentKinds} sourceRoots={sourceRoots} busy={busy} onSave={onSave} onDirty={onDirty} onClean={onClean} />;
```

Returned component structure (schematic; props, HTML elements, and conditions omitted):

```text
<FieldGroup />
<DocPropCreationForm />
```
<!-- /id:example -->
<!-- odm:example-hash:fff015cc6ac583ebeac49b7a762bbc28760c9cde81b8c6499f9db2cb57071d83 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `useState`, `useRef`, `Object.entries(fields).map`, `Object.entries`, `dirtyFields.has`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:af185a6ee02b858ac326bba9c9bb14f0cd60ae1b2a1dda2934e11f36545d8669 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `react`, `../../../config/docProperties`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:95859b0b3f4b2fa0b0b352a5d4a5c9d05af8a59dd470d0f0f485ce8e1a55493c -->



---
<br>
<br>

<!-- odm:excluded-functions:W1siRG9jUHJvcGVydHlDcmVhdGlvbkZvcm0iLCIjIERvY1Byb3BlcnR5Q3JlYXRpb25Gb3JtXG4tLS1cbjwhLS0gaWQ6ZnVuY3Rpb25EZXNjcmlwdGlvbiAtLT5cblJlbmRlcnMgYSBmb3JtIGZvciBjcmVhdGluZyBhIGRvY3VtZW50IHByb3BlcnR5IGRlZmluaXRpb24uXG48IS0tIC9pZDpmdW5jdGlvbkRlc2NyaXB0aW9uIC0tPlxuPCEtLSBvZG06ZGVzY3JpcHRpb24taGFzaDo3ZTI3OTA1MTZhYzhlNmQwOWM1NDBiMWFiZjQ2MDNmZWJlN2FmM2Q2OTJjNjFhYTViMTliMTJhYWE2YzBjNTk4IC0tPlxuIyMgUHJvcGVydGllc1xuLS0tXG48IS0tIGlkOmV4dGVuZHMgLS0-XG5cbjwhLS0gL2lkOmV4dGVuZHMgLS0-XG48IS0tIGlkOnByb3BzVGFibGUgLS0-XG48dGFibGU-XG48IS0tIGlkOnByb3BzVGFibGUuaGVhZGVyIC0tPlxuPHRyPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWRlci5uYW1lIC0tPlxuPHRoIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTtcIj5OYW1lPC90aD5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhZGVyLm5hbWUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuaGVhZGVyLnR5cGUgLS0-XG48dGggc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-VHlwZTwvdGg-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmhlYWRlci50eXBlIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWRlci5yZXF1aXJlZCAtLT5cbjx0aCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj5SZXF1aXJlZDwvdGg-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmhlYWRlci5yZXF1aXJlZCAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFkZXIuZGVmYXVsdCAtLT5cbjx0aCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj5EZWZhdWx0PC90aD5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhZGVyLmRlZmF1bHQgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuaGVhZGVyLmRlc2NyaXB0aW9uIC0tPlxuPHRoIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTtcIj5EZXNjcmlwdGlvbjwvdGg-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmhlYWRlci5kZXNjcmlwdGlvbiAtLT5cbjwvdHI-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmhlYWRlciAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5jb21wb25lbnRLaW5kcyAtLT5cbjx0cj5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5jb21wb25lbnRLaW5kcy5uYW1lIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTtcIj48Y29kZT5jb21wb25lbnRLaW5kczwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5jb21wb25lbnRLaW5kcy5uYW1lIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmNvbXBvbmVudEtpbmRzLnR5cGUgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-c3RyaW5nW108L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUuY29tcG9uZW50S2luZHMudHlwZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5jb21wb25lbnRLaW5kcy5yZXEgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-dHJ1ZTwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5jb21wb25lbnRLaW5kcy5yZXEgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuY29tcG9uZW50S2luZHMuZGVmYXVsdCAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj48Y29kZT4tPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmNvbXBvbmVudEtpbmRzLmRlZmF1bHQgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuY29tcG9uZW50S2luZHMuZGVzY2lwdGlvbiAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUuY29tcG9uZW50S2luZHMuZGVzY2lwdGlvbiAtLT5cbjwvdHI-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmNvbXBvbmVudEtpbmRzIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmJ1c3kgLS0-XG48dHI-XG48IS0tIGlkOnByb3BzVGFibGUuYnVzeS5uYW1lIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTtcIj48Y29kZT5idXN5PC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmJ1c3kubmFtZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5idXN5LnR5cGUgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-Ym9vbGVhbjwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5idXN5LnR5cGUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuYnVzeS5yZXEgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-dHJ1ZTwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5idXN5LnJlcSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5idXN5LmRlZmF1bHQgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-LTwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5idXN5LmRlZmF1bHQgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuYnVzeS5kZXNjaXB0aW9uIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTtcIj48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5idXN5LmRlc2NpcHRpb24gLS0-XG48L3RyPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5idXN5IC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmRpcnR5IC0tPlxuPHRyPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmRpcnR5Lm5hbWUgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPjxjb2RlPmRpcnR5PC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmRpcnR5Lm5hbWUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuZGlydHkudHlwZSAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj48Y29kZT5ib29sZWFuPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmRpcnR5LnR5cGUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuZGlydHkucmVxIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPnRydWU8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUuZGlydHkucmVxIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmRpcnR5LmRlZmF1bHQgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-LTwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5kaXJ0eS5kZWZhdWx0IC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmRpcnR5LmRlc2NpcHRpb24gLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmRpcnR5LmRlc2NpcHRpb24gLS0-XG48L3RyPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5kaXJ0eSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5vbkRpcnR5IC0tPlxuPHRyPlxuPCEtLSBpZDpwcm9wc1RhYmxlLm9uRGlydHkubmFtZSAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-PGNvZGU-b25EaXJ0eTwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5vbkRpcnR5Lm5hbWUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUub25EaXJ0eS50eXBlIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPigpID0-IHZvaWQ8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUub25EaXJ0eS50eXBlIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLm9uRGlydHkucmVxIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPnRydWU8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUub25EaXJ0eS5yZXEgLS0-XG48IS0tIGlkOnByb3BzVGFibGUub25EaXJ0eS5kZWZhdWx0IC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPi08L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUub25EaXJ0eS5kZWZhdWx0IC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLm9uRGlydHkuZGVzY2lwdGlvbiAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUub25EaXJ0eS5kZXNjaXB0aW9uIC0tPlxuPC90cj5cbjwhLS0gL2lkOnByb3BzVGFibGUub25EaXJ0eSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5vblZhbGlkYXRlTmFtZSAtLT5cbjx0cj5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5vblZhbGlkYXRlTmFtZS5uYW1lIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTtcIj48Y29kZT5vblZhbGlkYXRlTmFtZTwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5vblZhbGlkYXRlTmFtZS5uYW1lIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLm9uVmFsaWRhdGVOYW1lLnR5cGUgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-KG5hbWU6IHN0cmluZykgPT4gc3RyaW5nIHwgdW5kZWZpbmVkPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLm9uVmFsaWRhdGVOYW1lLnR5cGUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUub25WYWxpZGF0ZU5hbWUucmVxIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPnRydWU8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUub25WYWxpZGF0ZU5hbWUucmVxIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLm9uVmFsaWRhdGVOYW1lLmRlZmF1bHQgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-LTwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5vblZhbGlkYXRlTmFtZS5kZWZhdWx0IC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLm9uVmFsaWRhdGVOYW1lLmRlc2NpcHRpb24gLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLm9uVmFsaWRhdGVOYW1lLmRlc2NpcHRpb24gLS0-XG48L3RyPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5vblZhbGlkYXRlTmFtZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5vblNhdmUgLS0-XG48dHI-XG48IS0tIGlkOnByb3BzVGFibGUub25TYXZlLm5hbWUgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPjxjb2RlPm9uU2F2ZTwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5vblNhdmUubmFtZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5vblNhdmUudHlwZSAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj48Y29kZT4obmFtZTogc3RyaW5nLCBmaWVsZDogRG9jUHJvcGVydHlEZWZpbml0aW9uLCBhdXRvbWF0aWM_OiBib29sZWFuKSA9PiBzdHJpbmcgfCB1bmRlZmluZWQ8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUub25TYXZlLnR5cGUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUub25TYXZlLnJlcSAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj48Y29kZT50cnVlPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLm9uU2F2ZS5yZXEgLS0-XG48IS0tIGlkOnByb3BzVGFibGUub25TYXZlLmRlZmF1bHQgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-LTwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5vblNhdmUuZGVmYXVsdCAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5vblNhdmUuZGVzY2lwdGlvbiAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUub25TYXZlLmRlc2NpcHRpb24gLS0-XG48L3RyPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5vblNhdmUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUub25DYW5jZWwgLS0-XG48dHI-XG48IS0tIGlkOnByb3BzVGFibGUub25DYW5jZWwubmFtZSAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-PGNvZGU-b25DYW5jZWw8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUub25DYW5jZWwubmFtZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5vbkNhbmNlbC50eXBlIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPigpID0-IHZvaWQ8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUub25DYW5jZWwudHlwZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5vbkNhbmNlbC5yZXEgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-dHJ1ZTwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5vbkNhbmNlbC5yZXEgLS0-XG48IS0tIGlkOnByb3BzVGFibGUub25DYW5jZWwuZGVmYXVsdCAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj48Y29kZT4tPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLm9uQ2FuY2VsLmRlZmF1bHQgLS0-XG48IS0tIGlkOnByb3BzVGFibGUub25DYW5jZWwuZGVzY2lwdGlvbiAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUub25DYW5jZWwuZGVzY2lwdGlvbiAtLT5cbjwvdHI-XG48IS0tIC9pZDpwcm9wc1RhYmxlLm9uQ2FuY2VsIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLnN1Ym1pdExhYmVsIC0tPlxuPHRyPlxuPCEtLSBpZDpwcm9wc1RhYmxlLnN1Ym1pdExhYmVsLm5hbWUgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPjxjb2RlPnN1Ym1pdExhYmVsPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLnN1Ym1pdExhYmVsLm5hbWUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuc3VibWl0TGFiZWwudHlwZSAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj48Y29kZT5zdHJpbmc8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUuc3VibWl0TGFiZWwudHlwZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5zdWJtaXRMYWJlbC5yZXEgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-ZmFsc2U8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUuc3VibWl0TGFiZWwucmVxIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLnN1Ym1pdExhYmVsLmRlZmF1bHQgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-LTwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5zdWJtaXRMYWJlbC5kZWZhdWx0IC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLnN1Ym1pdExhYmVsLmRlc2NpcHRpb24gLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLnN1Ym1pdExhYmVsLmRlc2NpcHRpb24gLS0-XG48L3RyPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5zdWJtaXRMYWJlbCAtLT5cbjwvdGFibGU-XG48IS0tIC9pZDpwcm9wc1RhYmxlIC0tPlxuXG48IS0tIGlkOnJldHVybnMgLS0-XG4jIyMgUmV0dXJuczogSlNYLkVsZW1lbnRcbjwhLS0gL2lkOnJldHVybnMgLS0-XG48IS0tIGlkOmZ1bmN0aW9uLXJldHVybkRldGFpbHMgLS0-XG5UaGUgcHJvcGVydHkgY3JlYXRpb24gZm9ybS5cbjwhLS0gL2lkOmZ1bmN0aW9uLXJldHVybkRldGFpbHMgLS0-XG48IS0tIG9kbTpmdW5jdGlvbi1kZXRhaWwtaGFzaDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzOjlhNmI4NTI2ZmRkMmUwZDg5MDBlMDllNmY0YmJlNGRkM2I1NDUxZTg1ODc1MjY2YTA4MDc0OTAwYzAxZTM1YTcgLS0-XG5cbjwhLS0gaWQ6ZXhhbXBsZSAtLT5cbiMjIyBVc2FnZSBleGFtcGxlXG5cbmBgYHRzeFxuLy8gUmVwbGFjZSBhcmd1bWVudCBwbGFjZWhvbGRlcnMgd2l0aCB2YWx1ZXMgZnJvbSB5b3VyIGFwcGxpY2F0aW9uLlxuPERvY1Byb3BlcnR5Q3JlYXRpb25Gb3JtIGNvbXBvbmVudEtpbmRzPXtjb21wb25lbnRLaW5kc30gYnVzeT17YnVzeX0gZGlydHk9e2RpcnR5fSBvbkRpcnR5PXtvbkRpcnR5fSBvblZhbGlkYXRlTmFtZT17b25WYWxpZGF0ZU5hbWV9IG9uU2F2ZT17b25TYXZlfSBvbkNhbmNlbD17b25DYW5jZWx9IHN1Ym1pdExhYmVsPXtzdWJtaXRMYWJlbH0gLz47XG5gYGBcblxuUmV0dXJuZWQgY29tcG9uZW50IHN0cnVjdHVyZSAoc2NoZW1hdGljOyBwcm9wcywgSFRNTCBlbGVtZW50cywgYW5kIGNvbmRpdGlvbnMgb21pdHRlZCk6XG5cbmBgYHRleHRcbjxGaWVsZEdyb3VwIC8-XG5gYGBcbjwhLS0gL2lkOmV4YW1wbGUgLS0-XG48IS0tIG9kbTpleGFtcGxlLWhhc2g6ZmQzYTJiMzJiZTMyYzNkZmU2OTgzYTkxNjFjZjU4N2ZjOWMyNWQ3MzQ3MmU3M2I3MGRjM2ViYmIyZTk5YWIyYSAtLT5cblxuIyMjIFNpZGUgZWZmZWN0c1xuXG48IS0tIGlkOmZ1bmN0aW9uLXNpZGVFZmZlY3RzIC0tPlxuTmVlZHMgcmV2aWV3LlxuPCEtLSAvaWQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHMgLS0-XG48IS0tIG9kbTpmdW5jdGlvbi1kZXRhaWwtaGFzaDpmdW5jdGlvbi1zaWRlRWZmZWN0czpjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIC0tPlxuXG4jIyMgRmFpbHVyZSBiZWhhdmlvclxuXG48IS0tIGlkOmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvciAtLT5cbk5lZWRzIHJldmlldy5cbjwhLS0gL2lkOmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvciAtLT5cbjwhLS0gb2RtOmZ1bmN0aW9uLWRldGFpbC1oYXNoOmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvcjpjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIC0tPlxuXG4jIyMgRW52aXJvbm1lbnRcblxuPCEtLSBpZDpmdW5jdGlvbi1lbnZpcm9ubWVudCAtLT5cbk5lZWRzIHJldmlldy5cbjwhLS0gL2lkOmZ1bmN0aW9uLWVudmlyb25tZW50IC0tPlxuPCEtLSBvZG06ZnVuY3Rpb24tZGV0YWlsLWhhc2g6ZnVuY3Rpb24tZW52aXJvbm1lbnQ6YzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiAtLT5cblxuIyMjIEJ1Z3NcblxuXG4tLS1cbjxicj5cbjxicj5cblxuXG4iXV0 -->
<!-- component-type:reactComponent -->

<!-- odm:generated-baseline:eyJbXCJEb2NQcm9wZXJ0eUNyZWF0aW9uRm9ybVwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6Ijg2MTEzZTJiOTVjYmE4ZTg2MGY2ZDMyYzAzMmY1ZmY5Mjc2MmQzNmYzNDBmNmVhODQzMTExYjc4YTQ4M2E4NWYiLCJzZWxlY3RlZCI6Ijg2MTEzZTJiOTVjYmE4ZTg2MGY2ZDMyYzAzMmY1ZmY5Mjc2MmQzNmYzNDBmNmVhODQzMTExYjc4YTQ4M2E4NWYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2NQcm9wZXJ0eUNyZWF0aW9uRm9ybVwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiI3ZTI3OTA1MTZhYzhlNmQwOWM1NDBiMWFiZjQ2MDNmZWJlN2FmM2Q2OTJjNjFhYTViMTliMTJhYWE2YzBjNTk4Iiwic2VsZWN0ZWQiOiI3ZTI3OTA1MTZhYzhlNmQwOWM1NDBiMWFiZjQ2MDNmZWJlN2FmM2Q2OTJjNjFhYTViMTliMTJhYWE2YzBjNTk4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jUHJvcGVydHlDcmVhdGlvbkZvcm1cIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2NQcm9wZXJ0eUNyZWF0aW9uRm9ybVwiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jUHJvcGVydHlDcmVhdGlvbkZvcm1cIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2NQcm9wZXJ0eUNyZWF0aW9uRm9ybVwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiIyOGZjNDM2MzVmNjkxMjY4MzZhMDNiOWNhNjQ4NWY0ZDU4ZDZhM2U3NDY1NGZmN2FmYTc3YTgzM2M3MWNhNjkyIiwic2VsZWN0ZWQiOiIyOGZjNDM2MzVmNjkxMjY4MzZhMDNiOWNhNjQ4NWY0ZDU4ZDZhM2U3NDY1NGZmN2FmYTc3YTgzM2M3MWNhNjkyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jUHJvcGVydHlDcmVhdGlvbkZvcm1cIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2NQcm9wZXJ0eUNyZWF0aW9uRm9ybVwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwYjk1NjI1ZGZlZmY3MzAyNDJmNGYyMTkzM2Q1MGRkYjZhYmMyOWM3ZDg5YzllODc5MzdhYTBmYmZhNjY5MzEzIiwic2VsZWN0ZWQiOiIwYjk1NjI1ZGZlZmY3MzAyNDJmNGYyMTkzM2Q1MGRkYjZhYmMyOWM3ZDg5YzllODc5MzdhYTBmYmZhNjY5MzEzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jUHJvcGVydHlDcmVhdGlvbkZvcm1cIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2NQcm9wZXJ0eUNyZWF0aW9uRm9ybVwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI5YTZiODUyNmZkZDJlMGQ4OTAwZTA5ZTZmNGJiZTRkZDNiNTQ1MWU4NTg3NTI2NmEwODA3NDkwMGMwMWUzNWE3Iiwic2VsZWN0ZWQiOiI5YTZiODUyNmZkZDJlMGQ4OTAwZTA5ZTZmNGJiZTRkZDNiNTQ1MWU4NTg3NTI2NmEwODA3NDkwMGMwMWUzNWE3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jUHJvcGVydHlDcmVhdGlvbkZvcm1cIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2NQcm9wZXJ0eUNyZWF0aW9uRm9ybVwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJmZDNhMmIzMmJlMzJjM2RmZTY5ODNhOTE2MWNmNTg3ZmM5YzI1ZDczNDcyZTczYjcwZGMzZWJiYjJlOTlhYjJhIiwic2VsZWN0ZWQiOiJmZDNhMmIzMmJlMzJjM2RmZTY5ODNhOTE2MWNmNTg3ZmM5YzI1ZDczNDcyZTczYjcwZGMzZWJiYjJlOTlhYjJhIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jUHJvcGVydHlDcmVhdGlvbkZvcm1cIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2NQcm9wZXJ0eUNyZWF0aW9uRm9ybVwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY1Byb3BlcnR5Q3JlYXRpb25Gb3JtXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY1Byb3BlcnR5Q3JlYXRpb25Gb3JtXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY1Byb3BlcnR5Q3JlYXRpb25Gb3JtXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2NQcm9wZXJ0eUNyZWF0aW9uRm9ybVwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY1Byb3BlcnR5Q3JlYXRpb25Gb3JtXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsInNlbGVjdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY1Byb3BzRWRpdG9yXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiNDBhY2E1ZDI4OWE0NjZjOTE5N2ZkYjJjYjFlZGU0MmUwNmNkMTBlYzlmNmVjODZmYjQyNjA5YjljNTlmMDc5OSIsInNlbGVjdGVkIjoiNDBhY2E1ZDI4OWE0NjZjOTE5N2ZkYjJjYjFlZGU0MmUwNmNkMTBlYzlmNmVjODZmYjQyNjA5YjljNTlmMDc5OSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY1Byb3BzRWRpdG9yXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImZiOTc4OTk5ZjM3ZGVlMzcxYzJlMjM3YWQyYTE0MDFiMjQ1ZDcxMTVhZjEyNWJkYTg3NTI3NzE5NWVjYmEyYjAiLCJzZWxlY3RlZCI6ImZiOTc4OTk5ZjM3ZGVlMzcxYzJlMjM3YWQyYTE0MDFiMjQ1ZDcxMTVhZjEyNWJkYTg3NTI3NzE5NWVjYmEyYjAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2NQcm9wc0VkaXRvclwiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY1Byb3BzRWRpdG9yXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2NQcm9wc0VkaXRvclwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY1Byb3BzRWRpdG9yXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6ImJhMjBiNzQzMWE1ODU4ZWQxOGJjMmQ1MGZhNDc4YmVjNDVhMWNhNTgxYmRjOGUyZmJkNzFiNDY0ZGJhNDI5OTciLCJzZWxlY3RlZCI6ImJhMjBiNzQzMWE1ODU4ZWQxOGJjMmQ1MGZhNDc4YmVjNDVhMWNhNTgxYmRjOGUyZmJkNzFiNDY0ZGJhNDI5OTciLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2NQcm9wc0VkaXRvclwiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY1Byb3BzRWRpdG9yXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjBiOTU2MjVkZmVmZjczMDI0MmY0ZjIxOTMzZDUwZGRiNmFiYzI5YzdkODljOWU4NzkzN2FhMGZiZmE2NjkzMTMiLCJzZWxlY3RlZCI6IjBiOTU2MjVkZmVmZjczMDI0MmY0ZjIxOTMzZDUwZGRiNmFiYzI5YzdkODljOWU4NzkzN2FhMGZiZmE2NjkzMTMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2NQcm9wc0VkaXRvclwiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY1Byb3BzRWRpdG9yXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6IjJjYWE5MDVhNjc0YzVmODhmODc4ODgyZGZiMDJiYWQ4M2YzYTI3ZTY3ZWE0ZGM5MWI1ZWZhNDYwNGI5MzU0YzQiLCJzZWxlY3RlZCI6IjJjYWE5MDVhNjc0YzVmODhmODc4ODgyZGZiMDJiYWQ4M2YzYTI3ZTY3ZWE0ZGM5MWI1ZWZhNDYwNGI5MzU0YzQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2NQcm9wc0VkaXRvclwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY1Byb3BzRWRpdG9yXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6ImZmZjAxNWNjNmFjNTgzZWJlYWM0OWI3YTc2MmJiYzI4NzYwYzljZGU4MWI4YzY0OTlmOWRiMmNiNTcwNzFkODMiLCJzZWxlY3RlZCI6ImZmZjAxNWNjNmFjNTgzZWJlYWM0OWI3YTc2MmJiYzI4NzYwYzljZGU4MWI4YzY0OTlmOWRiMmNiNTcwNzFkODMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2NQcm9wc0VkaXRvclwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY1Byb3BzRWRpdG9yXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJhZjE4NWE2ZWUwMmI4NThhYzMyNmJiYTljOWJiMTRmMGNkNjBhZTFiMmExZGRhMjkzNGUxMWYzNjU0NWQ4NjY5Iiwic2VsZWN0ZWQiOiJhZjE4NWE2ZWUwMmI4NThhYzMyNmJiYTljOWJiMTRmMGNkNjBhZTFiMmExZGRhMjkzNGUxMWYzNjU0NWQ4NjY5IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jUHJvcHNFZGl0b3JcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jUHJvcHNFZGl0b3JcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jUHJvcHNFZGl0b3JcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY1Byb3BzRWRpdG9yXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI5NTg1OWIwYjNmNGIyZmEwYjBiMzUyYTVkNGE1YzlkMDVhZjhhNTlkZDQ3MGQwZjBmNDg1Y2U4ZTFhNTU0OTNjIiwic2VsZWN0ZWQiOiI5NTg1OWIwYjNmNGIyZmEwYjBiMzUyYTVkNGE1YzlkMDVhZjhhNTlkZDQ3MGQwZjBmNDg1Y2U4ZTFhNTU0OTNjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jUHJvcHNFZGl0b3JcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI2Njc1ZjA5ZDQ4MGIwOGRkNzJmZjkyY2VlN2UwZDJmZmIzMThhMzg3MmY3NjlmNDU1OWY1MDk1NzMyZjI0MGI5Iiwic2VsZWN0ZWQiOiI2Njc1ZjA5ZDQ4MGIwOGRkNzJmZjkyY2VlN2UwZDJmZmIzMThhMzg3MmY3NjlmNDU1OWY1MDk1NzMyZjI0MGI5IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jUHJvcENyZWF0aW9uRm9ybVwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjJmNjg4YWY3NDQ3OGMxMjJmN2I4NGUyNGMxZmNmZTc5NzY0ZWQ5YWUzNzk1YzdkMmYwZGM0NmFlNzAxZmM4NGUiLCJzZWxlY3RlZCI6IjJmNjg4YWY3NDQ3OGMxMjJmN2I4NGUyNGMxZmNmZTc5NzY0ZWQ5YWUzNzk1YzdkMmYwZGM0NmFlNzAxZmM4NGUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2NQcm9wQ3JlYXRpb25Gb3JtXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjdlMjc5MDUxNmFjOGU2ZDA5YzU0MGIxYWJmNDYwM2ZlYmU3YWYzZDY5MmM2MWFhNWIxOWIxMmFhYTZjMGM1OTgiLCJzZWxlY3RlZCI6IjdlMjc5MDUxNmFjOGU2ZDA5YzU0MGIxYWJmNDYwM2ZlYmU3YWYzZDY5MmM2MWFhNWIxOWIxMmFhYTZjMGM1OTgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2NQcm9wQ3JlYXRpb25Gb3JtXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jUHJvcENyZWF0aW9uRm9ybVwiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jUHJvcENyZWF0aW9uRm9ybVwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY1Byb3BDcmVhdGlvbkZvcm1cIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiYTc1MjVkMTlkZmRjNzE2OGVmNDYwY2Y2MTFhZWJlMjgyY2MzYjc3ODlmOGVjN2EyMTYxZDllMjVlYmY1NTgwOCIsInNlbGVjdGVkIjoiYTc1MjVkMTlkZmRjNzE2OGVmNDYwY2Y2MTFhZWJlMjgyY2MzYjc3ODlmOGVjN2EyMTYxZDllMjVlYmY1NTgwOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY1Byb3BDcmVhdGlvbkZvcm1cIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2NQcm9wQ3JlYXRpb25Gb3JtXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjBiOTU2MjVkZmVmZjczMDI0MmY0ZjIxOTMzZDUwZGRiNmFiYzI5YzdkODljOWU4NzkzN2FhMGZiZmE2NjkzMTMiLCJzZWxlY3RlZCI6IjBiOTU2MjVkZmVmZjczMDI0MmY0ZjIxOTMzZDUwZGRiNmFiYzI5YzdkODljOWU4NzkzN2FhMGZiZmE2NjkzMTMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2NQcm9wQ3JlYXRpb25Gb3JtXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jUHJvcENyZWF0aW9uRm9ybVwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI5YTZiODUyNmZkZDJlMGQ4OTAwZTA5ZTZmNGJiZTRkZDNiNTQ1MWU4NTg3NTI2NmEwODA3NDkwMGMwMWUzNWE3Iiwic2VsZWN0ZWQiOiI5YTZiODUyNmZkZDJlMGQ4OTAwZTA5ZTZmNGJiZTRkZDNiNTQ1MWU4NTg3NTI2NmEwODA3NDkwMGMwMWUzNWE3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jUHJvcENyZWF0aW9uRm9ybVwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY1Byb3BDcmVhdGlvbkZvcm1cIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiYzc2ZTNhYTdhNTllZTk1Y2NmNzcwMGJkMWJhYzQ2Y2ZhOGI2NWFjMzlhY2E3MDM0ZTRlMDk3MWJiYTNhYmU0YSIsInNlbGVjdGVkIjoiYzc2ZTNhYTdhNTllZTk1Y2NmNzcwMGJkMWJhYzQ2Y2ZhOGI2NWFjMzlhY2E3MDM0ZTRlMDk3MWJiYTNhYmU0YSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY1Byb3BDcmVhdGlvbkZvcm1cIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2NQcm9wQ3JlYXRpb25Gb3JtXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jUHJvcENyZWF0aW9uRm9ybVwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2NQcm9wQ3JlYXRpb25Gb3JtXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY1Byb3BDcmVhdGlvbkZvcm1cIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY1Byb3BDcmVhdGlvbkZvcm1cIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2NQcm9wQ3JlYXRpb25Gb3JtXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsInNlbGVjdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsImNvbmZpcm1lZCI6dHJ1ZX19 -->
<!-- odm:template-baseline:eyJ2ZXJzaW9uIjoxLCJjb21wb25lbnRUeXBlIjoicmVhY3RDb21wb25lbnQiLCJzZWN0aW9ucyI6W3sicGF0aCI6W10sImhhc2giOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiYW1iaWd1b3VzIjpmYWxzZX0seyJwYXRoIjpbeyJsZXZlbCI6MiwidGl0bGUiOiJDb21wb25lbnQgY29udHJhY3QiLCJvY2N1cnJlbmNlIjoxfV0sImhhc2giOiJkMmEwMGMyMTQ2ZmMyNjlhMThhMTlhMGNhYTc1ZDQxNDRhYmRmNjgzZTExNjAxNDVhYzNkYzA5ZjBhNzM2ZjQyIiwiYW1iaWd1b3VzIjpmYWxzZX0seyJwYXRoIjpbeyJsZXZlbCI6MSwidGl0bGUiOiJUbyBEbyIsIm9jY3VycmVuY2UiOjF9XSwiaGFzaCI6Ijk1MDA0ZTdkNmQ0MDc0OTMwM2MzYjUxYmVkZmFkNDNkYjM3MzY1Yzg1NmJlZDAxNmUyMmI2ZDlhNWFmODRhMTciLCJhbWJpZ3VvdXMiOmZhbHNlfSx7InBhdGgiOlt7ImxldmVsIjoxLCJ0aXRsZSI6IlRvIERvIiwib2NjdXJyZW5jZSI6MX0seyJsZXZlbCI6MiwidGl0bGUiOiIxLiBBUEkgYW5kIHJlbmRlcmluZyIsIm9jY3VycmVuY2UiOjF9XSwiaGFzaCI6ImE5NWY4Yjg4ZmI0NjNmMmEwY2VhMWQwMjNiNWIyNDY2OTIzYzA1ZTMzNDAyZjU1NmU1NTQ1N2MzMWEyZGFiNTIiLCJhbWJpZ3VvdXMiOmZhbHNlLCJ0b2RvVGFza3MiOlsiLSBbIF0gUHJvcHMgYW5kIHN1cHBvcnRlZCBjaGlsZHJlbiBhcmUgdHlwZWQgd2l0aG91dCBsZWFraW5nIGludmFsaWQgYXR0cmlidXRlcyBpbnRvIHRoZSBET00uIiwiLSBbIF0gTmF0aXZlIEhUTUwgc2VtYW50aWNzIGFyZSB1c2VkIGJlZm9yZSBhZGRpbmcgY3VzdG9tIEFSSUEgcm9sZXMuIiwiLSBbIF0gQ29udHJvbGxlZCB2YWx1ZXMgYW5kIGluaXRpYWwvZGVmYXVsdCB2YWx1ZXMgYXJlIG5vdCBtaXhlZCB1bmludGVudGlvbmFsbHkuIiwiLSBbIF0gUmVuZGVyIHJlbWFpbnMgcHVyZTsgZWZmZWN0cyBjbGVhbiB1cCBsaXN0ZW5lcnMsIHRpbWVycywgYW5kIGFzeW5jIHdvcmsuIiwiLSBbIF0gQnJvd3Nlci1vbmx5IEFQSXMgYXJlIG5vdCBhY2Nlc3NlZCBkdXJpbmcgc2VydmVyIHJlbmRlci4iLCItIFsgXSBJRHMgYW5kIGluaXRpYWwgY29udGVudCByZW1haW4gY29uc2lzdGVudCBhY3Jvc3Mgc2VydmVyIHJlbmRlciBhbmQgaHlkcmF0aW9uLiIsIi0gWyBdIFJhdyBIVE1MIGlzIGF2b2lkZWQgb3Igc2FuaXRpemVkIHRocm91Z2ggYSB0cnVzdGVkLCBkb2N1bWVudGVkIGJvdW5kYXJ5LiJdfSx7InBhdGgiOlt7ImxldmVsIjoxLCJ0aXRsZSI6IlRvIERvIiwib2NjdXJyZW5jZSI6MX0seyJsZXZlbCI6MiwidGl0bGUiOiIyLiBBY2Nlc3NpYmlsaXR5IGFuZCBwcmVzZW50YXRpb24iLCJvY2N1cnJlbmNlIjoxfV0sImhhc2giOiIwY2ZiYThiNTBjZjZlNTI5YjM3NzY1OGNkNzY5ZTI4ODdkNjJkOGExMjdhNjA2NTkwNjQ4NzYwNWZjNTRhOWFkIiwiYW1iaWd1b3VzIjpmYWxzZSwidG9kb1Rhc2tzIjpbIi0gWyBdIEludGVyYWN0aXZlIGVsZW1lbnRzIGhhdmUgbmFtZXMsIGtleWJvYXJkIHN1cHBvcnQsIHZpc2libGUgZm9jdXMsIGFuZCBhcHByb3ByaWF0ZSBzdGF0ZS4iLCItIFsgXSBMaW5rcyBuYXZpZ2F0ZSBhbmQgYnV0dG9ucyBwZXJmb3JtIGFjdGlvbnM7IGZvcm0gYnV0dG9uIHR5cGVzIGFyZSBpbnRlbnRpb25hbC4iLCItIFsgXSBMb2FkaW5nLCBlbXB0eSwgZXJyb3IsIGFuZCBkaXNhYmxlZCBzdGF0ZXMgYXJlIGNoZWNrZWQgb25seSBpZiBpbXBsZW1lbnRlZC4iLCItIFsgXSBab29tLCBuYXJyb3cgdmlld3BvcnRzLCBsb25nIGNvbnRlbnQsIHRoZW1lcywgYW5kIHJlZHVjZWQgbW90aW9uIHJlbWFpbiB1c2FibGUuIiwiLSBbIF0gRXZlbnQvcmVmIGZvcndhcmRpbmcgcHJlc2VydmVzIGNvbnN1bWVyIGJlaGF2aW9yIGFuZCBkb2N1bWVudGVkIGNvbXBvc2l0aW9uLiIsIi0gWyBdIE1lbW9pemF0aW9uIGFuZCBleHBlbnNpdmUgcmVuZGVyaW5nIG9wdGltaXphdGlvbnMgYXJlIGJhc2VkIG9uIGV2aWRlbmNlLiJdfSx7InBhdGgiOlt7ImxldmVsIjoxLCJ0aXRsZSI6IlRvIERvIiwib2NjdXJyZW5jZSI6MX0seyJsZXZlbCI6MiwidGl0bGUiOiIzLiBWZXJpZmljYXRpb24iLCJvY2N1cnJlbmNlIjoxfV0sImhhc2giOiIyOWEzZmI4OGE2OTQxZGUyZGYwNGE5NWIyOThmYTE2MmM1YTZmNjVlOTljYWJkZjgzYWVhZTllZWE2ODM0NTgxIiwiYW1iaWd1b3VzIjpmYWxzZSwidG9kb1Rhc2tzIjpbIi0gWyBdIFJlYWN0IFRlc3RpbmcgTGlicmFyeSB0ZXN0cyBleGVyY2lzZSByZW5kZXJlZCByb2xlcywgY29udGVudCwgYW5kIHVzZXItdmlzaWJsZSBvdXRjb21lcy4iLCItIFsgXSBCcm93c2VyIGNoZWNrcyBjb3ZlciBsYXlvdXQsIGZvY3VzLCBrZXlib2FyZCBpbnB1dCwgYW5kIGh5ZHJhdGlvbiB3aGVyZSByZWxldmFudC4iLCItIFsgXSBFeGFtcGxlcyBzaG93IHN1cHBvcnRlZCB2YXJpYW50cyBhbmQgc3RhdGUgb3duZXJzaGlwLiJdfSx7InBhdGgiOlt7ImxldmVsIjoxLCJ0aXRsZSI6IlRvIERvIiwib2NjdXJyZW5jZSI6MX0seyJsZXZlbCI6MiwidGl0bGUiOiJSZW5kZXJpbmcgYW5kIGludGVyYWN0aW9uIiwib2NjdXJyZW5jZSI6MX1dLCJoYXNoIjoiOWUzNDAyOGZiYWI5NmZiMzcyZjRiYzMwZDExNDE5NWQxOWEyZDMzM2FmNTcwZTM2ZTA3MmY2ZmRhZTg2ODJlOCIsImFtYmlndW91cyI6ZmFsc2UsInRvZG9UYXNrcyI6WyItIFsgXSBSZW5kZXJpbmcgcmVtYWlucyBwdXJlIGFuZCBlZmZlY3RzIGNsZWFuIHVwIHRoZWlyIHdvcmsgd2hlcmUgYXBwbGljYWJsZS4iLCItIFsgXSBIb29rcyBmb2xsb3cgdGhlIFJ1bGVzIG9mIEhvb2tzIHdoZXJlIHVzZWQuIiwiLSBbIF0gQnJvd3Nlci1vbmx5IEFQSXMgYXJlIGFjY2Vzc2VkIG9ubHkgaW4gYSBjb21wYXRpYmxlIHJ1bnRpbWUuIiwiLSBbIF0gSW50ZXJhY3RpdmUgY29udGVudCBoYXMgYXBwcm9wcmlhdGUgc2VtYW50aWNzLCBhY2Nlc3NpYmxlIG5hbWVzLCBhbmQga2V5Ym9hcmQgYmVoYXZpb3IuIiwiLSBbIF0gVGVzdHMgY292ZXIgdXNlci12aXNpYmxlIGJlaGF2aW9yIGFuZCBsaWZlY3ljbGUgY2hhbmdlcyB3aGVyZSByZWxldmFudC4iXX0seyJwYXRoIjpbeyJsZXZlbCI6MSwidGl0bGUiOiJUbyBEbyIsIm9jY3VycmVuY2UiOjF9LHsibGV2ZWwiOjIsInRpdGxlIjoiUmV2aWV3IGFuZCBjb21wbGV0aW9uIiwib2NjdXJyZW5jZSI6MX1dLCJoYXNoIjoiZjNkODA4MWUxZDQ4OWI2ZGU1ZTM4N2Y3NzljZDUwMTFhMzE0OWNjNTFjYTIzYzBmYmZhYWZmNjBhMjkyMzIwZCIsImFtYmlndW91cyI6ZmFsc2UsInRvZG9UYXNrcyI6WyItIFsgXSBTb2x2ZXMgYSBjbGVhcmx5IGRlZmluZWQgdXNlciBvciBwcm9kdWN0IG5lZWQuIiwiLSBbIF0gSGFzIGEgZm9jdXNlZCByZXNwb25zaWJpbGl0eTsgdW5yZWxhdGVkIGJlaGF2aW9yIGxpdmVzIGVsc2V3aGVyZS4iLCItIFsgXSBBUEkgaXMgdW5kZXJzdGFuZGFibGUgYW5kIGFwcHJvcHJpYXRlbHkgc21hbGwuIiwiLSBbIF0gTmFtZXMgZGVzY3JpYmUgaW50ZW50LCBhbmQgcmVxdWlyZWQsIG9wdGlvbmFsLCBhbmQgbXV0dWFsbHkgZXhjbHVzaXZlIGlucHV0cyBhcmUgY2xlYXIuIiwiLSBbIF0gVGhlIHB1YmxpYyBBUEkgYXZvaWRzIGV4cG9zaW5nIGludGVybmFsIGltcGxlbWVudGF0aW9uIGRldGFpbHMuIiwiLSBbIF0gRGVmYXVsdHMgYXJlIGludGVudGlvbmFsIGFuZCBkb2N1bWVudGVkLiIsIi0gWyBdIFB1YmxpYyB0eXBlcyBhcmUgZXhwb3J0ZWQgd2hlcmUgY29uc3VtZXJzIG5lZWQgdGhlbS4iLCItIFsgXSBUeXBlcyByZWplY3QgaW52YWxpZCBjb21iaW5hdGlvbnMgd2hlcmUgcHJhY3RpY2FsLiIsIi0gWyBdIE5vIHVubmVjZXNzYXJ5IGBhbnlgOyBleHRlcm5hbCBkYXRhIGlzIHZhbGlkYXRlZCBhdCB0aGUgYm91bmRhcnkuIiwiLSBbIF0gQXZvaWRzIHVubmVjZXNzYXJ5IGRlcGVuZGVuY2llcyBhbmQgYWJzdHJhY3Rpb25zLiIsIi0gWyBdIE5vIGF2b2lkYWJsZSBkdXBsaWNhdGlvbiBvciBvdmVyZW5naW5lZXJpbmcuIiwiLSBbIF0gRG9lcyBub3Qgc2lsZW50bHkgc3dhbGxvdyBlcnJvcnMgdGhhdCBuZWVkIHRvIGJlIGhhbmRsZWQuIiwiLSBbIF0gSW52YWxpZCwgbWlzc2luZywgZGVsYXllZCwgb3IgdW5hdmFpbGFibGUgaW5wdXRzIGFuZCByZWNvdmVyYWJsZSBmYWlsdXJlcyBoYXZlIGRlZmluZWQgb3V0Y29tZXMsIGluY2x1ZGluZyB1bmF2YWlsYWJsZSBwZXJtaXNzaW9ucyBvciBuZXR3b3JrIGFjY2VzcyB3aGVyZSByZWxldmFudC4iLCItIFsgXSBSZXBlYXRlZCBhY3Rpb25zIGFuZCBjb25jdXJyZW50IHdvcmsgYXJlIGhhbmRsZWQgc2FmZWx5IHdoZXJlIGFwcGxpY2FibGUuIiwiLSBbIF0gTG9ncyB1c2VmdWwgZGlhZ25vc3RpYyBpbmZvcm1hdGlvbiB3aXRob3V0IGxlYWtpbmcgc2Vuc2l0aXZlIGRhdGEuIiwiLSBbIF0gQ2xlYW5zIHVwIHN1YnNjcmlwdGlvbnMsIHRpbWVycywgbGlzdGVuZXJzLCBhbmQgYXN5bmMgd29yay4iLCItIFsgXSBTdGFsZSBhc3luY2hyb25vdXMgcmVzdWx0cyBjYW5ub3QgdXBkYXRlIGludmFsaWQgb3IgdW5tb3VudGVkIHN0YXRlLiIsIi0gWyBdIEFueSBvcHRpbWl6YXRpb24gaXMgYmFzZWQgb24gZXZpZGVuY2UsIG5vdCBhc3N1bXB0aW9uLiIsIi0gWyBdIFBlcmZvcm1hbmNlIGlzIGFjY2VwdGFibGUgZm9yIHRoZSBpbnRlbmRlZCB1c2UuIiwiLSBbIF0gVGVzdHMgY292ZXIgaW1wb3J0YW50IGJlaGF2aW9yLCBpbmNsdWRpbmcgcmVwZWF0ZWQgYWN0aW9ucyB3aGVyZSByZWxldmFudCwgbm90IGp1c3QgaW1wbGVtZW50YXRpb24uIiwiLSBbIF0gTW9ja3MgZXh0ZXJuYWwgZGVwZW5kZW5jaWVzIGF0IGEgY2xlYXIgYm91bmRhcnkuIiwiLSBbIF0gVXNlcyB1c2VyLWZhY2luZyBxdWVyaWVzIHdoZXJlIHBvc3NpYmxlLiIsIi0gWyBdIEF2b2lkcyB0ZXN0aW5nIGludGVybmFsIHN0YXRlIG9yIGltcGxlbWVudGF0aW9uIGRldGFpbHMuIiwiLSBbIF0gTmFtaW5nIGFuZCBmaWxlIG9yZ2FuaXphdGlvbiBmb2xsb3cgcHJvamVjdCBjb252ZW50aW9ucy4iLCItIFsgXSBObyBkZWFkIGNvZGUsIGRlYnVnIGxvZ2dpbmcsIG9yIHVucmVsYXRlZCBjaGFuZ2VzLiIsIi0gWyBdIEltcGxlbWVudGF0aW9uIGlzIGNvbXBsZXRlIGFuZCByZXZpZXdlZC4iLCItIFsgXSBUeXBlIGNoZWNraW5nLCBsaW50aW5nLCBhbmQgcmVsZXZhbnQgdGVzdHMgcGFzcy4iLCItIFsgXSBEb2N1bWVudGF0aW9uIGlzIGN1cnJlbnQuIiwiLSBbIF0gUmVxdWlyZW1lbnRzLCByZWxldmFudCBzdGF0ZXMsIGNhbGxiYWNrcywgYW5kIGVkZ2UgY2FzZXMgYXJlIGRvY3VtZW50ZWQgd2l0aCBleGFtcGxlcyB3aGVyZSB1c2VmdWwuIiwiLSBbIF0gRG9jdW1lbnRzIHJlcXVpcmVkIHNldHVwLCBkZXBlbmRlbmNpZXMsIGFuZCBwbGF0Zm9ybSBsaW1pdGF0aW9ucy4iLCItIFsgXSBJbmNsdWRlcyBtaWdyYXRpb24gbm90ZXMgaWYgdGhlIEFQSSBjaGFuZ2VzLiIsIi0gWyBdIENoYW5nZXMgYXJlIGNvbXBhdGlibGUgd2l0aCB0aGUgcHJvamVjdOKAmXMgcmVsZWFzZSBwcm9jZXNzLiJdfV19 -->

<!-- DOC-BODY -->
## Component contract

---

- **Purpose and markup:** [Semantic HTML, children, and composition rules]
- **Props and events:** [Controlled state, defaults, refs, and event forwarding]
- **Runtime:** [Client-only behavior, server rendering, or both]
- **Interaction:** [Keyboard, pointer, focus, and disabled behavior if interactive]

# To Do

---

## 1. API and rendering

---

- [ ] Props and supported children are typed without leaking invalid attributes into the DOM.
- [ ] Native HTML semantics are used before adding custom ARIA roles.
- [ ] Controlled values and initial/default values are not mixed unintentionally.
- [ ] Render remains pure; effects clean up listeners, timers, and async work.
- [ ] Browser-only APIs are not accessed during server render.
- [ ] IDs and initial content remain consistent across server render and hydration.
- [ ] Raw HTML is avoided or sanitized through a trusted, documented boundary.

## 2. Accessibility and presentation

---

- [ ] Interactive elements have names, keyboard support, visible focus, and appropriate state.
- [ ] Links navigate and buttons perform actions; form button types are intentional.
- [ ] Loading, empty, error, and disabled states are checked only if implemented.
- [ ] Zoom, narrow viewports, long content, themes, and reduced motion remain usable.
- [ ] Event/ref forwarding preserves consumer behavior and documented composition.
- [ ] Memoization and expensive rendering optimizations are based on evidence.

## 3. Verification

---

- [ ] React Testing Library tests exercise rendered roles, content, and user-visible outcomes.
- [ ] Browser checks cover layout, focus, keyboard input, and hydration where relevant.
- [ ] Examples show supported variants and state ownership.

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
