---
fileName: "[docProperties.ts](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/config/docProperties.ts)"
componentType: generic
Status: alpha
Platforms: Both
lastReviewed: 2026-12-08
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
Needs review.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->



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
Needs review.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->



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
Needs review.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->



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
Needs review.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->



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
Needs review.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->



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
Needs review.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->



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
Needs review.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->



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
Needs review.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->



---
<br>
<br>

<!-- odm:excluded-functions:W1siaXNSZXNlcnZlZERvY1Byb3BlcnR5TmFtZSIsIiMgaXNSZXNlcnZlZERvY1Byb3BlcnR5TmFtZVxuLS0tXG48IS0tIGlkOmZ1bmN0aW9uRGVzY3JpcHRpb24gLS0-XG5DaGVja3Mgd2hldGhlciBhIGRvY3VtZW50IHByb3BlcnR5IG5hbWUgaXMgcmVzZXJ2ZWQuXG48IS0tIC9pZDpmdW5jdGlvbkRlc2NyaXB0aW9uIC0tPlxuPCEtLSBvZG06ZGVzY3JpcHRpb24taGFzaDpmMDM3MDY3MTdkNGEyOWM0NThhMDFkNGUwOWQ0ZWFiYjgxN2Y3YzM3ZGY4ZGUxM2JlOTZlODdkNWE1YWFkZjAyIC0tPlxuIyMgQXJndW1lbnRzXG4tLS1cbjwhLS0gaWQ6ZXh0ZW5kcyAtLT5cblxuPCEtLSAvaWQ6ZXh0ZW5kcyAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZSAtLT5cbjx0YWJsZT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFkZXIgLS0-XG48dHI-XG48IS0tIGlkOnByb3BzVGFibGUuaGVhZGVyLm5hbWUgLS0-XG48dGggc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPk5hbWU8L3RoPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIubmFtZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFkZXIudHlwZSAtLT5cbjx0aCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj5UeXBlPC90aD5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhZGVyLnR5cGUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuaGVhZGVyLnJlcXVpcmVkIC0tPlxuPHRoIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPlJlcXVpcmVkPC90aD5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhZGVyLnJlcXVpcmVkIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWRlci5kZWZhdWx0IC0tPlxuPHRoIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPkRlZmF1bHQ8L3RoPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIuZGVmYXVsdCAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFkZXIuZGVzY3JpcHRpb24gLS0-XG48dGggc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPkRlc2NyaXB0aW9uPC90aD5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhZGVyLmRlc2NyaXB0aW9uIC0tPlxuPC90cj5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhZGVyIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLm5hbWUgLS0-XG48dHI-XG48IS0tIGlkOnByb3BzVGFibGUubmFtZS5uYW1lIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTtcIj48Y29kZT5uYW1lPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLm5hbWUubmFtZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5uYW1lLnR5cGUgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-c3RyaW5nPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLm5hbWUudHlwZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5uYW1lLnJlcSAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj48Y29kZT50cnVlPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLm5hbWUucmVxIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLm5hbWUuZGVmYXVsdCAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj48Y29kZT4tPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLm5hbWUuZGVmYXVsdCAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5uYW1lLmRlc2NpcHRpb24gLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPlRoZSBwcm9wZXJ0eSBuYW1lIHRvIGNoZWNrLjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLm5hbWUuZGVzY2lwdGlvbiAtLT5cbjwvdHI-XG48IS0tIC9pZDpwcm9wc1RhYmxlLm5hbWUgLS0-XG48L3RhYmxlPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZSAtLT5cblxuPCEtLSBpZDpyZXR1cm5zIC0tPlxuIyMjIFJldHVybnM6IGJvb2xlYW5cbjwhLS0gL2lkOnJldHVybnMgLS0-XG48IS0tIGlkOmZ1bmN0aW9uLXJldHVybkRldGFpbHMgLS0-XG5XaGV0aGVyIHRoZSB0cmltbWVkIG5hbWUgbWF0Y2hlcyBhIHJlc2VydmVkIG5hbWUsIGlnbm9yaW5nIGNhc2UuXG48IS0tIC9pZDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzIC0tPlxuPCEtLSBvZG06ZnVuY3Rpb24tZGV0YWlsLWhhc2g6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsczpmNjI5NDdiNGQ2Njk3YjQ5MDQ0ZGVlYmFjZjhkYmY3NGQyZWE3OTg1YTUwOTNjN2FlN2VmOTVjZDUwMWVkZWQ1IC0tPlxuXG48IS0tIGlkOmV4YW1wbGUgLS0-XG4jIyMgVXNhZ2UgZXhhbXBsZVxuXG5gYGB0c1xuLy8gUmVwbGFjZSBhcmd1bWVudCBwbGFjZWhvbGRlcnMgd2l0aCB2YWx1ZXMgZnJvbSB5b3VyIGFwcGxpY2F0aW9uLlxuY29uc3QgcmVzdWx0ID0gaXNSZXNlcnZlZERvY1Byb3BlcnR5TmFtZShuYW1lKTtcbi8vIHJlc3VsdDogYm9vbGVhblxuYGBgXG48IS0tIC9pZDpleGFtcGxlIC0tPlxuPCEtLSBvZG06ZXhhbXBsZS1oYXNoOjVjOGUxNWY0MjgzOTExOTYzNGI4NmU4ZGE5ZmIyODA3MGNhZTMzYmI2YmQ4M2JmNTZlZWQxZDNiYjQ2N2MzODIgLS0-XG5cbiMjIyBTaWRlIGVmZmVjdHNcblxuPCEtLSBpZDpmdW5jdGlvbi1zaWRlRWZmZWN0cyAtLT5cbk5lZWRzIHJldmlldy4gT2JzZXJ2ZWQgY2FsbHM6IGBuYW1lLnRyaW0oKS50b0xvd2VyQ2FzZWAsIGBuYW1lLnRyaW1gLCBgWy4uLkJVSUxUX0lOX0RPQ19QUk9QUywgXCJBdXRob3JcIiwgXCJ3aGVyZVVzZWRcIl0uc29tZWAuXG48IS0tIC9pZDpmdW5jdGlvbi1zaWRlRWZmZWN0cyAtLT5cbjwhLS0gb2RtOmZ1bmN0aW9uLWRldGFpbC1oYXNoOmZ1bmN0aW9uLXNpZGVFZmZlY3RzOjQ4MTI0ODRlYzc4ODcyZDkxNjgxMGE4YmZlOTcyMmFkZDJlMzE1ZTY3NmM1YTI1ZGYzMzg3ZmM3MmNmOTY1MTAgLS0-XG5cbiMjIyBGYWlsdXJlIGJlaGF2aW9yXG5cbjwhLS0gaWQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yIC0tPlxuTmVlZHMgcmV2aWV3LlxuPCEtLSAvaWQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yIC0tPlxuPCEtLSBvZG06ZnVuY3Rpb24tZGV0YWlsLWhhc2g6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yOmMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIgLS0-XG5cbiMjIyBFbnZpcm9ubWVudFxuXG48IS0tIGlkOmZ1bmN0aW9uLWVudmlyb25tZW50IC0tPlxuTmVlZHMgcmV2aWV3LlxuPCEtLSAvaWQ6ZnVuY3Rpb24tZW52aXJvbm1lbnQgLS0-XG48IS0tIG9kbTpmdW5jdGlvbi1kZXRhaWwtaGFzaDpmdW5jdGlvbi1lbnZpcm9ubWVudDpjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIC0tPlxuXG4jIyMgQnVnc1xuXG5cbi0tLVxuPGJyPlxuPGJyPlxuXG5cbiJdLFsiZ2V0RG9jUHJvcGVydHlPcHRpb25zIiwiIyBnZXREb2NQcm9wZXJ0eU9wdGlvbnNcbi0tLVxuPCEtLSBpZDpmdW5jdGlvbkRlc2NyaXB0aW9uIC0tPlxuUmVzb2x2ZXMgdGhlIGFsbG93ZWQgdmFsdWVzIGZvciBhIGRvY3VtZW50IHByb3BlcnR5LlxuPCEtLSAvaWQ6ZnVuY3Rpb25EZXNjcmlwdGlvbiAtLT5cbjwhLS0gb2RtOmRlc2NyaXB0aW9uLWhhc2g6ZTYwZDc4ZDEwYTg5NGJmODkwNTZjMjcyNmY5Nzc5MGY3ZTRkNWU0YzdlMzFjMzc1NWY3NDI3YjE1ZmJiMzhkYyAtLT5cbiMjIEFyZ3VtZW50c1xuLS0tXG48IS0tIGlkOmV4dGVuZHMgLS0-XG5cbjwhLS0gL2lkOmV4dGVuZHMgLS0-XG48IS0tIGlkOnByb3BzVGFibGUgLS0-XG48dGFibGU-XG48IS0tIGlkOnByb3BzVGFibGUuaGVhZGVyIC0tPlxuPHRyPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWRlci5uYW1lIC0tPlxuPHRoIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTtcIj5OYW1lPC90aD5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhZGVyLm5hbWUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuaGVhZGVyLnR5cGUgLS0-XG48dGggc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-VHlwZTwvdGg-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmhlYWRlci50eXBlIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWRlci5yZXF1aXJlZCAtLT5cbjx0aCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj5SZXF1aXJlZDwvdGg-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmhlYWRlci5yZXF1aXJlZCAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFkZXIuZGVmYXVsdCAtLT5cbjx0aCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj5EZWZhdWx0PC90aD5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhZGVyLmRlZmF1bHQgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuaGVhZGVyLmRlc2NyaXB0aW9uIC0tPlxuPHRoIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTtcIj5EZXNjcmlwdGlvbjwvdGg-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmhlYWRlci5kZXNjcmlwdGlvbiAtLT5cbjwvdHI-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmhlYWRlciAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5uYW1lIC0tPlxuPHRyPlxuPCEtLSBpZDpwcm9wc1RhYmxlLm5hbWUubmFtZSAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-PGNvZGU-bmFtZTwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5uYW1lLm5hbWUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUubmFtZS50eXBlIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPnN0cmluZzwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5uYW1lLnR5cGUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUubmFtZS5yZXEgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-dHJ1ZTwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5uYW1lLnJlcSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5uYW1lLmRlZmF1bHQgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-LTwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5uYW1lLmRlZmF1bHQgLS0-XG48IS0tIGlkOnByb3BzVGFibGUubmFtZS5kZXNjaXB0aW9uIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTtcIj5UaGUgcHJvcGVydHkgbmFtZS48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5uYW1lLmRlc2NpcHRpb24gLS0-XG48L3RyPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5uYW1lIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmRlZmluaXRpb25zIC0tPlxuPHRyPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmRlZmluaXRpb25zLm5hbWUgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPjxjb2RlPmRlZmluaXRpb25zPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmRlZmluaXRpb25zLm5hbWUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuZGVmaW5pdGlvbnMudHlwZSAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj48Y29kZT5SZWNvcmQ8c3RyaW5nLCBEb2NQcm9wZXJ0eURlZmluaXRpb24-PC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmRlZmluaXRpb25zLnR5cGUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuZGVmaW5pdGlvbnMucmVxIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPnRydWU8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUuZGVmaW5pdGlvbnMucmVxIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmRlZmluaXRpb25zLmRlZmF1bHQgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-LTwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5kZWZpbml0aW9ucy5kZWZhdWx0IC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmRlZmluaXRpb25zLmRlc2NpcHRpb24gLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPlRoZSBjb25maWd1cmVkIHByb3BlcnR5IGRlZmluaXRpb25zLjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmRlZmluaXRpb25zLmRlc2NpcHRpb24gLS0-XG48L3RyPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5kZWZpbml0aW9ucyAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5jb21wb25lbnRLaW5kcyAtLT5cbjx0cj5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5jb21wb25lbnRLaW5kcy5uYW1lIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTtcIj48Y29kZT5jb21wb25lbnRLaW5kczwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5jb21wb25lbnRLaW5kcy5uYW1lIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmNvbXBvbmVudEtpbmRzLnR5cGUgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-SXRlcmFibGU8c3RyaW5nPjwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5jb21wb25lbnRLaW5kcy50eXBlIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmNvbXBvbmVudEtpbmRzLnJlcSAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj48Y29kZT50cnVlPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmNvbXBvbmVudEtpbmRzLnJlcSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5jb21wb25lbnRLaW5kcy5kZWZhdWx0IC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPi08L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUuY29tcG9uZW50S2luZHMuZGVmYXVsdCAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5jb21wb25lbnRLaW5kcy5kZXNjaXB0aW9uIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTtcIj5UaGUgYXZhaWxhYmxlIGNvbXBvbmVudCBraW5kcy48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5jb21wb25lbnRLaW5kcy5kZXNjaXB0aW9uIC0tPlxuPC90cj5cbjwhLS0gL2lkOnByb3BzVGFibGUuY29tcG9uZW50S2luZHMgLS0-XG48L3RhYmxlPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZSAtLT5cblxuPCEtLSBpZDpyZXR1cm5zIC0tPlxuIyMjIFJldHVybnM6IERvY1Byb3BlcnR5U2NhbGFyW11cbjwhLS0gL2lkOnJldHVybnMgLS0-XG48IS0tIGlkOmZ1bmN0aW9uLXJldHVybkRldGFpbHMgLS0-XG5UaGUgYWxsb3dlZCB2YWx1ZXMsIGZpbHRlcmVkIHRvIGF2YWlsYWJsZSBraW5kcyBmb3IgY29tcG9uZW50VHlwZS5cbjwhLS0gL2lkOmZ1bmN0aW9uLXJldHVybkRldGFpbHMgLS0-XG48IS0tIG9kbTpmdW5jdGlvbi1kZXRhaWwtaGFzaDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzOjQzMDM4N2JhOGJmYjVhOTVkNjBlNThkOTExZTVjYzBlMTIyNDg2ZTA4MDAxYmYyZTQ5YTFjMmU4NzllMjYxMmYgLS0-XG5cbjwhLS0gaWQ6ZXhhbXBsZSAtLT5cbiMjIyBVc2FnZSBleGFtcGxlXG5cbmBgYHRzXG4vLyBSZXBsYWNlIGFyZ3VtZW50IHBsYWNlaG9sZGVycyB3aXRoIHZhbHVlcyBmcm9tIHlvdXIgYXBwbGljYXRpb24uXG5jb25zdCByZXN1bHQgPSBnZXREb2NQcm9wZXJ0eU9wdGlvbnMobmFtZSwgZGVmaW5pdGlvbnMsIGNvbXBvbmVudEtpbmRzKTtcbi8vIHJlc3VsdDogRG9jUHJvcGVydHlTY2FsYXJbXVxuYGBgXG48IS0tIC9pZDpleGFtcGxlIC0tPlxuPCEtLSBvZG06ZXhhbXBsZS1oYXNoOmE4MzA3NWVjYThmN2UwMjU1YmE1NDc1NjBlZTZmZGVmZDYxYzczMDgyZDI4MWQ1ZDZjMjZjZDA2OTI5MTNjM2EgLS0-XG5cbiMjIyBTaWRlIGVmZmVjdHNcblxuPCEtLSBpZDpmdW5jdGlvbi1zaWRlRWZmZWN0cyAtLT5cbk5lZWRzIHJldmlldy4gT2JzZXJ2ZWQgY2FsbHM6IGBbLi4uY29tcG9uZW50S2luZHNdLmZpbHRlcmAuXG48IS0tIC9pZDpmdW5jdGlvbi1zaWRlRWZmZWN0cyAtLT5cbjwhLS0gb2RtOmZ1bmN0aW9uLWRldGFpbC1oYXNoOmZ1bmN0aW9uLXNpZGVFZmZlY3RzOjkxM2ZiYmJkZGRhMjczMmVjMWU4MTFlZjU1ZTU2YmFlYTg4N2MxZmRlMGQ5M2NmZDI3NjA3ZWRiOGExNDFlMDQgLS0-XG5cbiMjIyBGYWlsdXJlIGJlaGF2aW9yXG5cbjwhLS0gaWQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yIC0tPlxuTmVlZHMgcmV2aWV3LlxuPCEtLSAvaWQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yIC0tPlxuPCEtLSBvZG06ZnVuY3Rpb24tZGV0YWlsLWhhc2g6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yOmMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIgLS0-XG5cbiMjIyBFbnZpcm9ubWVudFxuXG48IS0tIGlkOmZ1bmN0aW9uLWVudmlyb25tZW50IC0tPlxuTmVlZHMgcmV2aWV3LlxuPCEtLSAvaWQ6ZnVuY3Rpb24tZW52aXJvbm1lbnQgLS0-XG48IS0tIG9kbTpmdW5jdGlvbi1kZXRhaWwtaGFzaDpmdW5jdGlvbi1lbnZpcm9ubWVudDpjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIC0tPlxuXG4jIyMgQnVnc1xuXG5cbi0tLVxuPGJyPlxuPGJyPlxuXG5cbiJdLFsiaXNVbnR5cGVkRG9jUHJvcGVydHlWYWx1ZSIsIiMgaXNVbnR5cGVkRG9jUHJvcGVydHlWYWx1ZVxuLS0tXG48IS0tIGlkOmZ1bmN0aW9uRGVzY3JpcHRpb24gLS0-XG5DaGVja3Mgd2hldGhlciBhIHZhbHVlIGhhcyBhIHN1cHBvcnRlZCBkb2N1bWVudCBwcm9wZXJ0eSBzaGFwZS5cbjwhLS0gL2lkOmZ1bmN0aW9uRGVzY3JpcHRpb24gLS0-XG48IS0tIG9kbTpkZXNjcmlwdGlvbi1oYXNoOjE3MTEyYjBkMmNmNWQ1MTk4ZTc2M2RkNzcxMjFhMjUwYTI2NzBhNWM4OGFkOTRmZmM1NTAxM2RjNDViZjkwZjEgLS0-XG4jIyBBcmd1bWVudHNcbi0tLVxuPCEtLSBpZDpleHRlbmRzIC0tPlxuXG48IS0tIC9pZDpleHRlbmRzIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlIC0tPlxuPHRhYmxlPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWRlciAtLT5cbjx0cj5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFkZXIubmFtZSAtLT5cbjx0aCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-TmFtZTwvdGg-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmhlYWRlci5uYW1lIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWRlci50eXBlIC0tPlxuPHRoIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPlR5cGU8L3RoPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIudHlwZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFkZXIucmVxdWlyZWQgLS0-XG48dGggc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-UmVxdWlyZWQ8L3RoPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIucmVxdWlyZWQgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuaGVhZGVyLmRlZmF1bHQgLS0-XG48dGggc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-RGVmYXVsdDwvdGg-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmhlYWRlci5kZWZhdWx0IC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWRlci5kZXNjcmlwdGlvbiAtLT5cbjx0aCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-RGVzY3JpcHRpb248L3RoPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIuZGVzY3JpcHRpb24gLS0-XG48L3RyPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIgLS0-XG48IS0tIGlkOnByb3BzVGFibGUudmFsdWUgLS0-XG48dHI-XG48IS0tIGlkOnByb3BzVGFibGUudmFsdWUubmFtZSAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-PGNvZGU-dmFsdWU8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUudmFsdWUubmFtZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS52YWx1ZS50eXBlIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPnVua25vd248L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUudmFsdWUudHlwZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS52YWx1ZS5yZXEgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-dHJ1ZTwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS52YWx1ZS5yZXEgLS0-XG48IS0tIGlkOnByb3BzVGFibGUudmFsdWUuZGVmYXVsdCAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj48Y29kZT4tPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLnZhbHVlLmRlZmF1bHQgLS0-XG48IS0tIGlkOnByb3BzVGFibGUudmFsdWUuZGVzY2lwdGlvbiAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-VGhlIHZhbHVlIHRvIGNoZWNrLjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLnZhbHVlLmRlc2NpcHRpb24gLS0-XG48L3RyPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS52YWx1ZSAtLT5cbjwvdGFibGU-XG48IS0tIC9pZDpwcm9wc1RhYmxlIC0tPlxuXG48IS0tIGlkOnJldHVybnMgLS0-XG4jIyMgUmV0dXJuczogYm9vbGVhblxuPCEtLSAvaWQ6cmV0dXJucyAtLT5cbjwhLS0gaWQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlscyAtLT5cbldoZXRoZXIgdGhlIHZhbHVlIGlzIGEgc3VwcG9ydGVkIHNjYWxhciBvciBsaXN0LlxuPCEtLSAvaWQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlscyAtLT5cbjwhLS0gb2RtOmZ1bmN0aW9uLWRldGFpbC1oYXNoOmZ1bmN0aW9uLXJldHVybkRldGFpbHM6MWE4YzU1NzAzNjlkNzAzZTg0OTljMGJmNTJiMjgxNDYwYTc4MmYyZGE5MjJiNDhkMTMzN2FlNzM4YzkwMzIyNyAtLT5cblxuPCEtLSBpZDpleGFtcGxlIC0tPlxuIyMjIFVzYWdlIGV4YW1wbGVcblxuYGBgdHNcbi8vIFJlcGxhY2UgYXJndW1lbnQgcGxhY2Vob2xkZXJzIHdpdGggdmFsdWVzIGZyb20geW91ciBhcHBsaWNhdGlvbi5cbmNvbnN0IHJlc3VsdCA9IGlzVW50eXBlZERvY1Byb3BlcnR5VmFsdWUodmFsdWUpO1xuLy8gcmVzdWx0OiBib29sZWFuXG5gYGBcbjwhLS0gL2lkOmV4YW1wbGUgLS0-XG48IS0tIG9kbTpleGFtcGxlLWhhc2g6ZDAyNDNkZGIwMDZiZDM0ZjMwM2M2NGJmMGMzZDJkYzgyNzFmNzVkOWJmMjBkY2MxZmUwMWRhMjcxMjEwMDUzMSAtLT5cblxuIyMjIFNpZGUgZWZmZWN0c1xuXG48IS0tIGlkOmZ1bmN0aW9uLXNpZGVFZmZlY3RzIC0tPlxuTmVlZHMgcmV2aWV3LiBPYnNlcnZlZCBjYWxsczogYE51bWJlci5pc0Zpbml0ZWAsIGBBcnJheS5pc0FycmF5YCwgYHZhbHVlLmV2ZXJ5YC5cbjwhLS0gL2lkOmZ1bmN0aW9uLXNpZGVFZmZlY3RzIC0tPlxuPCEtLSBvZG06ZnVuY3Rpb24tZGV0YWlsLWhhc2g6ZnVuY3Rpb24tc2lkZUVmZmVjdHM6M2M3ZDY4NDU5M2M5YTc3NTk4MTM3ZDBiZTljZDQyODYzNWJlZDRjZjI5MzY5Njc3NGViZWZlMGU1YTU0NjJjNCAtLT5cblxuIyMjIEZhaWx1cmUgYmVoYXZpb3JcblxuPCEtLSBpZDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3IgLS0-XG5OZWVkcyByZXZpZXcuXG48IS0tIC9pZDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3IgLS0-XG48IS0tIG9kbTpmdW5jdGlvbi1kZXRhaWwtaGFzaDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3I6YzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiAtLT5cblxuIyMjIEVudmlyb25tZW50XG5cbjwhLS0gaWQ6ZnVuY3Rpb24tZW52aXJvbm1lbnQgLS0-XG5OZWVkcyByZXZpZXcuXG48IS0tIC9pZDpmdW5jdGlvbi1lbnZpcm9ubWVudCAtLT5cbjwhLS0gb2RtOmZ1bmN0aW9uLWRldGFpbC1oYXNoOmZ1bmN0aW9uLWVudmlyb25tZW50OmMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIgLS0-XG5cbiMjIyBCdWdzXG5cblxuLS0tXG48YnI-XG48YnI-XG5cblxuIl0sWyJpc0RvY1Byb3BlcnR5VmFsdWUiLCIjIGlzRG9jUHJvcGVydHlWYWx1ZVxuLS0tXG48IS0tIGlkOmZ1bmN0aW9uRGVzY3JpcHRpb24gLS0-XG5DaGVja3MgYSBwcm9wZXJ0eSB2YWx1ZSBhZ2FpbnN0IGl0cyB0eXBlIGFuZCBvcHRpb25hbCBhbGxvd2VkIHZhbHVlcy5cbjwhLS0gL2lkOmZ1bmN0aW9uRGVzY3JpcHRpb24gLS0-XG48IS0tIG9kbTpkZXNjcmlwdGlvbi1oYXNoOjRmNmJhMDc0MDkzNjMxMzNkZTFmYzU1ODY3MDJiYzNmODZmNDAxNWEzNWY1ZTM2NGJlMGI4MWRhM2I5NTE3YTQgLS0-XG4jIyBBcmd1bWVudHNcbi0tLVxuPCEtLSBpZDpleHRlbmRzIC0tPlxuXG48IS0tIC9pZDpleHRlbmRzIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlIC0tPlxuPHRhYmxlPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWRlciAtLT5cbjx0cj5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFkZXIubmFtZSAtLT5cbjx0aCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-TmFtZTwvdGg-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmhlYWRlci5uYW1lIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWRlci50eXBlIC0tPlxuPHRoIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPlR5cGU8L3RoPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIudHlwZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFkZXIucmVxdWlyZWQgLS0-XG48dGggc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-UmVxdWlyZWQ8L3RoPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIucmVxdWlyZWQgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuaGVhZGVyLmRlZmF1bHQgLS0-XG48dGggc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-RGVmYXVsdDwvdGg-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmhlYWRlci5kZWZhdWx0IC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWRlci5kZXNjcmlwdGlvbiAtLT5cbjx0aCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-RGVzY3JpcHRpb248L3RoPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIuZGVzY3JpcHRpb24gLS0-XG48L3RyPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIgLS0-XG48IS0tIGlkOnByb3BzVGFibGUudHlwZSAtLT5cbjx0cj5cbjwhLS0gaWQ6cHJvcHNUYWJsZS50eXBlLm5hbWUgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPjxjb2RlPnR5cGU8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUudHlwZS5uYW1lIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLnR5cGUudHlwZSAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj48Y29kZT5Eb2NQcm9wZXJ0eVR5cGU8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUudHlwZS50eXBlIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLnR5cGUucmVxIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPnRydWU8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUudHlwZS5yZXEgLS0-XG48IS0tIGlkOnByb3BzVGFibGUudHlwZS5kZWZhdWx0IC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPi08L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUudHlwZS5kZWZhdWx0IC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLnR5cGUuZGVzY2lwdGlvbiAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-VGhlIGRvY3VtZW50IHByb3BlcnR5IHR5cGUuPC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUudHlwZS5kZXNjaXB0aW9uIC0tPlxuPC90cj5cbjwhLS0gL2lkOnByb3BzVGFibGUudHlwZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS52YWx1ZSAtLT5cbjx0cj5cbjwhLS0gaWQ6cHJvcHNUYWJsZS52YWx1ZS5uYW1lIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTtcIj48Y29kZT52YWx1ZTwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS52YWx1ZS5uYW1lIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLnZhbHVlLnR5cGUgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-dW5rbm93bjwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS52YWx1ZS50eXBlIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLnZhbHVlLnJlcSAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj48Y29kZT50cnVlPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLnZhbHVlLnJlcSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS52YWx1ZS5kZWZhdWx0IC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPi08L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUudmFsdWUuZGVmYXVsdCAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS52YWx1ZS5kZXNjaXB0aW9uIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTtcIj5UaGUgdmFsdWUgdG8gdmFsaWRhdGUuPC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUudmFsdWUuZGVzY2lwdGlvbiAtLT5cbjwvdHI-XG48IS0tIC9pZDpwcm9wc1RhYmxlLnZhbHVlIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLnZhbGlkVmFsdWVzIC0tPlxuPHRyPlxuPCEtLSBpZDpwcm9wc1RhYmxlLnZhbGlkVmFsdWVzLm5hbWUgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPjxjb2RlPnZhbGlkVmFsdWVzPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLnZhbGlkVmFsdWVzLm5hbWUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUudmFsaWRWYWx1ZXMudHlwZSAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj48Y29kZT5Eb2NQcm9wZXJ0eVNjYWxhcltdPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLnZhbGlkVmFsdWVzLnR5cGUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUudmFsaWRWYWx1ZXMucmVxIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPmZhbHNlPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLnZhbGlkVmFsdWVzLnJlcSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS52YWxpZFZhbHVlcy5kZWZhdWx0IC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPltdPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLnZhbGlkVmFsdWVzLmRlZmF1bHQgLS0-XG48IS0tIGlkOnByb3BzVGFibGUudmFsaWRWYWx1ZXMuZGVzY2lwdGlvbiAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-VGhlIGFsbG93ZWQgc2NhbGFyIHZhbHVlcywgb3IgYW4gZW1wdHkgbGlzdCBmb3IgdW5yZXN0cmljdGVkIHZhbHVlcy48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS52YWxpZFZhbHVlcy5kZXNjaXB0aW9uIC0tPlxuPC90cj5cbjwhLS0gL2lkOnByb3BzVGFibGUudmFsaWRWYWx1ZXMgLS0-XG48L3RhYmxlPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZSAtLT5cblxuPCEtLSBpZDpyZXR1cm5zIC0tPlxuIyMjIFJldHVybnM6IGJvb2xlYW5cbjwhLS0gL2lkOnJldHVybnMgLS0-XG48IS0tIGlkOmZ1bmN0aW9uLXJldHVybkRldGFpbHMgLS0-XG5XaGV0aGVyIHRoZSB2YWx1ZSBpcyB2YWxpZCBmb3IgdGhlIHByb3BlcnR5LlxuPCEtLSAvaWQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlscyAtLT5cbjwhLS0gb2RtOmZ1bmN0aW9uLWRldGFpbC1oYXNoOmZ1bmN0aW9uLXJldHVybkRldGFpbHM6MTlmYTgxZjViMzlhYTJmZjg3ZmJlOGQzNzkyMTY1NjkyMjBkMWIwOTgzZGE4YWUxODMzYTdjMWU2MTI3NTU4MyAtLT5cblxuPCEtLSBpZDpleGFtcGxlIC0tPlxuIyMjIFVzYWdlIGV4YW1wbGVcblxuYGBgdHNcbi8vIFJlcGxhY2UgYXJndW1lbnQgcGxhY2Vob2xkZXJzIHdpdGggdmFsdWVzIGZyb20geW91ciBhcHBsaWNhdGlvbi5cbmNvbnN0IHJlc3VsdCA9IGlzRG9jUHJvcGVydHlWYWx1ZSh0eXBlLCB2YWx1ZSwgdmFsaWRWYWx1ZXMpO1xuLy8gcmVzdWx0OiBib29sZWFuXG5gYGBcbjwhLS0gL2lkOmV4YW1wbGUgLS0-XG48IS0tIG9kbTpleGFtcGxlLWhhc2g6MmNjN2IwNjg0YTRkMTAzN2EzMzVhNzhhNTI0M2UyZjI4NDI3MDBiZWExYTVhYWNkNzM3MzBiZDU2MjZlN2ViYyAtLT5cblxuIyMjIFNpZGUgZWZmZWN0c1xuXG48IS0tIGlkOmZ1bmN0aW9uLXNpZGVFZmZlY3RzIC0tPlxuTmVlZHMgcmV2aWV3LiBPYnNlcnZlZCBjYWxsczogYE51bWJlci5pc0Zpbml0ZWAsIGBpc0RhdGVgLCBgL15cXGR7NH0tXFxkezJ9LVxcZHsyfVRcXGR7Mn06XFxkezJ9KD86OlxcZHsyfSk_JC8udGVzdGAsIGB2YWx1ZS5zbGljZWAsIGBOdW1iZXJgLCBgQXJyYXkuaXNBcnJheWAsIGB2YWx1ZS5ldmVyeWAsIGB2YWxpZFZhbHVlcy5pbmNsdWRlc2AuXG48IS0tIC9pZDpmdW5jdGlvbi1zaWRlRWZmZWN0cyAtLT5cbjwhLS0gb2RtOmZ1bmN0aW9uLWRldGFpbC1oYXNoOmZ1bmN0aW9uLXNpZGVFZmZlY3RzOmNmY2QzMjE1Zjc4ZGE1ZGRjNzU4MTU5NzRhYjk1MGNmMDAzZTM5YWY2ZmYxZTE0NTM5NTA4MmJjOWEzNWUwNDEgLS0-XG5cbiMjIyBGYWlsdXJlIGJlaGF2aW9yXG5cbjwhLS0gaWQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yIC0tPlxuTmVlZHMgcmV2aWV3LlxuPCEtLSAvaWQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yIC0tPlxuPCEtLSBvZG06ZnVuY3Rpb24tZGV0YWlsLWhhc2g6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yOmMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIgLS0-XG5cbiMjIyBFbnZpcm9ubWVudFxuXG48IS0tIGlkOmZ1bmN0aW9uLWVudmlyb25tZW50IC0tPlxuTmVlZHMgcmV2aWV3LlxuPCEtLSAvaWQ6ZnVuY3Rpb24tZW52aXJvbm1lbnQgLS0-XG48IS0tIG9kbTpmdW5jdGlvbi1kZXRhaWwtaGFzaDpmdW5jdGlvbi1lbnZpcm9ubWVudDpjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIC0tPlxuXG4jIyMgQnVnc1xuXG5cbi0tLVxuPGJyPlxuPGJyPlxuXG5cbiJdLFsidmFsaWRhdGVEb2NQcm9wZXJ0eURlZmluaXRpb24iLCIjIHZhbGlkYXRlRG9jUHJvcGVydHlEZWZpbml0aW9uXG4tLS1cbjwhLS0gaWQ6ZnVuY3Rpb25EZXNjcmlwdGlvbiAtLT5cblZhbGlkYXRlcyBhIGRvY3VtZW50IHByb3BlcnR5IGRlZmluaXRpb24sIGluY2x1ZGluZyBkZWZhdWx0cyBhbmQgYWxsb3dlZCB2YWx1ZXMuXG48IS0tIC9pZDpmdW5jdGlvbkRlc2NyaXB0aW9uIC0tPlxuPCEtLSBvZG06ZGVzY3JpcHRpb24taGFzaDoxYTFjNTQzZTg0MDA3MjI5ZDJmOTg2ZThmNGU2OWUzNWViYTIyMzVkNmExOGZjOWJjOTMxNWU4MmExN2QyNTM2IC0tPlxuIyMgQXJndW1lbnRzXG4tLS1cbjwhLS0gaWQ6ZXh0ZW5kcyAtLT5cblxuPCEtLSAvaWQ6ZXh0ZW5kcyAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZSAtLT5cbjx0YWJsZT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFkZXIgLS0-XG48dHI-XG48IS0tIGlkOnByb3BzVGFibGUuaGVhZGVyLm5hbWUgLS0-XG48dGggc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPk5hbWU8L3RoPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIubmFtZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFkZXIudHlwZSAtLT5cbjx0aCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj5UeXBlPC90aD5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhZGVyLnR5cGUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuaGVhZGVyLnJlcXVpcmVkIC0tPlxuPHRoIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPlJlcXVpcmVkPC90aD5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhZGVyLnJlcXVpcmVkIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWRlci5kZWZhdWx0IC0tPlxuPHRoIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPkRlZmF1bHQ8L3RoPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIuZGVmYXVsdCAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFkZXIuZGVzY3JpcHRpb24gLS0-XG48dGggc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPkRlc2NyaXB0aW9uPC90aD5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhZGVyLmRlc2NyaXB0aW9uIC0tPlxuPC90cj5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhZGVyIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLm5hbWUgLS0-XG48dHI-XG48IS0tIGlkOnByb3BzVGFibGUubmFtZS5uYW1lIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTtcIj48Y29kZT5uYW1lPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLm5hbWUubmFtZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5uYW1lLnR5cGUgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-c3RyaW5nPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLm5hbWUudHlwZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5uYW1lLnJlcSAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj48Y29kZT50cnVlPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLm5hbWUucmVxIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLm5hbWUuZGVmYXVsdCAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj48Y29kZT4tPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLm5hbWUuZGVmYXVsdCAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5uYW1lLmRlc2NpcHRpb24gLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPlRoZSBwcm9wZXJ0eSBuYW1lLjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLm5hbWUuZGVzY2lwdGlvbiAtLT5cbjwvdHI-XG48IS0tIC9pZDpwcm9wc1RhYmxlLm5hbWUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUudmFsdWUgLS0-XG48dHI-XG48IS0tIGlkOnByb3BzVGFibGUudmFsdWUubmFtZSAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-PGNvZGU-dmFsdWU8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUudmFsdWUubmFtZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS52YWx1ZS50eXBlIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPnVua25vd248L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUudmFsdWUudHlwZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS52YWx1ZS5yZXEgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-dHJ1ZTwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS52YWx1ZS5yZXEgLS0-XG48IS0tIGlkOnByb3BzVGFibGUudmFsdWUuZGVmYXVsdCAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj48Y29kZT4tPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLnZhbHVlLmRlZmF1bHQgLS0-XG48IS0tIGlkOnByb3BzVGFibGUudmFsdWUuZGVzY2lwdGlvbiAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-VGhlIGRlZmluaXRpb24gdG8gdmFsaWRhdGUuPC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUudmFsdWUuZGVzY2lwdGlvbiAtLT5cbjwvdHI-XG48IS0tIC9pZDpwcm9wc1RhYmxlLnZhbHVlIC0tPlxuPC90YWJsZT5cbjwhLS0gL2lkOnByb3BzVGFibGUgLS0-XG5cbjwhLS0gaWQ6cmV0dXJucyAtLT5cbiMjIyBSZXR1cm5zOiBzdHJpbmcgfCB1bmRlZmluZWRcbjwhLS0gL2lkOnJldHVybnMgLS0-XG48IS0tIGlkOmZ1bmN0aW9uLXJldHVybkRldGFpbHMgLS0-XG5BIHZhbGlkYXRpb24gZXJyb3IgbWVzc2FnZSwgb3IgdW5kZWZpbmVkIHdoZW4gdmFsaWQuXG48IS0tIC9pZDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzIC0tPlxuPCEtLSBvZG06ZnVuY3Rpb24tZGV0YWlsLWhhc2g6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsczowYTlmNTY3NDgxOTU1YThlMGE2YzE4YzQ2MjFhOTgzZTQ3MThlZGE4ZTQzMDExY2YwY2JhYjIxNDQwMWZlZTNiIC0tPlxuXG48IS0tIGlkOmV4YW1wbGUgLS0-XG4jIyMgVXNhZ2UgZXhhbXBsZVxuXG5gYGB0c1xuLy8gUmVwbGFjZSBhcmd1bWVudCBwbGFjZWhvbGRlcnMgd2l0aCB2YWx1ZXMgZnJvbSB5b3VyIGFwcGxpY2F0aW9uLlxuY29uc3QgcmVzdWx0ID0gdmFsaWRhdGVEb2NQcm9wZXJ0eURlZmluaXRpb24obmFtZSwgdmFsdWUpO1xuLy8gcmVzdWx0OiBzdHJpbmcgfCB1bmRlZmluZWRcbmBgYFxuPCEtLSAvaWQ6ZXhhbXBsZSAtLT5cbjwhLS0gb2RtOmV4YW1wbGUtaGFzaDo0YTczMDY0NTlhOWE2MGE4MDY4NzU0MmUxZmJhOWNiN2I4ZjY2NjBkZGJhOWZmNTU1ZGRlZGNmNGU5MjQ0YjNkIC0tPlxuXG4jIyMgU2lkZSBlZmZlY3RzXG5cbjwhLS0gaWQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHMgLS0-XG5OZWVkcyByZXZpZXcuIE9ic2VydmVkIGNhbGxzOiBgaXNSZWNvcmRgLCBgRE9DX1BST1BFUlRZX1RZUEVTLmluY2x1ZGVzYCwgYE9iamVjdC5oYXNPd25gLCBgQXJyYXkuaXNBcnJheWAsIGBmaWVsZC52YWxpZFZhbHVlcy5zb21lYCwgYHZhbGlkRGVmYXVsdGAsIGBPYmplY3QuZW50cmllc2AsIGByb290LnRyaW1gLlxuPCEtLSAvaWQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHMgLS0-XG48IS0tIG9kbTpmdW5jdGlvbi1kZXRhaWwtaGFzaDpmdW5jdGlvbi1zaWRlRWZmZWN0czo0ODJlMWExYTc0NGQ1MWEwYjM3MjQ4YzNkZDM3MzQwZGExYmFmNjNhZTgzMjRkMjhjMGIxMzUxODIyMGRmNWJiIC0tPlxuXG4jIyMgRmFpbHVyZSBiZWhhdmlvclxuXG48IS0tIGlkOmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvciAtLT5cbk5lZWRzIHJldmlldy5cbjwhLS0gL2lkOmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvciAtLT5cbjwhLS0gb2RtOmZ1bmN0aW9uLWRldGFpbC1oYXNoOmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvcjpjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIC0tPlxuXG4jIyMgRW52aXJvbm1lbnRcblxuPCEtLSBpZDpmdW5jdGlvbi1lbnZpcm9ubWVudCAtLT5cbk5lZWRzIHJldmlldy5cbjwhLS0gL2lkOmZ1bmN0aW9uLWVudmlyb25tZW50IC0tPlxuPCEtLSBvZG06ZnVuY3Rpb24tZGV0YWlsLWhhc2g6ZnVuY3Rpb24tZW52aXJvbm1lbnQ6YzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiAtLT5cblxuIyMjIEJ1Z3NcblxuXG4tLS1cbjxicj5cbjxicj5cblxuXG4iXV0 -->
<!-- component-type:generic -->

<!-- odm:generated-baseline:eyJbXCJpc1Jlc2VydmVkRG9jUHJvcGVydHlOYW1lXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiYzlhZjNhN2E4NDRkZmM4ZWQ5ZGNjOTk0Y2ZmZDIyMDMzN2JkYjRkZDU5ODYxODQ1NmZmNmFjNzc4ZTg0MTliYyIsInNlbGVjdGVkIjoiYzlhZjNhN2E4NDRkZmM4ZWQ5ZGNjOTk0Y2ZmZDIyMDMzN2JkYjRkZDU5ODYxODQ1NmZmNmFjNzc4ZTg0MTliYyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzUmVzZXJ2ZWREb2NQcm9wZXJ0eU5hbWVcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZjAzNzA2NzE3ZDRhMjljNDU4YTAxZDRlMDlkNGVhYmI4MTdmN2MzN2RmOGRlMTNiZTk2ZTg3ZDVhNWFhZGYwMiIsInNlbGVjdGVkIjoiZjAzNzA2NzE3ZDRhMjljNDU4YTAxZDRlMDlkNGVhYmI4MTdmN2MzN2RmOGRlMTNiZTk2ZTg3ZDVhNWFhZGYwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzUmVzZXJ2ZWREb2NQcm9wZXJ0eU5hbWVcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc1Jlc2VydmVkRG9jUHJvcGVydHlOYW1lXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc1Jlc2VydmVkRG9jUHJvcGVydHlOYW1lXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNSZXNlcnZlZERvY1Byb3BlcnR5TmFtZVwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiJiNWYzYzI3OTYwOTJlNmZjYTNlMjdkZjk4YTgwYzRiZjY2ODRlNjM3ZDQzNTY2MTM4ODkxYzNmNTYwY2E1ZTMyIiwic2VsZWN0ZWQiOiJiNWYzYzI3OTYwOTJlNmZjYTNlMjdkZjk4YTgwYzRiZjY2ODRlNjM3ZDQzNTY2MTM4ODkxYzNmNTYwY2E1ZTMyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNSZXNlcnZlZERvY1Byb3BlcnR5TmFtZVwiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzUmVzZXJ2ZWREb2NQcm9wZXJ0eU5hbWVcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiODFhYjFlYTE3M2MwZmIzZmE4NjFiNWJhMjE3Yzc5NmMyMjczMzQzNjAwYmQ0YWFjYTJiODgyNTMzZGI3YTM2OCIsInNlbGVjdGVkIjoiODFhYjFlYTE3M2MwZmIzZmE4NjFiNWJhMjE3Yzc5NmMyMjczMzQzNjAwYmQ0YWFjYTJiODgyNTMzZGI3YTM2OCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzUmVzZXJ2ZWREb2NQcm9wZXJ0eU5hbWVcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc1Jlc2VydmVkRG9jUHJvcGVydHlOYW1lXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6ImY2Mjk0N2I0ZDY2OTdiNDkwNDRkZWViYWNmOGRiZjc0ZDJlYTc5ODVhNTA5M2M3YWU3ZWY5NWNkNTAxZWRlZDUiLCJzZWxlY3RlZCI6ImY2Mjk0N2I0ZDY2OTdiNDkwNDRkZWViYWNmOGRiZjc0ZDJlYTc5ODVhNTA5M2M3YWU3ZWY5NWNkNTAxZWRlZDUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc1Jlc2VydmVkRG9jUHJvcGVydHlOYW1lXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNSZXNlcnZlZERvY1Byb3BlcnR5TmFtZVwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiI1YzhlMTVmNDI4MzkxMTk2MzRiODZlOGRhOWZiMjgwNzBjYWUzM2JiNmJkODNiZjU2ZWVkMWQzYmI0NjdjMzgyIiwic2VsZWN0ZWQiOiI1YzhlMTVmNDI4MzkxMTk2MzRiODZlOGRhOWZiMjgwNzBjYWUzM2JiNmJkODNiZjU2ZWVkMWQzYmI0NjdjMzgyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNSZXNlcnZlZERvY1Byb3BlcnR5TmFtZVwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzUmVzZXJ2ZWREb2NQcm9wZXJ0eU5hbWVcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjQ4MTI0ODRlYzc4ODcyZDkxNjgxMGE4YmZlOTcyMmFkZDJlMzE1ZTY3NmM1YTI1ZGYzMzg3ZmM3MmNmOTY1MTAiLCJzZWxlY3RlZCI6IjQ4MTI0ODRlYzc4ODcyZDkxNjgxMGE4YmZlOTcyMmFkZDJlMzE1ZTY3NmM1YTI1ZGYzMzg3ZmM3MmNmOTY1MTAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc1Jlc2VydmVkRG9jUHJvcGVydHlOYW1lXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzUmVzZXJ2ZWREb2NQcm9wZXJ0eU5hbWVcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNSZXNlcnZlZERvY1Byb3BlcnR5TmFtZVwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNSZXNlcnZlZERvY1Byb3BlcnR5TmFtZVwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzUmVzZXJ2ZWREb2NQcm9wZXJ0eU5hbWVcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4Iiwic2VsZWN0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzb2x2ZURlZmF1bHRDb21wb25lbnRUeXBlXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiNTc2NTFhODY3Zjc3ZmM0N2FjYmRmNTM0N2QyZjMwYjhkOTc0YmFlMGRjM2JiZDEyOTZkNjVmNTAwNDNkMDZiNCIsInNlbGVjdGVkIjoiNTc2NTFhODY3Zjc3ZmM0N2FjYmRmNTM0N2QyZjMwYjhkOTc0YmFlMGRjM2JiZDEyOTZkNjVmNTAwNDNkMDZiNCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc29sdmVEZWZhdWx0Q29tcG9uZW50VHlwZVwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJiMDhhNmEyYmRhNTUxOTdkMjZlNDZmMzc4ZWFhZGU0MzkxN2Y3ZGJjNjc3OTg2ZDk4NWY1MmE1NzBhZTYxYmI3Iiwic2VsZWN0ZWQiOiJiMDhhNmEyYmRhNTUxOTdkMjZlNDZmMzc4ZWFhZGU0MzkxN2Y3ZGJjNjc3OTg2ZDk4NWY1MmE1NzBhZTYxYmI3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzb2x2ZURlZmF1bHRDb21wb25lbnRUeXBlXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzb2x2ZURlZmF1bHRDb21wb25lbnRUeXBlXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXNvbHZlRGVmYXVsdENvbXBvbmVudFR5cGVcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXNvbHZlRGVmYXVsdENvbXBvbmVudFR5cGVcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiOGEyOTZlNDM4OTEzOWNmNjc5ODJiMTBkMzg5NjI4ZWM1NWIwZWRjYzY2ZTQ4OTNjN2E3MzMzYzkzN2Y5YmJlOCIsInNlbGVjdGVkIjoiOGEyOTZlNDM4OTEzOWNmNjc5ODJiMTBkMzg5NjI4ZWM1NWIwZWRjYzY2ZTQ4OTNjN2E3MzMzYzkzN2Y5YmJlOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc29sdmVEZWZhdWx0Q29tcG9uZW50VHlwZVwiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc29sdmVEZWZhdWx0Q29tcG9uZW50VHlwZVwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiI1NmY1MzYzZGM4YmU0MmFiOTQxOGNhZTA3MTQ0MmViNjdjMTA0OTk0MWMyNGZjMzNjMzRhZmJiMjM1YzlhZjAzIiwic2VsZWN0ZWQiOiI1NmY1MzYzZGM4YmU0MmFiOTQxOGNhZTA3MTQ0MmViNjdjMTA0OTk0MWMyNGZjMzNjMzRhZmJiMjM1YzlhZjAzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzb2x2ZURlZmF1bHRDb21wb25lbnRUeXBlXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzb2x2ZURlZmF1bHRDb21wb25lbnRUeXBlXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6ImUzZTcyMTdiMzFiNTIzNTVlMmVlM2Q0ZTMzMzgyZTQ4ZDM4ZjZkNzdiODFmYjNiNzEwN2UwMmUxMDNlMjBmMWIiLCJzZWxlY3RlZCI6ImUzZTcyMTdiMzFiNTIzNTVlMmVlM2Q0ZTMzMzgyZTQ4ZDM4ZjZkNzdiODFmYjNiNzEwN2UwMmUxMDNlMjBmMWIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXNvbHZlRGVmYXVsdENvbXBvbmVudFR5cGVcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXNvbHZlRGVmYXVsdENvbXBvbmVudFR5cGVcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiZTVkYWVlNmVhNWQ4OTkzZjMzZTJjM2QwMjgzMDg4MjdkOGM3ZTM2MzNiNTg1ZDYzNWE1NDIyOTg3MGU4MDViMiIsInNlbGVjdGVkIjoiZTVkYWVlNmVhNWQ4OTkzZjMzZTJjM2QwMjgzMDg4MjdkOGM3ZTM2MzNiNTg1ZDYzNWE1NDIyOTg3MGU4MDViMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc29sdmVEZWZhdWx0Q29tcG9uZW50VHlwZVwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc29sdmVEZWZhdWx0Q29tcG9uZW50VHlwZVwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiY2E0NGQ1ZTc2OGFkMTkyZTU4Y2VlNzk1ZjJmMDEzNzY1YWNlNWJkZWEyMjRmNmUxYmRjZTkzYWM3NWI5NTEyZiIsInNlbGVjdGVkIjoiY2E0NGQ1ZTc2OGFkMTkyZTU4Y2VlNzk1ZjJmMDEzNzY1YWNlNWJkZWEyMjRmNmUxYmRjZTkzYWM3NWI5NTEyZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc29sdmVEZWZhdWx0Q29tcG9uZW50VHlwZVwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXNvbHZlRGVmYXVsdENvbXBvbmVudFR5cGVcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzb2x2ZURlZmF1bHRDb21wb25lbnRUeXBlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXNvbHZlRGVmYXVsdENvbXBvbmVudFR5cGVcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXNvbHZlRGVmYXVsdENvbXBvbmVudFR5cGVcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4Iiwic2VsZWN0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RG9jUHJvcGVydHlPcHRpb25zXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiODY2MzI5NDQ0ZjdjYmFiZjVkN2FhMjQ2NDgwYTg3NTA2MjYzMDgxN2ExNGJkMmZhMzY3NWFkMmNjOTQzZGZkZCIsInNlbGVjdGVkIjoiODY2MzI5NDQ0ZjdjYmFiZjVkN2FhMjQ2NDgwYTg3NTA2MjYzMDgxN2ExNGJkMmZhMzY3NWFkMmNjOTQzZGZkZCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERvY1Byb3BlcnR5T3B0aW9uc1wiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlNjBkNzhkMTBhODk0YmY4OTA1NmMyNzI2Zjk3NzkwZjdlNGQ1ZTRjN2UzMWMzNzU1Zjc0MjdiMTVmYmIzOGRjIiwic2VsZWN0ZWQiOiJlNjBkNzhkMTBhODk0YmY4OTA1NmMyNzI2Zjk3NzkwZjdlNGQ1ZTRjN2UzMWMzNzU1Zjc0MjdiMTVmYmIzOGRjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RG9jUHJvcGVydHlPcHRpb25zXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RG9jUHJvcGVydHlPcHRpb25zXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREb2NQcm9wZXJ0eU9wdGlvbnNcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREb2NQcm9wZXJ0eU9wdGlvbnNcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNWQzNjQ0MTEyMzkxNjg0Y2UxZTM0OWVkNmJmNGY1Y2NiZGM4NDNhYmZhYTE0ZjliZWExNTA4NzBmODkzNGFhNyIsInNlbGVjdGVkIjoiNWQzNjQ0MTEyMzkxNjg0Y2UxZTM0OWVkNmJmNGY1Y2NiZGM4NDNhYmZhYTE0ZjliZWExNTA4NzBmODkzNGFhNyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERvY1Byb3BlcnR5T3B0aW9uc1wiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERvY1Byb3BlcnR5T3B0aW9uc1wiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiJhMmFmZjhmMzc1Zjc3NjhlYjk4YmUxMTk5MTNhMGY2MmYxOTc2NDQ3OTk5NmFmNGYxNjQ1NjcxODI3MzI0NGQ2Iiwic2VsZWN0ZWQiOiJhMmFmZjhmMzc1Zjc3NjhlYjk4YmUxMTk5MTNhMGY2MmYxOTc2NDQ3OTk5NmFmNGYxNjQ1NjcxODI3MzI0NGQ2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RG9jUHJvcGVydHlPcHRpb25zXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RG9jUHJvcGVydHlPcHRpb25zXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6IjQzMDM4N2JhOGJmYjVhOTVkNjBlNThkOTExZTVjYzBlMTIyNDg2ZTA4MDAxYmYyZTQ5YTFjMmU4NzllMjYxMmYiLCJzZWxlY3RlZCI6IjQzMDM4N2JhOGJmYjVhOTVkNjBlNThkOTExZTVjYzBlMTIyNDg2ZTA4MDAxYmYyZTQ5YTFjMmU4NzllMjYxMmYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREb2NQcm9wZXJ0eU9wdGlvbnNcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREb2NQcm9wZXJ0eU9wdGlvbnNcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiYTgzMDc1ZWNhOGY3ZTAyNTViYTU0NzU2MGVlNmZkZWZkNjFjNzMwODJkMjgxZDVkNmMyNmNkMDY5MjkxM2MzYSIsInNlbGVjdGVkIjoiYTgzMDc1ZWNhOGY3ZTAyNTViYTU0NzU2MGVlNmZkZWZkNjFjNzMwODJkMjgxZDVkNmMyNmNkMDY5MjkxM2MzYSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERvY1Byb3BlcnR5T3B0aW9uc1wiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERvY1Byb3BlcnR5T3B0aW9uc1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiOTEzZmJiYmRkZGEyNzMyZWMxZTgxMWVmNTVlNTZiYWVhODg3YzFmZGUwZDkzY2ZkMjc2MDdlZGI4YTE0MWUwNCIsInNlbGVjdGVkIjoiOTEzZmJiYmRkZGEyNzMyZWMxZTgxMWVmNTVlNTZiYWVhODg3YzFmZGUwZDkzY2ZkMjc2MDdlZGI4YTE0MWUwNCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERvY1Byb3BlcnR5T3B0aW9uc1wiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREb2NQcm9wZXJ0eU9wdGlvbnNcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RG9jUHJvcGVydHlPcHRpb25zXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREb2NQcm9wZXJ0eU9wdGlvbnNcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREb2NQcm9wZXJ0eU9wdGlvbnNcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4Iiwic2VsZWN0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNVbnR5cGVkRG9jUHJvcGVydHlWYWx1ZVwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6ImE5OTEwN2Q3ZWUwYTIxMmFhMGU0NWRlNTRkNWE1MTBlOTBmYWViOTcwNmUwMGI1OGYzMGNkMzUwNjE5N2Y3YjciLCJzZWxlY3RlZCI6ImE5OTEwN2Q3ZWUwYTIxMmFhMGU0NWRlNTRkNWE1MTBlOTBmYWViOTcwNmUwMGI1OGYzMGNkMzUwNjE5N2Y3YjciLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc1VudHlwZWREb2NQcm9wZXJ0eVZhbHVlXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjE3MTEyYjBkMmNmNWQ1MTk4ZTc2M2RkNzcxMjFhMjUwYTI2NzBhNWM4OGFkOTRmZmM1NTAxM2RjNDViZjkwZjEiLCJzZWxlY3RlZCI6IjE3MTEyYjBkMmNmNWQ1MTk4ZTc2M2RkNzcxMjFhMjUwYTI2NzBhNWM4OGFkOTRmZmM1NTAxM2RjNDViZjkwZjEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc1VudHlwZWREb2NQcm9wZXJ0eVZhbHVlXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNVbnR5cGVkRG9jUHJvcGVydHlWYWx1ZVwiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNVbnR5cGVkRG9jUHJvcGVydHlWYWx1ZVwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzVW50eXBlZERvY1Byb3BlcnR5VmFsdWVcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiMzQzYmE4Y2NiN2VlNjU0MDdmZmMwNzlmMGY5ODdjZmE0YmE2NmJiOWVmYTFjOWZmZDczMDFjYjZmZjkyNjVjNiIsInNlbGVjdGVkIjoiMzQzYmE4Y2NiN2VlNjU0MDdmZmMwNzlmMGY5ODdjZmE0YmE2NmJiOWVmYTFjOWZmZDczMDFjYjZmZjkyNjVjNiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzVW50eXBlZERvY1Byb3BlcnR5VmFsdWVcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc1VudHlwZWREb2NQcm9wZXJ0eVZhbHVlXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjgxYWIxZWExNzNjMGZiM2ZhODYxYjViYTIxN2M3OTZjMjI3MzM0MzYwMGJkNGFhY2EyYjg4MjUzM2RiN2EzNjgiLCJzZWxlY3RlZCI6IjgxYWIxZWExNzNjMGZiM2ZhODYxYjViYTIxN2M3OTZjMjI3MzM0MzYwMGJkNGFhY2EyYjg4MjUzM2RiN2EzNjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc1VudHlwZWREb2NQcm9wZXJ0eVZhbHVlXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNVbnR5cGVkRG9jUHJvcGVydHlWYWx1ZVwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiIxYThjNTU3MDM2OWQ3MDNlODQ5OWMwYmY1MmIyODE0NjBhNzgyZjJkYTkyMmI0OGQxMzM3YWU3MzhjOTAzMjI3Iiwic2VsZWN0ZWQiOiIxYThjNTU3MDM2OWQ3MDNlODQ5OWMwYmY1MmIyODE0NjBhNzgyZjJkYTkyMmI0OGQxMzM3YWU3MzhjOTAzMjI3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNVbnR5cGVkRG9jUHJvcGVydHlWYWx1ZVwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzVW50eXBlZERvY1Byb3BlcnR5VmFsdWVcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiZDAyNDNkZGIwMDZiZDM0ZjMwM2M2NGJmMGMzZDJkYzgyNzFmNzVkOWJmMjBkY2MxZmUwMWRhMjcxMjEwMDUzMSIsInNlbGVjdGVkIjoiZDAyNDNkZGIwMDZiZDM0ZjMwM2M2NGJmMGMzZDJkYzgyNzFmNzVkOWJmMjBkY2MxZmUwMWRhMjcxMjEwMDUzMSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzVW50eXBlZERvY1Byb3BlcnR5VmFsdWVcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc1VudHlwZWREb2NQcm9wZXJ0eVZhbHVlXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIzYzdkNjg0NTkzYzlhNzc1OTgxMzdkMGJlOWNkNDI4NjM1YmVkNGNmMjkzNjk2Nzc0ZWJlZmUwZTVhNTQ2MmM0Iiwic2VsZWN0ZWQiOiIzYzdkNjg0NTkzYzlhNzc1OTgxMzdkMGJlOWNkNDI4NjM1YmVkNGNmMjkzNjk2Nzc0ZWJlZmUwZTVhNTQ2MmM0IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNVbnR5cGVkRG9jUHJvcGVydHlWYWx1ZVwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc1VudHlwZWREb2NQcm9wZXJ0eVZhbHVlXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzVW50eXBlZERvY1Byb3BlcnR5VmFsdWVcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzVW50eXBlZERvY1Byb3BlcnR5VmFsdWVcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc1VudHlwZWREb2NQcm9wZXJ0eVZhbHVlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsInNlbGVjdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNvcHlSZW5hbWVkUm9vdERlZmF1bHRzXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiYWU2MDAyOGMyZDhjYjMxNTMzNmQ5YTEyMTJiYzVmODMwNjEzYTQ5MzAzZDgxOTQ1NzllYzIxYjRmYmViYjVjZiIsInNlbGVjdGVkIjoiYWU2MDAyOGMyZDhjYjMxNTMzNmQ5YTEyMTJiYzVmODMwNjEzYTQ5MzAzZDgxOTQ1NzllYzIxYjRmYmViYjVjZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNvcHlSZW5hbWVkUm9vdERlZmF1bHRzXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjZmMTk2ZDI3M2YwZjcwMDdjMjY4YThlODQxNmYxYjJmNTA3MTZhM2MwMTZmODA1Mzg2YzYyNTE5MjlhMDJhMmIiLCJzZWxlY3RlZCI6IjZmMTk2ZDI3M2YwZjcwMDdjMjY4YThlODQxNmYxYjJmNTA3MTZhM2MwMTZmODA1Mzg2YzYyNTE5MjlhMDJhMmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjb3B5UmVuYW1lZFJvb3REZWZhdWx0c1wiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNvcHlSZW5hbWVkUm9vdERlZmF1bHRzXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjb3B5UmVuYW1lZFJvb3REZWZhdWx0c1wiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNvcHlSZW5hbWVkUm9vdERlZmF1bHRzXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6ImMxODg2Njk4YjI3MTE4ZWExOTY0YzVlNDAwNmFlZDBkYjYzMDZjYWM4MmNhZTY4ZjU4Nzg5NzM3MGRkN2U1NzMiLCJzZWxlY3RlZCI6ImMxODg2Njk4YjI3MTE4ZWExOTY0YzVlNDAwNmFlZDBkYjYzMDZjYWM4MmNhZTY4ZjU4Nzg5NzM3MGRkN2U1NzMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjb3B5UmVuYW1lZFJvb3REZWZhdWx0c1wiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNvcHlSZW5hbWVkUm9vdERlZmF1bHRzXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6ImEwZDBhM2QxN2ZmZWMwYzZkZDNmNWM1MmNlZmFjOTEwNmUyMjg5NzljOTNjMzEwOTMwM2QwZDNkYjlhMjU2YjQiLCJzZWxlY3RlZCI6ImEwZDBhM2QxN2ZmZWMwYzZkZDNmNWM1MmNlZmFjOTEwNmUyMjg5NzljOTNjMzEwOTMwM2QwZDNkYjlhMjU2YjQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjb3B5UmVuYW1lZFJvb3REZWZhdWx0c1wiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNvcHlSZW5hbWVkUm9vdERlZmF1bHRzXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6IjA5MTk2MTdmN2Q0MWUwNDdmMjM2YTE5ODMzOTI4NzNmYTViZWQ1YTJiMmRhYzBkNWI3YTVjNTJmMzlhNTNhYWMiLCJzZWxlY3RlZCI6IjA5MTk2MTdmN2Q0MWUwNDdmMjM2YTE5ODMzOTI4NzNmYTViZWQ1YTJiMmRhYzBkNWI3YTVjNTJmMzlhNTNhYWMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjb3B5UmVuYW1lZFJvb3REZWZhdWx0c1wiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNvcHlSZW5hbWVkUm9vdERlZmF1bHRzXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6Ijk2YTZiYTRhNDljM2NlNzA2NTAwN2E3OWFlNjRhN2YzZmNiYTM4Y2FhNTM5MDM5ZTc5MGVmZmEwMzAxOTNkMWIiLCJzZWxlY3RlZCI6Ijk2YTZiYTRhNDljM2NlNzA2NTAwN2E3OWFlNjRhN2YzZmNiYTM4Y2FhNTM5MDM5ZTc5MGVmZmEwMzAxOTNkMWIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjb3B5UmVuYW1lZFJvb3REZWZhdWx0c1wiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNvcHlSZW5hbWVkUm9vdERlZmF1bHRzXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJmOTgxNTY2ZjZiYTg0ZjA3NTRlYWQwMGJmYmY3YTU5YTgwZTBkZGM0NzcxYjIzMTVlOTY3ZDYxOTMyNjVlZTJhIiwic2VsZWN0ZWQiOiJmOTgxNTY2ZjZiYTg0ZjA3NTRlYWQwMGJmYmY3YTU5YTgwZTBkZGM0NzcxYjIzMTVlOTY3ZDYxOTMyNjVlZTJhIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY29weVJlbmFtZWRSb290RGVmYXVsdHNcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY29weVJlbmFtZWRSb290RGVmYXVsdHNcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwODEwMWRjYzIwMGEwM2M4ZDQ0YTdkZjViNzk5ZGMxYzBmMDkzYjAyNTdmOWUwNGIyZGVjNGVkZDVkNTU1MGI3Iiwic2VsZWN0ZWQiOiIwODEwMWRjYzIwMGEwM2M4ZDQ0YTdkZjViNzk5ZGMxYzBmMDkzYjAyNTdmOWUwNGIyZGVjNGVkZDVkNTU1MGI3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY29weVJlbmFtZWRSb290RGVmYXVsdHNcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNvcHlSZW5hbWVkUm9vdERlZmF1bHRzXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY29weVJlbmFtZWRSb290RGVmYXVsdHNcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4Iiwic2VsZWN0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNEb2NQcm9wZXJ0eVZhbHVlXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiZmE4ZTQ0OTZhZWI4OGU4NDZmYjM4YjA4ZDgxMDMxMWZmZjUxMTNmNGJkYzkxZDVmZjJhM2FiM2FjMDUwZjhjZiIsInNlbGVjdGVkIjoiZmE4ZTQ0OTZhZWI4OGU4NDZmYjM4YjA4ZDgxMDMxMWZmZjUxMTNmNGJkYzkxZDVmZjJhM2FiM2FjMDUwZjhjZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzRG9jUHJvcGVydHlWYWx1ZVwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiI0ZjZiYTA3NDA5MzYzMTMzZGUxZmM1NTg2NzAyYmMzZjg2ZjQwMTVhMzVmNWUzNjRiZTBiODFkYTNiOTUxN2E0Iiwic2VsZWN0ZWQiOiI0ZjZiYTA3NDA5MzYzMTMzZGUxZmM1NTg2NzAyYmMzZjg2ZjQwMTVhMzVmNWUzNjRiZTBiODFkYTNiOTUxN2E0IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNEb2NQcm9wZXJ0eVZhbHVlXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNEb2NQcm9wZXJ0eVZhbHVlXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc0RvY1Byb3BlcnR5VmFsdWVcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc0RvY1Byb3BlcnR5VmFsdWVcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiYzQyODA1ZWZjN2FlY2E4ZDFlNzQwM2Y4ZmM5YWQ0ZTFjNTg5MTQ5N2IxMmVkZDVhZTNmMjI2NGYwN2M2NTczOSIsInNlbGVjdGVkIjoiYzQyODA1ZWZjN2FlY2E4ZDFlNzQwM2Y4ZmM5YWQ0ZTFjNTg5MTQ5N2IxMmVkZDVhZTNmMjI2NGYwN2M2NTczOSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzRG9jUHJvcGVydHlWYWx1ZVwiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzRG9jUHJvcGVydHlWYWx1ZVwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiI4MWFiMWVhMTczYzBmYjNmYTg2MWI1YmEyMTdjNzk2YzIyNzMzNDM2MDBiZDRhYWNhMmI4ODI1MzNkYjdhMzY4Iiwic2VsZWN0ZWQiOiI4MWFiMWVhMTczYzBmYjNmYTg2MWI1YmEyMTdjNzk2YzIyNzMzNDM2MDBiZDRhYWNhMmI4ODI1MzNkYjdhMzY4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNEb2NQcm9wZXJ0eVZhbHVlXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNEb2NQcm9wZXJ0eVZhbHVlXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6IjE5ZmE4MWY1YjM5YWEyZmY4N2ZiZThkMzc5MjE2NTY5MjIwZDFiMDk4M2RhOGFlMTgzM2E3YzFlNjEyNzU1ODMiLCJzZWxlY3RlZCI6IjE5ZmE4MWY1YjM5YWEyZmY4N2ZiZThkMzc5MjE2NTY5MjIwZDFiMDk4M2RhOGFlMTgzM2E3YzFlNjEyNzU1ODMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc0RvY1Byb3BlcnR5VmFsdWVcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc0RvY1Byb3BlcnR5VmFsdWVcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMmNjN2IwNjg0YTRkMTAzN2EzMzVhNzhhNTI0M2UyZjI4NDI3MDBiZWExYTVhYWNkNzM3MzBiZDU2MjZlN2ViYyIsInNlbGVjdGVkIjoiMmNjN2IwNjg0YTRkMTAzN2EzMzVhNzhhNTI0M2UyZjI4NDI3MDBiZWExYTVhYWNkNzM3MzBiZDU2MjZlN2ViYyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzRG9jUHJvcGVydHlWYWx1ZVwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzRG9jUHJvcGVydHlWYWx1ZVwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiY2ZjZDMyMTVmNzhkYTVkZGM3NTgxNTk3NGFiOTUwY2YwMDNlMzlhZjZmZjFlMTQ1Mzk1MDgyYmM5YTM1ZTA0MSIsInNlbGVjdGVkIjoiY2ZjZDMyMTVmNzhkYTVkZGM3NTgxNTk3NGFiOTUwY2YwMDNlMzlhZjZmZjFlMTQ1Mzk1MDgyYmM5YTM1ZTA0MSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzRG9jUHJvcGVydHlWYWx1ZVwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc0RvY1Byb3BlcnR5VmFsdWVcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNEb2NQcm9wZXJ0eVZhbHVlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc0RvY1Byb3BlcnR5VmFsdWVcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc0RvY1Byb3BlcnR5VmFsdWVcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4Iiwic2VsZWN0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4IiwiY29uZmlybWVkIjp0cnVlfSwiW1widmFsaWRhdGVEb2NQcm9wZXJ0eURlZmluaXRpb25cIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiJkNWFhMmNmNWYzMzQ4ODM5Y2IxZGVhMDNjYzYwYTc1OWIyOGMyOGM0OWNhNjhjN2E1YWQ2MTE3YWVlYmQ4Y2NhIiwic2VsZWN0ZWQiOiJkNWFhMmNmNWYzMzQ4ODM5Y2IxZGVhMDNjYzYwYTc1OWIyOGMyOGM0OWNhNjhjN2E1YWQ2MTE3YWVlYmQ4Y2NhIiwiY29uZmlybWVkIjp0cnVlfSwiW1widmFsaWRhdGVEb2NQcm9wZXJ0eURlZmluaXRpb25cIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiMWExYzU0M2U4NDAwNzIyOWQyZjk4NmU4ZjRlNjllMzVlYmEyMjM1ZDZhMThmYzliYzkzMTVlODJhMTdkMjUzNiIsInNlbGVjdGVkIjoiMWExYzU0M2U4NDAwNzIyOWQyZjk4NmU4ZjRlNjllMzVlYmEyMjM1ZDZhMThmYzliYzkzMTVlODJhMTdkMjUzNiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInZhbGlkYXRlRG9jUHJvcGVydHlEZWZpbml0aW9uXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1widmFsaWRhdGVEb2NQcm9wZXJ0eURlZmluaXRpb25cIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInZhbGlkYXRlRG9jUHJvcGVydHlEZWZpbml0aW9uXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1widmFsaWRhdGVEb2NQcm9wZXJ0eURlZmluaXRpb25cIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNDI5OGJkZmI4MDc1MzY0MzAzZjUwNDYzYTQ2NzYwMmRjMTM5MzhkMzlkNjAyYWY2NmQxYzc5YTdiYWY0ZDA3NCIsInNlbGVjdGVkIjoiNDI5OGJkZmI4MDc1MzY0MzAzZjUwNDYzYTQ2NzYwMmRjMTM5MzhkMzlkNjAyYWY2NmQxYzc5YTdiYWY0ZDA3NCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInZhbGlkYXRlRG9jUHJvcGVydHlEZWZpbml0aW9uXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1widmFsaWRhdGVEb2NQcm9wZXJ0eURlZmluaXRpb25cIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiYTA2ZTFhNmViMDc5ZWVjYjA4MjVhYTIxMjFjZTE5ZGFjNDRjYWFjOTE5MmFkM2I0MWE1ZWI3ZGMyZWMyYjE0ZSIsInNlbGVjdGVkIjoiYTA2ZTFhNmViMDc5ZWVjYjA4MjVhYTIxMjFjZTE5ZGFjNDRjYWFjOTE5MmFkM2I0MWE1ZWI3ZGMyZWMyYjE0ZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInZhbGlkYXRlRG9jUHJvcGVydHlEZWZpbml0aW9uXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1widmFsaWRhdGVEb2NQcm9wZXJ0eURlZmluaXRpb25cIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiMGE5ZjU2NzQ4MTk1NWE4ZTBhNmMxOGM0NjIxYTk4M2U0NzE4ZWRhOGU0MzAxMWNmMGNiYWIyMTQ0MDFmZWUzYiIsInNlbGVjdGVkIjoiMGE5ZjU2NzQ4MTk1NWE4ZTBhNmMxOGM0NjIxYTk4M2U0NzE4ZWRhOGU0MzAxMWNmMGNiYWIyMTQ0MDFmZWUzYiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInZhbGlkYXRlRG9jUHJvcGVydHlEZWZpbml0aW9uXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1widmFsaWRhdGVEb2NQcm9wZXJ0eURlZmluaXRpb25cIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiNGE3MzA2NDU5YTlhNjBhODA2ODc1NDJlMWZiYTljYjdiOGY2NjYwZGRiYTlmZjU1NWRkZWRjZjRlOTI0NGIzZCIsInNlbGVjdGVkIjoiNGE3MzA2NDU5YTlhNjBhODA2ODc1NDJlMWZiYTljYjdiOGY2NjYwZGRiYTlmZjU1NWRkZWRjZjRlOTI0NGIzZCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInZhbGlkYXRlRG9jUHJvcGVydHlEZWZpbml0aW9uXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1widmFsaWRhdGVEb2NQcm9wZXJ0eURlZmluaXRpb25cIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjQ4MmUxYTFhNzQ0ZDUxYTBiMzcyNDhjM2RkMzczNDBkYTFiYWY2M2FlODMyNGQyOGMwYjEzNTE4MjIwZGY1YmIiLCJzZWxlY3RlZCI6IjQ4MmUxYTFhNzQ0ZDUxYTBiMzcyNDhjM2RkMzczNDBkYTFiYWY2M2FlODMyNGQyOGMwYjEzNTE4MjIwZGY1YmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ2YWxpZGF0ZURvY1Byb3BlcnR5RGVmaW5pdGlvblwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ2YWxpZGF0ZURvY1Byb3BlcnR5RGVmaW5pdGlvblwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ2YWxpZGF0ZURvY1Byb3BlcnR5RGVmaW5pdGlvblwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1widmFsaWRhdGVEb2NQcm9wZXJ0eURlZmluaXRpb25cIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ2YWxpZGF0ZURvY1Byb3BlcnR5RGVmaW5pdGlvblwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJzZWxlY3RlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ2YWxpZGF0ZURvY1Byb3BlcnRpZXNcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiIyNjViNTQ4OTMyNjk5ZjFlMDZlYTgzNjhhMjZlZTVkNWQyMGQ3OWVjYzM2MTgyYzZmNzk5ZDIxYjkwZWE0MmYxIiwic2VsZWN0ZWQiOiIyNjViNTQ4OTMyNjk5ZjFlMDZlYTgzNjhhMjZlZTVkNWQyMGQ3OWVjYzM2MTgyYzZmNzk5ZDIxYjkwZWE0MmYxIiwiY29uZmlybWVkIjp0cnVlfSwiW1widmFsaWRhdGVEb2NQcm9wZXJ0aWVzXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImVjYzMzMjE1ZjZlNWE3OTgzYjA4M2IyMmNmMTFkZDIyMzA4MjcwOTcyODU1YjM3MTQyNTBhOWVlMjZhZDBmZmMiLCJzZWxlY3RlZCI6ImVjYzMzMjE1ZjZlNWE3OTgzYjA4M2IyMmNmMTFkZDIyMzA4MjcwOTcyODU1YjM3MTQyNTBhOWVlMjZhZDBmZmMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ2YWxpZGF0ZURvY1Byb3BlcnRpZXNcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ2YWxpZGF0ZURvY1Byb3BlcnRpZXNcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInZhbGlkYXRlRG9jUHJvcGVydGllc1wiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInZhbGlkYXRlRG9jUHJvcGVydGllc1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiJhNjA3NDQwMDE2ZDY3NzFmMGI3ZTA3YThhYjY0NGI4M2NiNWM4NzgxNmZkYjAyMzc2MzcwNTgxZDgxNzE0NDU4Iiwic2VsZWN0ZWQiOiJhNjA3NDQwMDE2ZDY3NzFmMGI3ZTA3YThhYjY0NGI4M2NiNWM4NzgxNmZkYjAyMzc2MzcwNTgxZDgxNzE0NDU4IiwiY29uZmlybWVkIjp0cnVlfSwiW1widmFsaWRhdGVEb2NQcm9wZXJ0aWVzXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1widmFsaWRhdGVEb2NQcm9wZXJ0aWVzXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6ImEwNmUxYTZlYjA3OWVlY2IwODI1YWEyMTIxY2UxOWRhYzQ0Y2FhYzkxOTJhZDNiNDFhNWViN2RjMmVjMmIxNGUiLCJzZWxlY3RlZCI6ImEwNmUxYTZlYjA3OWVlY2IwODI1YWEyMTIxY2UxOWRhYzQ0Y2FhYzkxOTJhZDNiNDFhNWViN2RjMmVjMmIxNGUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ2YWxpZGF0ZURvY1Byb3BlcnRpZXNcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ2YWxpZGF0ZURvY1Byb3BlcnRpZXNcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiMGE5ZjU2NzQ4MTk1NWE4ZTBhNmMxOGM0NjIxYTk4M2U0NzE4ZWRhOGU0MzAxMWNmMGNiYWIyMTQ0MDFmZWUzYiIsInNlbGVjdGVkIjoiMGE5ZjU2NzQ4MTk1NWE4ZTBhNmMxOGM0NjIxYTk4M2U0NzE4ZWRhOGU0MzAxMWNmMGNiYWIyMTQ0MDFmZWUzYiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInZhbGlkYXRlRG9jUHJvcGVydGllc1wiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInZhbGlkYXRlRG9jUHJvcGVydGllc1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJiZmRmZDU5NzRiNGE0MmIyNzIwZDkxNzM3ZGQ3N2I4MmQzM2ZmZGMwOTc4MjYxYTUxZTJkNWEzOTg4MDljY2NjIiwic2VsZWN0ZWQiOiJiZmRmZDU5NzRiNGE0MmIyNzIwZDkxNzM3ZGQ3N2I4MmQzM2ZmZGMwOTc4MjYxYTUxZTJkNWEzOTg4MDljY2NjIiwiY29uZmlybWVkIjp0cnVlfSwiW1widmFsaWRhdGVEb2NQcm9wZXJ0aWVzXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1widmFsaWRhdGVEb2NQcm9wZXJ0aWVzXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIxY2NiNTBlZWFmZDM1MGM3MDAwNzMwYmFhMzc5N2RkZmZhZjQxNzE0MGNkNWQ2NzlhOGM0MTcwMzRjNDg2NzNjIiwic2VsZWN0ZWQiOiIxY2NiNTBlZWFmZDM1MGM3MDAwNzMwYmFhMzc5N2RkZmZhZjQxNzE0MGNkNWQ2NzlhOGM0MTcwMzRjNDg2NzNjIiwiY29uZmlybWVkIjp0cnVlfSwiW1widmFsaWRhdGVEb2NQcm9wZXJ0aWVzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInZhbGlkYXRlRG9jUHJvcGVydGllc1wiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ2YWxpZGF0ZURvY1Byb3BlcnRpZXNcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInZhbGlkYXRlRG9jUHJvcGVydGllc1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInZhbGlkYXRlRG9jUHJvcGVydGllc1wiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjY2NzVmMDlkNDgwYjA4ZGQ3MmZmOTJjZWU3ZTBkMmZmYjMxOGEzODcyZjc2OWY0NTU5ZjUwOTU3MzJmMjQwYjkiLCJzZWxlY3RlZCI6IjY2NzVmMDlkNDgwYjA4ZGQ3MmZmOTJjZWU3ZTBkMmZmYjMxOGEzODcyZjc2OWY0NTU5ZjUwOTU3MzJmMjQwYjkiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc1Jlc2VydmVkRG9jUHJvcE5hbWVcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiJjY2JjYTkzM2FiMDFiMzIwNDZkZDgzMjgxZTIxMmI1MDBjOGU4MzM0YzUwNjNhYzgwZDBkYzI2ZmYyODNmNTg0Iiwic2VsZWN0ZWQiOiJjY2JjYTkzM2FiMDFiMzIwNDZkZDgzMjgxZTIxMmI1MDBjOGU4MzM0YzUwNjNhYzgwZDBkYzI2ZmYyODNmNTg0IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNSZXNlcnZlZERvY1Byb3BOYW1lXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImYwMzcwNjcxN2Q0YTI5YzQ1OGEwMWQ0ZTA5ZDRlYWJiODE3ZjdjMzdkZjhkZTEzYmU5NmU4N2Q1YTVhYWRmMDIiLCJzZWxlY3RlZCI6ImYwMzcwNjcxN2Q0YTI5YzQ1OGEwMWQ0ZTA5ZDRlYWJiODE3ZjdjMzdkZjhkZTEzYmU5NmU4N2Q1YTVhYWRmMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc1Jlc2VydmVkRG9jUHJvcE5hbWVcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc1Jlc2VydmVkRG9jUHJvcE5hbWVcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzUmVzZXJ2ZWREb2NQcm9wTmFtZVwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzUmVzZXJ2ZWREb2NQcm9wTmFtZVwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiJiNWYzYzI3OTYwOTJlNmZjYTNlMjdkZjk4YTgwYzRiZjY2ODRlNjM3ZDQzNTY2MTM4ODkxYzNmNTYwY2E1ZTMyIiwic2VsZWN0ZWQiOiJiNWYzYzI3OTYwOTJlNmZjYTNlMjdkZjk4YTgwYzRiZjY2ODRlNjM3ZDQzNTY2MTM4ODkxYzNmNTYwY2E1ZTMyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNSZXNlcnZlZERvY1Byb3BOYW1lXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNSZXNlcnZlZERvY1Byb3BOYW1lXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjgxYWIxZWExNzNjMGZiM2ZhODYxYjViYTIxN2M3OTZjMjI3MzM0MzYwMGJkNGFhY2EyYjg4MjUzM2RiN2EzNjgiLCJzZWxlY3RlZCI6IjgxYWIxZWExNzNjMGZiM2ZhODYxYjViYTIxN2M3OTZjMjI3MzM0MzYwMGJkNGFhY2EyYjg4MjUzM2RiN2EzNjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc1Jlc2VydmVkRG9jUHJvcE5hbWVcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc1Jlc2VydmVkRG9jUHJvcE5hbWVcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiZjYyOTQ3YjRkNjY5N2I0OTA0NGRlZWJhY2Y4ZGJmNzRkMmVhNzk4NWE1MDkzYzdhZTdlZjk1Y2Q1MDFlZGVkNSIsInNlbGVjdGVkIjoiZjYyOTQ3YjRkNjY5N2I0OTA0NGRlZWJhY2Y4ZGJmNzRkMmVhNzk4NWE1MDkzYzdhZTdlZjk1Y2Q1MDFlZGVkNSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzUmVzZXJ2ZWREb2NQcm9wTmFtZVwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzUmVzZXJ2ZWREb2NQcm9wTmFtZVwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJkNWVlYmZkYzc1MjVkMWFiNzQ0ZmJlZjA5YzIyZjA0M2M5MjMxMzgwYTVjYjk5NWY3ZmU5NTMzYzM5MGNkNmJkIiwic2VsZWN0ZWQiOiJkNWVlYmZkYzc1MjVkMWFiNzQ0ZmJlZjA5YzIyZjA0M2M5MjMxMzgwYTVjYjk5NWY3ZmU5NTMzYzM5MGNkNmJkIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNSZXNlcnZlZERvY1Byb3BOYW1lXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNSZXNlcnZlZERvY1Byb3BOYW1lXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiI0ODEyNDg0ZWM3ODg3MmQ5MTY4MTBhOGJmZTk3MjJhZGQyZTMxNWU2NzZjNWEyNWRmMzM4N2ZjNzJjZjk2NTEwIiwic2VsZWN0ZWQiOiI0ODEyNDg0ZWM3ODg3MmQ5MTY4MTBhOGJmZTk3MjJhZGQyZTMxNWU2NzZjNWEyNWRmMzM4N2ZjNzJjZjk2NTEwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNSZXNlcnZlZERvY1Byb3BOYW1lXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzUmVzZXJ2ZWREb2NQcm9wTmFtZVwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc1Jlc2VydmVkRG9jUHJvcE5hbWVcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzUmVzZXJ2ZWREb2NQcm9wTmFtZVwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzUmVzZXJ2ZWREb2NQcm9wTmFtZVwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJzZWxlY3RlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREb2NQcm9wT3B0aW9uc1wiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjRjMDFkOWI4NjkxZDk1NGFmM2NjZTAyNjhiOGMzOWNkNzFlZTY4MmFmZTVkNWQyZGQ2MWIyYjRkMDNjZWUyNjkiLCJzZWxlY3RlZCI6IjRjMDFkOWI4NjkxZDk1NGFmM2NjZTAyNjhiOGMzOWNkNzFlZTY4MmFmZTVkNWQyZGQ2MWIyYjRkMDNjZWUyNjkiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREb2NQcm9wT3B0aW9uc1wiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlNjBkNzhkMTBhODk0YmY4OTA1NmMyNzI2Zjk3NzkwZjdlNGQ1ZTRjN2UzMWMzNzU1Zjc0MjdiMTVmYmIzOGRjIiwic2VsZWN0ZWQiOiJlNjBkNzhkMTBhODk0YmY4OTA1NmMyNzI2Zjk3NzkwZjdlNGQ1ZTRjN2UzMWMzNzU1Zjc0MjdiMTVmYmIzOGRjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RG9jUHJvcE9wdGlvbnNcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREb2NQcm9wT3B0aW9uc1wiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RG9jUHJvcE9wdGlvbnNcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREb2NQcm9wT3B0aW9uc1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI5YWRlM2UyYTQyNWRjMWU4M2Y1MGRiNGM4YzhmOGU2MGM1N2E0YjM5NzliYWRhZjlmYmIzNmZkNGRlZDIzNmZlIiwic2VsZWN0ZWQiOiI5YWRlM2UyYTQyNWRjMWU4M2Y1MGRiNGM4YzhmOGU2MGM1N2E0YjM5NzliYWRhZjlmYmIzNmZkNGRlZDIzNmZlIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RG9jUHJvcE9wdGlvbnNcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREb2NQcm9wT3B0aW9uc1wiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIyYjI2ZTdlZDVlMzAzMGY3MmZjOTkzOTk5MjUyZDQxNWYxNWFhMzhmMTk3M2Q1YmQ5NWVjMDliZmI3YjRjM2FiIiwic2VsZWN0ZWQiOiIyYjI2ZTdlZDVlMzAzMGY3MmZjOTkzOTk5MjUyZDQxNWYxNWFhMzhmMTk3M2Q1YmQ5NWVjMDliZmI3YjRjM2FiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RG9jUHJvcE9wdGlvbnNcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREb2NQcm9wT3B0aW9uc1wiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI0MzAzODdiYThiZmI1YTk1ZDYwZTU4ZDkxMWU1Y2MwZTEyMjQ4NmUwODAwMWJmMmU0OWExYzJlODc5ZTI2MTJmIiwic2VsZWN0ZWQiOiI0MzAzODdiYThiZmI1YTk1ZDYwZTU4ZDkxMWU1Y2MwZTEyMjQ4NmUwODAwMWJmMmU0OWExYzJlODc5ZTI2MTJmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RG9jUHJvcE9wdGlvbnNcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREb2NQcm9wT3B0aW9uc1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJmMGNlNDViZWYzYTNiMWUyMTk0MmI2MWM0YzM1YzZiZmZlOGUxMmEyZDA3MTE0Y2EzNzA1OThjM2M5YTk2OGJkIiwic2VsZWN0ZWQiOiJmMGNlNDViZWYzYTNiMWUyMTk0MmI2MWM0YzM1YzZiZmZlOGUxMmEyZDA3MTE0Y2EzNzA1OThjM2M5YTk2OGJkIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RG9jUHJvcE9wdGlvbnNcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREb2NQcm9wT3B0aW9uc1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiOTEzZmJiYmRkZGEyNzMyZWMxZTgxMWVmNTVlNTZiYWVhODg3YzFmZGUwZDkzY2ZkMjc2MDdlZGI4YTE0MWUwNCIsInNlbGVjdGVkIjoiOTEzZmJiYmRkZGEyNzMyZWMxZTgxMWVmNTVlNTZiYWVhODg3YzFmZGUwZDkzY2ZkMjc2MDdlZGI4YTE0MWUwNCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERvY1Byb3BPcHRpb25zXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERvY1Byb3BPcHRpb25zXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERvY1Byb3BPcHRpb25zXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREb2NQcm9wT3B0aW9uc1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERvY1Byb3BPcHRpb25zXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsInNlbGVjdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzVW50eXBlZERvY1Byb3BWYWx1ZVwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjY2NDEyZjEyY2QyMTUxNTBlMzk3N2QxNTljZTE5ZDU2OWM0NjUyZmM3ZTJjM2RkNDhjMmVlMjE3MzU3Y2RmY2UiLCJzZWxlY3RlZCI6IjY2NDEyZjEyY2QyMTUxNTBlMzk3N2QxNTljZTE5ZDU2OWM0NjUyZmM3ZTJjM2RkNDhjMmVlMjE3MzU3Y2RmY2UiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc1VudHlwZWREb2NQcm9wVmFsdWVcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiMTcxMTJiMGQyY2Y1ZDUxOThlNzYzZGQ3NzEyMWEyNTBhMjY3MGE1Yzg4YWQ5NGZmYzU1MDEzZGM0NWJmOTBmMSIsInNlbGVjdGVkIjoiMTcxMTJiMGQyY2Y1ZDUxOThlNzYzZGQ3NzEyMWEyNTBhMjY3MGE1Yzg4YWQ5NGZmYzU1MDEzZGM0NWJmOTBmMSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzVW50eXBlZERvY1Byb3BWYWx1ZVwiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzVW50eXBlZERvY1Byb3BWYWx1ZVwiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNVbnR5cGVkRG9jUHJvcFZhbHVlXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNVbnR5cGVkRG9jUHJvcFZhbHVlXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6IjM0M2JhOGNjYjdlZTY1NDA3ZmZjMDc5ZjBmOTg3Y2ZhNGJhNjZiYjllZmExYzlmZmQ3MzAxY2I2ZmY5MjY1YzYiLCJzZWxlY3RlZCI6IjM0M2JhOGNjYjdlZTY1NDA3ZmZjMDc5ZjBmOTg3Y2ZhNGJhNjZiYjllZmExYzlmZmQ3MzAxY2I2ZmY5MjY1YzYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc1VudHlwZWREb2NQcm9wVmFsdWVcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc1VudHlwZWREb2NQcm9wVmFsdWVcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiODFhYjFlYTE3M2MwZmIzZmE4NjFiNWJhMjE3Yzc5NmMyMjczMzQzNjAwYmQ0YWFjYTJiODgyNTMzZGI3YTM2OCIsInNlbGVjdGVkIjoiODFhYjFlYTE3M2MwZmIzZmE4NjFiNWJhMjE3Yzc5NmMyMjczMzQzNjAwYmQ0YWFjYTJiODgyNTMzZGI3YTM2OCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzVW50eXBlZERvY1Byb3BWYWx1ZVwiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzVW50eXBlZERvY1Byb3BWYWx1ZVwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiIxYThjNTU3MDM2OWQ3MDNlODQ5OWMwYmY1MmIyODE0NjBhNzgyZjJkYTkyMmI0OGQxMzM3YWU3MzhjOTAzMjI3Iiwic2VsZWN0ZWQiOiIxYThjNTU3MDM2OWQ3MDNlODQ5OWMwYmY1MmIyODE0NjBhNzgyZjJkYTkyMmI0OGQxMzM3YWU3MzhjOTAzMjI3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNVbnR5cGVkRG9jUHJvcFZhbHVlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNVbnR5cGVkRG9jUHJvcFZhbHVlXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6ImE3MGQwZTEyYmQxOTkwZTlhNDNlNWM1NjI3OTQ0Yjc5MjBmMzJlNzJjODNjYjNjYzZjOGY0ZjYyMTgwYmNhYWEiLCJzZWxlY3RlZCI6ImE3MGQwZTEyYmQxOTkwZTlhNDNlNWM1NjI3OTQ0Yjc5MjBmMzJlNzJjODNjYjNjYzZjOGY0ZjYyMTgwYmNhYWEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc1VudHlwZWREb2NQcm9wVmFsdWVcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc1VudHlwZWREb2NQcm9wVmFsdWVcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjNjN2Q2ODQ1OTNjOWE3NzU5ODEzN2QwYmU5Y2Q0Mjg2MzViZWQ0Y2YyOTM2OTY3NzRlYmVmZTBlNWE1NDYyYzQiLCJzZWxlY3RlZCI6IjNjN2Q2ODQ1OTNjOWE3NzU5ODEzN2QwYmU5Y2Q0Mjg2MzViZWQ0Y2YyOTM2OTY3NzRlYmVmZTBlNWE1NDYyYzQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc1VudHlwZWREb2NQcm9wVmFsdWVcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNVbnR5cGVkRG9jUHJvcFZhbHVlXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzVW50eXBlZERvY1Byb3BWYWx1ZVwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNVbnR5cGVkRG9jUHJvcFZhbHVlXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNVbnR5cGVkRG9jUHJvcFZhbHVlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsInNlbGVjdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzRG9jUHJvcFZhbHVlXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiZDQ5ODRhOTc0YzA5OTE5NWM3NTNjZWI2ODA3N2M2M2Q2NmQwZTM2Y2ViNWE1OTA5MTBhZGNkYzU0OWIwODBiNyIsInNlbGVjdGVkIjoiZDQ5ODRhOTc0YzA5OTE5NWM3NTNjZWI2ODA3N2M2M2Q2NmQwZTM2Y2ViNWE1OTA5MTBhZGNkYzU0OWIwODBiNyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzRG9jUHJvcFZhbHVlXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjRmNmJhMDc0MDkzNjMxMzNkZTFmYzU1ODY3MDJiYzNmODZmNDAxNWEzNWY1ZTM2NGJlMGI4MWRhM2I5NTE3YTQiLCJzZWxlY3RlZCI6IjRmNmJhMDc0MDkzNjMxMzNkZTFmYzU1ODY3MDJiYzNmODZmNDAxNWEzNWY1ZTM2NGJlMGI4MWRhM2I5NTE3YTQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc0RvY1Byb3BWYWx1ZVwiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzRG9jUHJvcFZhbHVlXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc0RvY1Byb3BWYWx1ZVwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzRG9jUHJvcFZhbHVlXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6IjY0M2I3MDg2ZTI3MDA2N2UxZGFjMjhiMzYyODM0OTIzOTUxOGQzMTNmN2Q1YjlkMjhhNjM5Y2UzYmUxYTcyZGIiLCJzZWxlY3RlZCI6IjY0M2I3MDg2ZTI3MDA2N2UxZGFjMjhiMzYyODM0OTIzOTUxOGQzMTNmN2Q1YjlkMjhhNjM5Y2UzYmUxYTcyZGIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc0RvY1Byb3BWYWx1ZVwiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzRG9jUHJvcFZhbHVlXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjgxYWIxZWExNzNjMGZiM2ZhODYxYjViYTIxN2M3OTZjMjI3MzM0MzYwMGJkNGFhY2EyYjg4MjUzM2RiN2EzNjgiLCJzZWxlY3RlZCI6IjgxYWIxZWExNzNjMGZiM2ZhODYxYjViYTIxN2M3OTZjMjI3MzM0MzYwMGJkNGFhY2EyYjg4MjUzM2RiN2EzNjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc0RvY1Byb3BWYWx1ZVwiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzRG9jUHJvcFZhbHVlXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6IjE5ZmE4MWY1YjM5YWEyZmY4N2ZiZThkMzc5MjE2NTY5MjIwZDFiMDk4M2RhOGFlMTgzM2E3YzFlNjEyNzU1ODMiLCJzZWxlY3RlZCI6IjE5ZmE4MWY1YjM5YWEyZmY4N2ZiZThkMzc5MjE2NTY5MjIwZDFiMDk4M2RhOGFlMTgzM2E3YzFlNjEyNzU1ODMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc0RvY1Byb3BWYWx1ZVwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzRG9jUHJvcFZhbHVlXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6ImU5OThiNjA2OTZkZGJkZTNhODkwZGE5MjJlNDM4Yzc5NzYwY2Y3NTQwMGFjNGNmZTAwODk3MTZmYTU2MzU5N2MiLCJzZWxlY3RlZCI6ImU5OThiNjA2OTZkZGJkZTNhODkwZGE5MjJlNDM4Yzc5NzYwY2Y3NTQwMGFjNGNmZTAwODk3MTZmYTU2MzU5N2MiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc0RvY1Byb3BWYWx1ZVwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzRG9jUHJvcFZhbHVlXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJjZmNkMzIxNWY3OGRhNWRkYzc1ODE1OTc0YWI5NTBjZjAwM2UzOWFmNmZmMWUxNDUzOTUwODJiYzlhMzVlMDQxIiwic2VsZWN0ZWQiOiJjZmNkMzIxNWY3OGRhNWRkYzc1ODE1OTc0YWI5NTBjZjAwM2UzOWFmNmZmMWUxNDUzOTUwODJiYzlhMzVlMDQxIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNEb2NQcm9wVmFsdWVcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNEb2NQcm9wVmFsdWVcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNEb2NQcm9wVmFsdWVcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzRG9jUHJvcFZhbHVlXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNEb2NQcm9wVmFsdWVcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4Iiwic2VsZWN0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4IiwiY29uZmlybWVkIjp0cnVlfSwiW1widmFsaWRhdGVEb2NQcm9wRGVmaW5pdGlvblwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjEyYjg3YjU3NzU1YTJjYWU3MTZiMmFjODA0Njk0YzljMWU4ZWRiZjlhYzgwNWVhOTAxNTlhMDExMGI4NTAxZjMiLCJzZWxlY3RlZCI6IjEyYjg3YjU3NzU1YTJjYWU3MTZiMmFjODA0Njk0YzljMWU4ZWRiZjlhYzgwNWVhOTAxNTlhMDExMGI4NTAxZjMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ2YWxpZGF0ZURvY1Byb3BEZWZpbml0aW9uXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjFhMWM1NDNlODQwMDcyMjlkMmY5ODZlOGY0ZTY5ZTM1ZWJhMjIzNWQ2YTE4ZmM5YmM5MzE1ZTgyYTE3ZDI1MzYiLCJzZWxlY3RlZCI6IjFhMWM1NDNlODQwMDcyMjlkMmY5ODZlOGY0ZTY5ZTM1ZWJhMjIzNWQ2YTE4ZmM5YmM5MzE1ZTgyYTE3ZDI1MzYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ2YWxpZGF0ZURvY1Byb3BEZWZpbml0aW9uXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1widmFsaWRhdGVEb2NQcm9wRGVmaW5pdGlvblwiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1widmFsaWRhdGVEb2NQcm9wRGVmaW5pdGlvblwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInZhbGlkYXRlRG9jUHJvcERlZmluaXRpb25cIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNDI5OGJkZmI4MDc1MzY0MzAzZjUwNDYzYTQ2NzYwMmRjMTM5MzhkMzlkNjAyYWY2NmQxYzc5YTdiYWY0ZDA3NCIsInNlbGVjdGVkIjoiNDI5OGJkZmI4MDc1MzY0MzAzZjUwNDYzYTQ2NzYwMmRjMTM5MzhkMzlkNjAyYWY2NmQxYzc5YTdiYWY0ZDA3NCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInZhbGlkYXRlRG9jUHJvcERlZmluaXRpb25cIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ2YWxpZGF0ZURvY1Byb3BEZWZpbml0aW9uXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6ImEwNmUxYTZlYjA3OWVlY2IwODI1YWEyMTIxY2UxOWRhYzQ0Y2FhYzkxOTJhZDNiNDFhNWViN2RjMmVjMmIxNGUiLCJzZWxlY3RlZCI6ImEwNmUxYTZlYjA3OWVlY2IwODI1YWEyMTIxY2UxOWRhYzQ0Y2FhYzkxOTJhZDNiNDFhNWViN2RjMmVjMmIxNGUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ2YWxpZGF0ZURvY1Byb3BEZWZpbml0aW9uXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1widmFsaWRhdGVEb2NQcm9wRGVmaW5pdGlvblwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiIwYTlmNTY3NDgxOTU1YThlMGE2YzE4YzQ2MjFhOTgzZTQ3MThlZGE4ZTQzMDExY2YwY2JhYjIxNDQwMWZlZTNiIiwic2VsZWN0ZWQiOiIwYTlmNTY3NDgxOTU1YThlMGE2YzE4YzQ2MjFhOTgzZTQ3MThlZGE4ZTQzMDExY2YwY2JhYjIxNDQwMWZlZTNiIiwiY29uZmlybWVkIjp0cnVlfSwiW1widmFsaWRhdGVEb2NQcm9wRGVmaW5pdGlvblwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInZhbGlkYXRlRG9jUHJvcERlZmluaXRpb25cIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiYzExZmQ5MTM0MWVkNjA5NDQ2NjAyNDdkNzM2OWY3ZDc2ZjQ1YTZhY2Y3NWI0NzYzNTA1MDU3NWUzOGUyOTVlYyIsInNlbGVjdGVkIjoiYzExZmQ5MTM0MWVkNjA5NDQ2NjAyNDdkNzM2OWY3ZDc2ZjQ1YTZhY2Y3NWI0NzYzNTA1MDU3NWUzOGUyOTVlYyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInZhbGlkYXRlRG9jUHJvcERlZmluaXRpb25cIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ2YWxpZGF0ZURvY1Byb3BEZWZpbml0aW9uXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIyMTA0NDNlZGFjOTNiYjE1YmM5YzlkMWQzZWI5MDllODkyMDFiM2JjNTFhMTRiNTNjZWI5N2FiODRkODZjOWMxIiwic2VsZWN0ZWQiOiIyMTA0NDNlZGFjOTNiYjE1YmM5YzlkMWQzZWI5MDllODkyMDFiM2JjNTFhMTRiNTNjZWI5N2FiODRkODZjOWMxIiwiY29uZmlybWVkIjp0cnVlfSwiW1widmFsaWRhdGVEb2NQcm9wRGVmaW5pdGlvblwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ2YWxpZGF0ZURvY1Byb3BEZWZpbml0aW9uXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInZhbGlkYXRlRG9jUHJvcERlZmluaXRpb25cIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInZhbGlkYXRlRG9jUHJvcERlZmluaXRpb25cIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ2YWxpZGF0ZURvY1Byb3BEZWZpbml0aW9uXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsInNlbGVjdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsImNvbmZpcm1lZCI6dHJ1ZX19 -->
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
