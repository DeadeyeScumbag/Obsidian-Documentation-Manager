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
  - "[DocPropsEditor](src/views/components/forms/DocPropsEditor.md)"
  - "[ListDefaultEditor](src/views/components/forms/ListDefaultEditor.md)"
  - "[PropertiesForm](src/views/components/forms/PropertiesForm.md)"
  - "[SettingEditor](src/views/components/forms/SettingEditor.md)"
  - "[TextListEditor](src/views/components/forms/TextListEditor.md)"
---
# isReservedDocPropertyName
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
const result = isReservedDocPropertyName(name);
// result: boolean
```
<!-- /id:example -->
<!-- odm:example-hash:5c8e15f42839119634b86e8da9fb28070cae33bb6bd83bf56eed1d3bb467c382 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `name.trim().toLowerCase`, `name.trim`, `[...BUILT_IN_DOC_PROPERTIES, "Author", "whereUsed"].some`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:b4aeb5bead6a31431eb3ab86752e6166ed1d4bc0021803187fabd8edffd769cb -->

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


# getDocPropertyOptions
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
<td style="vertical-align: middle; text-align: center;"><code>Record<string, DocPropertyDefinition></code></td>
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
### Returns: DocPropertyScalar[]
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The allowed values, filtered to available kinds for componentType.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:430387ba8bfb5a95d60e58d911e5cc0e122486e08001bf2e49a1c2e879e2612f -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
const result = getDocPropertyOptions(name, definitions, componentKinds);
// result: DocPropertyScalar[]
```
<!-- /id:example -->
<!-- odm:example-hash:a83075eca8f7e0255ba547560ee6fdefd61c73082d281d5d6c26cd0692913c3a -->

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


# isUntypedDocPropertyValue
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
const result = isUntypedDocPropertyValue(value);
// result: boolean
```
<!-- /id:example -->
<!-- odm:example-hash:d0243ddb006bd34f303c64bf0c3d2dc8271f75d9bf20dcc1fe01da2712100531 -->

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
<td style="vertical-align: middle; text-align: center;"><code>Record<string, DocPropertyDefinition></code></td>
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
### Returns: Record&lt;string, DocPropertyDefinition&gt; | undefined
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
// result: Record<string, DocPropertyDefinition> | undefined
```
<!-- /id:example -->
<!-- odm:example-hash:ae87b64f2f789e651e2b4829313892ae78a5a4d8dae008a3ebd8ae1c840cb876 -->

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


# isDocPropertyValue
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
<td style="vertical-align: middle; text-align: center;"><code>DocPropertyType</code></td>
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
<td style="vertical-align: middle; text-align: center;"><code>DocPropertyScalar[]</code></td>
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
const result = isDocPropertyValue(type, value, validValues);
// result: boolean
```
<!-- /id:example -->
<!-- odm:example-hash:2cc7b0684a4d1037a335a78a5243e2f2842700bea1a5aacd73730bd5626e7ebc -->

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


# validateDocPropertyDefinition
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
const result = validateDocPropertyDefinition(name, value);
// result: string | undefined
```
<!-- /id:example -->
<!-- odm:example-hash:4a7306459a9a60a80687542e1fba9cb7b8f6660ddba9ff555ddedcf4e9244b3d -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `isRecord`, `DOC_PROPERTY_TYPES.includes`, `Object.hasOwn`, `Array.isArray`, `field.validValues.some`, `validDefault`, `Object.entries`, `root.trim`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:482e1a1a744d51a0b37248c3dd37340da1baf63ae8324d28c0b13518220df5bb -->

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
Needs review. Observed calls: `Object.hasOwn`, `Object.entries`, `name.trim().toLowerCase`, `name.trim`, `names.has`, `names.add`, `isReservedDocPropertyName`, `BUILT_IN_DOC_PROPERTIES.some`, `validateDocPropertyDefinition`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:4ac023b1e78ba3ace442082195c9e9a4b5636425829ca92867a2e35c8fb44fe3 -->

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

<!-- odm:generated-baseline:eyJbXCJpc1Jlc2VydmVkRG9jUHJvcGVydHlOYW1lXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiYzlhZjNhN2E4NDRkZmM4ZWQ5ZGNjOTk0Y2ZmZDIyMDMzN2JkYjRkZDU5ODYxODQ1NmZmNmFjNzc4ZTg0MTliYyIsInNlbGVjdGVkIjoiYzlhZjNhN2E4NDRkZmM4ZWQ5ZGNjOTk0Y2ZmZDIyMDMzN2JkYjRkZDU5ODYxODQ1NmZmNmFjNzc4ZTg0MTliYyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzUmVzZXJ2ZWREb2NQcm9wZXJ0eU5hbWVcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZjAzNzA2NzE3ZDRhMjljNDU4YTAxZDRlMDlkNGVhYmI4MTdmN2MzN2RmOGRlMTNiZTk2ZTg3ZDVhNWFhZGYwMiIsInNlbGVjdGVkIjoiZjAzNzA2NzE3ZDRhMjljNDU4YTAxZDRlMDlkNGVhYmI4MTdmN2MzN2RmOGRlMTNiZTk2ZTg3ZDVhNWFhZGYwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzUmVzZXJ2ZWREb2NQcm9wZXJ0eU5hbWVcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc1Jlc2VydmVkRG9jUHJvcGVydHlOYW1lXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc1Jlc2VydmVkRG9jUHJvcGVydHlOYW1lXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNSZXNlcnZlZERvY1Byb3BlcnR5TmFtZVwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiJiNWYzYzI3OTYwOTJlNmZjYTNlMjdkZjk4YTgwYzRiZjY2ODRlNjM3ZDQzNTY2MTM4ODkxYzNmNTYwY2E1ZTMyIiwic2VsZWN0ZWQiOiJiNWYzYzI3OTYwOTJlNmZjYTNlMjdkZjk4YTgwYzRiZjY2ODRlNjM3ZDQzNTY2MTM4ODkxYzNmNTYwY2E1ZTMyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNSZXNlcnZlZERvY1Byb3BlcnR5TmFtZVwiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzUmVzZXJ2ZWREb2NQcm9wZXJ0eU5hbWVcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiODFhYjFlYTE3M2MwZmIzZmE4NjFiNWJhMjE3Yzc5NmMyMjczMzQzNjAwYmQ0YWFjYTJiODgyNTMzZGI3YTM2OCIsInNlbGVjdGVkIjoiODFhYjFlYTE3M2MwZmIzZmE4NjFiNWJhMjE3Yzc5NmMyMjczMzQzNjAwYmQ0YWFjYTJiODgyNTMzZGI3YTM2OCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzUmVzZXJ2ZWREb2NQcm9wZXJ0eU5hbWVcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc1Jlc2VydmVkRG9jUHJvcGVydHlOYW1lXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6ImY2Mjk0N2I0ZDY2OTdiNDkwNDRkZWViYWNmOGRiZjc0ZDJlYTc5ODVhNTA5M2M3YWU3ZWY5NWNkNTAxZWRlZDUiLCJzZWxlY3RlZCI6ImY2Mjk0N2I0ZDY2OTdiNDkwNDRkZWViYWNmOGRiZjc0ZDJlYTc5ODVhNTA5M2M3YWU3ZWY5NWNkNTAxZWRlZDUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc1Jlc2VydmVkRG9jUHJvcGVydHlOYW1lXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNSZXNlcnZlZERvY1Byb3BlcnR5TmFtZVwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiI1YzhlMTVmNDI4MzkxMTk2MzRiODZlOGRhOWZiMjgwNzBjYWUzM2JiNmJkODNiZjU2ZWVkMWQzYmI0NjdjMzgyIiwic2VsZWN0ZWQiOiI1YzhlMTVmNDI4MzkxMTk2MzRiODZlOGRhOWZiMjgwNzBjYWUzM2JiNmJkODNiZjU2ZWVkMWQzYmI0NjdjMzgyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNSZXNlcnZlZERvY1Byb3BlcnR5TmFtZVwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzUmVzZXJ2ZWREb2NQcm9wZXJ0eU5hbWVcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6ImI0YWViNWJlYWQ2YTMxNDMxZWIzYWI4Njc1MmU2MTY2ZWQxZDRiYzAwMjE4MDMxODdmYWJkOGVkZmZkNzY5Y2IiLCJzZWxlY3RlZCI6ImI0YWViNWJlYWQ2YTMxNDMxZWIzYWI4Njc1MmU2MTY2ZWQxZDRiYzAwMjE4MDMxODdmYWJkOGVkZmZkNzY5Y2IiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc1Jlc2VydmVkRG9jUHJvcGVydHlOYW1lXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzUmVzZXJ2ZWREb2NQcm9wZXJ0eU5hbWVcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNSZXNlcnZlZERvY1Byb3BlcnR5TmFtZVwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNSZXNlcnZlZERvY1Byb3BlcnR5TmFtZVwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzUmVzZXJ2ZWREb2NQcm9wZXJ0eU5hbWVcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4Iiwic2VsZWN0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzb2x2ZURlZmF1bHRDb21wb25lbnRUeXBlXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiNTc2NTFhODY3Zjc3ZmM0N2FjYmRmNTM0N2QyZjMwYjhkOTc0YmFlMGRjM2JiZDEyOTZkNjVmNTAwNDNkMDZiNCIsInNlbGVjdGVkIjoiNTc2NTFhODY3Zjc3ZmM0N2FjYmRmNTM0N2QyZjMwYjhkOTc0YmFlMGRjM2JiZDEyOTZkNjVmNTAwNDNkMDZiNCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc29sdmVEZWZhdWx0Q29tcG9uZW50VHlwZVwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJiMDhhNmEyYmRhNTUxOTdkMjZlNDZmMzc4ZWFhZGU0MzkxN2Y3ZGJjNjc3OTg2ZDk4NWY1MmE1NzBhZTYxYmI3Iiwic2VsZWN0ZWQiOiJiMDhhNmEyYmRhNTUxOTdkMjZlNDZmMzc4ZWFhZGU0MzkxN2Y3ZGJjNjc3OTg2ZDk4NWY1MmE1NzBhZTYxYmI3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzb2x2ZURlZmF1bHRDb21wb25lbnRUeXBlXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzb2x2ZURlZmF1bHRDb21wb25lbnRUeXBlXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXNvbHZlRGVmYXVsdENvbXBvbmVudFR5cGVcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXNvbHZlRGVmYXVsdENvbXBvbmVudFR5cGVcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiOGEyOTZlNDM4OTEzOWNmNjc5ODJiMTBkMzg5NjI4ZWM1NWIwZWRjYzY2ZTQ4OTNjN2E3MzMzYzkzN2Y5YmJlOCIsInNlbGVjdGVkIjoiOGEyOTZlNDM4OTEzOWNmNjc5ODJiMTBkMzg5NjI4ZWM1NWIwZWRjYzY2ZTQ4OTNjN2E3MzMzYzkzN2Y5YmJlOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc29sdmVEZWZhdWx0Q29tcG9uZW50VHlwZVwiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc29sdmVEZWZhdWx0Q29tcG9uZW50VHlwZVwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiI1NmY1MzYzZGM4YmU0MmFiOTQxOGNhZTA3MTQ0MmViNjdjMTA0OTk0MWMyNGZjMzNjMzRhZmJiMjM1YzlhZjAzIiwic2VsZWN0ZWQiOiI1NmY1MzYzZGM4YmU0MmFiOTQxOGNhZTA3MTQ0MmViNjdjMTA0OTk0MWMyNGZjMzNjMzRhZmJiMjM1YzlhZjAzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzb2x2ZURlZmF1bHRDb21wb25lbnRUeXBlXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzb2x2ZURlZmF1bHRDb21wb25lbnRUeXBlXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6ImUzZTcyMTdiMzFiNTIzNTVlMmVlM2Q0ZTMzMzgyZTQ4ZDM4ZjZkNzdiODFmYjNiNzEwN2UwMmUxMDNlMjBmMWIiLCJzZWxlY3RlZCI6ImUzZTcyMTdiMzFiNTIzNTVlMmVlM2Q0ZTMzMzgyZTQ4ZDM4ZjZkNzdiODFmYjNiNzEwN2UwMmUxMDNlMjBmMWIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXNvbHZlRGVmYXVsdENvbXBvbmVudFR5cGVcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXNvbHZlRGVmYXVsdENvbXBvbmVudFR5cGVcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiZTVkYWVlNmVhNWQ4OTkzZjMzZTJjM2QwMjgzMDg4MjdkOGM3ZTM2MzNiNTg1ZDYzNWE1NDIyOTg3MGU4MDViMiIsInNlbGVjdGVkIjoiZTVkYWVlNmVhNWQ4OTkzZjMzZTJjM2QwMjgzMDg4MjdkOGM3ZTM2MzNiNTg1ZDYzNWE1NDIyOTg3MGU4MDViMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc29sdmVEZWZhdWx0Q29tcG9uZW50VHlwZVwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc29sdmVEZWZhdWx0Q29tcG9uZW50VHlwZVwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiY2E0NGQ1ZTc2OGFkMTkyZTU4Y2VlNzk1ZjJmMDEzNzY1YWNlNWJkZWEyMjRmNmUxYmRjZTkzYWM3NWI5NTEyZiIsInNlbGVjdGVkIjoiY2E0NGQ1ZTc2OGFkMTkyZTU4Y2VlNzk1ZjJmMDEzNzY1YWNlNWJkZWEyMjRmNmUxYmRjZTkzYWM3NWI5NTEyZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc29sdmVEZWZhdWx0Q29tcG9uZW50VHlwZVwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXNvbHZlRGVmYXVsdENvbXBvbmVudFR5cGVcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzb2x2ZURlZmF1bHRDb21wb25lbnRUeXBlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXNvbHZlRGVmYXVsdENvbXBvbmVudFR5cGVcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXNvbHZlRGVmYXVsdENvbXBvbmVudFR5cGVcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4Iiwic2VsZWN0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RG9jUHJvcGVydHlPcHRpb25zXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiODY2MzI5NDQ0ZjdjYmFiZjVkN2FhMjQ2NDgwYTg3NTA2MjYzMDgxN2ExNGJkMmZhMzY3NWFkMmNjOTQzZGZkZCIsInNlbGVjdGVkIjoiODY2MzI5NDQ0ZjdjYmFiZjVkN2FhMjQ2NDgwYTg3NTA2MjYzMDgxN2ExNGJkMmZhMzY3NWFkMmNjOTQzZGZkZCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERvY1Byb3BlcnR5T3B0aW9uc1wiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlNjBkNzhkMTBhODk0YmY4OTA1NmMyNzI2Zjk3NzkwZjdlNGQ1ZTRjN2UzMWMzNzU1Zjc0MjdiMTVmYmIzOGRjIiwic2VsZWN0ZWQiOiJlNjBkNzhkMTBhODk0YmY4OTA1NmMyNzI2Zjk3NzkwZjdlNGQ1ZTRjN2UzMWMzNzU1Zjc0MjdiMTVmYmIzOGRjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RG9jUHJvcGVydHlPcHRpb25zXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RG9jUHJvcGVydHlPcHRpb25zXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREb2NQcm9wZXJ0eU9wdGlvbnNcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREb2NQcm9wZXJ0eU9wdGlvbnNcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNWQzNjQ0MTEyMzkxNjg0Y2UxZTM0OWVkNmJmNGY1Y2NiZGM4NDNhYmZhYTE0ZjliZWExNTA4NzBmODkzNGFhNyIsInNlbGVjdGVkIjoiNWQzNjQ0MTEyMzkxNjg0Y2UxZTM0OWVkNmJmNGY1Y2NiZGM4NDNhYmZhYTE0ZjliZWExNTA4NzBmODkzNGFhNyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERvY1Byb3BlcnR5T3B0aW9uc1wiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERvY1Byb3BlcnR5T3B0aW9uc1wiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiJhMmFmZjhmMzc1Zjc3NjhlYjk4YmUxMTk5MTNhMGY2MmYxOTc2NDQ3OTk5NmFmNGYxNjQ1NjcxODI3MzI0NGQ2Iiwic2VsZWN0ZWQiOiJhMmFmZjhmMzc1Zjc3NjhlYjk4YmUxMTk5MTNhMGY2MmYxOTc2NDQ3OTk5NmFmNGYxNjQ1NjcxODI3MzI0NGQ2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RG9jUHJvcGVydHlPcHRpb25zXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RG9jUHJvcGVydHlPcHRpb25zXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6IjQzMDM4N2JhOGJmYjVhOTVkNjBlNThkOTExZTVjYzBlMTIyNDg2ZTA4MDAxYmYyZTQ5YTFjMmU4NzllMjYxMmYiLCJzZWxlY3RlZCI6IjQzMDM4N2JhOGJmYjVhOTVkNjBlNThkOTExZTVjYzBlMTIyNDg2ZTA4MDAxYmYyZTQ5YTFjMmU4NzllMjYxMmYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREb2NQcm9wZXJ0eU9wdGlvbnNcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREb2NQcm9wZXJ0eU9wdGlvbnNcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiYTgzMDc1ZWNhOGY3ZTAyNTViYTU0NzU2MGVlNmZkZWZkNjFjNzMwODJkMjgxZDVkNmMyNmNkMDY5MjkxM2MzYSIsInNlbGVjdGVkIjoiYTgzMDc1ZWNhOGY3ZTAyNTViYTU0NzU2MGVlNmZkZWZkNjFjNzMwODJkMjgxZDVkNmMyNmNkMDY5MjkxM2MzYSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERvY1Byb3BlcnR5T3B0aW9uc1wiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERvY1Byb3BlcnR5T3B0aW9uc1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiOTEzZmJiYmRkZGEyNzMyZWMxZTgxMWVmNTVlNTZiYWVhODg3YzFmZGUwZDkzY2ZkMjc2MDdlZGI4YTE0MWUwNCIsInNlbGVjdGVkIjoiOTEzZmJiYmRkZGEyNzMyZWMxZTgxMWVmNTVlNTZiYWVhODg3YzFmZGUwZDkzY2ZkMjc2MDdlZGI4YTE0MWUwNCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERvY1Byb3BlcnR5T3B0aW9uc1wiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREb2NQcm9wZXJ0eU9wdGlvbnNcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RG9jUHJvcGVydHlPcHRpb25zXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREb2NQcm9wZXJ0eU9wdGlvbnNcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREb2NQcm9wZXJ0eU9wdGlvbnNcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4Iiwic2VsZWN0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNVbnR5cGVkRG9jUHJvcGVydHlWYWx1ZVwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6ImE5OTEwN2Q3ZWUwYTIxMmFhMGU0NWRlNTRkNWE1MTBlOTBmYWViOTcwNmUwMGI1OGYzMGNkMzUwNjE5N2Y3YjciLCJzZWxlY3RlZCI6ImE5OTEwN2Q3ZWUwYTIxMmFhMGU0NWRlNTRkNWE1MTBlOTBmYWViOTcwNmUwMGI1OGYzMGNkMzUwNjE5N2Y3YjciLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc1VudHlwZWREb2NQcm9wZXJ0eVZhbHVlXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjE3MTEyYjBkMmNmNWQ1MTk4ZTc2M2RkNzcxMjFhMjUwYTI2NzBhNWM4OGFkOTRmZmM1NTAxM2RjNDViZjkwZjEiLCJzZWxlY3RlZCI6IjE3MTEyYjBkMmNmNWQ1MTk4ZTc2M2RkNzcxMjFhMjUwYTI2NzBhNWM4OGFkOTRmZmM1NTAxM2RjNDViZjkwZjEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc1VudHlwZWREb2NQcm9wZXJ0eVZhbHVlXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNVbnR5cGVkRG9jUHJvcGVydHlWYWx1ZVwiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNVbnR5cGVkRG9jUHJvcGVydHlWYWx1ZVwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzVW50eXBlZERvY1Byb3BlcnR5VmFsdWVcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiMzQzYmE4Y2NiN2VlNjU0MDdmZmMwNzlmMGY5ODdjZmE0YmE2NmJiOWVmYTFjOWZmZDczMDFjYjZmZjkyNjVjNiIsInNlbGVjdGVkIjoiMzQzYmE4Y2NiN2VlNjU0MDdmZmMwNzlmMGY5ODdjZmE0YmE2NmJiOWVmYTFjOWZmZDczMDFjYjZmZjkyNjVjNiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzVW50eXBlZERvY1Byb3BlcnR5VmFsdWVcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc1VudHlwZWREb2NQcm9wZXJ0eVZhbHVlXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjgxYWIxZWExNzNjMGZiM2ZhODYxYjViYTIxN2M3OTZjMjI3MzM0MzYwMGJkNGFhY2EyYjg4MjUzM2RiN2EzNjgiLCJzZWxlY3RlZCI6IjgxYWIxZWExNzNjMGZiM2ZhODYxYjViYTIxN2M3OTZjMjI3MzM0MzYwMGJkNGFhY2EyYjg4MjUzM2RiN2EzNjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc1VudHlwZWREb2NQcm9wZXJ0eVZhbHVlXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNVbnR5cGVkRG9jUHJvcGVydHlWYWx1ZVwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiIxYThjNTU3MDM2OWQ3MDNlODQ5OWMwYmY1MmIyODE0NjBhNzgyZjJkYTkyMmI0OGQxMzM3YWU3MzhjOTAzMjI3Iiwic2VsZWN0ZWQiOiIxYThjNTU3MDM2OWQ3MDNlODQ5OWMwYmY1MmIyODE0NjBhNzgyZjJkYTkyMmI0OGQxMzM3YWU3MzhjOTAzMjI3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNVbnR5cGVkRG9jUHJvcGVydHlWYWx1ZVwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzVW50eXBlZERvY1Byb3BlcnR5VmFsdWVcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiZDAyNDNkZGIwMDZiZDM0ZjMwM2M2NGJmMGMzZDJkYzgyNzFmNzVkOWJmMjBkY2MxZmUwMWRhMjcxMjEwMDUzMSIsInNlbGVjdGVkIjoiZDAyNDNkZGIwMDZiZDM0ZjMwM2M2NGJmMGMzZDJkYzgyNzFmNzVkOWJmMjBkY2MxZmUwMWRhMjcxMjEwMDUzMSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzVW50eXBlZERvY1Byb3BlcnR5VmFsdWVcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc1VudHlwZWREb2NQcm9wZXJ0eVZhbHVlXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIzYzdkNjg0NTkzYzlhNzc1OTgxMzdkMGJlOWNkNDI4NjM1YmVkNGNmMjkzNjk2Nzc0ZWJlZmUwZTVhNTQ2MmM0Iiwic2VsZWN0ZWQiOiIzYzdkNjg0NTkzYzlhNzc1OTgxMzdkMGJlOWNkNDI4NjM1YmVkNGNmMjkzNjk2Nzc0ZWJlZmUwZTVhNTQ2MmM0IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNVbnR5cGVkRG9jUHJvcGVydHlWYWx1ZVwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc1VudHlwZWREb2NQcm9wZXJ0eVZhbHVlXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzVW50eXBlZERvY1Byb3BlcnR5VmFsdWVcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzVW50eXBlZERvY1Byb3BlcnR5VmFsdWVcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc1VudHlwZWREb2NQcm9wZXJ0eVZhbHVlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsInNlbGVjdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNvcHlSZW5hbWVkUm9vdERlZmF1bHRzXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiYWU2MDAyOGMyZDhjYjMxNTMzNmQ5YTEyMTJiYzVmODMwNjEzYTQ5MzAzZDgxOTQ1NzllYzIxYjRmYmViYjVjZiIsInNlbGVjdGVkIjoiYWU2MDAyOGMyZDhjYjMxNTMzNmQ5YTEyMTJiYzVmODMwNjEzYTQ5MzAzZDgxOTQ1NzllYzIxYjRmYmViYjVjZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNvcHlSZW5hbWVkUm9vdERlZmF1bHRzXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjZmMTk2ZDI3M2YwZjcwMDdjMjY4YThlODQxNmYxYjJmNTA3MTZhM2MwMTZmODA1Mzg2YzYyNTE5MjlhMDJhMmIiLCJzZWxlY3RlZCI6IjZmMTk2ZDI3M2YwZjcwMDdjMjY4YThlODQxNmYxYjJmNTA3MTZhM2MwMTZmODA1Mzg2YzYyNTE5MjlhMDJhMmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjb3B5UmVuYW1lZFJvb3REZWZhdWx0c1wiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNvcHlSZW5hbWVkUm9vdERlZmF1bHRzXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjb3B5UmVuYW1lZFJvb3REZWZhdWx0c1wiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNvcHlSZW5hbWVkUm9vdERlZmF1bHRzXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6ImMzNWMzZWNhZGFjOWY3Njk1MTViNTE2ZDMxMDM3NjRkZDY1ZjMwMjI4ZTg2ZTc3ZGQzMmEyY2Q1YThhYzI4MGQiLCJzZWxlY3RlZCI6ImMzNWMzZWNhZGFjOWY3Njk1MTViNTE2ZDMxMDM3NjRkZDY1ZjMwMjI4ZTg2ZTc3ZGQzMmEyY2Q1YThhYzI4MGQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjb3B5UmVuYW1lZFJvb3REZWZhdWx0c1wiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNvcHlSZW5hbWVkUm9vdERlZmF1bHRzXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6ImIyYjUzMzBlNDMyOWEzZTdhMWM1MWJmYzRlY2U0MGJjMjdiOWE3N2EzOGJjMTcwMTY2YTdjMmI1N2Y5ODlhMTEiLCJzZWxlY3RlZCI6ImIyYjUzMzBlNDMyOWEzZTdhMWM1MWJmYzRlY2U0MGJjMjdiOWE3N2EzOGJjMTcwMTY2YTdjMmI1N2Y5ODlhMTEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjb3B5UmVuYW1lZFJvb3REZWZhdWx0c1wiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNvcHlSZW5hbWVkUm9vdERlZmF1bHRzXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6IjA5MTk2MTdmN2Q0MWUwNDdmMjM2YTE5ODMzOTI4NzNmYTViZWQ1YTJiMmRhYzBkNWI3YTVjNTJmMzlhNTNhYWMiLCJzZWxlY3RlZCI6IjA5MTk2MTdmN2Q0MWUwNDdmMjM2YTE5ODMzOTI4NzNmYTViZWQ1YTJiMmRhYzBkNWI3YTVjNTJmMzlhNTNhYWMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjb3B5UmVuYW1lZFJvb3REZWZhdWx0c1wiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNvcHlSZW5hbWVkUm9vdERlZmF1bHRzXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6ImFlODdiNjRmMmY3ODllNjUxZTJiNDgyOTMxMzg5MmFlNzhhNWE0ZDhkYWUwMDhhM2ViZDhhZTFjODQwY2I4NzYiLCJzZWxlY3RlZCI6ImFlODdiNjRmMmY3ODllNjUxZTJiNDgyOTMxMzg5MmFlNzhhNWE0ZDhkYWUwMDhhM2ViZDhhZTFjODQwY2I4NzYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjb3B5UmVuYW1lZFJvb3REZWZhdWx0c1wiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNvcHlSZW5hbWVkUm9vdERlZmF1bHRzXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJmOTgxNTY2ZjZiYTg0ZjA3NTRlYWQwMGJmYmY3YTU5YTgwZTBkZGM0NzcxYjIzMTVlOTY3ZDYxOTMyNjVlZTJhIiwic2VsZWN0ZWQiOiJmOTgxNTY2ZjZiYTg0ZjA3NTRlYWQwMGJmYmY3YTU5YTgwZTBkZGM0NzcxYjIzMTVlOTY3ZDYxOTMyNjVlZTJhIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY29weVJlbmFtZWRSb290RGVmYXVsdHNcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY29weVJlbmFtZWRSb290RGVmYXVsdHNcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwODEwMWRjYzIwMGEwM2M4ZDQ0YTdkZjViNzk5ZGMxYzBmMDkzYjAyNTdmOWUwNGIyZGVjNGVkZDVkNTU1MGI3Iiwic2VsZWN0ZWQiOiIwODEwMWRjYzIwMGEwM2M4ZDQ0YTdkZjViNzk5ZGMxYzBmMDkzYjAyNTdmOWUwNGIyZGVjNGVkZDVkNTU1MGI3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY29weVJlbmFtZWRSb290RGVmYXVsdHNcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNvcHlSZW5hbWVkUm9vdERlZmF1bHRzXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY29weVJlbmFtZWRSb290RGVmYXVsdHNcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4Iiwic2VsZWN0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNEb2NQcm9wZXJ0eVZhbHVlXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiZmE4ZTQ0OTZhZWI4OGU4NDZmYjM4YjA4ZDgxMDMxMWZmZjUxMTNmNGJkYzkxZDVmZjJhM2FiM2FjMDUwZjhjZiIsInNlbGVjdGVkIjoiZmE4ZTQ0OTZhZWI4OGU4NDZmYjM4YjA4ZDgxMDMxMWZmZjUxMTNmNGJkYzkxZDVmZjJhM2FiM2FjMDUwZjhjZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzRG9jUHJvcGVydHlWYWx1ZVwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiI0ZjZiYTA3NDA5MzYzMTMzZGUxZmM1NTg2NzAyYmMzZjg2ZjQwMTVhMzVmNWUzNjRiZTBiODFkYTNiOTUxN2E0Iiwic2VsZWN0ZWQiOiI0ZjZiYTA3NDA5MzYzMTMzZGUxZmM1NTg2NzAyYmMzZjg2ZjQwMTVhMzVmNWUzNjRiZTBiODFkYTNiOTUxN2E0IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNEb2NQcm9wZXJ0eVZhbHVlXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNEb2NQcm9wZXJ0eVZhbHVlXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc0RvY1Byb3BlcnR5VmFsdWVcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc0RvY1Byb3BlcnR5VmFsdWVcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiYzQyODA1ZWZjN2FlY2E4ZDFlNzQwM2Y4ZmM5YWQ0ZTFjNTg5MTQ5N2IxMmVkZDVhZTNmMjI2NGYwN2M2NTczOSIsInNlbGVjdGVkIjoiYzQyODA1ZWZjN2FlY2E4ZDFlNzQwM2Y4ZmM5YWQ0ZTFjNTg5MTQ5N2IxMmVkZDVhZTNmMjI2NGYwN2M2NTczOSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzRG9jUHJvcGVydHlWYWx1ZVwiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzRG9jUHJvcGVydHlWYWx1ZVwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiI4MWFiMWVhMTczYzBmYjNmYTg2MWI1YmEyMTdjNzk2YzIyNzMzNDM2MDBiZDRhYWNhMmI4ODI1MzNkYjdhMzY4Iiwic2VsZWN0ZWQiOiI4MWFiMWVhMTczYzBmYjNmYTg2MWI1YmEyMTdjNzk2YzIyNzMzNDM2MDBiZDRhYWNhMmI4ODI1MzNkYjdhMzY4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNEb2NQcm9wZXJ0eVZhbHVlXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNEb2NQcm9wZXJ0eVZhbHVlXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6IjE5ZmE4MWY1YjM5YWEyZmY4N2ZiZThkMzc5MjE2NTY5MjIwZDFiMDk4M2RhOGFlMTgzM2E3YzFlNjEyNzU1ODMiLCJzZWxlY3RlZCI6IjE5ZmE4MWY1YjM5YWEyZmY4N2ZiZThkMzc5MjE2NTY5MjIwZDFiMDk4M2RhOGFlMTgzM2E3YzFlNjEyNzU1ODMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc0RvY1Byb3BlcnR5VmFsdWVcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc0RvY1Byb3BlcnR5VmFsdWVcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMmNjN2IwNjg0YTRkMTAzN2EzMzVhNzhhNTI0M2UyZjI4NDI3MDBiZWExYTVhYWNkNzM3MzBiZDU2MjZlN2ViYyIsInNlbGVjdGVkIjoiMmNjN2IwNjg0YTRkMTAzN2EzMzVhNzhhNTI0M2UyZjI4NDI3MDBiZWExYTVhYWNkNzM3MzBiZDU2MjZlN2ViYyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzRG9jUHJvcGVydHlWYWx1ZVwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzRG9jUHJvcGVydHlWYWx1ZVwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiY2ZjZDMyMTVmNzhkYTVkZGM3NTgxNTk3NGFiOTUwY2YwMDNlMzlhZjZmZjFlMTQ1Mzk1MDgyYmM5YTM1ZTA0MSIsInNlbGVjdGVkIjoiY2ZjZDMyMTVmNzhkYTVkZGM3NTgxNTk3NGFiOTUwY2YwMDNlMzlhZjZmZjFlMTQ1Mzk1MDgyYmM5YTM1ZTA0MSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzRG9jUHJvcGVydHlWYWx1ZVwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc0RvY1Byb3BlcnR5VmFsdWVcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNEb2NQcm9wZXJ0eVZhbHVlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc0RvY1Byb3BlcnR5VmFsdWVcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc0RvY1Byb3BlcnR5VmFsdWVcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4Iiwic2VsZWN0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4IiwiY29uZmlybWVkIjp0cnVlfSwiW1widmFsaWRhdGVEb2NQcm9wZXJ0eURlZmluaXRpb25cIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiJkNWFhMmNmNWYzMzQ4ODM5Y2IxZGVhMDNjYzYwYTc1OWIyOGMyOGM0OWNhNjhjN2E1YWQ2MTE3YWVlYmQ4Y2NhIiwic2VsZWN0ZWQiOiJkNWFhMmNmNWYzMzQ4ODM5Y2IxZGVhMDNjYzYwYTc1OWIyOGMyOGM0OWNhNjhjN2E1YWQ2MTE3YWVlYmQ4Y2NhIiwiY29uZmlybWVkIjp0cnVlfSwiW1widmFsaWRhdGVEb2NQcm9wZXJ0eURlZmluaXRpb25cIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiMWExYzU0M2U4NDAwNzIyOWQyZjk4NmU4ZjRlNjllMzVlYmEyMjM1ZDZhMThmYzliYzkzMTVlODJhMTdkMjUzNiIsInNlbGVjdGVkIjoiMWExYzU0M2U4NDAwNzIyOWQyZjk4NmU4ZjRlNjllMzVlYmEyMjM1ZDZhMThmYzliYzkzMTVlODJhMTdkMjUzNiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInZhbGlkYXRlRG9jUHJvcGVydHlEZWZpbml0aW9uXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1widmFsaWRhdGVEb2NQcm9wZXJ0eURlZmluaXRpb25cIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInZhbGlkYXRlRG9jUHJvcGVydHlEZWZpbml0aW9uXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1widmFsaWRhdGVEb2NQcm9wZXJ0eURlZmluaXRpb25cIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNDI5OGJkZmI4MDc1MzY0MzAzZjUwNDYzYTQ2NzYwMmRjMTM5MzhkMzlkNjAyYWY2NmQxYzc5YTdiYWY0ZDA3NCIsInNlbGVjdGVkIjoiNDI5OGJkZmI4MDc1MzY0MzAzZjUwNDYzYTQ2NzYwMmRjMTM5MzhkMzlkNjAyYWY2NmQxYzc5YTdiYWY0ZDA3NCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInZhbGlkYXRlRG9jUHJvcGVydHlEZWZpbml0aW9uXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1widmFsaWRhdGVEb2NQcm9wZXJ0eURlZmluaXRpb25cIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiYTA2ZTFhNmViMDc5ZWVjYjA4MjVhYTIxMjFjZTE5ZGFjNDRjYWFjOTE5MmFkM2I0MWE1ZWI3ZGMyZWMyYjE0ZSIsInNlbGVjdGVkIjoiYTA2ZTFhNmViMDc5ZWVjYjA4MjVhYTIxMjFjZTE5ZGFjNDRjYWFjOTE5MmFkM2I0MWE1ZWI3ZGMyZWMyYjE0ZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInZhbGlkYXRlRG9jUHJvcGVydHlEZWZpbml0aW9uXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1widmFsaWRhdGVEb2NQcm9wZXJ0eURlZmluaXRpb25cIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiMGE5ZjU2NzQ4MTk1NWE4ZTBhNmMxOGM0NjIxYTk4M2U0NzE4ZWRhOGU0MzAxMWNmMGNiYWIyMTQ0MDFmZWUzYiIsInNlbGVjdGVkIjoiMGE5ZjU2NzQ4MTk1NWE4ZTBhNmMxOGM0NjIxYTk4M2U0NzE4ZWRhOGU0MzAxMWNmMGNiYWIyMTQ0MDFmZWUzYiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInZhbGlkYXRlRG9jUHJvcGVydHlEZWZpbml0aW9uXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1widmFsaWRhdGVEb2NQcm9wZXJ0eURlZmluaXRpb25cIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiNGE3MzA2NDU5YTlhNjBhODA2ODc1NDJlMWZiYTljYjdiOGY2NjYwZGRiYTlmZjU1NWRkZWRjZjRlOTI0NGIzZCIsInNlbGVjdGVkIjoiNGE3MzA2NDU5YTlhNjBhODA2ODc1NDJlMWZiYTljYjdiOGY2NjYwZGRiYTlmZjU1NWRkZWRjZjRlOTI0NGIzZCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInZhbGlkYXRlRG9jUHJvcGVydHlEZWZpbml0aW9uXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1widmFsaWRhdGVEb2NQcm9wZXJ0eURlZmluaXRpb25cIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjQ4MmUxYTFhNzQ0ZDUxYTBiMzcyNDhjM2RkMzczNDBkYTFiYWY2M2FlODMyNGQyOGMwYjEzNTE4MjIwZGY1YmIiLCJzZWxlY3RlZCI6IjQ4MmUxYTFhNzQ0ZDUxYTBiMzcyNDhjM2RkMzczNDBkYTFiYWY2M2FlODMyNGQyOGMwYjEzNTE4MjIwZGY1YmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ2YWxpZGF0ZURvY1Byb3BlcnR5RGVmaW5pdGlvblwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ2YWxpZGF0ZURvY1Byb3BlcnR5RGVmaW5pdGlvblwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ2YWxpZGF0ZURvY1Byb3BlcnR5RGVmaW5pdGlvblwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1widmFsaWRhdGVEb2NQcm9wZXJ0eURlZmluaXRpb25cIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ2YWxpZGF0ZURvY1Byb3BlcnR5RGVmaW5pdGlvblwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJzZWxlY3RlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ2YWxpZGF0ZURvY1Byb3BlcnRpZXNcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiIyNjViNTQ4OTMyNjk5ZjFlMDZlYTgzNjhhMjZlZTVkNWQyMGQ3OWVjYzM2MTgyYzZmNzk5ZDIxYjkwZWE0MmYxIiwic2VsZWN0ZWQiOiIyNjViNTQ4OTMyNjk5ZjFlMDZlYTgzNjhhMjZlZTVkNWQyMGQ3OWVjYzM2MTgyYzZmNzk5ZDIxYjkwZWE0MmYxIiwiY29uZmlybWVkIjp0cnVlfSwiW1widmFsaWRhdGVEb2NQcm9wZXJ0aWVzXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImVjYzMzMjE1ZjZlNWE3OTgzYjA4M2IyMmNmMTFkZDIyMzA4MjcwOTcyODU1YjM3MTQyNTBhOWVlMjZhZDBmZmMiLCJzZWxlY3RlZCI6ImVjYzMzMjE1ZjZlNWE3OTgzYjA4M2IyMmNmMTFkZDIyMzA4MjcwOTcyODU1YjM3MTQyNTBhOWVlMjZhZDBmZmMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ2YWxpZGF0ZURvY1Byb3BlcnRpZXNcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ2YWxpZGF0ZURvY1Byb3BlcnRpZXNcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInZhbGlkYXRlRG9jUHJvcGVydGllc1wiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInZhbGlkYXRlRG9jUHJvcGVydGllc1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiJhNjA3NDQwMDE2ZDY3NzFmMGI3ZTA3YThhYjY0NGI4M2NiNWM4NzgxNmZkYjAyMzc2MzcwNTgxZDgxNzE0NDU4Iiwic2VsZWN0ZWQiOiJhNjA3NDQwMDE2ZDY3NzFmMGI3ZTA3YThhYjY0NGI4M2NiNWM4NzgxNmZkYjAyMzc2MzcwNTgxZDgxNzE0NDU4IiwiY29uZmlybWVkIjp0cnVlfSwiW1widmFsaWRhdGVEb2NQcm9wZXJ0aWVzXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1widmFsaWRhdGVEb2NQcm9wZXJ0aWVzXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6ImEwNmUxYTZlYjA3OWVlY2IwODI1YWEyMTIxY2UxOWRhYzQ0Y2FhYzkxOTJhZDNiNDFhNWViN2RjMmVjMmIxNGUiLCJzZWxlY3RlZCI6ImEwNmUxYTZlYjA3OWVlY2IwODI1YWEyMTIxY2UxOWRhYzQ0Y2FhYzkxOTJhZDNiNDFhNWViN2RjMmVjMmIxNGUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ2YWxpZGF0ZURvY1Byb3BlcnRpZXNcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ2YWxpZGF0ZURvY1Byb3BlcnRpZXNcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiMGE5ZjU2NzQ4MTk1NWE4ZTBhNmMxOGM0NjIxYTk4M2U0NzE4ZWRhOGU0MzAxMWNmMGNiYWIyMTQ0MDFmZWUzYiIsInNlbGVjdGVkIjoiMGE5ZjU2NzQ4MTk1NWE4ZTBhNmMxOGM0NjIxYTk4M2U0NzE4ZWRhOGU0MzAxMWNmMGNiYWIyMTQ0MDFmZWUzYiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInZhbGlkYXRlRG9jUHJvcGVydGllc1wiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInZhbGlkYXRlRG9jUHJvcGVydGllc1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJiZmRmZDU5NzRiNGE0MmIyNzIwZDkxNzM3ZGQ3N2I4MmQzM2ZmZGMwOTc4MjYxYTUxZTJkNWEzOTg4MDljY2NjIiwic2VsZWN0ZWQiOiJiZmRmZDU5NzRiNGE0MmIyNzIwZDkxNzM3ZGQ3N2I4MmQzM2ZmZGMwOTc4MjYxYTUxZTJkNWEzOTg4MDljY2NjIiwiY29uZmlybWVkIjp0cnVlfSwiW1widmFsaWRhdGVEb2NQcm9wZXJ0aWVzXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1widmFsaWRhdGVEb2NQcm9wZXJ0aWVzXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiI0YWMwMjNiMWU3OGJhM2FjZTQ0MjA4MjE5NWM5ZTlhNGI1NjM2NDI1ODI5Y2E5Mjg2N2EyZTM1YzhmYjQ0ZmUzIiwic2VsZWN0ZWQiOiI0YWMwMjNiMWU3OGJhM2FjZTQ0MjA4MjE5NWM5ZTlhNGI1NjM2NDI1ODI5Y2E5Mjg2N2EyZTM1YzhmYjQ0ZmUzIiwiY29uZmlybWVkIjp0cnVlfSwiW1widmFsaWRhdGVEb2NQcm9wZXJ0aWVzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInZhbGlkYXRlRG9jUHJvcGVydGllc1wiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ2YWxpZGF0ZURvY1Byb3BlcnRpZXNcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInZhbGlkYXRlRG9jUHJvcGVydGllc1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInZhbGlkYXRlRG9jUHJvcGVydGllc1wiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjY2NzVmMDlkNDgwYjA4ZGQ3MmZmOTJjZWU3ZTBkMmZmYjMxOGEzODcyZjc2OWY0NTU5ZjUwOTU3MzJmMjQwYjkiLCJzZWxlY3RlZCI6IjY2NzVmMDlkNDgwYjA4ZGQ3MmZmOTJjZWU3ZTBkMmZmYjMxOGEzODcyZjc2OWY0NTU5ZjUwOTU3MzJmMjQwYjkiLCJjb25maXJtZWQiOnRydWV9fQ -->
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
