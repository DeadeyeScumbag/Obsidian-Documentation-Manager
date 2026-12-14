---
fileName: "[docProperties.ts](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/config/docProperties.ts)"
componentType: generic
Status: alpha
Platforms: Both
lastReviewed: 2026-12-14
reviewedBy: ""
Author:
  - deadman
whereUsed:
  - "[propsEditor](src/commands/propsEditor.md)"
  - "[config](src/config/config.md)"
  - "[constants](src/config/constants.md)"
  - "[workspaceRuntime](src/config/workspaceRuntime.md)"
  - "[dashboardDocumentMessages](src/views/dashboardDocumentMessages.md)"
  - "[dashboardSettings](src/views/dashboardSettings.md)"
  - "[documentationPanel](src/views/documentationPanel.md)"
  - "[documentationPanelApp](src/views/documentationPanelApp.md)"
  - "[documentProperties](src/views/documentProperties.md)"
  - "[documentPropertyMetadata](src/views/documentPropertyMetadata.md)"
  - "[ActivityPanel](src/views/components/ActivityPanel.md)"
  - "[docProps](src/fileSync/markdown/blocks/docProps.md)"
  - "[PropertyEditor](src/views/components/fields/PropertyEditor.md)"
  - "[PropertyOptionsField](src/views/components/fields/PropertyOptionsField.md)"
  - "[AddPropertyForm](src/views/components/forms/AddPropertyForm.md)"
  - "[DocPropertyFieldGroup](src/views/components/forms/DocPropertyFieldGroup.md)"
  - "[DocPropsEditor](src/views/components/forms/DocPropsEditor.md)"
  - "[ListDefaultEditor](src/views/components/forms/ListDefaultEditor.md)"
  - "[PropertiesForm](src/views/components/forms/PropertiesForm.md)"
  - "[SettingEditor](src/views/components/forms/SettingEditor.md)"
  - "[TextListEditor](src/views/components/forms/TextListEditor.md)"
---
# isReservedDocPropName
---
<!-- id:functionDescription -->
Checks whether a document property name is reserved.
<!-- /id:functionDescription -->
<!-- odm:description-hash:f03706717d4a29c458a01d4e09d4eabb817f7c37df8de13be96e87d5a5aadf02 -->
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
<!-- id:propsTable.name -->
<tr>
<!-- id:propsTable.name.name -->
<td style="vertical-align: middle;"><code>name</code></td>
<!-- /id:propsTable.name.name -->
<!-- id:propsTable.name.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.name.type -->
<!-- id:propsTable.name.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.name.req -->
<!-- id:propsTable.name.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.name.default -->
<!-- id:propsTable.name.desciption -->
<td style="vertical-align: middle;">The property name to check.</td>
<!-- /id:propsTable.name.desciption -->
</tr>
<!-- /id:propsTable.name -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: boolean
<!-- /id:returns -->
<!-- id:function-returnDetails -->
Whether the trimmed name matches a reserved name, ignoring case.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:f62947b4d6697b49044deebacf8dbf74d2ea7985a5093c7ae7ef95cd501eded5 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
const result = isReservedDocPropName(name);
// result: boolean
```
<!-- /id:example -->
<!-- odm:example-hash:d5eebfdc7525d1ab744fbef09c22f043c9231380a5cb995f7fe9533c390cd6bd -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `name.trim().toLowerCase`, `name.trim`, `[...BUILT_IN_DOC_PROPS, "Author", "whereUsed"].some`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:4812484ec78872d916810a8bfe9722add2e315e676c5a25df3387fc72cf96510 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
vscode
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:c600edf6ce0739a94a591d68b4a42d84b76a117e0395a1bb88c36aa5ae9024d7 -->



---
<br>
<br>


# resolveDefaultComponentType
---
<!-- id:functionDescription -->
Selects the generic or general component kind when available.
<!-- /id:functionDescription -->
<!-- odm:description-hash:b08a6a2bda55197d26e46f378eaade43917f7dbc677986d985f52a570ae61bb7 -->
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
<!-- id:propsTable.componentKinds -->
<tr>
<!-- id:propsTable.componentKinds.name -->
<td style="vertical-align: middle;"><code>componentKinds</code></td>
<!-- /id:propsTable.componentKinds.name -->
<!-- id:propsTable.componentKinds.type -->
<td style="vertical-align: middle; text-align: center;"><code>Iterable<string></code></td>
<!-- /id:propsTable.componentKinds.type -->
<!-- id:propsTable.componentKinds.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.componentKinds.req -->
<!-- id:propsTable.componentKinds.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.componentKinds.default -->
<!-- id:propsTable.componentKinds.desciption -->
<td style="vertical-align: middle;">The available component kinds.</td>
<!-- /id:propsTable.componentKinds.desciption -->
</tr>
<!-- /id:propsTable.componentKinds -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: string
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The selected kind, or generic if neither is available.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:e3e7217b31b52355e2ee3d4e33382e48d38f6d77b81fb3b7107e02e103e20f1b -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
const result = resolveDefaultComponentType(componentKinds);
// result: string
```
<!-- /id:example -->
<!-- odm:example-hash:e5daee6ea5d8993f33e2c3d028308827d8c7e3633b585d635a54229870e805b2 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `kinds.find`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:ca44d5e768ad192e58cee795f2f013765ace5bdea224f6e1bdce93ac75b9512f -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
vscode
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:c600edf6ce0739a94a591d68b4a42d84b76a117e0395a1bb88c36aa5ae9024d7 -->



---
<br>
<br>


# getDocPropOptions
---
<!-- id:functionDescription -->
Resolves the allowed values for a document property.
<!-- /id:functionDescription -->
<!-- odm:description-hash:e60d78d10a894bf89056c2726f97790f7e4d5e4c7e31c3755f7427b15fbb38dc -->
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
<!-- id:propsTable.name -->
<tr>
<!-- id:propsTable.name.name -->
<td style="vertical-align: middle;"><code>name</code></td>
<!-- /id:propsTable.name.name -->
<!-- id:propsTable.name.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.name.type -->
<!-- id:propsTable.name.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.name.req -->
<!-- id:propsTable.name.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.name.default -->
<!-- id:propsTable.name.desciption -->
<td style="vertical-align: middle;">The property name.</td>
<!-- /id:propsTable.name.desciption -->
</tr>
<!-- /id:propsTable.name -->
<!-- id:propsTable.definitions -->
<tr>
<!-- id:propsTable.definitions.name -->
<td style="vertical-align: middle;"><code>definitions</code></td>
<!-- /id:propsTable.definitions.name -->
<!-- id:propsTable.definitions.type -->
<td style="vertical-align: middle; text-align: center;"><code>Record<string, DocPropDefinition></code></td>
<!-- /id:propsTable.definitions.type -->
<!-- id:propsTable.definitions.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.definitions.req -->
<!-- id:propsTable.definitions.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.definitions.default -->
<!-- id:propsTable.definitions.desciption -->
<td style="vertical-align: middle;">The configured property definitions.</td>
<!-- /id:propsTable.definitions.desciption -->
</tr>
<!-- /id:propsTable.definitions -->
<!-- id:propsTable.componentKinds -->
<tr>
<!-- id:propsTable.componentKinds.name -->
<td style="vertical-align: middle;"><code>componentKinds</code></td>
<!-- /id:propsTable.componentKinds.name -->
<!-- id:propsTable.componentKinds.type -->
<td style="vertical-align: middle; text-align: center;"><code>Iterable<string></code></td>
<!-- /id:propsTable.componentKinds.type -->
<!-- id:propsTable.componentKinds.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.componentKinds.req -->
<!-- id:propsTable.componentKinds.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.componentKinds.default -->
<!-- id:propsTable.componentKinds.desciption -->
<td style="vertical-align: middle;">The available component kinds.</td>
<!-- /id:propsTable.componentKinds.desciption -->
</tr>
<!-- /id:propsTable.componentKinds -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: DocPropScalar[]
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The allowed values, filtered to available kinds for componentType.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:430387ba8bfb5a95d60e58d911e5cc0e122486e08001bf2e49a1c2e879e2612f -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
const result = getDocPropOptions(name, definitions, componentKinds);
// result: DocPropScalar[]
```
<!-- /id:example -->
<!-- odm:example-hash:f0ce45bef3a3b1e21942b61c4c35c6bffe8e12a2d07114ca370598c3c9a968bd -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `[...componentKinds].filter`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:913fbbbddda2732ec1e811ef55e56baea887c1fde0d93cfd27607edb8a141e04 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
vscode
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:c600edf6ce0739a94a591d68b4a42d84b76a117e0395a1bb88c36aa5ae9024d7 -->



---
<br>
<br>


# isUntypedDocPropValue
---
<!-- id:functionDescription -->
Checks whether a value has a supported document property shape.
<!-- /id:functionDescription -->
<!-- odm:description-hash:17112b0d2cf5d5198e763dd77121a250a2670a5c88ad94ffc55013dc45bf90f1 -->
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
<td style="vertical-align: middle;">The value to check.</td>
<!-- /id:propsTable.value.desciption -->
</tr>
<!-- /id:propsTable.value -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: boolean
<!-- /id:returns -->
<!-- id:function-returnDetails -->
Whether the value is a supported scalar or list.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:1a8c5570369d703e8499c0bf52b281460a782f2da922b48d1337ae738c903227 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
const result = isUntypedDocPropValue(value);
// result: boolean
```
<!-- /id:example -->
<!-- odm:example-hash:a70d0e12bd1990e9a43e5c5627944b7920f32e72c83cb3cc6c8f4f62180bcaaa -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `Number.isFinite`, `Array.isArray`, `value.every`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:3c7d684593c9a77598137d0be9cd428635bed4cf293696774ebefe0e5a5462c4 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
vscode
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:c600edf6ce0739a94a591d68b4a42d84b76a117e0395a1bb88c36aa5ae9024d7 -->



---
<br>
<br>


# copyRenamedRootDefaults
---
<!-- id:functionDescription -->
Copies per-root property defaults to renamed source root keys.
<!-- /id:functionDescription -->
<!-- odm:description-hash:6f196d273f0f7007c268a8e8416f1b2f50716a3c016f805386c6251929a02a2b -->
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
<td style="vertical-align: middle;">The document property definitions.</td>
<!-- /id:propsTable.fields.desciption -->
</tr>
<!-- /id:propsTable.fields -->
<!-- id:propsTable.oldRoots -->
<tr>
<!-- id:propsTable.oldRoots.name -->
<td style="vertical-align: middle;"><code>oldRoots</code></td>
<!-- /id:propsTable.oldRoots.name -->
<!-- id:propsTable.oldRoots.type -->
<td style="vertical-align: middle; text-align: center;"><code>string[]</code></td>
<!-- /id:propsTable.oldRoots.type -->
<!-- id:propsTable.oldRoots.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.oldRoots.req -->
<!-- id:propsTable.oldRoots.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.oldRoots.default -->
<!-- id:propsTable.oldRoots.desciption -->
<td style="vertical-align: middle;">The original source roots.</td>
<!-- /id:propsTable.oldRoots.desciption -->
</tr>
<!-- /id:propsTable.oldRoots -->
<!-- id:propsTable.newRoots -->
<tr>
<!-- id:propsTable.newRoots.name -->
<td style="vertical-align: middle;"><code>newRoots</code></td>
<!-- /id:propsTable.newRoots.name -->
<!-- id:propsTable.newRoots.type -->
<td style="vertical-align: middle; text-align: center;"><code>string[]</code></td>
<!-- /id:propsTable.newRoots.type -->
<!-- id:propsTable.newRoots.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.newRoots.req -->
<!-- id:propsTable.newRoots.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.newRoots.default -->
<!-- id:propsTable.newRoots.desciption -->
<td style="vertical-align: middle;">The corresponding renamed source roots.</td>
<!-- /id:propsTable.newRoots.desciption -->
</tr>
<!-- /id:propsTable.newRoots -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Record&lt;string, DocPropDefinition&gt; | undefined
<!-- /id:returns -->
<!-- id:function-returnDetails -->
Updated definitions, or undefined if no defaults changed.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:0919617f7d41e047f236a1983392873fa5bed5a2b2dac0d5b7a5c52f39a53aac -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
const result = copyRenamedRootDefaults(fields, oldRoots, newRoots);
// result: Record<string, DocPropDefinition> | undefined
```
<!-- /id:example -->
<!-- odm:example-hash:96a6ba4a49c3ce7065007a79ae64a7f3fcba38caa539039e790effa030193d1b -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `Object.entries`, `Object.hasOwn`, `JSON.stringify`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:f981566f6ba84f0754ead00bfbf7a59a80e0ddc4771b2315e967d6193265ee2a -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review. Observed throw messages: `Cannot remap source root defaults: root counts differ.`.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:08101dcc200a03c8d44a7df5b799dc1c0f093b0257f9e04b2dec4edd5d5550b7 -->

### Environment

<!-- id:function-environment -->
vscode
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:c600edf6ce0739a94a591d68b4a42d84b76a117e0395a1bb88c36aa5ae9024d7 -->



---
<br>
<br>


# isDocPropValue
---
<!-- id:functionDescription -->
Checks a property value against its type and optional allowed values.
<!-- /id:functionDescription -->
<!-- odm:description-hash:4f6ba07409363133de1fc5586702bc3f86f4015a35f5e364be0b81da3b9517a4 -->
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
<!-- id:propsTable.type -->
<tr>
<!-- id:propsTable.type.name -->
<td style="vertical-align: middle;"><code>type</code></td>
<!-- /id:propsTable.type.name -->
<!-- id:propsTable.type.type -->
<td style="vertical-align: middle; text-align: center;"><code>DocPropType</code></td>
<!-- /id:propsTable.type.type -->
<!-- id:propsTable.type.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.type.req -->
<!-- id:propsTable.type.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.type.default -->
<!-- id:propsTable.type.desciption -->
<td style="vertical-align: middle;">The document property type.</td>
<!-- /id:propsTable.type.desciption -->
</tr>
<!-- /id:propsTable.type -->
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
<td style="vertical-align: middle;">The value to validate.</td>
<!-- /id:propsTable.value.desciption -->
</tr>
<!-- /id:propsTable.value -->
<!-- id:propsTable.validValues -->
<tr>
<!-- id:propsTable.validValues.name -->
<td style="vertical-align: middle;"><code>validValues</code></td>
<!-- /id:propsTable.validValues.name -->
<!-- id:propsTable.validValues.type -->
<td style="vertical-align: middle; text-align: center;"><code>DocPropScalar[]</code></td>
<!-- /id:propsTable.validValues.type -->
<!-- id:propsTable.validValues.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.validValues.req -->
<!-- id:propsTable.validValues.default -->
<td style="vertical-align: middle; text-align: center;"><code>[]</code></td>
<!-- /id:propsTable.validValues.default -->
<!-- id:propsTable.validValues.desciption -->
<td style="vertical-align: middle;">The allowed scalar values, or an empty list for unrestricted values.</td>
<!-- /id:propsTable.validValues.desciption -->
</tr>
<!-- /id:propsTable.validValues -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: boolean
<!-- /id:returns -->
<!-- id:function-returnDetails -->
Whether the value is valid for the property.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:19fa81f5b39aa2ff87fbe8d379216569220d1b0983da8ae1833a7c1e61275583 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
const result = isDocPropValue(type, value, validValues);
// result: boolean
```
<!-- /id:example -->
<!-- odm:example-hash:e998b60696ddbde3a890da922e438c79760cf75400ac4cfe0089716fa563597c -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `Number.isFinite`, `isDate`, `/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(?::\d{2})?$/.test`, `value.slice`, `Number`, `Array.isArray`, `value.every`, `validValues.includes`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:cfcd3215f78da5ddc75815974ab950cf003e39af6ff1e145395082bc9a35e041 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
vscode
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:c600edf6ce0739a94a591d68b4a42d84b76a117e0395a1bb88c36aa5ae9024d7 -->



---
<br>
<br>


# validateDocPropDefinition
---
<!-- id:functionDescription -->
Validates a document property definition, including defaults and allowed values.
<!-- /id:functionDescription -->
<!-- odm:description-hash:1a1c543e84007229d2f986e8f4e69e35eba2235d6a18fc9bc9315e82a17d2536 -->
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
<!-- id:propsTable.name -->
<tr>
<!-- id:propsTable.name.name -->
<td style="vertical-align: middle;"><code>name</code></td>
<!-- /id:propsTable.name.name -->
<!-- id:propsTable.name.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.name.type -->
<!-- id:propsTable.name.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.name.req -->
<!-- id:propsTable.name.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.name.default -->
<!-- id:propsTable.name.desciption -->
<td style="vertical-align: middle;">The property name.</td>
<!-- /id:propsTable.name.desciption -->
</tr>
<!-- /id:propsTable.name -->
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
<td style="vertical-align: middle;">The definition to validate.</td>
<!-- /id:propsTable.value.desciption -->
</tr>
<!-- /id:propsTable.value -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: string | undefined
<!-- /id:returns -->
<!-- id:function-returnDetails -->
A validation error message, or undefined when valid.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:0a9f567481955a8e0a6c18c4621a983e4718eda8e43011cf0cbab214401fee3b -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
const result = validateDocPropDefinition(name, value);
// result: string | undefined
```
<!-- /id:example -->
<!-- odm:example-hash:c11fd91341ed60944660247d7369f7d76f45a6acf75b47635050575e38e295ec -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `isRecord`, `DOC_PROP_TYPES.includes`, `Object.hasOwn`, `Array.isArray`, `field.validValues.some`, `validDefault`, `Object.entries`, `root.trim`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:210443edac93bb15bc9c9d1d3eb909e89201b3bc51a14b53ceb97ab84d86c9c1 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
vscode
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:c600edf6ce0739a94a591d68b4a42d84b76a117e0395a1bb88c36aa5ae9024d7 -->



---
<br>
<br>


# validateDocProperties
---
<!-- id:functionDescription -->
Validates document property names and definitions for a configuration context.
<!-- /id:functionDescription -->
<!-- odm:description-hash:ecc33215f6e5a7983b083b22cf11dd22308270972855b3714250a9ee26ad0ffc -->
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
<!-- id:propsTable.fields -->
<tr>
<!-- id:propsTable.fields.name -->
<td style="vertical-align: middle;"><code>fields</code></td>
<!-- /id:propsTable.fields.name -->
<!-- id:propsTable.fields.type -->
<td style="vertical-align: middle; text-align: center;"><code>Record<string, unknown></code></td>
<!-- /id:propsTable.fields.type -->
<!-- id:propsTable.fields.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.fields.req -->
<!-- id:propsTable.fields.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.fields.default -->
<!-- id:propsTable.fields.desciption -->
<td style="vertical-align: middle;">The property definitions to validate.</td>
<!-- /id:propsTable.fields.desciption -->
</tr>
<!-- /id:propsTable.fields -->
<!-- id:propsTable.context -->
<tr>
<!-- id:propsTable.context.name -->
<td style="vertical-align: middle;"><code>context</code></td>
<!-- /id:propsTable.context.name -->
<!-- id:propsTable.context.type -->
<td style="vertical-align: middle; text-align: center;"><code>"config" | "dashboard"</code></td>
<!-- /id:propsTable.context.type -->
<!-- id:propsTable.context.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.context.req -->
<!-- id:propsTable.context.default -->
<td style="vertical-align: middle; text-align: center;"><code>"config"</code></td>
<!-- /id:propsTable.context.default -->
<!-- id:propsTable.context.desciption -->
<td style="vertical-align: middle;">The context used to select validation messages.</td>
<!-- /id:propsTable.context.desciption -->
</tr>
<!-- /id:propsTable.context -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: string | undefined
<!-- /id:returns -->
<!-- id:function-returnDetails -->
A validation error message, or undefined when valid.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:0a9f567481955a8e0a6c18c4621a983e4718eda8e43011cf0cbab214401fee3b -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
const result = validateDocProperties(fields, context);
// result: string | undefined
```
<!-- /id:example -->
<!-- odm:example-hash:bfdfd5974b4a42b2720d91737dd77b82d33ffdc0978261a51e2d5a398809cccc -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `Object.hasOwn`, `Object.entries`, `name.trim().toLowerCase`, `name.trim`, `names.has`, `names.add`, `isReservedDocPropName`, `BUILT_IN_DOC_PROPS.some`, `validateDocPropDefinition`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:1ccb50eeafd350c7000730baa3797ddffaf417140cd5d679a8c417034c48673c -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
vscode
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:c600edf6ce0739a94a591d68b4a42d84b76a117e0395a1bb88c36aa5ae9024d7 -->



---
<br>
<br>

<!-- component-type:generic -->

<!-- odm:generated-baseline:eyJbXCJpc1Jlc2VydmVkRG9jUHJvcE5hbWVcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiJjY2JjYTkzM2FiMDFiMzIwNDZkZDgzMjgxZTIxMmI1MDBjOGU4MzM0YzUwNjNhYzgwZDBkYzI2ZmYyODNmNTg0Iiwic2VsZWN0ZWQiOiJjY2JjYTkzM2FiMDFiMzIwNDZkZDgzMjgxZTIxMmI1MDBjOGU4MzM0YzUwNjNhYzgwZDBkYzI2ZmYyODNmNTg0IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNSZXNlcnZlZERvY1Byb3BOYW1lXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImYwMzcwNjcxN2Q0YTI5YzQ1OGEwMWQ0ZTA5ZDRlYWJiODE3ZjdjMzdkZjhkZTEzYmU5NmU4N2Q1YTVhYWRmMDIiLCJzZWxlY3RlZCI6ImYwMzcwNjcxN2Q0YTI5YzQ1OGEwMWQ0ZTA5ZDRlYWJiODE3ZjdjMzdkZjhkZTEzYmU5NmU4N2Q1YTVhYWRmMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc1Jlc2VydmVkRG9jUHJvcE5hbWVcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc1Jlc2VydmVkRG9jUHJvcE5hbWVcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzUmVzZXJ2ZWREb2NQcm9wTmFtZVwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzUmVzZXJ2ZWREb2NQcm9wTmFtZVwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiJiNWYzYzI3OTYwOTJlNmZjYTNlMjdkZjk4YTgwYzRiZjY2ODRlNjM3ZDQzNTY2MTM4ODkxYzNmNTYwY2E1ZTMyIiwic2VsZWN0ZWQiOiJiNWYzYzI3OTYwOTJlNmZjYTNlMjdkZjk4YTgwYzRiZjY2ODRlNjM3ZDQzNTY2MTM4ODkxYzNmNTYwY2E1ZTMyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNSZXNlcnZlZERvY1Byb3BOYW1lXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNSZXNlcnZlZERvY1Byb3BOYW1lXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjgxYWIxZWExNzNjMGZiM2ZhODYxYjViYTIxN2M3OTZjMjI3MzM0MzYwMGJkNGFhY2EyYjg4MjUzM2RiN2EzNjgiLCJzZWxlY3RlZCI6IjgxYWIxZWExNzNjMGZiM2ZhODYxYjViYTIxN2M3OTZjMjI3MzM0MzYwMGJkNGFhY2EyYjg4MjUzM2RiN2EzNjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc1Jlc2VydmVkRG9jUHJvcE5hbWVcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc1Jlc2VydmVkRG9jUHJvcE5hbWVcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiZjYyOTQ3YjRkNjY5N2I0OTA0NGRlZWJhY2Y4ZGJmNzRkMmVhNzk4NWE1MDkzYzdhZTdlZjk1Y2Q1MDFlZGVkNSIsInNlbGVjdGVkIjoiZjYyOTQ3YjRkNjY5N2I0OTA0NGRlZWJhY2Y4ZGJmNzRkMmVhNzk4NWE1MDkzYzdhZTdlZjk1Y2Q1MDFlZGVkNSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzUmVzZXJ2ZWREb2NQcm9wTmFtZVwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzUmVzZXJ2ZWREb2NQcm9wTmFtZVwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJkNWVlYmZkYzc1MjVkMWFiNzQ0ZmJlZjA5YzIyZjA0M2M5MjMxMzgwYTVjYjk5NWY3ZmU5NTMzYzM5MGNkNmJkIiwic2VsZWN0ZWQiOiJkNWVlYmZkYzc1MjVkMWFiNzQ0ZmJlZjA5YzIyZjA0M2M5MjMxMzgwYTVjYjk5NWY3ZmU5NTMzYzM5MGNkNmJkIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNSZXNlcnZlZERvY1Byb3BOYW1lXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNSZXNlcnZlZERvY1Byb3BOYW1lXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiI0ODEyNDg0ZWM3ODg3MmQ5MTY4MTBhOGJmZTk3MjJhZGQyZTMxNWU2NzZjNWEyNWRmMzM4N2ZjNzJjZjk2NTEwIiwic2VsZWN0ZWQiOiI0ODEyNDg0ZWM3ODg3MmQ5MTY4MTBhOGJmZTk3MjJhZGQyZTMxNWU2NzZjNWEyNWRmMzM4N2ZjNzJjZjk2NTEwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNSZXNlcnZlZERvY1Byb3BOYW1lXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzUmVzZXJ2ZWREb2NQcm9wTmFtZVwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc1Jlc2VydmVkRG9jUHJvcE5hbWVcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzUmVzZXJ2ZWREb2NQcm9wTmFtZVwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYzYwMGVkZjZjZTA3MzlhOTRhNTkxZDY4YjRhNDJkODRiNzZhMTE3ZTAzOTVhMWJiODhjMzZhYTVhZTkwMjRkNyIsInNlbGVjdGVkIjoiYzYwMGVkZjZjZTA3MzlhOTRhNTkxZDY4YjRhNDJkODRiNzZhMTE3ZTAzOTVhMWJiODhjMzZhYTVhZTkwMjRkNyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzUmVzZXJ2ZWREb2NQcm9wTmFtZVwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJzZWxlY3RlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXNvbHZlRGVmYXVsdENvbXBvbmVudFR5cGVcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiI1NzY1MWE4NjdmNzdmYzQ3YWNiZGY1MzQ3ZDJmMzBiOGQ5NzRiYWUwZGMzYmJkMTI5NmQ2NWY1MDA0M2QwNmI0Iiwic2VsZWN0ZWQiOiI1NzY1MWE4NjdmNzdmYzQ3YWNiZGY1MzQ3ZDJmMzBiOGQ5NzRiYWUwZGMzYmJkMTI5NmQ2NWY1MDA0M2QwNmI0IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzb2x2ZURlZmF1bHRDb21wb25lbnRUeXBlXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImIwOGE2YTJiZGE1NTE5N2QyNmU0NmYzNzhlYWFkZTQzOTE3ZjdkYmM2Nzc5ODZkOTg1ZjUyYTU3MGFlNjFiYjciLCJzZWxlY3RlZCI6ImIwOGE2YTJiZGE1NTE5N2QyNmU0NmYzNzhlYWFkZTQzOTE3ZjdkYmM2Nzc5ODZkOTg1ZjUyYTU3MGFlNjFiYjciLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXNvbHZlRGVmYXVsdENvbXBvbmVudFR5cGVcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXNvbHZlRGVmYXVsdENvbXBvbmVudFR5cGVcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc29sdmVEZWZhdWx0Q29tcG9uZW50VHlwZVwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc29sdmVEZWZhdWx0Q29tcG9uZW50VHlwZVwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI4YTI5NmU0Mzg5MTM5Y2Y2Nzk4MmIxMGQzODk2MjhlYzU1YjBlZGNjNjZlNDg5M2M3YTczMzNjOTM3ZjliYmU4Iiwic2VsZWN0ZWQiOiI4YTI5NmU0Mzg5MTM5Y2Y2Nzk4MmIxMGQzODk2MjhlYzU1YjBlZGNjNjZlNDg5M2M3YTczMzNjOTM3ZjliYmU4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzb2x2ZURlZmF1bHRDb21wb25lbnRUeXBlXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzb2x2ZURlZmF1bHRDb21wb25lbnRUeXBlXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjU2ZjUzNjNkYzhiZTQyYWI5NDE4Y2FlMDcxNDQyZWI2N2MxMDQ5OTQxYzI0ZmMzM2MzNGFmYmIyMzVjOWFmMDMiLCJzZWxlY3RlZCI6IjU2ZjUzNjNkYzhiZTQyYWI5NDE4Y2FlMDcxNDQyZWI2N2MxMDQ5OTQxYzI0ZmMzM2MzNGFmYmIyMzVjOWFmMDMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXNvbHZlRGVmYXVsdENvbXBvbmVudFR5cGVcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXNvbHZlRGVmYXVsdENvbXBvbmVudFR5cGVcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNlNzIxN2IzMWI1MjM1NWUyZWUzZDRlMzMzODJlNDhkMzhmNmQ3N2I4MWZiM2I3MTA3ZTAyZTEwM2UyMGYxYiIsInNlbGVjdGVkIjoiZTNlNzIxN2IzMWI1MjM1NWUyZWUzZDRlMzMzODJlNDhkMzhmNmQ3N2I4MWZiM2I3MTA3ZTAyZTEwM2UyMGYxYiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc29sdmVEZWZhdWx0Q29tcG9uZW50VHlwZVwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc29sdmVEZWZhdWx0Q29tcG9uZW50VHlwZVwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJlNWRhZWU2ZWE1ZDg5OTNmMzNlMmMzZDAyODMwODgyN2Q4YzdlMzYzM2I1ODVkNjM1YTU0MjI5ODcwZTgwNWIyIiwic2VsZWN0ZWQiOiJlNWRhZWU2ZWE1ZDg5OTNmMzNlMmMzZDAyODMwODgyN2Q4YzdlMzYzM2I1ODVkNjM1YTU0MjI5ODcwZTgwNWIyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzb2x2ZURlZmF1bHRDb21wb25lbnRUeXBlXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzb2x2ZURlZmF1bHRDb21wb25lbnRUeXBlXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJjYTQ0ZDVlNzY4YWQxOTJlNThjZWU3OTVmMmYwMTM3NjVhY2U1YmRlYTIyNGY2ZTFiZGNlOTNhYzc1Yjk1MTJmIiwic2VsZWN0ZWQiOiJjYTQ0ZDVlNzY4YWQxOTJlNThjZWU3OTVmMmYwMTM3NjVhY2U1YmRlYTIyNGY2ZTFiZGNlOTNhYzc1Yjk1MTJmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzb2x2ZURlZmF1bHRDb21wb25lbnRUeXBlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc29sdmVEZWZhdWx0Q29tcG9uZW50VHlwZVwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXNvbHZlRGVmYXVsdENvbXBvbmVudFR5cGVcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc29sdmVEZWZhdWx0Q29tcG9uZW50VHlwZVwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYzYwMGVkZjZjZTA3MzlhOTRhNTkxZDY4YjRhNDJkODRiNzZhMTE3ZTAzOTVhMWJiODhjMzZhYTVhZTkwMjRkNyIsInNlbGVjdGVkIjoiYzYwMGVkZjZjZTA3MzlhOTRhNTkxZDY4YjRhNDJkODRiNzZhMTE3ZTAzOTVhMWJiODhjMzZhYTVhZTkwMjRkNyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc29sdmVEZWZhdWx0Q29tcG9uZW50VHlwZVwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJzZWxlY3RlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREb2NQcm9wT3B0aW9uc1wiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjRjMDFkOWI4NjkxZDk1NGFmM2NjZTAyNjhiOGMzOWNkNzFlZTY4MmFmZTVkNWQyZGQ2MWIyYjRkMDNjZWUyNjkiLCJzZWxlY3RlZCI6IjRjMDFkOWI4NjkxZDk1NGFmM2NjZTAyNjhiOGMzOWNkNzFlZTY4MmFmZTVkNWQyZGQ2MWIyYjRkMDNjZWUyNjkiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREb2NQcm9wT3B0aW9uc1wiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlNjBkNzhkMTBhODk0YmY4OTA1NmMyNzI2Zjk3NzkwZjdlNGQ1ZTRjN2UzMWMzNzU1Zjc0MjdiMTVmYmIzOGRjIiwic2VsZWN0ZWQiOiJlNjBkNzhkMTBhODk0YmY4OTA1NmMyNzI2Zjk3NzkwZjdlNGQ1ZTRjN2UzMWMzNzU1Zjc0MjdiMTVmYmIzOGRjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RG9jUHJvcE9wdGlvbnNcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREb2NQcm9wT3B0aW9uc1wiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RG9jUHJvcE9wdGlvbnNcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREb2NQcm9wT3B0aW9uc1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI5YWRlM2UyYTQyNWRjMWU4M2Y1MGRiNGM4YzhmOGU2MGM1N2E0YjM5NzliYWRhZjlmYmIzNmZkNGRlZDIzNmZlIiwic2VsZWN0ZWQiOiI5YWRlM2UyYTQyNWRjMWU4M2Y1MGRiNGM4YzhmOGU2MGM1N2E0YjM5NzliYWRhZjlmYmIzNmZkNGRlZDIzNmZlIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RG9jUHJvcE9wdGlvbnNcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREb2NQcm9wT3B0aW9uc1wiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIyYjI2ZTdlZDVlMzAzMGY3MmZjOTkzOTk5MjUyZDQxNWYxNWFhMzhmMTk3M2Q1YmQ5NWVjMDliZmI3YjRjM2FiIiwic2VsZWN0ZWQiOiIyYjI2ZTdlZDVlMzAzMGY3MmZjOTkzOTk5MjUyZDQxNWYxNWFhMzhmMTk3M2Q1YmQ5NWVjMDliZmI3YjRjM2FiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RG9jUHJvcE9wdGlvbnNcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREb2NQcm9wT3B0aW9uc1wiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI0MzAzODdiYThiZmI1YTk1ZDYwZTU4ZDkxMWU1Y2MwZTEyMjQ4NmUwODAwMWJmMmU0OWExYzJlODc5ZTI2MTJmIiwic2VsZWN0ZWQiOiI0MzAzODdiYThiZmI1YTk1ZDYwZTU4ZDkxMWU1Y2MwZTEyMjQ4NmUwODAwMWJmMmU0OWExYzJlODc5ZTI2MTJmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RG9jUHJvcE9wdGlvbnNcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREb2NQcm9wT3B0aW9uc1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJmMGNlNDViZWYzYTNiMWUyMTk0MmI2MWM0YzM1YzZiZmZlOGUxMmEyZDA3MTE0Y2EzNzA1OThjM2M5YTk2OGJkIiwic2VsZWN0ZWQiOiJmMGNlNDViZWYzYTNiMWUyMTk0MmI2MWM0YzM1YzZiZmZlOGUxMmEyZDA3MTE0Y2EzNzA1OThjM2M5YTk2OGJkIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RG9jUHJvcE9wdGlvbnNcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREb2NQcm9wT3B0aW9uc1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiOTEzZmJiYmRkZGEyNzMyZWMxZTgxMWVmNTVlNTZiYWVhODg3YzFmZGUwZDkzY2ZkMjc2MDdlZGI4YTE0MWUwNCIsInNlbGVjdGVkIjoiOTEzZmJiYmRkZGEyNzMyZWMxZTgxMWVmNTVlNTZiYWVhODg3YzFmZGUwZDkzY2ZkMjc2MDdlZGI4YTE0MWUwNCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERvY1Byb3BPcHRpb25zXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERvY1Byb3BPcHRpb25zXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERvY1Byb3BPcHRpb25zXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREb2NQcm9wT3B0aW9uc1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYzYwMGVkZjZjZTA3MzlhOTRhNTkxZDY4YjRhNDJkODRiNzZhMTE3ZTAzOTVhMWJiODhjMzZhYTVhZTkwMjRkNyIsInNlbGVjdGVkIjoiYzYwMGVkZjZjZTA3MzlhOTRhNTkxZDY4YjRhNDJkODRiNzZhMTE3ZTAzOTVhMWJiODhjMzZhYTVhZTkwMjRkNyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERvY1Byb3BPcHRpb25zXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNjkzNmVkMTc4YTU3OTViOTZhOTlhYmIyZDVhYzAzNzI5NzYzMDU1YjMwMzlhNjQ2ZThlNTNiYmIzZDk5ZjMyMyIsInNlbGVjdGVkIjoiNjkzNmVkMTc4YTU3OTViOTZhOTlhYmIyZDVhYzAzNzI5NzYzMDU1YjMwMzlhNjQ2ZThlNTNiYmIzZDk5ZjMyMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzVW50eXBlZERvY1Byb3BWYWx1ZVwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjY2NDEyZjEyY2QyMTUxNTBlMzk3N2QxNTljZTE5ZDU2OWM0NjUyZmM3ZTJjM2RkNDhjMmVlMjE3MzU3Y2RmY2UiLCJzZWxlY3RlZCI6IjY2NDEyZjEyY2QyMTUxNTBlMzk3N2QxNTljZTE5ZDU2OWM0NjUyZmM3ZTJjM2RkNDhjMmVlMjE3MzU3Y2RmY2UiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc1VudHlwZWREb2NQcm9wVmFsdWVcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiMTcxMTJiMGQyY2Y1ZDUxOThlNzYzZGQ3NzEyMWEyNTBhMjY3MGE1Yzg4YWQ5NGZmYzU1MDEzZGM0NWJmOTBmMSIsInNlbGVjdGVkIjoiMTcxMTJiMGQyY2Y1ZDUxOThlNzYzZGQ3NzEyMWEyNTBhMjY3MGE1Yzg4YWQ5NGZmYzU1MDEzZGM0NWJmOTBmMSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzVW50eXBlZERvY1Byb3BWYWx1ZVwiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzVW50eXBlZERvY1Byb3BWYWx1ZVwiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNVbnR5cGVkRG9jUHJvcFZhbHVlXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNVbnR5cGVkRG9jUHJvcFZhbHVlXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6IjM0M2JhOGNjYjdlZTY1NDA3ZmZjMDc5ZjBmOTg3Y2ZhNGJhNjZiYjllZmExYzlmZmQ3MzAxY2I2ZmY5MjY1YzYiLCJzZWxlY3RlZCI6IjM0M2JhOGNjYjdlZTY1NDA3ZmZjMDc5ZjBmOTg3Y2ZhNGJhNjZiYjllZmExYzlmZmQ3MzAxY2I2ZmY5MjY1YzYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc1VudHlwZWREb2NQcm9wVmFsdWVcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc1VudHlwZWREb2NQcm9wVmFsdWVcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiODFhYjFlYTE3M2MwZmIzZmE4NjFiNWJhMjE3Yzc5NmMyMjczMzQzNjAwYmQ0YWFjYTJiODgyNTMzZGI3YTM2OCIsInNlbGVjdGVkIjoiODFhYjFlYTE3M2MwZmIzZmE4NjFiNWJhMjE3Yzc5NmMyMjczMzQzNjAwYmQ0YWFjYTJiODgyNTMzZGI3YTM2OCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzVW50eXBlZERvY1Byb3BWYWx1ZVwiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzVW50eXBlZERvY1Byb3BWYWx1ZVwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiIxYThjNTU3MDM2OWQ3MDNlODQ5OWMwYmY1MmIyODE0NjBhNzgyZjJkYTkyMmI0OGQxMzM3YWU3MzhjOTAzMjI3Iiwic2VsZWN0ZWQiOiIxYThjNTU3MDM2OWQ3MDNlODQ5OWMwYmY1MmIyODE0NjBhNzgyZjJkYTkyMmI0OGQxMzM3YWU3MzhjOTAzMjI3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNVbnR5cGVkRG9jUHJvcFZhbHVlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNVbnR5cGVkRG9jUHJvcFZhbHVlXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6ImE3MGQwZTEyYmQxOTkwZTlhNDNlNWM1NjI3OTQ0Yjc5MjBmMzJlNzJjODNjYjNjYzZjOGY0ZjYyMTgwYmNhYWEiLCJzZWxlY3RlZCI6ImE3MGQwZTEyYmQxOTkwZTlhNDNlNWM1NjI3OTQ0Yjc5MjBmMzJlNzJjODNjYjNjYzZjOGY0ZjYyMTgwYmNhYWEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc1VudHlwZWREb2NQcm9wVmFsdWVcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc1VudHlwZWREb2NQcm9wVmFsdWVcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjNjN2Q2ODQ1OTNjOWE3NzU5ODEzN2QwYmU5Y2Q0Mjg2MzViZWQ0Y2YyOTM2OTY3NzRlYmVmZTBlNWE1NDYyYzQiLCJzZWxlY3RlZCI6IjNjN2Q2ODQ1OTNjOWE3NzU5ODEzN2QwYmU5Y2Q0Mjg2MzViZWQ0Y2YyOTM2OTY3NzRlYmVmZTBlNWE1NDYyYzQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc1VudHlwZWREb2NQcm9wVmFsdWVcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNVbnR5cGVkRG9jUHJvcFZhbHVlXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzVW50eXBlZERvY1Byb3BWYWx1ZVwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNVbnR5cGVkRG9jUHJvcFZhbHVlXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJjNjAwZWRmNmNlMDczOWE5NGE1OTFkNjhiNGE0MmQ4NGI3NmExMTdlMDM5NWExYmI4OGMzNmFhNWFlOTAyNGQ3Iiwic2VsZWN0ZWQiOiJjNjAwZWRmNmNlMDczOWE5NGE1OTFkNjhiNGE0MmQ4NGI3NmExMTdlMDM5NWExYmI4OGMzNmFhNWFlOTAyNGQ3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNVbnR5cGVkRG9jUHJvcFZhbHVlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNjkzNmVkMTc4YTU3OTViOTZhOTlhYmIyZDVhYzAzNzI5NzYzMDU1YjMwMzlhNjQ2ZThlNTNiYmIzZDk5ZjMyMyIsInNlbGVjdGVkIjoiNjkzNmVkMTc4YTU3OTViOTZhOTlhYmIyZDVhYzAzNzI5NzYzMDU1YjMwMzlhNjQ2ZThlNTNiYmIzZDk5ZjMyMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNvcHlSZW5hbWVkUm9vdERlZmF1bHRzXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiYWU2MDAyOGMyZDhjYjMxNTMzNmQ5YTEyMTJiYzVmODMwNjEzYTQ5MzAzZDgxOTQ1NzllYzIxYjRmYmViYjVjZiIsInNlbGVjdGVkIjoiYWU2MDAyOGMyZDhjYjMxNTMzNmQ5YTEyMTJiYzVmODMwNjEzYTQ5MzAzZDgxOTQ1NzllYzIxYjRmYmViYjVjZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNvcHlSZW5hbWVkUm9vdERlZmF1bHRzXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjZmMTk2ZDI3M2YwZjcwMDdjMjY4YThlODQxNmYxYjJmNTA3MTZhM2MwMTZmODA1Mzg2YzYyNTE5MjlhMDJhMmIiLCJzZWxlY3RlZCI6IjZmMTk2ZDI3M2YwZjcwMDdjMjY4YThlODQxNmYxYjJmNTA3MTZhM2MwMTZmODA1Mzg2YzYyNTE5MjlhMDJhMmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjb3B5UmVuYW1lZFJvb3REZWZhdWx0c1wiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNvcHlSZW5hbWVkUm9vdERlZmF1bHRzXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjb3B5UmVuYW1lZFJvb3REZWZhdWx0c1wiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNvcHlSZW5hbWVkUm9vdERlZmF1bHRzXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6ImMxODg2Njk4YjI3MTE4ZWExOTY0YzVlNDAwNmFlZDBkYjYzMDZjYWM4MmNhZTY4ZjU4Nzg5NzM3MGRkN2U1NzMiLCJzZWxlY3RlZCI6ImMxODg2Njk4YjI3MTE4ZWExOTY0YzVlNDAwNmFlZDBkYjYzMDZjYWM4MmNhZTY4ZjU4Nzg5NzM3MGRkN2U1NzMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjb3B5UmVuYW1lZFJvb3REZWZhdWx0c1wiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNvcHlSZW5hbWVkUm9vdERlZmF1bHRzXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6ImEwZDBhM2QxN2ZmZWMwYzZkZDNmNWM1MmNlZmFjOTEwNmUyMjg5NzljOTNjMzEwOTMwM2QwZDNkYjlhMjU2YjQiLCJzZWxlY3RlZCI6ImEwZDBhM2QxN2ZmZWMwYzZkZDNmNWM1MmNlZmFjOTEwNmUyMjg5NzljOTNjMzEwOTMwM2QwZDNkYjlhMjU2YjQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjb3B5UmVuYW1lZFJvb3REZWZhdWx0c1wiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNvcHlSZW5hbWVkUm9vdERlZmF1bHRzXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6IjA5MTk2MTdmN2Q0MWUwNDdmMjM2YTE5ODMzOTI4NzNmYTViZWQ1YTJiMmRhYzBkNWI3YTVjNTJmMzlhNTNhYWMiLCJzZWxlY3RlZCI6IjA5MTk2MTdmN2Q0MWUwNDdmMjM2YTE5ODMzOTI4NzNmYTViZWQ1YTJiMmRhYzBkNWI3YTVjNTJmMzlhNTNhYWMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjb3B5UmVuYW1lZFJvb3REZWZhdWx0c1wiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNvcHlSZW5hbWVkUm9vdERlZmF1bHRzXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6Ijk2YTZiYTRhNDljM2NlNzA2NTAwN2E3OWFlNjRhN2YzZmNiYTM4Y2FhNTM5MDM5ZTc5MGVmZmEwMzAxOTNkMWIiLCJzZWxlY3RlZCI6Ijk2YTZiYTRhNDljM2NlNzA2NTAwN2E3OWFlNjRhN2YzZmNiYTM4Y2FhNTM5MDM5ZTc5MGVmZmEwMzAxOTNkMWIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjb3B5UmVuYW1lZFJvb3REZWZhdWx0c1wiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNvcHlSZW5hbWVkUm9vdERlZmF1bHRzXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJmOTgxNTY2ZjZiYTg0ZjA3NTRlYWQwMGJmYmY3YTU5YTgwZTBkZGM0NzcxYjIzMTVlOTY3ZDYxOTMyNjVlZTJhIiwic2VsZWN0ZWQiOiJmOTgxNTY2ZjZiYTg0ZjA3NTRlYWQwMGJmYmY3YTU5YTgwZTBkZGM0NzcxYjIzMTVlOTY3ZDYxOTMyNjVlZTJhIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY29weVJlbmFtZWRSb290RGVmYXVsdHNcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY29weVJlbmFtZWRSb290RGVmYXVsdHNcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwODEwMWRjYzIwMGEwM2M4ZDQ0YTdkZjViNzk5ZGMxYzBmMDkzYjAyNTdmOWUwNGIyZGVjNGVkZDVkNTU1MGI3Iiwic2VsZWN0ZWQiOiIwODEwMWRjYzIwMGEwM2M4ZDQ0YTdkZjViNzk5ZGMxYzBmMDkzYjAyNTdmOWUwNGIyZGVjNGVkZDVkNTU1MGI3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY29weVJlbmFtZWRSb290RGVmYXVsdHNcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNvcHlSZW5hbWVkUm9vdERlZmF1bHRzXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJjNjAwZWRmNmNlMDczOWE5NGE1OTFkNjhiNGE0MmQ4NGI3NmExMTdlMDM5NWExYmI4OGMzNmFhNWFlOTAyNGQ3Iiwic2VsZWN0ZWQiOiJjNjAwZWRmNmNlMDczOWE5NGE1OTFkNjhiNGE0MmQ4NGI3NmExMTdlMDM5NWExYmI4OGMzNmFhNWFlOTAyNGQ3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY29weVJlbmFtZWRSb290RGVmYXVsdHNcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI2OTM2ZWQxNzhhNTc5NWI5NmE5OWFiYjJkNWFjMDM3Mjk3NjMwNTViMzAzOWE2NDZlOGU1M2JiYjNkOTlmMzIzIiwic2VsZWN0ZWQiOiI2OTM2ZWQxNzhhNTc5NWI5NmE5OWFiYjJkNWFjMDM3Mjk3NjMwNTViMzAzOWE2NDZlOGU1M2JiYjNkOTlmMzIzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNEb2NQcm9wVmFsdWVcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiJkNDk4NGE5NzRjMDk5MTk1Yzc1M2NlYjY4MDc3YzYzZDY2ZDBlMzZjZWI1YTU5MDkxMGFkY2RjNTQ5YjA4MGI3Iiwic2VsZWN0ZWQiOiJkNDk4NGE5NzRjMDk5MTk1Yzc1M2NlYjY4MDc3YzYzZDY2ZDBlMzZjZWI1YTU5MDkxMGFkY2RjNTQ5YjA4MGI3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNEb2NQcm9wVmFsdWVcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiNGY2YmEwNzQwOTM2MzEzM2RlMWZjNTU4NjcwMmJjM2Y4NmY0MDE1YTM1ZjVlMzY0YmUwYjgxZGEzYjk1MTdhNCIsInNlbGVjdGVkIjoiNGY2YmEwNzQwOTM2MzEzM2RlMWZjNTU4NjcwMmJjM2Y4NmY0MDE1YTM1ZjVlMzY0YmUwYjgxZGEzYjk1MTdhNCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzRG9jUHJvcFZhbHVlXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNEb2NQcm9wVmFsdWVcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzRG9jUHJvcFZhbHVlXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNEb2NQcm9wVmFsdWVcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNjQzYjcwODZlMjcwMDY3ZTFkYWMyOGIzNjI4MzQ5MjM5NTE4ZDMxM2Y3ZDViOWQyOGE2MzljZTNiZTFhNzJkYiIsInNlbGVjdGVkIjoiNjQzYjcwODZlMjcwMDY3ZTFkYWMyOGIzNjI4MzQ5MjM5NTE4ZDMxM2Y3ZDViOWQyOGE2MzljZTNiZTFhNzJkYiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzRG9jUHJvcFZhbHVlXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNEb2NQcm9wVmFsdWVcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiODFhYjFlYTE3M2MwZmIzZmE4NjFiNWJhMjE3Yzc5NmMyMjczMzQzNjAwYmQ0YWFjYTJiODgyNTMzZGI3YTM2OCIsInNlbGVjdGVkIjoiODFhYjFlYTE3M2MwZmIzZmE4NjFiNWJhMjE3Yzc5NmMyMjczMzQzNjAwYmQ0YWFjYTJiODgyNTMzZGI3YTM2OCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzRG9jUHJvcFZhbHVlXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNEb2NQcm9wVmFsdWVcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiMTlmYTgxZjViMzlhYTJmZjg3ZmJlOGQzNzkyMTY1NjkyMjBkMWIwOTgzZGE4YWUxODMzYTdjMWU2MTI3NTU4MyIsInNlbGVjdGVkIjoiMTlmYTgxZjViMzlhYTJmZjg3ZmJlOGQzNzkyMTY1NjkyMjBkMWIwOTgzZGE4YWUxODMzYTdjMWU2MTI3NTU4MyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzRG9jUHJvcFZhbHVlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNEb2NQcm9wVmFsdWVcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiZTk5OGI2MDY5NmRkYmRlM2E4OTBkYTkyMmU0MzhjNzk3NjBjZjc1NDAwYWM0Y2ZlMDA4OTcxNmZhNTYzNTk3YyIsInNlbGVjdGVkIjoiZTk5OGI2MDY5NmRkYmRlM2E4OTBkYTkyMmU0MzhjNzk3NjBjZjc1NDAwYWM0Y2ZlMDA4OTcxNmZhNTYzNTk3YyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzRG9jUHJvcFZhbHVlXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNEb2NQcm9wVmFsdWVcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6ImNmY2QzMjE1Zjc4ZGE1ZGRjNzU4MTU5NzRhYjk1MGNmMDAzZTM5YWY2ZmYxZTE0NTM5NTA4MmJjOWEzNWUwNDEiLCJzZWxlY3RlZCI6ImNmY2QzMjE1Zjc4ZGE1ZGRjNzU4MTU5NzRhYjk1MGNmMDAzZTM5YWY2ZmYxZTE0NTM5NTA4MmJjOWEzNWUwNDEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc0RvY1Byb3BWYWx1ZVwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc0RvY1Byb3BWYWx1ZVwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc0RvY1Byb3BWYWx1ZVwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNEb2NQcm9wVmFsdWVcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImM2MDBlZGY2Y2UwNzM5YTk0YTU5MWQ2OGI0YTQyZDg0Yjc2YTExN2UwMzk1YTFiYjg4YzM2YWE1YWU5MDI0ZDciLCJzZWxlY3RlZCI6ImM2MDBlZGY2Y2UwNzM5YTk0YTU5MWQ2OGI0YTQyZDg0Yjc2YTExN2UwMzk1YTFiYjg4YzM2YWE1YWU5MDI0ZDciLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc0RvY1Byb3BWYWx1ZVwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJzZWxlY3RlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ2YWxpZGF0ZURvY1Byb3BEZWZpbml0aW9uXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiMTJiODdiNTc3NTVhMmNhZTcxNmIyYWM4MDQ2OTRjOWMxZThlZGJmOWFjODA1ZWE5MDE1OWEwMTEwYjg1MDFmMyIsInNlbGVjdGVkIjoiMTJiODdiNTc3NTVhMmNhZTcxNmIyYWM4MDQ2OTRjOWMxZThlZGJmOWFjODA1ZWE5MDE1OWEwMTEwYjg1MDFmMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInZhbGlkYXRlRG9jUHJvcERlZmluaXRpb25cIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiMWExYzU0M2U4NDAwNzIyOWQyZjk4NmU4ZjRlNjllMzVlYmEyMjM1ZDZhMThmYzliYzkzMTVlODJhMTdkMjUzNiIsInNlbGVjdGVkIjoiMWExYzU0M2U4NDAwNzIyOWQyZjk4NmU4ZjRlNjllMzVlYmEyMjM1ZDZhMThmYzliYzkzMTVlODJhMTdkMjUzNiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInZhbGlkYXRlRG9jUHJvcERlZmluaXRpb25cIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ2YWxpZGF0ZURvY1Byb3BEZWZpbml0aW9uXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ2YWxpZGF0ZURvY1Byb3BEZWZpbml0aW9uXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1widmFsaWRhdGVEb2NQcm9wRGVmaW5pdGlvblwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI0Mjk4YmRmYjgwNzUzNjQzMDNmNTA0NjNhNDY3NjAyZGMxMzkzOGQzOWQ2MDJhZjY2ZDFjNzlhN2JhZjRkMDc0Iiwic2VsZWN0ZWQiOiI0Mjk4YmRmYjgwNzUzNjQzMDNmNTA0NjNhNDY3NjAyZGMxMzkzOGQzOWQ2MDJhZjY2ZDFjNzlhN2JhZjRkMDc0IiwiY29uZmlybWVkIjp0cnVlfSwiW1widmFsaWRhdGVEb2NQcm9wRGVmaW5pdGlvblwiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInZhbGlkYXRlRG9jUHJvcERlZmluaXRpb25cIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiYTA2ZTFhNmViMDc5ZWVjYjA4MjVhYTIxMjFjZTE5ZGFjNDRjYWFjOTE5MmFkM2I0MWE1ZWI3ZGMyZWMyYjE0ZSIsInNlbGVjdGVkIjoiYTA2ZTFhNmViMDc5ZWVjYjA4MjVhYTIxMjFjZTE5ZGFjNDRjYWFjOTE5MmFkM2I0MWE1ZWI3ZGMyZWMyYjE0ZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInZhbGlkYXRlRG9jUHJvcERlZmluaXRpb25cIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ2YWxpZGF0ZURvY1Byb3BEZWZpbml0aW9uXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6IjBhOWY1Njc0ODE5NTVhOGUwYTZjMThjNDYyMWE5ODNlNDcxOGVkYThlNDMwMTFjZjBjYmFiMjE0NDAxZmVlM2IiLCJzZWxlY3RlZCI6IjBhOWY1Njc0ODE5NTVhOGUwYTZjMThjNDYyMWE5ODNlNDcxOGVkYThlNDMwMTFjZjBjYmFiMjE0NDAxZmVlM2IiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ2YWxpZGF0ZURvY1Byb3BEZWZpbml0aW9uXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1widmFsaWRhdGVEb2NQcm9wRGVmaW5pdGlvblwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJjMTFmZDkxMzQxZWQ2MDk0NDY2MDI0N2Q3MzY5ZjdkNzZmNDVhNmFjZjc1YjQ3NjM1MDUwNTc1ZTM4ZTI5NWVjIiwic2VsZWN0ZWQiOiJjMTFmZDkxMzQxZWQ2MDk0NDY2MDI0N2Q3MzY5ZjdkNzZmNDVhNmFjZjc1YjQ3NjM1MDUwNTc1ZTM4ZTI5NWVjIiwiY29uZmlybWVkIjp0cnVlfSwiW1widmFsaWRhdGVEb2NQcm9wRGVmaW5pdGlvblwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInZhbGlkYXRlRG9jUHJvcERlZmluaXRpb25cIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjIxMDQ0M2VkYWM5M2JiMTViYzljOWQxZDNlYjkwOWU4OTIwMWIzYmM1MWExNGI1M2NlYjk3YWI4NGQ4NmM5YzEiLCJzZWxlY3RlZCI6IjIxMDQ0M2VkYWM5M2JiMTViYzljOWQxZDNlYjkwOWU4OTIwMWIzYmM1MWExNGI1M2NlYjk3YWI4NGQ4NmM5YzEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ2YWxpZGF0ZURvY1Byb3BEZWZpbml0aW9uXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInZhbGlkYXRlRG9jUHJvcERlZmluaXRpb25cIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1widmFsaWRhdGVEb2NQcm9wRGVmaW5pdGlvblwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1widmFsaWRhdGVEb2NQcm9wRGVmaW5pdGlvblwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYzYwMGVkZjZjZTA3MzlhOTRhNTkxZDY4YjRhNDJkODRiNzZhMTE3ZTAzOTVhMWJiODhjMzZhYTVhZTkwMjRkNyIsInNlbGVjdGVkIjoiYzYwMGVkZjZjZTA3MzlhOTRhNTkxZDY4YjRhNDJkODRiNzZhMTE3ZTAzOTVhMWJiODhjMzZhYTVhZTkwMjRkNyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInZhbGlkYXRlRG9jUHJvcERlZmluaXRpb25cIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI2OTM2ZWQxNzhhNTc5NWI5NmE5OWFiYjJkNWFjMDM3Mjk3NjMwNTViMzAzOWE2NDZlOGU1M2JiYjNkOTlmMzIzIiwic2VsZWN0ZWQiOiI2OTM2ZWQxNzhhNTc5NWI5NmE5OWFiYjJkNWFjMDM3Mjk3NjMwNTViMzAzOWE2NDZlOGU1M2JiYjNkOTlmMzIzIiwiY29uZmlybWVkIjp0cnVlfSwiW1widmFsaWRhdGVEb2NQcm9wZXJ0aWVzXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjY1YjU0ODkzMjY5OWYxZTA2ZWE4MzY4YTI2ZWU1ZDVkMjBkNzllY2MzNjE4MmM2Zjc5OWQyMWI5MGVhNDJmMSIsInNlbGVjdGVkIjoiMjY1YjU0ODkzMjY5OWYxZTA2ZWE4MzY4YTI2ZWU1ZDVkMjBkNzllY2MzNjE4MmM2Zjc5OWQyMWI5MGVhNDJmMSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInZhbGlkYXRlRG9jUHJvcGVydGllc1wiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlY2MzMzIxNWY2ZTVhNzk4M2IwODNiMjJjZjExZGQyMjMwODI3MDk3Mjg1NWIzNzE0MjUwYTllZTI2YWQwZmZjIiwic2VsZWN0ZWQiOiJlY2MzMzIxNWY2ZTVhNzk4M2IwODNiMjJjZjExZGQyMjMwODI3MDk3Mjg1NWIzNzE0MjUwYTllZTI2YWQwZmZjIiwiY29uZmlybWVkIjp0cnVlfSwiW1widmFsaWRhdGVEb2NQcm9wZXJ0aWVzXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1widmFsaWRhdGVEb2NQcm9wZXJ0aWVzXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ2YWxpZGF0ZURvY1Byb3BlcnRpZXNcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ2YWxpZGF0ZURvY1Byb3BlcnRpZXNcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiYTYwNzQ0MDAxNmQ2NzcxZjBiN2UwN2E4YWI2NDRiODNjYjVjODc4MTZmZGIwMjM3NjM3MDU4MWQ4MTcxNDQ1OCIsInNlbGVjdGVkIjoiYTYwNzQ0MDAxNmQ2NzcxZjBiN2UwN2E4YWI2NDRiODNjYjVjODc4MTZmZGIwMjM3NjM3MDU4MWQ4MTcxNDQ1OCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInZhbGlkYXRlRG9jUHJvcGVydGllc1wiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInZhbGlkYXRlRG9jUHJvcGVydGllc1wiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiJhMDZlMWE2ZWIwNzllZWNiMDgyNWFhMjEyMWNlMTlkYWM0NGNhYWM5MTkyYWQzYjQxYTVlYjdkYzJlYzJiMTRlIiwic2VsZWN0ZWQiOiJhMDZlMWE2ZWIwNzllZWNiMDgyNWFhMjEyMWNlMTlkYWM0NGNhYWM5MTkyYWQzYjQxYTVlYjdkYzJlYzJiMTRlIiwiY29uZmlybWVkIjp0cnVlfSwiW1widmFsaWRhdGVEb2NQcm9wZXJ0aWVzXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1widmFsaWRhdGVEb2NQcm9wZXJ0aWVzXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6IjBhOWY1Njc0ODE5NTVhOGUwYTZjMThjNDYyMWE5ODNlNDcxOGVkYThlNDMwMTFjZjBjYmFiMjE0NDAxZmVlM2IiLCJzZWxlY3RlZCI6IjBhOWY1Njc0ODE5NTVhOGUwYTZjMThjNDYyMWE5ODNlNDcxOGVkYThlNDMwMTFjZjBjYmFiMjE0NDAxZmVlM2IiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ2YWxpZGF0ZURvY1Byb3BlcnRpZXNcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ2YWxpZGF0ZURvY1Byb3BlcnRpZXNcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiYmZkZmQ1OTc0YjRhNDJiMjcyMGQ5MTczN2RkNzdiODJkMzNmZmRjMDk3ODI2MWE1MWUyZDVhMzk4ODA5Y2NjYyIsInNlbGVjdGVkIjoiYmZkZmQ1OTc0YjRhNDJiMjcyMGQ5MTczN2RkNzdiODJkMzNmZmRjMDk3ODI2MWE1MWUyZDVhMzk4ODA5Y2NjYyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInZhbGlkYXRlRG9jUHJvcGVydGllc1wiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInZhbGlkYXRlRG9jUHJvcGVydGllc1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMWNjYjUwZWVhZmQzNTBjNzAwMDczMGJhYTM3OTdkZGZmYWY0MTcxNDBjZDVkNjc5YThjNDE3MDM0YzQ4NjczYyIsInNlbGVjdGVkIjoiMWNjYjUwZWVhZmQzNTBjNzAwMDczMGJhYTM3OTdkZGZmYWY0MTcxNDBjZDVkNjc5YThjNDE3MDM0YzQ4NjczYyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInZhbGlkYXRlRG9jUHJvcGVydGllc1wiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ2YWxpZGF0ZURvY1Byb3BlcnRpZXNcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1widmFsaWRhdGVEb2NQcm9wZXJ0aWVzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ2YWxpZGF0ZURvY1Byb3BlcnRpZXNcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImM2MDBlZGY2Y2UwNzM5YTk0YTU5MWQ2OGI0YTQyZDg0Yjc2YTExN2UwMzk1YTFiYjg4YzM2YWE1YWU5MDI0ZDciLCJzZWxlY3RlZCI6ImM2MDBlZGY2Y2UwNzM5YTk0YTU5MWQ2OGI0YTQyZDg0Yjc2YTExN2UwMzk1YTFiYjg4YzM2YWE1YWU5MDI0ZDciLCJjb25maXJtZWQiOnRydWV9LCJbXCJ2YWxpZGF0ZURvY1Byb3BlcnRpZXNcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJjNDhiMjM1YzljYzU2MzBmZTNlNjdlNTAyMDMwY2IxOGMyMmY3NGE0ZTM5ODdkZDAzYzA0ZjIxNThmNzVkMzUwIiwic2VsZWN0ZWQiOiJjNDhiMjM1YzljYzU2MzBmZTNlNjdlNTAyMDMwY2IxOGMyMmY3NGE0ZTM5ODdkZDAzYzA0ZjIxNThmNzVkMzUwIiwiY29uZmlybWVkIjp0cnVlfX0 -->
<!-- odm:template-baseline:eyJ2ZXJzaW9uIjoxLCJjb21wb25lbnRUeXBlIjoiZ2VuZXJpYyIsInNlY3Rpb25zIjpbeyJwYXRoIjpbXSwiaGFzaCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJhbWJpZ3VvdXMiOmZhbHNlfSx7InBhdGgiOlt7ImxldmVsIjoxLCJ0aXRsZSI6IlRvIERvIiwib2NjdXJyZW5jZSI6MX1dLCJoYXNoIjoiOTUwMDRlN2Q2ZDQwNzQ5MzAzYzNiNTFiZWRmYWQ0M2RiMzczNjVjODU2YmVkMDE2ZTIyYjZkOWE1YWY4NGExNyIsImFtYmlndW91cyI6ZmFsc2V9LHsicGF0aCI6W3sibGV2ZWwiOjEsInRpdGxlIjoiVG8gRG8iLCJvY2N1cnJlbmNlIjoxfSx7ImxldmVsIjoyLCJ0aXRsZSI6IjEuIFNjb3BlIGFuZCBBUEkiLCJvY2N1cnJlbmNlIjoxfV0sImhhc2giOiJhMTFjYTMwMTZkZGYyNDFiZDVlZDJiMWFlZjY2OGE2NTFhZmRhN2EwYjQ3MGZiYTFhMTE2YTYwYzgxYTRlMmYxIiwiYW1iaWd1b3VzIjpmYWxzZSwidG9kb1Rhc2tzIjpbIi0gWyBdIFJlc3BvbnNpYmlsaXR5LCBzdXBwb3J0ZWQgcnVudGltZSwgaW5wdXRzLCBhbmQgb3V0cHV0cyBhcmUgZG9jdW1lbnRlZC4iLCItIFsgXSBSZXF1aXJlZCBhbmQgb3B0aW9uYWwgaW5wdXRzLCBkZWZhdWx0cywgYW5kIGludmFsaWQgY29tYmluYXRpb25zIGFyZSBjbGVhci4iLCItIFsgXSBQdWJsaWMgdHlwZXMgZGVzY3JpYmUgdGhlIGNvbnRyYWN0IHdpdGhvdXQgdW5uZWNlc3NhcnkgYGFueWAuIiwiLSBbIF0gRXh0ZXJuYWwgZGF0YSBpcyB2YWxpZGF0ZWQgYXQgaXRzIGJvdW5kYXJ5LiJdfSx7InBhdGgiOlt7ImxldmVsIjoxLCJ0aXRsZSI6IlRvIERvIiwib2NjdXJyZW5jZSI6MX0seyJsZXZlbCI6MiwidGl0bGUiOiIyLiBCZWhhdmlvciBhbmQgcmVsaWFiaWxpdHkiLCJvY2N1cnJlbmNlIjoxfV0sImhhc2giOiJlN2M0YjU1MDkzNWVkMzQ1NGViZDlkYzY5YzA4MmVlZjAyMDRiOTI4NTc4MTViNzgxZGQwMWM2YmI1YzU1NDkxIiwiYW1iaWd1b3VzIjpmYWxzZSwidG9kb1Rhc2tzIjpbIi0gWyBdIE5vcm1hbCwgZW1wdHksIG1pc3NpbmcsIGFuZCBpbnZhbGlkIGlucHV0cyBoYXZlIGRlZmluZWQgb3V0Y29tZXMuIiwiLSBbIF0gU2lkZSBlZmZlY3RzIGFuZCBzdGF0ZSBvd25lcnNoaXAgYXJlIGV4cGxpY2l0OyBpbnB1dHMgYXJlIG5vdCB1bmV4cGVjdGVkbHkgbXV0YXRlZC4iLCItIFsgXSBBc3luYyB3b3JrLCBjYW5jZWxsYXRpb24sIGNvbmN1cnJlbmN5LCBhbmQgY2xlYW51cCBhcmUgY292ZXJlZCBpZiB1c2VkLiIsIi0gWyBdIEVycm9ycyByZWFjaCB0aGUgcmVzcG9uc2libGUgY2FsbGVyIG9yIHVzZXIgd2l0aG91dCBzaWxlbnQgZmFpbHVyZXMuIiwiLSBbIF0gRGlhZ25vc3RpY3MgZG8gbm90IGV4cG9zZSBzZW5zaXRpdmUgdmFsdWVzLiJdfSx7InBhdGgiOlt7ImxldmVsIjoxLCJ0aXRsZSI6IlRvIERvIiwib2NjdXJyZW5jZSI6MX0seyJsZXZlbCI6MiwidGl0bGUiOiIzLiBJbnRlZ3JhdGlvbiBhbmQgcGVyZm9ybWFuY2UiLCJvY2N1cnJlbmNlIjoxfV0sImhhc2giOiJkNTNhOTlhNzBlYTUxNzAxNDViODEyNDRiZGY1MTU3OTM0MTBkYTAyMGI1MjQyZTBmMzE2NmJjNjVlMzFiOTE3IiwiYW1iaWd1b3VzIjpmYWxzZSwidG9kb1Rhc2tzIjpbIi0gWyBdIERlcGVuZGVuY2llcyBhbmQgZW52aXJvbm1lbnQgYXNzdW1wdGlvbnMgYXJlIGRvY3VtZW50ZWQgYW5kIGp1c3RpZmllZC4iLCItIFsgXSBFeHBlbnNpdmUgd29yayBpcyBtZWFzdXJlZCB3aXRoIHJlcHJlc2VudGF0aXZlIGlucHV0IHNpemVzLiIsIi0gWyBdIFVJIHNlbWFudGljcywgZm9jdXMsIHRoZW1lcywgYW5kIGFjY2Vzc2liaWxpdHkgYXJlIGNoZWNrZWQgb25seSBpZiB0aGlzIHJlbmRlcnMgVUkuIiwiLSBbIF0gUGxhdGZvcm0tc3BlY2lmaWMgYmVoYXZpb3IgaXMgY2hlY2tlZCBvbmx5IG9uIHN1cHBvcnRlZCBwbGF0Zm9ybXMuIl19LHsicGF0aCI6W3sibGV2ZWwiOjEsInRpdGxlIjoiVG8gRG8iLCJvY2N1cnJlbmNlIjoxfSx7ImxldmVsIjoyLCJ0aXRsZSI6IjQuIFRlc3RpbmcgYW5kIGNvbXBsZXRpb24iLCJvY2N1cnJlbmNlIjoxfV0sImhhc2giOiI0ODRiNDJlMWI1OTNjNjAyY2E1MDI4NDI4Y2MwYTIzZTUwZTI4NjhkNTdlNzEwN2NiYTZhN2Q0Y2IxZmJkNjIwIiwiYW1iaWd1b3VzIjpmYWxzZSwidG9kb1Rhc2tzIjpbIi0gWyBdIElzb2xhdGVkIHRlc3RzIGNvdmVyIG1lYW5pbmdmdWwgcmVzdWx0cywgaW52YWxpZCBpbnB1dHMsIGFuZCBmYWlsdXJlIGJlaGF2aW9yLiIsIi0gWyBdIEV4dGVybmFsIGRlcGVuZGVuY2llcyBhcmUgbW9ja2VkIGF0IGEgY2xlYXIgYm91bmRhcnkuIiwiLSBbIF0gRXhhbXBsZXMgbWF0Y2ggdGhlIHB1YmxpYyBBUEkgYW5kIHJlbGV2YW50IGNoZWNrcyBwYXNzLiIsIi0gWyBdIEltcGxlbWVudGF0aW9uIGFuZCBkb2N1bWVudGF0aW9uIGFyZSByZXZpZXdlZC4iXX0seyJwYXRoIjpbeyJsZXZlbCI6MSwidGl0bGUiOiJUbyBEbyIsIm9jY3VycmVuY2UiOjF9LHsibGV2ZWwiOjIsInRpdGxlIjoiUmVuZGVyaW5nIGFuZCBpbnRlcmFjdGlvbiIsIm9jY3VycmVuY2UiOjF9XSwiaGFzaCI6IjllMzQwMjhmYmFiOTZmYjM3MmY0YmMzMGQxMTQxOTVkMTlhMmQzMzNhZjU3MGUzNmUwNzJmNmZkYWU4NjgyZTgiLCJhbWJpZ3VvdXMiOmZhbHNlLCJ0b2RvVGFza3MiOlsiLSBbIF0gUmVuZGVyaW5nIHJlbWFpbnMgcHVyZSBhbmQgZWZmZWN0cyBjbGVhbiB1cCB0aGVpciB3b3JrIHdoZXJlIGFwcGxpY2FibGUuIiwiLSBbIF0gSG9va3MgZm9sbG93IHRoZSBSdWxlcyBvZiBIb29rcyB3aGVyZSB1c2VkLiIsIi0gWyBdIEJyb3dzZXItb25seSBBUElzIGFyZSBhY2Nlc3NlZCBvbmx5IGluIGEgY29tcGF0aWJsZSBydW50aW1lLiIsIi0gWyBdIEludGVyYWN0aXZlIGNvbnRlbnQgaGFzIGFwcHJvcHJpYXRlIHNlbWFudGljcywgYWNjZXNzaWJsZSBuYW1lcywgYW5kIGtleWJvYXJkIGJlaGF2aW9yLiIsIi0gWyBdIFRlc3RzIGNvdmVyIHVzZXItdmlzaWJsZSBiZWhhdmlvciBhbmQgbGlmZWN5Y2xlIGNoYW5nZXMgd2hlcmUgcmVsZXZhbnQuIl19LHsicGF0aCI6W3sibGV2ZWwiOjEsInRpdGxlIjoiVG8gRG8iLCJvY2N1cnJlbmNlIjoxfSx7ImxldmVsIjoyLCJ0aXRsZSI6IlJldmlldyBhbmQgY29tcGxldGlvbiIsIm9jY3VycmVuY2UiOjF9XSwiaGFzaCI6ImYzZDgwODFlMWQ0ODliNmRlNWUzODdmNzc5Y2Q1MDExYTMxNDljYzUxY2EyM2MwZmJmYWFmZjYwYTI5MjMyMGQiLCJhbWJpZ3VvdXMiOmZhbHNlLCJ0b2RvVGFza3MiOlsiLSBbIF0gU29sdmVzIGEgY2xlYXJseSBkZWZpbmVkIHVzZXIgb3IgcHJvZHVjdCBuZWVkLiIsIi0gWyBdIEhhcyBhIGZvY3VzZWQgcmVzcG9uc2liaWxpdHk7IHVucmVsYXRlZCBiZWhhdmlvciBsaXZlcyBlbHNld2hlcmUuIiwiLSBbIF0gQVBJIGlzIHVuZGVyc3RhbmRhYmxlIGFuZCBhcHByb3ByaWF0ZWx5IHNtYWxsLiIsIi0gWyBdIE5hbWVzIGRlc2NyaWJlIGludGVudCwgYW5kIHJlcXVpcmVkLCBvcHRpb25hbCwgYW5kIG11dHVhbGx5IGV4Y2x1c2l2ZSBpbnB1dHMgYXJlIGNsZWFyLiIsIi0gWyBdIFRoZSBwdWJsaWMgQVBJIGF2b2lkcyBleHBvc2luZyBpbnRlcm5hbCBpbXBsZW1lbnRhdGlvbiBkZXRhaWxzLiIsIi0gWyBdIERlZmF1bHRzIGFyZSBpbnRlbnRpb25hbCBhbmQgZG9jdW1lbnRlZC4iLCItIFsgXSBQdWJsaWMgdHlwZXMgYXJlIGV4cG9ydGVkIHdoZXJlIGNvbnN1bWVycyBuZWVkIHRoZW0uIiwiLSBbIF0gVHlwZXMgcmVqZWN0IGludmFsaWQgY29tYmluYXRpb25zIHdoZXJlIHByYWN0aWNhbC4iLCItIFsgXSBObyB1bm5lY2Vzc2FyeSBgYW55YDsgZXh0ZXJuYWwgZGF0YSBpcyB2YWxpZGF0ZWQgYXQgdGhlIGJvdW5kYXJ5LiIsIi0gWyBdIEF2b2lkcyB1bm5lY2Vzc2FyeSBkZXBlbmRlbmNpZXMgYW5kIGFic3RyYWN0aW9ucy4iLCItIFsgXSBObyBhdm9pZGFibGUgZHVwbGljYXRpb24gb3Igb3ZlcmVuZ2luZWVyaW5nLiIsIi0gWyBdIERvZXMgbm90IHNpbGVudGx5IHN3YWxsb3cgZXJyb3JzIHRoYXQgbmVlZCB0byBiZSBoYW5kbGVkLiIsIi0gWyBdIEludmFsaWQsIG1pc3NpbmcsIGRlbGF5ZWQsIG9yIHVuYXZhaWxhYmxlIGlucHV0cyBhbmQgcmVjb3ZlcmFibGUgZmFpbHVyZXMgaGF2ZSBkZWZpbmVkIG91dGNvbWVzLCBpbmNsdWRpbmcgdW5hdmFpbGFibGUgcGVybWlzc2lvbnMgb3IgbmV0d29yayBhY2Nlc3Mgd2hlcmUgcmVsZXZhbnQuIiwiLSBbIF0gUmVwZWF0ZWQgYWN0aW9ucyBhbmQgY29uY3VycmVudCB3b3JrIGFyZSBoYW5kbGVkIHNhZmVseSB3aGVyZSBhcHBsaWNhYmxlLiIsIi0gWyBdIExvZ3MgdXNlZnVsIGRpYWdub3N0aWMgaW5mb3JtYXRpb24gd2l0aG91dCBsZWFraW5nIHNlbnNpdGl2ZSBkYXRhLiIsIi0gWyBdIENsZWFucyB1cCBzdWJzY3JpcHRpb25zLCB0aW1lcnMsIGxpc3RlbmVycywgYW5kIGFzeW5jIHdvcmsuIiwiLSBbIF0gU3RhbGUgYXN5bmNocm9ub3VzIHJlc3VsdHMgY2Fubm90IHVwZGF0ZSBpbnZhbGlkIG9yIHVubW91bnRlZCBzdGF0ZS4iLCItIFsgXSBBbnkgb3B0aW1pemF0aW9uIGlzIGJhc2VkIG9uIGV2aWRlbmNlLCBub3QgYXNzdW1wdGlvbi4iLCItIFsgXSBQZXJmb3JtYW5jZSBpcyBhY2NlcHRhYmxlIGZvciB0aGUgaW50ZW5kZWQgdXNlLiIsIi0gWyBdIFRlc3RzIGNvdmVyIGltcG9ydGFudCBiZWhhdmlvciwgaW5jbHVkaW5nIHJlcGVhdGVkIGFjdGlvbnMgd2hlcmUgcmVsZXZhbnQsIG5vdCBqdXN0IGltcGxlbWVudGF0aW9uLiIsIi0gWyBdIE1vY2tzIGV4dGVybmFsIGRlcGVuZGVuY2llcyBhdCBhIGNsZWFyIGJvdW5kYXJ5LiIsIi0gWyBdIFVzZXMgdXNlci1mYWNpbmcgcXVlcmllcyB3aGVyZSBwb3NzaWJsZS4iLCItIFsgXSBBdm9pZHMgdGVzdGluZyBpbnRlcm5hbCBzdGF0ZSBvciBpbXBsZW1lbnRhdGlvbiBkZXRhaWxzLiIsIi0gWyBdIE5hbWluZyBhbmQgZmlsZSBvcmdhbml6YXRpb24gZm9sbG93IHByb2plY3QgY29udmVudGlvbnMuIiwiLSBbIF0gTm8gZGVhZCBjb2RlLCBkZWJ1ZyBsb2dnaW5nLCBvciB1bnJlbGF0ZWQgY2hhbmdlcy4iLCItIFsgXSBJbXBsZW1lbnRhdGlvbiBpcyBjb21wbGV0ZSBhbmQgcmV2aWV3ZWQuIiwiLSBbIF0gVHlwZSBjaGVja2luZywgbGludGluZywgYW5kIHJlbGV2YW50IHRlc3RzIHBhc3MuIiwiLSBbIF0gRG9jdW1lbnRhdGlvbiBpcyBjdXJyZW50LiIsIi0gWyBdIFJlcXVpcmVtZW50cywgcmVsZXZhbnQgc3RhdGVzLCBjYWxsYmFja3MsIGFuZCBlZGdlIGNhc2VzIGFyZSBkb2N1bWVudGVkIHdpdGggZXhhbXBsZXMgd2hlcmUgdXNlZnVsLiIsIi0gWyBdIERvY3VtZW50cyByZXF1aXJlZCBzZXR1cCwgZGVwZW5kZW5jaWVzLCBhbmQgcGxhdGZvcm0gbGltaXRhdGlvbnMuIiwiLSBbIF0gSW5jbHVkZXMgbWlncmF0aW9uIG5vdGVzIGlmIHRoZSBBUEkgY2hhbmdlcy4iLCItIFsgXSBDaGFuZ2VzIGFyZSBjb21wYXRpYmxlIHdpdGggdGhlIHByb2plY3TigJlzIHJlbGVhc2UgcHJvY2Vzcy4iXX1dfQ -->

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
