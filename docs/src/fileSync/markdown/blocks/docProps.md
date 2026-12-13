---
fileName: "[docProps.ts](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/fileSync/markdown/blocks/docProps.ts)"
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
# getDefaultComponentType
---
<!-- id:functionDescription -->
Resolves the default component kind for a source path.
<!-- /id:functionDescription -->
<!-- odm:description-hash:d930240e6335ef554c4cffd4f72030254cda3e0e8c4b55b19dad7aa87363a289 -->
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
<td style="vertical-align: middle;">The source path used to select root defaults.</td>
<!-- /id:propsTable.targetPath.desciption -->
</tr>
<!-- /id:propsTable.targetPath -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: string
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The configured or resolved default component kind.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:00f9837d230ee25b7b1e78bd51ebb54900dc50eb45360b9a62f29c1bf6f841fc -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
const result = getDefaultComponentType(targetPath);
// result: string
```
<!-- /id:example -->
<!-- odm:example-hash:22954748d424a3266b31a888ff6e65af0b63c00fe0ea37988c722ecf47abed64 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `getRootDefaults`, `resolveDefaultComponentType`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:f2f55c901f9a68af87359e36ff3aee6d764165920139da62e46d997755a1bcfb -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review. Observed throw messages: `Invalid component type default.`.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:6e54e97a7b1662c13f6f5dde065f331f65736aa47e4f3ef2ec9cde95de467408 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `../../../config`, `../../../config/docProperties`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:1dca93eff75daa67b3ed8887214ebfc42d28e437b6ebe3dcf6f2b9500dedfa21 -->



---
<br>
<br>


# getCustomDocDefaults
---
<!-- id:functionDescription -->
Resolves custom property defaults for a source path.
<!-- /id:functionDescription -->
<!-- odm:description-hash:1c7d80f71f8ab3acd1566e8caaa8ecad0bd456c718c00e2ea15ed75c4088aa16 -->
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
<td style="vertical-align: middle;">The source path used to select root defaults.</td>
<!-- /id:propsTable.targetPath.desciption -->
</tr>
<!-- /id:propsTable.targetPath -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Record&lt;string, DocPropertyValue&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The custom defaults with applicable root overrides.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:6d334f65e30a33a5718675a2edd0222ac6aa5cd56f0e21da84620a7aa950e639 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
const result = getCustomDocDefaults(targetPath);
// result: Record<string, DocPropertyValue>
```
<!-- /id:example -->
<!-- odm:example-hash:be89488abee58ec9b394e2c5d78fdab5493c66c34e3b0ed0710a399991b635d7 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `Object.entries`, `getRootDefaults`, `Object.hasOwn`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:c3dd074a1d96b2b9606beb3fc989ffa59d76c1876db6fdf60693da0981c3bfd0 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `../../../config`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:259ec3133ef16d05f8058a8a8ea7f9ab890792750dbf13e6de1ada7d3a38d5b1 -->



---
<br>
<br>


# buildSourceYamlProps
---
<!-- id:functionDescription -->
Builds source-derived YAML properties for a document.
<!-- /id:functionDescription -->
<!-- odm:description-hash:9a65342ae90f685e1d1db2ba9d3d426a31c26e8a1a774354aa9b8597aab570e3 -->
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
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;SourceYamlProps&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The source link and enabled author and where-used properties.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:4658e8be688d808b68be3bfff0b8a58d6198d89f3fed647f844493cdbefaf220 -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
const result = await buildSourceYamlProps(targetPath);
// result: SourceYamlProps
```
<!-- /id:example -->
<!-- odm:example-hash:f9d853b7c7f8d0f5e900a88ee881e8d91a8a5e27420505784b95194ce0ff977f -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `getRootDefaults`, `fileName.includes`, `mdSrcLink`, `joinPath`, `isDocPropertyValue`, `getSignedInAccountName`, `getWhereUsed`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:82d048e3d56b3e028c6865761f89f21de72cd334434e9ff15595ba6a1570a123 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review. Observed throw messages: `Invalid default value for document property "fileName".`, `Invalid generated value for document property "fileName".`.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:36b35238bbe7577f67c06ca64866fdff5620a46a2626adabe321eab53e9d5b8c -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `../../../config`, `..`, `../../paths`, `../../../config/docProperties`, `../../fileParsing`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:e8eae5bf7e8fe98b41360df784ec58805f137bae3515f7b743aa9a7b2f3f89a6 -->



---
<br>
<br>


# buildInitialDocProps
---
<!-- id:functionDescription -->
Builds and validates initial document properties for a source file.
<!-- /id:functionDescription -->
<!-- odm:description-hash:2827233e59bf37f30822c660ecbfef33de03f835f93907c28353fca1f7889c05 -->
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
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;DocProps&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The initial document properties.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:63b7ba6c9f1e7555491e8b871aca88554a2415a627117ae1876ec6bbbbb35521 -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
const result = await buildInitialDocProps(targetPath);
// result: DocProps
```
<!-- /id:example -->
<!-- odm:example-hash:baaef12c816b31953ad03efb0b1cdf7b9f5027e339cbc58bc76781b03b914510 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `buildSourceYamlProps`, `getRootDefaults`, `getDefaultComponentType`, `new Date().toISOString().slice`, `new Date().toISOString`, `getDocPropertyOptions(
      "componentType",
      DOC_PROPERTY_DEFINITIONS,
      COMPONENT_KINDS,
    ).filter`, `getDocPropertyOptions`, `inferComponentType`, `Object.entries`, `isDocPropertyValue`, `options.includes`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:2028d4ef62dbf285374c57d6395cae5c44d430185e529378e748371afbddda57 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review. Observed throw messages: `Invalid built-in document property default.`.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:b3a3a49f7729cdf2bdd621ce38fb8650ded8da279ad524072e3d33e9feb59359 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `../../../config`, `../../../types`, `../../../config/docProperties`, `../../tsParsing/componentInference`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:2e544092c08efec40db1c05e9ee3cf58170b5f1bda74d0ad8755a4c7fffc40d8 -->



---
<br>
<br>


# mdYAMLHeader
---
<!-- id:functionDescription -->
Renders document properties as a YAML frontmatter block.
<!-- /id:functionDescription -->
<!-- odm:description-hash:5ed1d3e1fc5783efb7491563d0fd580c689b10c0b1e22f6d9782ce77267a13e9 -->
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
<!-- id:propsTable.props -->
<tr>
<!-- id:propsTable.props.name -->
<td style="vertical-align: middle;"><code>props</code></td>
<!-- /id:propsTable.props.name -->
<!-- id:propsTable.props.type -->
<td style="vertical-align: middle; text-align: center;"><code>DocProps | SourceYamlProps</code></td>
<!-- /id:propsTable.props.type -->
<!-- id:propsTable.props.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.props.req -->
<!-- id:propsTable.props.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.props.default -->
<!-- id:propsTable.props.desciption -->
<td style="vertical-align: middle;">The document properties to render.</td>
<!-- /id:propsTable.props.desciption -->
</tr>
<!-- /id:propsTable.props -->
<!-- id:propsTable.existingYaml -->
<tr>
<!-- id:propsTable.existingYaml.name -->
<td style="vertical-align: middle;"><code>existingYaml</code></td>
<!-- /id:propsTable.existingYaml.name -->
<!-- id:propsTable.existingYaml.type -->
<td style="vertical-align: middle; text-align: center;"><code>YAML.Document<YAML.Alias, boolean> | YAML.Document<YAML.Scalar<unknown>, boolean> | YAML.Document<YAML.YAMLMap<unknown, unknown>, boolean> | YAML.Document<YAML.YAMLSeq<unknown>, boolean> | undefined</code></td>
<!-- /id:propsTable.existingYaml.type -->
<!-- id:propsTable.existingYaml.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.existingYaml.req -->
<!-- id:propsTable.existingYaml.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.existingYaml.default -->
<!-- id:propsTable.existingYaml.desciption -->
<td style="vertical-align: middle;">The existing YAML document to update, if any.</td>
<!-- /id:propsTable.existingYaml.desciption -->
</tr>
<!-- /id:propsTable.existingYaml -->
<!-- id:propsTable.lineEnding -->
<tr>
<!-- id:propsTable.lineEnding.name -->
<td style="vertical-align: middle;"><code>lineEnding</code></td>
<!-- /id:propsTable.lineEnding.name -->
<!-- id:propsTable.lineEnding.type -->
<td style="vertical-align: middle; text-align: center;"><code>"\n" | "\r\n"</code></td>
<!-- /id:propsTable.lineEnding.type -->
<!-- id:propsTable.lineEnding.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.lineEnding.req -->
<!-- id:propsTable.lineEnding.default -->
<td style="vertical-align: middle; text-align: center;"><code>"\n"</code></td>
<!-- /id:propsTable.lineEnding.default -->
<!-- id:propsTable.lineEnding.desciption -->
<td style="vertical-align: middle;">The line ending to use when updating existing YAML.</td>
<!-- /id:propsTable.lineEnding.desciption -->
</tr>
<!-- /id:propsTable.lineEnding -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: string
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The fenced YAML frontmatter.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:1193a5fc54c4b2d439fff83cad7f844136a2998c5aceca73081f58d1f41e7a18 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
const result = mdYAMLHeader(props, existingYaml, lineEnding);
// result: string
```
<!-- /id:example -->
<!-- odm:example-hash:f036ef496d5688427371e8b37d7be75e2ef3eabc25321ebff5217837afd1c8b1 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `YAML.stringify`, `updateYamlHeader`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:27810694819eae8f1834940364a2cc7d7814a7df1f83f1ff289bb9df51fcfc8b -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `yaml`, `./yamlHeader`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:0a0bf17a7289e2f263314e098facf0b37f68ef83f3a0205d2844a530c294e29b -->



---
<br>
<br>


# extractDocProps
---
<!-- id:functionDescription -->
Extracts property values from Markdown frontmatter or a parsed YAML document.
<!-- /id:functionDescription -->
<!-- odm:description-hash:df62063fb6f21e1fbe1cf231508d1cb4578406d450ac1658244ccabf514e5db0 -->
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
<!-- id:propsTable.markdown -->
<tr>
<!-- id:propsTable.markdown.name -->
<td style="vertical-align: middle;"><code>markdown</code></td>
<!-- /id:propsTable.markdown.name -->
<!-- id:propsTable.markdown.type -->
<td style="vertical-align: middle; text-align: center;"><code>string | YAML.Document<YAML.Alias, boolean> | YAML.Document<YAML.Scalar<unknown>, boolean> | YAML.Document<YAML.YAMLMap<unknown, unknown>, boolean> | YAML.Document<...></code></td>
<!-- /id:propsTable.markdown.type -->
<!-- id:propsTable.markdown.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.markdown.req -->
<!-- id:propsTable.markdown.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.markdown.default -->
<!-- id:propsTable.markdown.desciption -->
<td style="vertical-align: middle;">The Markdown content or parsed YAML document.</td>
<!-- /id:propsTable.markdown.desciption -->
</tr>
<!-- /id:propsTable.markdown -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Record&lt;string, unknown&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The parsed property object, or an empty object.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:959df33397b14c0c4783edea07d389e42f4e6fbfcd0489f745c89d36927d53bb -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
const result = extractDocProps(markdown);
// result: Record<string, unknown>
```
<!-- /id:example -->
<!-- odm:example-hash:a3807aece75a3b618a5126295d0f906eeaf2ac511fb44f08b8eac436b21aafca -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `YAML.parseDocument`, `FRONT_MATTER_REGEX.exec`, `doc.toJS`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:f754f557f81dbffc103d8c936ec919944533ff5efb97e9dd2e1799b32465a632 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `yaml`, `../../../config`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:1ccf35fbde85f5e8e4a512498baacf7c727ce8f6494e329e2fc0cfe329d0e1c2 -->



---
<br>
<br>


# resolveComponentKind
---
<!-- id:functionDescription -->
Matches a value against available component kinds without regard to case.
<!-- /id:functionDescription -->
<!-- odm:description-hash:6375e711b252b77fe752557e5e50e53708315ba92e82b795273ede4d673c8f28 -->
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
<td style="vertical-align: middle;">The value to match.</td>
<!-- /id:propsTable.value.desciption -->
</tr>
<!-- /id:propsTable.value -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: string | undefined
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The configured component kind, or undefined if unmatched.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:9f964115d1c603e4fedb80cf5d964f9e55b63c204f77f1d5e3b2b95615bf5619 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
const result = resolveComponentKind(value);
// result: string | undefined
```
<!-- /id:example -->
<!-- odm:example-hash:7b1354bab6adfcaefb355b19dfa4fc20b95fe738353672dff76de6ac85a67fd7 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `value.trim().toLowerCase`, `value.trim`, `kind.toLowerCase`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:fb981c65f0b45bdc12871e726a16ffa8c45ee28308d47c14425c23f23b727418 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `../../../config`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:259ec3133ef16d05f8058a8a8ea7f9ab890792750dbf13e6de1ada7d3a38d5b1 -->



---
<br>
<br>

<!-- odm:excluded-functions:W1sibm9ybWFsaXplUGxhdGZvcm0iLCIjIG5vcm1hbGl6ZVBsYXRmb3JtXG4tLS1cbjwhLS0gaWQ6ZnVuY3Rpb25EZXNjcmlwdGlvbiAtLT5cbk1hdGNoZXMgYSB2YWx1ZSBhZ2FpbnN0IGNvbmZpZ3VyZWQgcGxhdGZvcm1zIHdpdGhvdXQgcmVnYXJkIHRvIGNhc2UuXG48IS0tIC9pZDpmdW5jdGlvbkRlc2NyaXB0aW9uIC0tPlxuIyMgQXJndW1lbnRzXG4tLS1cbjwhLS0gaWQ6ZXh0ZW5kcyAtLT5cblxuPCEtLSAvaWQ6ZXh0ZW5kcyAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZSAtLT5cbjx0YWJsZT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFkZXIgLS0-XG48dHI-XG48IS0tIGlkOnByb3BzVGFibGUuaGVhZGVyLm5hbWUgLS0-XG48dGggc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPk5hbWU8L3RoPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIubmFtZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFkZXIudHlwZSAtLT5cbjx0aCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj5UeXBlPC90aD5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhZGVyLnR5cGUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuaGVhZGVyLnJlcXVpcmVkIC0tPlxuPHRoIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPlJlcXVpcmVkPC90aD5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhZGVyLnJlcXVpcmVkIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWRlci5kZWZhdWx0IC0tPlxuPHRoIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPkRlZmF1bHQ8L3RoPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIuZGVmYXVsdCAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFkZXIuZGVzY3JpcHRpb24gLS0-XG48dGggc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPkRlc2NyaXB0aW9uPC90aD5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhZGVyLmRlc2NyaXB0aW9uIC0tPlxuPC90cj5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhZGVyIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLnZhbHVlIC0tPlxuPHRyPlxuPCEtLSBpZDpwcm9wc1RhYmxlLnZhbHVlLm5hbWUgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPjxjb2RlPnZhbHVlPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLnZhbHVlLm5hbWUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUudmFsdWUudHlwZSAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj48Y29kZT5zdHJpbmcgfCB1bmRlZmluZWQ8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUudmFsdWUudHlwZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS52YWx1ZS5yZXEgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-dHJ1ZTwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS52YWx1ZS5yZXEgLS0-XG48IS0tIGlkOnByb3BzVGFibGUudmFsdWUuZGVmYXVsdCAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj48Y29kZT4tPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLnZhbHVlLmRlZmF1bHQgLS0-XG48IS0tIGlkOnByb3BzVGFibGUudmFsdWUuZGVzY2lwdGlvbiAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-VGhlIHBsYXRmb3JtIHZhbHVlIHRvIG1hdGNoLjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLnZhbHVlLmRlc2NpcHRpb24gLS0-XG48L3RyPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS52YWx1ZSAtLT5cbjwvdGFibGU-XG48IS0tIC9pZDpwcm9wc1RhYmxlIC0tPlxuXG48IS0tIGlkOnJldHVybnMgLS0-XG4jIyMgUmV0dXJuczogc3RyaW5nIHwgdW5kZWZpbmVkXG48IS0tIC9pZDpyZXR1cm5zIC0tPlxuPCEtLSBpZDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzIC0tPlxuVGhlIGNvbmZpZ3VyZWQgcGxhdGZvcm0sIG9yIHVuZGVmaW5lZCBpZiB1bm1hdGNoZWQuXG48IS0tIC9pZDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzIC0tPlxuPCEtLSBvZG06ZnVuY3Rpb24tZGV0YWlsLWhhc2g6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsczo4Mzc3OGNlYTJiM2YzOWZhMjBjMjFlMmE1NWExZTEwZDhiODY5NDA4MjNmYTkzZWJmMjkyMTY5OTNhMWZkMzcxIC0tPlxuXG48IS0tIGlkOmV4YW1wbGUgLS0-XG4jIyMgVXNhZ2UgZXhhbXBsZVxuXG5gYGB0c1xuLy8gUmVwbGFjZSBhcmd1bWVudCBwbGFjZWhvbGRlcnMgd2l0aCB2YWx1ZXMgZnJvbSB5b3VyIGFwcGxpY2F0aW9uLlxuLy8gdmFsdWU6IHN0cmluZyB8IHVuZGVmaW5lZCAocmVxdWlyZWQpIC0gVGhlIHBsYXRmb3JtIHZhbHVlIHRvIG1hdGNoLlxuY29uc3QgcmVzdWx0ID0gbm9ybWFsaXplUGxhdGZvcm0odmFsdWUpO1xuLy8gcmVzdWx0OiBzdHJpbmcgfCB1bmRlZmluZWRcbmBgYFxuPCEtLSAvaWQ6ZXhhbXBsZSAtLT5cbjwhLS0gb2RtOmV4YW1wbGUtaGFzaDphMzFjNGQ3ODM5MWFiYTZiNWY3N2NlNTJjZWFmYmY1ZTZkMDIwZDIxYmZkMDcxOWMyMGJjMzllODNiOTVjOTJjIC0tPlxuXG4jIyMgU2lkZSBlZmZlY3RzXG5cbjwhLS0gaWQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHMgLS0-XG5OZWVkcyByZXZpZXcuIE9ic2VydmVkIGNhbGxzOiBgdmFsdWU_LnRyaW0oKS50b0xvd2VyQ2FzZWAsIGB2YWx1ZT8udHJpbWAsIGBwbGF0Zm9ybS50b0xvd2VyQ2FzZWAuXG48IS0tIC9pZDpmdW5jdGlvbi1zaWRlRWZmZWN0cyAtLT5cbjwhLS0gb2RtOmZ1bmN0aW9uLWRldGFpbC1oYXNoOmZ1bmN0aW9uLXNpZGVFZmZlY3RzOmUzMGIwZWNlZWI4Y2QzMzk0YzJmYmNlNDYyZmI4YTAxODVkMDQ4MjY1OWRjMjE5OWRkMzI4NjU1Y2VmMGQ1OTUgLS0-XG5cbiMjIyBGYWlsdXJlIGJlaGF2aW9yXG5cbjwhLS0gaWQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yIC0tPlxuTmVlZHMgcmV2aWV3LlxuPCEtLSAvaWQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yIC0tPlxuPCEtLSBvZG06ZnVuY3Rpb24tZGV0YWlsLWhhc2g6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yOmMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIgLS0-XG5cbiMjIyBFbnZpcm9ubWVudFxuXG48IS0tIGlkOmZ1bmN0aW9uLWVudmlyb25tZW50IC0tPlxuTmVlZHMgcmV2aWV3LiBPYnNlcnZlZCBpbXBvcnRzOiBgLi4vLi4vLi4vY29uZmlnYC5cbjwhLS0gL2lkOmZ1bmN0aW9uLWVudmlyb25tZW50IC0tPlxuPCEtLSBvZG06ZnVuY3Rpb24tZGV0YWlsLWhhc2g6ZnVuY3Rpb24tZW52aXJvbm1lbnQ6MjU5ZWMzMTMzZWYxNmQwNWY4MDU4YThhOGVhN2Y5YWI4OTA3OTI3NTBkYmYxM2U2ZGUxYWRhN2QzYTM4ZDViMSAtLT5cblxuXG4tLS1cbjxicj5cbjxicj5cblxuXG4iXSxbIm5vcm1hbGl6ZURvY1N0YXR1cyIsIiMgbm9ybWFsaXplRG9jU3RhdHVzXG4tLS1cbjwhLS0gaWQ6ZnVuY3Rpb25EZXNjcmlwdGlvbiAtLT5cbk1hdGNoZXMgYSB2YWx1ZSBhZ2FpbnN0IGNvbmZpZ3VyZWQgZG9jdW1lbnQgc3RhdHVzZXMgd2l0aG91dCByZWdhcmQgdG8gY2FzZS5cbjwhLS0gL2lkOmZ1bmN0aW9uRGVzY3JpcHRpb24gLS0-XG4jIyBBcmd1bWVudHNcbi0tLVxuPCEtLSBpZDpleHRlbmRzIC0tPlxuXG48IS0tIC9pZDpleHRlbmRzIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlIC0tPlxuPHRhYmxlPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWRlciAtLT5cbjx0cj5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFkZXIubmFtZSAtLT5cbjx0aCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-TmFtZTwvdGg-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmhlYWRlci5uYW1lIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWRlci50eXBlIC0tPlxuPHRoIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPlR5cGU8L3RoPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIudHlwZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFkZXIucmVxdWlyZWQgLS0-XG48dGggc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-UmVxdWlyZWQ8L3RoPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIucmVxdWlyZWQgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuaGVhZGVyLmRlZmF1bHQgLS0-XG48dGggc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-RGVmYXVsdDwvdGg-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmhlYWRlci5kZWZhdWx0IC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWRlci5kZXNjcmlwdGlvbiAtLT5cbjx0aCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-RGVzY3JpcHRpb248L3RoPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIuZGVzY3JpcHRpb24gLS0-XG48L3RyPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIgLS0-XG48IS0tIGlkOnByb3BzVGFibGUudmFsdWUgLS0-XG48dHI-XG48IS0tIGlkOnByb3BzVGFibGUudmFsdWUubmFtZSAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-PGNvZGU-dmFsdWU8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUudmFsdWUubmFtZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS52YWx1ZS50eXBlIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPnN0cmluZyB8IHVuZGVmaW5lZDwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS52YWx1ZS50eXBlIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLnZhbHVlLnJlcSAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj48Y29kZT50cnVlPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLnZhbHVlLnJlcSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS52YWx1ZS5kZWZhdWx0IC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPi08L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUudmFsdWUuZGVmYXVsdCAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS52YWx1ZS5kZXNjaXB0aW9uIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTtcIj5UaGUgc3RhdHVzIHZhbHVlIHRvIG1hdGNoLjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLnZhbHVlLmRlc2NpcHRpb24gLS0-XG48L3RyPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS52YWx1ZSAtLT5cbjwvdGFibGU-XG48IS0tIC9pZDpwcm9wc1RhYmxlIC0tPlxuXG48IS0tIGlkOnJldHVybnMgLS0-XG4jIyMgUmV0dXJuczogc3RyaW5nIHwgdW5kZWZpbmVkXG48IS0tIC9pZDpyZXR1cm5zIC0tPlxuPCEtLSBpZDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzIC0tPlxuVGhlIGNvbmZpZ3VyZWQgc3RhdHVzLCBvciB1bmRlZmluZWQgaWYgdW5tYXRjaGVkLlxuPCEtLSAvaWQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlscyAtLT5cbjwhLS0gb2RtOmZ1bmN0aW9uLWRldGFpbC1oYXNoOmZ1bmN0aW9uLXJldHVybkRldGFpbHM6ZjEyOWFmYTUxYzk4MzE3MDIyNzE4OWNlOGVlOTQ3NjcxOGRkYzhlZDM5YjExZDMwZGJiMTM0MWY4NWYwYjdmOCAtLT5cblxuPCEtLSBpZDpleGFtcGxlIC0tPlxuIyMjIFVzYWdlIGV4YW1wbGVcblxuYGBgdHNcbi8vIFJlcGxhY2UgYXJndW1lbnQgcGxhY2Vob2xkZXJzIHdpdGggdmFsdWVzIGZyb20geW91ciBhcHBsaWNhdGlvbi5cbi8vIHZhbHVlOiBzdHJpbmcgfCB1bmRlZmluZWQgKHJlcXVpcmVkKSAtIFRoZSBzdGF0dXMgdmFsdWUgdG8gbWF0Y2guXG5jb25zdCByZXN1bHQgPSBub3JtYWxpemVEb2NTdGF0dXModmFsdWUpO1xuLy8gcmVzdWx0OiBzdHJpbmcgfCB1bmRlZmluZWRcbmBgYFxuPCEtLSAvaWQ6ZXhhbXBsZSAtLT5cbjwhLS0gb2RtOmV4YW1wbGUtaGFzaDo4NjNkNmEzZjM4OWZjMDhhZTQxY2MwYjVhYTM0MmE2NDEzMzUwZGJjYjhjZTQwOTVjMjA4NzVkNzQ3YjU2MDc5IC0tPlxuXG4jIyMgU2lkZSBlZmZlY3RzXG5cbjwhLS0gaWQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHMgLS0-XG5OZWVkcyByZXZpZXcuIE9ic2VydmVkIGNhbGxzOiBgdmFsdWU_LnRyaW0oKS50b0xvd2VyQ2FzZWAsIGB2YWx1ZT8udHJpbWAsIGBzdGF0dXMudG9Mb3dlckNhc2VgLlxuPCEtLSAvaWQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHMgLS0-XG48IS0tIG9kbTpmdW5jdGlvbi1kZXRhaWwtaGFzaDpmdW5jdGlvbi1zaWRlRWZmZWN0czo5NmVhM2NhZTY3ODg3MDllNTUxYWExMDhjMWNiMmE0NzY1N2QxN2JjYjgyZDA3MjkyYmY1ODc4ODI2YTA3NTAzIC0tPlxuXG4jIyMgRmFpbHVyZSBiZWhhdmlvclxuXG48IS0tIGlkOmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvciAtLT5cbk5lZWRzIHJldmlldy5cbjwhLS0gL2lkOmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvciAtLT5cbjwhLS0gb2RtOmZ1bmN0aW9uLWRldGFpbC1oYXNoOmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvcjpjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIC0tPlxuXG4jIyMgRW52aXJvbm1lbnRcblxuPCEtLSBpZDpmdW5jdGlvbi1lbnZpcm9ubWVudCAtLT5cbk5lZWRzIHJldmlldy4gT2JzZXJ2ZWQgaW1wb3J0czogYC4uLy4uLy4uL2NvbmZpZ2AuXG48IS0tIC9pZDpmdW5jdGlvbi1lbnZpcm9ubWVudCAtLT5cbjwhLS0gb2RtOmZ1bmN0aW9uLWRldGFpbC1oYXNoOmZ1bmN0aW9uLWVudmlyb25tZW50OjI1OWVjMzEzM2VmMTZkMDVmODA1OGE4YThlYTdmOWFiODkwNzkyNzUwZGJmMTNlNmRlMWFkYTdkM2EzOGQ1YjEgLS0-XG5cblxuLS0tXG48YnI-XG48YnI-XG5cbiJdXQ -->
<!-- component-type:generic -->

<!-- odm:generated-baseline:eyJbXCJnZXREZWZhdWx0Q29tcG9uZW50VHlwZVwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjYyNDMwODhkNmE5YjE1MTg5MGZhOTliOGFjMDQ5NWE0MzBjOGE0MmVmYmM0NmNiNDY5ZjM3NTNhM2UzZjdhNzgiLCJzZWxlY3RlZCI6IjYyNDMwODhkNmE5YjE1MTg5MGZhOTliOGFjMDQ5NWE0MzBjOGE0MmVmYmM0NmNiNDY5ZjM3NTNhM2UzZjdhNzgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREZWZhdWx0Q29tcG9uZW50VHlwZVwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJkOTMwMjQwZTYzMzVlZjU1NGM0Y2ZmZDRmNzIwMzAyNTRjZGEzZTBlOGM0YjU1YjE5ZGFkN2FhODczNjNhMjg5Iiwic2VsZWN0ZWQiOiJkOTMwMjQwZTYzMzVlZjU1NGM0Y2ZmZDRmNzIwMzAyNTRjZGEzZTBlOGM0YjU1YjE5ZGFkN2FhODczNjNhMjg5IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RGVmYXVsdENvbXBvbmVudFR5cGVcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREZWZhdWx0Q29tcG9uZW50VHlwZVwiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RGVmYXVsdENvbXBvbmVudFR5cGVcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREZWZhdWx0Q29tcG9uZW50VHlwZVwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiJiMjY1NTc5NTkzMWY3NTZmZTI0NjQzMzg2NmYyZjYzNzI1Mzg5MDYwNmY3MDJlODdhMDg4MGQ1MTE4ODYyYjNlIiwic2VsZWN0ZWQiOiJiMjY1NTc5NTkzMWY3NTZmZTI0NjQzMzg2NmYyZjYzNzI1Mzg5MDYwNmY3MDJlODdhMDg4MGQ1MTE4ODYyYjNlIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RGVmYXVsdENvbXBvbmVudFR5cGVcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREZWZhdWx0Q29tcG9uZW50VHlwZVwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiI1NmY1MzYzZGM4YmU0MmFiOTQxOGNhZTA3MTQ0MmViNjdjMTA0OTk0MWMyNGZjMzNjMzRhZmJiMjM1YzlhZjAzIiwic2VsZWN0ZWQiOiI1NmY1MzYzZGM4YmU0MmFiOTQxOGNhZTA3MTQ0MmViNjdjMTA0OTk0MWMyNGZjMzNjMzRhZmJiMjM1YzlhZjAzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RGVmYXVsdENvbXBvbmVudFR5cGVcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREZWZhdWx0Q29tcG9uZW50VHlwZVwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMGY5ODM3ZDIzMGVlMjViN2IxZTc4YmQ1MWViYjU0OTAwZGM1MGViNDUzNjBiOWE2MmYyOWMxYmY2Zjg0MWZjIiwic2VsZWN0ZWQiOiIwMGY5ODM3ZDIzMGVlMjViN2IxZTc4YmQ1MWViYjU0OTAwZGM1MGViNDUzNjBiOWE2MmYyOWMxYmY2Zjg0MWZjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RGVmYXVsdENvbXBvbmVudFR5cGVcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREZWZhdWx0Q29tcG9uZW50VHlwZVwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIyMjk1NDc0OGQ0MjRhMzI2NmIzMWE4ODhmZjZlNjVhZjBiNjNjMDBmZTBlYTM3OTg4YzcyMmVjZjQ3YWJlZDY0Iiwic2VsZWN0ZWQiOiIyMjk1NDc0OGQ0MjRhMzI2NmIzMWE4ODhmZjZlNjVhZjBiNjNjMDBmZTBlYTM3OTg4YzcyMmVjZjQ3YWJlZDY0IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RGVmYXVsdENvbXBvbmVudFR5cGVcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREZWZhdWx0Q29tcG9uZW50VHlwZVwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiZjJmNTVjOTAxZjlhNjhhZjg3MzU5ZTM2ZmYzYWVlNmQ3NjQxNjU5MjAxMzlkYTYyZTQ2ZDk5Nzc1NWExYmNmYiIsInNlbGVjdGVkIjoiZjJmNTVjOTAxZjlhNjhhZjg3MzU5ZTM2ZmYzYWVlNmQ3NjQxNjU5MjAxMzlkYTYyZTQ2ZDk5Nzc1NWExYmNmYiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERlZmF1bHRDb21wb25lbnRUeXBlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERlZmF1bHRDb21wb25lbnRUeXBlXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiNmU1NGU5N2E3YjE2NjJjMTNmNmY1ZGRlMDY1ZjMzMWY2NTczNmFhNDdlNGYzZWYyZWM5Y2RlOTVkZTQ2NzQwOCIsInNlbGVjdGVkIjoiNmU1NGU5N2E3YjE2NjJjMTNmNmY1ZGRlMDY1ZjMzMWY2NTczNmFhNDdlNGYzZWYyZWM5Y2RlOTVkZTQ2NzQwOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERlZmF1bHRDb21wb25lbnRUeXBlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREZWZhdWx0Q29tcG9uZW50VHlwZVwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMWRjYTkzZWZmNzVkYWE2N2IzZWQ4ODg3MjE0ZWJmYzQyZDI4ZTQzN2I2ZWJlM2RjZjZmMmI5NTAwZGVkZmEyMSIsInNlbGVjdGVkIjoiMWRjYTkzZWZmNzVkYWE2N2IzZWQ4ODg3MjE0ZWJmYzQyZDI4ZTQzN2I2ZWJlM2RjZjZmMmI5NTAwZGVkZmEyMSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERlZmF1bHRDb21wb25lbnRUeXBlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsInNlbGVjdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEN1c3RvbURvY0RlZmF1bHRzXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiYjgwNzJlMTRlYmE1Y2NlYWNlZTgzNWQ0ZGUyYmU2ZTY5NmUwNjU0OTJlMDdhY2NmZjE0OWQwNDI5NzUxOTVkYSIsInNlbGVjdGVkIjoiYjgwNzJlMTRlYmE1Y2NlYWNlZTgzNWQ0ZGUyYmU2ZTY5NmUwNjU0OTJlMDdhY2NmZjE0OWQwNDI5NzUxOTVkYSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEN1c3RvbURvY0RlZmF1bHRzXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjFjN2Q4MGY3MWY4YWIzYWNkMTU2NmU4Y2FhYThlY2FkMGJkNDU2YzcxOGMwMGUyZWExNWVkNzVjNDA4OGFhMTYiLCJzZWxlY3RlZCI6IjFjN2Q4MGY3MWY4YWIzYWNkMTU2NmU4Y2FhYThlY2FkMGJkNDU2YzcxOGMwMGUyZWExNWVkNzVjNDA4OGFhMTYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRDdXN0b21Eb2NEZWZhdWx0c1wiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEN1c3RvbURvY0RlZmF1bHRzXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRDdXN0b21Eb2NEZWZhdWx0c1wiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEN1c3RvbURvY0RlZmF1bHRzXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6ImIyNjU1Nzk1OTMxZjc1NmZlMjQ2NDMzODY2ZjJmNjM3MjUzODkwNjA2ZjcwMmU4N2EwODgwZDUxMTg4NjJiM2UiLCJzZWxlY3RlZCI6ImIyNjU1Nzk1OTMxZjc1NmZlMjQ2NDMzODY2ZjJmNjM3MjUzODkwNjA2ZjcwMmU4N2EwODgwZDUxMTg4NjJiM2UiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRDdXN0b21Eb2NEZWZhdWx0c1wiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEN1c3RvbURvY0RlZmF1bHRzXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjcwMzdkODFmZDA0Y2NkOWY3NWE1MDY4MTkwZGQ1YTlhYmMzMGQwMDNjYWU0ZThlODY4ZGFmNjQxNmY0YmJmYzIiLCJzZWxlY3RlZCI6IjcwMzdkODFmZDA0Y2NkOWY3NWE1MDY4MTkwZGQ1YTlhYmMzMGQwMDNjYWU0ZThlODY4ZGFmNjQxNmY0YmJmYzIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRDdXN0b21Eb2NEZWZhdWx0c1wiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEN1c3RvbURvY0RlZmF1bHRzXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6IjZkMzM0ZjY1ZTMwYTMzYTU3MTg2NzVhMmVkZDAyMjJhYzZhYTVjZDU2ZjBlMjFkYTg0NjIwYTdhYTk1MGU2MzkiLCJzZWxlY3RlZCI6IjZkMzM0ZjY1ZTMwYTMzYTU3MTg2NzVhMmVkZDAyMjJhYzZhYTVjZDU2ZjBlMjFkYTg0NjIwYTdhYTk1MGU2MzkiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRDdXN0b21Eb2NEZWZhdWx0c1wiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEN1c3RvbURvY0RlZmF1bHRzXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6ImJlODk0ODhhYmVlNThlYzliMzk0ZTJjNWQ3OGZkYWI1NDkzYzY2YzM0ZTNiMGVkMDcxMGEzOTk5OTFiNjM1ZDciLCJzZWxlY3RlZCI6ImJlODk0ODhhYmVlNThlYzliMzk0ZTJjNWQ3OGZkYWI1NDkzYzY2YzM0ZTNiMGVkMDcxMGEzOTk5OTFiNjM1ZDciLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRDdXN0b21Eb2NEZWZhdWx0c1wiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEN1c3RvbURvY0RlZmF1bHRzXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJjM2RkMDc0YTFkOTZiMmI5NjA2YmViM2ZjOTg5ZmZhNTlkNzZjMTg3NmRiNmZkZjYwNjkzZGEwOTgxYzNiZmQwIiwic2VsZWN0ZWQiOiJjM2RkMDc0YTFkOTZiMmI5NjA2YmViM2ZjOTg5ZmZhNTlkNzZjMTg3NmRiNmZkZjYwNjkzZGEwOTgxYzNiZmQwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0Q3VzdG9tRG9jRGVmYXVsdHNcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0Q3VzdG9tRG9jRGVmYXVsdHNcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0Q3VzdG9tRG9jRGVmYXVsdHNcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEN1c3RvbURvY0RlZmF1bHRzXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIyNTllYzMxMzNlZjE2ZDA1ZjgwNThhOGE4ZWE3ZjlhYjg5MDc5Mjc1MGRiZjEzZTZkZTFhZGE3ZDNhMzhkNWIxIiwic2VsZWN0ZWQiOiIyNTllYzMxMzNlZjE2ZDA1ZjgwNThhOGE4ZWE3ZjlhYjg5MDc5Mjc1MGRiZjEzZTZkZTFhZGE3ZDNhMzhkNWIxIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0Q3VzdG9tRG9jRGVmYXVsdHNcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4Iiwic2VsZWN0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYnVpbGRTb3VyY2VZYW1sUHJvcHNcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiI3OWVmYTJlNTE2YjRhNTVlOGM5ODU1ZjI2M2ZhNmQyOTEwMmUzNzBlNGQ2ODMwYTQ5NWM4MjA2OWY3YWY5NTM4Iiwic2VsZWN0ZWQiOiI3OWVmYTJlNTE2YjRhNTVlOGM5ODU1ZjI2M2ZhNmQyOTEwMmUzNzBlNGQ2ODMwYTQ5NWM4MjA2OWY3YWY5NTM4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYnVpbGRTb3VyY2VZYW1sUHJvcHNcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiOWE2NTM0MmFlOTBmNjg1ZTFkMWRiMmJhOWQzZDQyNmEzMWMyNmU4YTFhNzc0MzU0YWE5Yjg1OTdhYWI1NzBlMyIsInNlbGVjdGVkIjoiOWE2NTM0MmFlOTBmNjg1ZTFkMWRiMmJhOWQzZDQyNmEzMWMyNmU4YTFhNzc0MzU0YWE5Yjg1OTdhYWI1NzBlMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImJ1aWxkU291cmNlWWFtbFByb3BzXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYnVpbGRTb3VyY2VZYW1sUHJvcHNcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImJ1aWxkU291cmNlWWFtbFByb3BzXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYnVpbGRTb3VyY2VZYW1sUHJvcHNcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiYjFhY2FiYTJjZmYwNjkxMDljNTc0ZWE4YTk1MWI5MTNmOWNjZjQzMjVmOTk5NTI1NzM1YTY2ODFiOTdmZWEwNyIsInNlbGVjdGVkIjoiYjFhY2FiYTJjZmYwNjkxMDljNTc0ZWE4YTk1MWI5MTNmOWNjZjQzMjVmOTk5NTI1NzM1YTY2ODFiOTdmZWEwNyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImJ1aWxkU291cmNlWWFtbFByb3BzXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYnVpbGRTb3VyY2VZYW1sUHJvcHNcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiNWQxN2JkMThkZjMxNzMxZmU1ZDdhZmIxMzRiNjgwYjU2YmVhMzkxOGQ2ZWM5N2NhY2YwNGY0YWU3NzMzMzIzNCIsInNlbGVjdGVkIjoiNWQxN2JkMThkZjMxNzMxZmU1ZDdhZmIxMzRiNjgwYjU2YmVhMzkxOGQ2ZWM5N2NhY2YwNGY0YWU3NzMzMzIzNCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImJ1aWxkU291cmNlWWFtbFByb3BzXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYnVpbGRTb3VyY2VZYW1sUHJvcHNcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNDY1OGU4YmU2ODhkODA4YjY4YmUzYmZmZjBiOGE1OGQ2MTk4ZDg5ZjNmZWQ2NDdmODQ0NDkzY2RiZWZhZjIyMCIsInNlbGVjdGVkIjoiNDY1OGU4YmU2ODhkODA4YjY4YmUzYmZmZjBiOGE1OGQ2MTk4ZDg5ZjNmZWQ2NDdmODQ0NDkzY2RiZWZhZjIyMCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImJ1aWxkU291cmNlWWFtbFByb3BzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYnVpbGRTb3VyY2VZYW1sUHJvcHNcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiZjlkODUzYjdjN2Y4ZDBmNWU5MDBhODhlZTg4MWU4ZDkxYThhNWUyNzQyMDUwNTc4NGI5NTE5NGNlMGZmOTc3ZiIsInNlbGVjdGVkIjoiZjlkODUzYjdjN2Y4ZDBmNWU5MDBhODhlZTg4MWU4ZDkxYThhNWUyNzQyMDUwNTc4NGI5NTE5NGNlMGZmOTc3ZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImJ1aWxkU291cmNlWWFtbFByb3BzXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYnVpbGRTb3VyY2VZYW1sUHJvcHNcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjgyZDA0OGUzZDU2YjNlMDI4YzY4NjU3NjFmODlmMjFkZTcyY2QzMzQ0MzRlOWZmMTU1OTViYTZhMTU3MGExMjMiLCJzZWxlY3RlZCI6IjgyZDA0OGUzZDU2YjNlMDI4YzY4NjU3NjFmODlmMjFkZTcyY2QzMzQ0MzRlOWZmMTU1OTViYTZhMTU3MGExMjMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJidWlsZFNvdXJjZVlhbWxQcm9wc1wiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJidWlsZFNvdXJjZVlhbWxQcm9wc1wiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjM2YjM1MjM4YmJlNzU3N2Y2N2MwNmNhNjQ4NjZmZGZmNTYyMGE0NmEyNjI2YWRhYmUzMjFlYWI1M2U5ZDViOGMiLCJzZWxlY3RlZCI6IjM2YjM1MjM4YmJlNzU3N2Y2N2MwNmNhNjQ4NjZmZGZmNTYyMGE0NmEyNjI2YWRhYmUzMjFlYWI1M2U5ZDViOGMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJidWlsZFNvdXJjZVlhbWxQcm9wc1wiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYnVpbGRTb3VyY2VZYW1sUHJvcHNcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImU4ZWFlNWJmN2U4ZmU5OGI0MTM2MGRmNzg0ZWM1ODgwNWYxMzdiYWUzNTE1ZjdiNzQzYWE5YTdiMmYzZjg5YTYiLCJzZWxlY3RlZCI6ImU4ZWFlNWJmN2U4ZmU5OGI0MTM2MGRmNzg0ZWM1ODgwNWYxMzdiYWUzNTE1ZjdiNzQzYWE5YTdiMmYzZjg5YTYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJidWlsZFNvdXJjZVlhbWxQcm9wc1wiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJzZWxlY3RlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJidWlsZEluaXRpYWxEb2NQcm9wc1wiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6ImFkNjFjMTQ0ZTU2MTRmZmQ1MTA2YzA2ODhhY2NmNzc5NjEzMzlhOWJkYjYxYWNlZDdiMGI0YjMyMGU5NmZhNmUiLCJzZWxlY3RlZCI6ImFkNjFjMTQ0ZTU2MTRmZmQ1MTA2YzA2ODhhY2NmNzc5NjEzMzlhOWJkYjYxYWNlZDdiMGI0YjMyMGU5NmZhNmUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJidWlsZEluaXRpYWxEb2NQcm9wc1wiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiIyODI3MjMzZTU5YmYzN2YzMDgyMmM2NjBlY2JmZWYzM2RlMDNmODM1ZjkzOTA3YzI4MzUzZmNhMWY3ODg5YzA1Iiwic2VsZWN0ZWQiOiIyODI3MjMzZTU5YmYzN2YzMDgyMmM2NjBlY2JmZWYzM2RlMDNmODM1ZjkzOTA3YzI4MzUzZmNhMWY3ODg5YzA1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYnVpbGRJbml0aWFsRG9jUHJvcHNcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJidWlsZEluaXRpYWxEb2NQcm9wc1wiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYnVpbGRJbml0aWFsRG9jUHJvcHNcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJidWlsZEluaXRpYWxEb2NQcm9wc1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiJiMWFjYWJhMmNmZjA2OTEwOWM1NzRlYThhOTUxYjkxM2Y5Y2NmNDMyNWY5OTk1MjU3MzVhNjY4MWI5N2ZlYTA3Iiwic2VsZWN0ZWQiOiJiMWFjYWJhMmNmZjA2OTEwOWM1NzRlYThhOTUxYjkxM2Y5Y2NmNDMyNWY5OTk1MjU3MzVhNjY4MWI5N2ZlYTA3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYnVpbGRJbml0aWFsRG9jUHJvcHNcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJidWlsZEluaXRpYWxEb2NQcm9wc1wiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIyMDBmMWI2MmNkYjMzN2E3YzI4NzI1OTE3ZGE0YjlhNDRjMTk4OWVmNjM0YjdjMzVkZTU5NTM3NTZiNzliYzY3Iiwic2VsZWN0ZWQiOiIyMDBmMWI2MmNkYjMzN2E3YzI4NzI1OTE3ZGE0YjlhNDRjMTk4OWVmNjM0YjdjMzVkZTU5NTM3NTZiNzliYzY3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYnVpbGRJbml0aWFsRG9jUHJvcHNcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJidWlsZEluaXRpYWxEb2NQcm9wc1wiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI2M2I3YmE2YzlmMWU3NTU1NDkxZThiODcxYWNhODg1NTRhMjQxNWE2MjcxMTdhZTE4NzZlYzZiYmJiYjM1NTIxIiwic2VsZWN0ZWQiOiI2M2I3YmE2YzlmMWU3NTU1NDkxZThiODcxYWNhODg1NTRhMjQxNWE2MjcxMTdhZTE4NzZlYzZiYmJiYjM1NTIxIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYnVpbGRJbml0aWFsRG9jUHJvcHNcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJidWlsZEluaXRpYWxEb2NQcm9wc1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJiYWFlZjEyYzgxNmIzMTk1M2FkMDNlZmIwYjFjZGY3YjlmNTAyN2UzMzljYmM1OGJjNzY3ODFiMDNiOTE0NTEwIiwic2VsZWN0ZWQiOiJiYWFlZjEyYzgxNmIzMTk1M2FkMDNlZmIwYjFjZGY3YjlmNTAyN2UzMzljYmM1OGJjNzY3ODFiMDNiOTE0NTEwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYnVpbGRJbml0aWFsRG9jUHJvcHNcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJidWlsZEluaXRpYWxEb2NQcm9wc1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMjAyOGQ0ZWY2MmRiZjI4NTM3NGM1N2Q2Mzk1Y2FlNWM0NGQ0MzAxODVlNTI5Mzc4ZTc0ODM3MWFmYmRkZGE1NyIsInNlbGVjdGVkIjoiMjAyOGQ0ZWY2MmRiZjI4NTM3NGM1N2Q2Mzk1Y2FlNWM0NGQ0MzAxODVlNTI5Mzc4ZTc0ODM3MWFmYmRkZGE1NyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImJ1aWxkSW5pdGlhbERvY1Byb3BzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImJ1aWxkSW5pdGlhbERvY1Byb3BzXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYjNhM2E0OWY3NzI5Y2RmMmJkZDYyMWNlMzhmYjg2NTBkZWQ4ZGEyNzlhZDUyNDA3MmUzZDMzZTlmZWI1OTM1OSIsInNlbGVjdGVkIjoiYjNhM2E0OWY3NzI5Y2RmMmJkZDYyMWNlMzhmYjg2NTBkZWQ4ZGEyNzlhZDUyNDA3MmUzZDMzZTlmZWI1OTM1OSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImJ1aWxkSW5pdGlhbERvY1Byb3BzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJidWlsZEluaXRpYWxEb2NQcm9wc1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMmU1NDQwOTJjMDhlZmVjNDBkYjFjMDVlOWVlM2NmNTgxNzBiNWYxYmRhNzRkMGFkODc1NWE0YzdmZmZjNDBkOCIsInNlbGVjdGVkIjoiMmU1NDQwOTJjMDhlZmVjNDBkYjFjMDVlOWVlM2NmNTgxNzBiNWYxYmRhNzRkMGFkODc1NWE0YzdmZmZjNDBkOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImJ1aWxkSW5pdGlhbERvY1Byb3BzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsInNlbGVjdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1kWUFNTEhlYWRlclwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjM3NTI0YWI1YjMxZjg2NTM1YmJiYWMxMmMyZjdkMTYxMjRmYmM1MGRiNDNlNGU3Zjk3OThiYTEwMjM1NTk1MzMiLCJzZWxlY3RlZCI6IjM3NTI0YWI1YjMxZjg2NTM1YmJiYWMxMmMyZjdkMTYxMjRmYmM1MGRiNDNlNGU3Zjk3OThiYTEwMjM1NTk1MzMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtZFlBTUxIZWFkZXJcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiNWVkMWQzZTFmYzU3ODNlZmI3NDkxNTYzZDBmZDU4MGM2ODliMTBjMGIxZTIyZjZkOTc4MmNlNzcyNjdhMTNlOSIsInNlbGVjdGVkIjoiNWVkMWQzZTFmYzU3ODNlZmI3NDkxNTYzZDBmZDU4MGM2ODliMTBjMGIxZTIyZjZkOTc4MmNlNzcyNjdhMTNlOSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1kWUFNTEhlYWRlclwiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1kWUFNTEhlYWRlclwiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWRZQU1MSGVhZGVyXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWRZQU1MSGVhZGVyXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6IjkzMTNhZGRhNjQ1ZjU1NGU5MzNlN2VlYzkxNjE5Mzk1OTk3NzU2Njc4MzcxMWQzOTdmZjdlY2Y4NTIzYzVlMzYiLCJzZWxlY3RlZCI6IjkzMTNhZGRhNjQ1ZjU1NGU5MzNlN2VlYzkxNjE5Mzk1OTk3NzU2Njc4MzcxMWQzOTdmZjdlY2Y4NTIzYzVlMzYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtZFlBTUxIZWFkZXJcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtZFlBTUxIZWFkZXJcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiNTZmNTM2M2RjOGJlNDJhYjk0MThjYWUwNzE0NDJlYjY3YzEwNDk5NDFjMjRmYzMzYzM0YWZiYjIzNWM5YWYwMyIsInNlbGVjdGVkIjoiNTZmNTM2M2RjOGJlNDJhYjk0MThjYWUwNzE0NDJlYjY3YzEwNDk5NDFjMjRmYzMzYzM0YWZiYjIzNWM5YWYwMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1kWUFNTEhlYWRlclwiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1kWUFNTEhlYWRlclwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiIxMTkzYTVmYzU0YzRiMmQ0MzlmZmY4M2NhZDdmODQ0MTM2YTI5OThjNWFjZWNhNzMwODFmNThkMWY0MWU3YTE4Iiwic2VsZWN0ZWQiOiIxMTkzYTVmYzU0YzRiMmQ0MzlmZmY4M2NhZDdmODQ0MTM2YTI5OThjNWFjZWNhNzMwODFmNThkMWY0MWU3YTE4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWRZQU1MSGVhZGVyXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWRZQU1MSGVhZGVyXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6ImYwMzZlZjQ5NmQ1Njg4NDI3MzcxZThiMzdkN2JlNzVlMmVmM2VhYmMyNTMyMWViZmY1MjE3ODM3YWZkMWM4YjEiLCJzZWxlY3RlZCI6ImYwMzZlZjQ5NmQ1Njg4NDI3MzcxZThiMzdkN2JlNzVlMmVmM2VhYmMyNTMyMWViZmY1MjE3ODM3YWZkMWM4YjEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtZFlBTUxIZWFkZXJcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtZFlBTUxIZWFkZXJcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjI3ODEwNjk0ODE5ZWFlOGYxODM0OTQwMzY0YTJjYzdkNzgxNGE3ZGYxZjgzZjFmZjI4OWJiOWRmNTFmY2ZjOGIiLCJzZWxlY3RlZCI6IjI3ODEwNjk0ODE5ZWFlOGYxODM0OTQwMzY0YTJjYzdkNzgxNGE3ZGYxZjgzZjFmZjI4OWJiOWRmNTFmY2ZjOGIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtZFlBTUxIZWFkZXJcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWRZQU1MSGVhZGVyXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1kWUFNTEhlYWRlclwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWRZQU1MSGVhZGVyXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIwYTBiZjE3YTcyODllMmYyNjMzMTRlMDk4ZmFjZjBiMzdmNjhlZjgzZjNhMDIwNWQyODQ0YTUzMGMyOTRlMjliIiwic2VsZWN0ZWQiOiIwYTBiZjE3YTcyODllMmYyNjMzMTRlMDk4ZmFjZjBiMzdmNjhlZjgzZjNhMDIwNWQyODQ0YTUzMGMyOTRlMjliIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWRZQU1MSGVhZGVyXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsInNlbGVjdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImV4dHJhY3REb2NQcm9wc1wiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6ImZkMzgwNDI0YmUwZWI0MmQ2MmExZmQ5ZjFiZTFjMmViZWZlNTBiZTQ5NWQwODIxZGFmZDY0ZTkxYWU5ODdlODUiLCJzZWxlY3RlZCI6ImZkMzgwNDI0YmUwZWI0MmQ2MmExZmQ5ZjFiZTFjMmViZWZlNTBiZTQ5NWQwODIxZGFmZDY0ZTkxYWU5ODdlODUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJleHRyYWN0RG9jUHJvcHNcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZGY2MjA2M2ZiNmYyMWUxZmJlMWNmMjMxNTA4ZDFjYjQ1Nzg0MDZkNDUwYWMxNjU4MjQ0Y2NhYmY1MTRlNWRiMCIsInNlbGVjdGVkIjoiZGY2MjA2M2ZiNmYyMWUxZmJlMWNmMjMxNTA4ZDFjYjQ1Nzg0MDZkNDUwYWMxNjU4MjQ0Y2NhYmY1MTRlNWRiMCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImV4dHJhY3REb2NQcm9wc1wiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImV4dHJhY3REb2NQcm9wc1wiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZXh0cmFjdERvY1Byb3BzXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZXh0cmFjdERvY1Byb3BzXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6ImM1MmQzMmViYTRjYWExNzNlN2UxYjY1OTMzMjYwMTZiM2M1NDg5YTQ4MDQyZjQ1MTM4Nzg1MTUyOTFlMWZjOTYiLCJzZWxlY3RlZCI6ImM1MmQzMmViYTRjYWExNzNlN2UxYjY1OTMzMjYwMTZiM2M1NDg5YTQ4MDQyZjQ1MTM4Nzg1MTUyOTFlMWZjOTYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJleHRyYWN0RG9jUHJvcHNcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJleHRyYWN0RG9jUHJvcHNcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMjM2NmFjODBkZGZmZDBhNzViMjIyYzlhZGQ5MjllMTVhMWIyMjdjMGYzMTYyYTY4ZmQ5NzRmNzE5ZjBmZjM3YSIsInNlbGVjdGVkIjoiMjM2NmFjODBkZGZmZDBhNzViMjIyYzlhZGQ5MjllMTVhMWIyMjdjMGYzMTYyYTY4ZmQ5NzRmNzE5ZjBmZjM3YSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImV4dHJhY3REb2NQcm9wc1wiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImV4dHJhY3REb2NQcm9wc1wiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI5NTlkZjMzMzk3YjE0YzBjNDc4M2VkZWEwN2QzODllNDJmNGU2ZmJmY2QwNDg5Zjc0NWM4OWQzNjkyN2Q1M2JiIiwic2VsZWN0ZWQiOiI5NTlkZjMzMzk3YjE0YzBjNDc4M2VkZWEwN2QzODllNDJmNGU2ZmJmY2QwNDg5Zjc0NWM4OWQzNjkyN2Q1M2JiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZXh0cmFjdERvY1Byb3BzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZXh0cmFjdERvY1Byb3BzXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6ImEzODA3YWVjZTc1YTNiNjE4YTUxMjYyOTVkMGY5MDZlZWFmMmFjNTExZmI0NGYwOGI4ZWFjNDM2YjIxYWFmY2EiLCJzZWxlY3RlZCI6ImEzODA3YWVjZTc1YTNiNjE4YTUxMjYyOTVkMGY5MDZlZWFmMmFjNTExZmI0NGYwOGI4ZWFjNDM2YjIxYWFmY2EiLCJjb25maXJtZWQiOnRydWV9LCJbXCJleHRyYWN0RG9jUHJvcHNcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJleHRyYWN0RG9jUHJvcHNcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6ImY3NTRmNTU3ZjgxZGJmZmMxMDNkOGM5MzZlYzkxOTk0NDUzM2ZmNWVmYjk3ZTlkZDJlMTc5OWIzMjQ2NWE2MzIiLCJzZWxlY3RlZCI6ImY3NTRmNTU3ZjgxZGJmZmMxMDNkOGM5MzZlYzkxOTk0NDUzM2ZmNWVmYjk3ZTlkZDJlMTc5OWIzMjQ2NWE2MzIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJleHRyYWN0RG9jUHJvcHNcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZXh0cmFjdERvY1Byb3BzXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImV4dHJhY3REb2NQcm9wc1wiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZXh0cmFjdERvY1Byb3BzXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIxY2NmMzVmYmRlODVmNWU4ZTRhNTEyNDk4YmFhY2Y3YzcyN2NlOGY2NDk0ZTMyOWUyZmMwY2ZlMzI5ZDBlMWMyIiwic2VsZWN0ZWQiOiIxY2NmMzVmYmRlODVmNWU4ZTRhNTEyNDk4YmFhY2Y3YzcyN2NlOGY2NDk0ZTMyOWUyZmMwY2ZlMzI5ZDBlMWMyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZXh0cmFjdERvY1Byb3BzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsInNlbGVjdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc29sdmVDb21wb25lbnRLaW5kXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiMWNkY2ZjMmNlMDdlZGMyN2IyMDk3MDAwNTRjNTQyODFlMDE0MTVkMzUwMDg2MGUxM2RmZDUzMWM1MzQzMTI1YSIsInNlbGVjdGVkIjoiMWNkY2ZjMmNlMDdlZGMyN2IyMDk3MDAwNTRjNTQyODFlMDE0MTVkMzUwMDg2MGUxM2RmZDUzMWM1MzQzMTI1YSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc29sdmVDb21wb25lbnRLaW5kXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjYzNzVlNzExYjI1MmI3N2ZlNzUyNTU3ZTVlNTBlNTM3MDgzMTViYTkyZTgyYjc5NTI3M2VkZTRkNjczYzhmMjgiLCJzZWxlY3RlZCI6IjYzNzVlNzExYjI1MmI3N2ZlNzUyNTU3ZTVlNTBlNTM3MDgzMTViYTkyZTgyYjc5NTI3M2VkZTRkNjczYzhmMjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXNvbHZlQ29tcG9uZW50S2luZFwiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc29sdmVDb21wb25lbnRLaW5kXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXNvbHZlQ29tcG9uZW50S2luZFwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc29sdmVDb21wb25lbnRLaW5kXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6ImQ0MzI5NjBlZjg4MjcxZDEzMjNmNWZmZTQxMDhmN2IxMjMzZWRkYTdmNmNlMWE5ZThiMTlmMDRmMzI4NTVmYWQiLCJzZWxlY3RlZCI6ImQ0MzI5NjBlZjg4MjcxZDEzMjNmNWZmZTQxMDhmN2IxMjMzZWRkYTdmNmNlMWE5ZThiMTlmMDRmMzI4NTVmYWQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXNvbHZlQ29tcG9uZW50S2luZFwiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc29sdmVDb21wb25lbnRLaW5kXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6ImEwNmUxYTZlYjA3OWVlY2IwODI1YWEyMTIxY2UxOWRhYzQ0Y2FhYzkxOTJhZDNiNDFhNWViN2RjMmVjMmIxNGUiLCJzZWxlY3RlZCI6ImEwNmUxYTZlYjA3OWVlY2IwODI1YWEyMTIxY2UxOWRhYzQ0Y2FhYzkxOTJhZDNiNDFhNWViN2RjMmVjMmIxNGUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXNvbHZlQ29tcG9uZW50S2luZFwiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc29sdmVDb21wb25lbnRLaW5kXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6IjlmOTY0MTE1ZDFjNjAzZTRmZWRiODBjZjVkOTY0ZjllNTViNjNjMjA0Zjc3ZjFkNWUzYjJiOTU2MTViZjU2MTkiLCJzZWxlY3RlZCI6IjlmOTY0MTE1ZDFjNjAzZTRmZWRiODBjZjVkOTY0ZjllNTViNjNjMjA0Zjc3ZjFkNWUzYjJiOTU2MTViZjU2MTkiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXNvbHZlQ29tcG9uZW50S2luZFwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc29sdmVDb21wb25lbnRLaW5kXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjdiMTM1NGJhYjZhZGZjYWVmYjM1NWIxOWRmYTRmYzIwYjk1ZmU3MzgzNTM2NzJkZmY3NmRlNmFjODVhNjdmZDciLCJzZWxlY3RlZCI6IjdiMTM1NGJhYjZhZGZjYWVmYjM1NWIxOWRmYTRmYzIwYjk1ZmU3MzgzNTM2NzJkZmY3NmRlNmFjODVhNjdmZDciLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXNvbHZlQ29tcG9uZW50S2luZFwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc29sdmVDb21wb25lbnRLaW5kXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJmYjk4MWM2NWYwYjQ1YmRjMTI4NzFlNzI2YTE2ZmZhOGM0NWVlMjgzMDhkNDdjMTQ0MjVjMjNmMjNiNzI3NDE4Iiwic2VsZWN0ZWQiOiJmYjk4MWM2NWYwYjQ1YmRjMTI4NzFlNzI2YTE2ZmZhOGM0NWVlMjgzMDhkNDdjMTQ0MjVjMjNmMjNiNzI3NDE4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzb2x2ZUNvbXBvbmVudEtpbmRcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzb2x2ZUNvbXBvbmVudEtpbmRcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzb2x2ZUNvbXBvbmVudEtpbmRcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc29sdmVDb21wb25lbnRLaW5kXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIyNTllYzMxMzNlZjE2ZDA1ZjgwNThhOGE4ZWE3ZjlhYjg5MDc5Mjc1MGRiZjEzZTZkZTFhZGE3ZDNhMzhkNWIxIiwic2VsZWN0ZWQiOiIyNTllYzMxMzNlZjE2ZDA1ZjgwNThhOGE4ZWE3ZjlhYjg5MDc5Mjc1MGRiZjEzZTZkZTFhZGE3ZDNhMzhkNWIxIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzb2x2ZUNvbXBvbmVudEtpbmRcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI2Njc1ZjA5ZDQ4MGIwOGRkNzJmZjkyY2VlN2UwZDJmZmIzMThhMzg3MmY3NjlmNDU1OWY1MDk1NzMyZjI0MGI5Iiwic2VsZWN0ZWQiOiI2Njc1ZjA5ZDQ4MGIwOGRkNzJmZjkyY2VlN2UwZDJmZmIzMThhMzg3MmY3NjlmNDU1OWY1MDk1NzMyZjI0MGI5IiwiY29uZmlybWVkIjp0cnVlfX0 -->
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
