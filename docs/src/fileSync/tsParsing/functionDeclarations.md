---
fileName: "[functionDeclarations.ts](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/fileSync/tsParsing/functionDeclarations.ts)"
componentType: generic
Status: alpha
Platforms: Both
lastReviewed: 2026-12-14
reviewedBy: ""
Author:
  - deadman
whereUsed:
  - "[jsDocGenerator](src/commands/jsDocGenerator.md)"
  - "[jsDocDiagnostics](src/editorFeatures/jsDocDiagnostics.md)"
  - "[bugDashboard](src/views/bugDashboard.md)"
  - "[healthFindingEditor](src/views/healthFindingEditor.md)"
  - "[crud](src/fileSync/markdown/crud.md)"
  - "[jsDocBugs](src/fileSync/markdown/jsDocBugs.md)"
  - "[functionBugs](src/fileSync/tsParsing/functionBugs.md)"
  - "[healthIssueJsDoc](src/fileSync/tsParsing/healthIssueJsDoc.md)"
  - "[jsDocHealth](src/fileSync/tsParsing/jsDocHealth.md)"
---
# getFuncJsDocDeclaration
---
<!-- id:functionDescription -->
Gets the declaration node that contains the JSDoc for a function.
<!-- /id:functionDescription -->
<!-- odm:description-hash:6f77225df90e91d71280745457b154ce80ca2716393d9a1381afd1606ff2f1be -->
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
<!-- id:propsTable.node -->
<tr>
<!-- id:propsTable.node.name -->
<td style="vertical-align: middle;"><code>node</code></td>
<!-- /id:propsTable.node.name -->
<!-- id:propsTable.node.type -->
<td style="vertical-align: middle; text-align: center;"><code>ExtractedFunctionNode</code></td>
<!-- /id:propsTable.node.type -->
<!-- id:propsTable.node.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.node.req -->
<!-- id:propsTable.node.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.node.default -->
<!-- id:propsTable.node.desciption -->
<td style="vertical-align: middle;">The function node to inspect.</td>
<!-- /id:propsTable.node.desciption -->
</tr>
<!-- /id:propsTable.node -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: FunctionDeclaration | MethodDeclaration | PropertyDeclaration | VariableDeclaration | VariableStatement | undefined
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The declaration node that contains the JSDoc for the function.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:2ac08d8e879e32b162fb9730260f68087014199128da27181b9f275259acc3bd -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
const result = getFuncJsDocDeclaration(node);
// result: FunctionDeclaration | MethodDeclaration | PropertyDeclaration | VariableDeclaration | VariableStatement | undefined
```
<!-- /id:example -->
<!-- odm:example-hash:21ed316395e05b9809fd2a790af60bc6c40c6dac0aff965337aaf137eb1d1c11 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `node.getParentIfKind`, `variable?.getVariableStatement`, `Node.isFunctionDeclaration`, `Node.isMethodDeclaration`, `statement?.getDeclarations`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:573122146b656c2f7169355fb19ec932256d1c77962fe3e75f57fd214b4b62a5 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `ts-morph`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:a0234e6c8ebb855b8615d4c9f017cf79b6e5a8d7d97ba8a32b2d9f6f18fa40fc -->



---
<br>
<br>


# getFuncJsDocs
---
<!-- id:functionDescription -->
Get the JSDoc blocks attached to a function.
<!-- /id:functionDescription -->
<!-- odm:description-hash:3cc7d822581e18849b5b98150a7d59bf1aa9733f039cf1f0b761bb5c687da804 -->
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
<!-- id:propsTable.node -->
<tr>
<!-- id:propsTable.node.name -->
<td style="vertical-align: middle;"><code>node</code></td>
<!-- /id:propsTable.node.name -->
<!-- id:propsTable.node.type -->
<td style="vertical-align: middle; text-align: center;"><code>ExtractedFunctionNode</code></td>
<!-- /id:propsTable.node.type -->
<!-- id:propsTable.node.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.node.req -->
<!-- id:propsTable.node.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.node.default -->
<!-- id:propsTable.node.desciption -->
<td style="vertical-align: middle;">The function to inspect.</td>
<!-- /id:propsTable.node.desciption -->
</tr>
<!-- /id:propsTable.node -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: JSDoc[]
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The attached JSDoc blocks.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:9cca6e3f46ff180a2c65f4186aab6dd149ed5c58e724676f845b2d687d0e1291 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
const result = getFuncJsDocs(node);
// result: JSDoc[]
```
<!-- /id:example -->
<!-- odm:example-hash:ea280e3b3018d0dc562a87f6654053f6dc4ce8c5695870a983794e3aa97276b6 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `Node.isFunctionDeclaration`, `Node.isMethodDeclaration`, `node.getJsDocs`, `node.getParentIfKind`, `prop.getJsDocs`, `variable?.getVariableStatement`, `statement.getDeclarations`, `statement.getJsDocs`, `variable.getChildrenOfKind`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:94808bd136f07b393ded2905eddfc71b60e679ebe5ade0a7ef0b9e31c6b0784e -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `ts-morph`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:a0234e6c8ebb855b8615d4c9f017cf79b6e5a8d7d97ba8a32b2d9f6f18fa40fc -->



---
<br>
<br>


# getJsDocParamName
---
<!-- id:functionDescription -->
Get a parameter tag's full name, including bracketed property paths.
<!-- /id:functionDescription -->
<!-- odm:description-hash:a32cc7bce410bf0e01dd2efaf7e37e85c032782e72f452bce9cf6bac8772942e -->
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
<!-- id:propsTable.tag -->
<tr>
<!-- id:propsTable.tag.name -->
<td style="vertical-align: middle;"><code>tag</code></td>
<!-- /id:propsTable.tag.name -->
<!-- id:propsTable.tag.type -->
<td style="vertical-align: middle; text-align: center;"><code>JSDocParameterTag</code></td>
<!-- /id:propsTable.tag.type -->
<!-- id:propsTable.tag.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.tag.req -->
<!-- id:propsTable.tag.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.tag.default -->
<!-- id:propsTable.tag.desciption -->
<td style="vertical-align: middle;">The JSDoc parameter tag.</td>
<!-- /id:propsTable.tag.desciption -->
</tr>
<!-- /id:propsTable.tag -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: string
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The parameter name.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:0d60f778172550923a59d03ac8da5972dc4b93b1cc77ff0d98640d55b321db3d -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
const result = getJsDocParamName(tag);
// result: string
```
<!-- /id:example -->
<!-- odm:example-hash:468095da962b9db4961bbd9b37a2f6dbb362b87559ec5f694de7e396b6d5889d -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `tag
    .getSourceFile()
    .getFullText()
    .slice`, `tag
    .getSourceFile()
    .getFullText`, `tag
    .getSourceFile`, `tag.getNameNode().getStart`, `tag.getNameNode`, `text.match`, `tag.getName`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:8fec94f8dad0095b4808e02e73dd47d6695ee7d011613bad4ef1f2508f6112f3 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `ts-morph`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:a0234e6c8ebb855b8615d4c9f017cf79b6e5a8d7d97ba8a32b2d9f6f18fa40fc -->



---
<br>
<br>


# getFuncParamNames
---
<!-- id:functionDescription -->
Get the JSDoc parameter names for a function, including destructured paths.
<!-- /id:functionDescription -->
<!-- odm:description-hash:eb92348720e1dd95f901bb258ac2d061828ab7b83bd0b10287a8f6903455298f -->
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
<!-- id:propsTable.node -->
<tr>
<!-- id:propsTable.node.name -->
<td style="vertical-align: middle;"><code>node</code></td>
<!-- /id:propsTable.node.name -->
<!-- id:propsTable.node.type -->
<td style="vertical-align: middle; text-align: center;"><code>ExtractedFunctionNode</code></td>
<!-- /id:propsTable.node.type -->
<!-- id:propsTable.node.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.node.req -->
<!-- id:propsTable.node.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.node.default -->
<!-- id:propsTable.node.desciption -->
<td style="vertical-align: middle;">The function to inspect.</td>
<!-- /id:propsTable.node.desciption -->
</tr>
<!-- /id:propsTable.node -->
<!-- id:propsTable.docs -->
<tr>
<!-- id:propsTable.docs.name -->
<td style="vertical-align: middle;"><code>docs</code></td>
<!-- /id:propsTable.docs.name -->
<!-- id:propsTable.docs.type -->
<td style="vertical-align: middle; text-align: center;"><code>JSDoc[]</code></td>
<!-- /id:propsTable.docs.type -->
<!-- id:propsTable.docs.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.docs.req -->
<!-- id:propsTable.docs.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.docs.default -->
<!-- id:propsTable.docs.desciption -->
<td style="vertical-align: middle;">Existing JSDoc blocks used to resolve destructured names.</td>
<!-- /id:propsTable.docs.desciption -->
</tr>
<!-- /id:propsTable.docs -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: string[]
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The expected parameter names.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:8195e110d0bcf01f1add7cdcf60779c53ef46ae017124efc9fd6c208c5cca76c -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
const result = getFuncParamNames(node, docs);
// result: string[]
```
<!-- /id:example -->
<!-- odm:example-hash:aa9febb284a8c5bd029d4fc82eac94fce0a0cb6b41a9c47f55fde6f7f9b3791a -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `docs
    .flatMap((doc) => doc.getDescendantsOfKind(SyntaxKind.JSDocParameterTag))
    .map`, `docs
    .flatMap`, `node
    .getParameters()
    .filter`, `node
    .getParameters`, `params
      .filter((parameter) => Node.isIdentifier(parameter.getNameNode()))
      .map`, `params
      .filter`, `documented.flatMap`, `params.entries`, `parameter.getNameNode`, `parameter.getName`, `Node.isIdentifier`, `roots.find`, `reservedNames.has`, `reservedNames.add`, `visit`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:ef48a93235b20ea5f9057646e5275b65e022332b41925da3a686c68c38036cbc -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `ts-morph`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:a0234e6c8ebb855b8615d4c9f017cf79b6e5a8d7d97ba8a32b2d9f6f18fa40fc -->



---
<br>
<br>


# getExportedFuncs
---
<!-- id:functionDescription -->
Collects function declarations, function-valued variables, and class members.
<!-- /id:functionDescription -->
<!-- odm:description-hash:a30c494b51c080e88e2c7e24a14f087a75d54f46d55bb0050ba6b5cbf4fa1a35 -->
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
<!-- id:propsTable.sourceFile -->
<tr>
<!-- id:propsTable.sourceFile.name -->
<td style="vertical-align: middle;"><code>sourceFile</code></td>
<!-- /id:propsTable.sourceFile.name -->
<!-- id:propsTable.sourceFile.type -->
<td style="vertical-align: middle; text-align: center;"><code>SourceFile</code></td>
<!-- /id:propsTable.sourceFile.type -->
<!-- id:propsTable.sourceFile.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.sourceFile.req -->
<!-- id:propsTable.sourceFile.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.sourceFile.default -->
<!-- id:propsTable.sourceFile.desciption -->
<td style="vertical-align: middle;">The source file to inspect.</td>
<!-- /id:propsTable.sourceFile.desciption -->
</tr>
<!-- /id:propsTable.sourceFile -->
<!-- id:propsTable.includeNonExported -->
<tr>
<!-- id:propsTable.includeNonExported.name -->
<td style="vertical-align: middle;"><code>includeNonExported</code></td>
<!-- /id:propsTable.includeNonExported.name -->
<!-- id:propsTable.includeNonExported.type -->
<td style="vertical-align: middle; text-align: center;"><code>boolean</code></td>
<!-- /id:propsTable.includeNonExported.type -->
<!-- id:propsTable.includeNonExported.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.includeNonExported.req -->
<!-- id:propsTable.includeNonExported.default -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.includeNonExported.default -->
<!-- id:propsTable.includeNonExported.desciption -->
<td style="vertical-align: middle;">Whether to include non-exported functions and members.</td>
<!-- /id:propsTable.includeNonExported.desciption -->
</tr>
<!-- /id:propsTable.includeNonExported -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: { name: string; node: ExtractedFunctionNode; }[]
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The names and nodes of the selected functions.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:92ef6a1187e49989f789f1d0bb683bf3f82b2c42490fd39f8d4813052dcae665 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
const result = getExportedFuncs(sourceFile, includeNonExported);
// result: { name: string; node: ExtractedFunctionNode; }[]
```
<!-- /id:example -->
<!-- odm:example-hash:2bd8221d6132bb4ad395238352f1ac3a42c00f4b576331f464f0cebc8cd82d51 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `sourceFile.getFunctions`, `fn.isExported`, `funcs.push`, `fn.getName`, `sourceFile.getVariableDeclarations`, `decl.isExported`, `decl.getInitializer`, `initializer?.asKind`, `decl.getName`, `sourceFile.getClasses`, `classNode.isExported`, `classNode.getName`, `classNode.getMethods`, `classNode.getProperties`, `member.getScope`, `member.getName().startsWith`, `member.getName`, `Node.isMethodDeclaration`, `member.getInitializerIfKind`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:b54fb5f557b254b16982229a64f6833f77ca3c011b59c8fb9da96d87e92d33dd -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `ts-morph`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:a0234e6c8ebb855b8615d4c9f017cf79b6e5a8d7d97ba8a32b2d9f6f18fa40fc -->



---
<br>
<br>


# getFuncAtOffset
---
<!-- id:functionDescription -->
Gets the function node at the specified offset within the source file.
<!-- /id:functionDescription -->
<!-- odm:description-hash:afe7160af5e200ee4b565405db12f22442342a9d4d33b306e61c3e0637385ffb -->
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
<!-- id:propsTable.sourceFile -->
<tr>
<!-- id:propsTable.sourceFile.name -->
<td style="vertical-align: middle;"><code>sourceFile</code></td>
<!-- /id:propsTable.sourceFile.name -->
<!-- id:propsTable.sourceFile.type -->
<td style="vertical-align: middle; text-align: center;"><code>SourceFile</code></td>
<!-- /id:propsTable.sourceFile.type -->
<!-- id:propsTable.sourceFile.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.sourceFile.req -->
<!-- id:propsTable.sourceFile.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.sourceFile.default -->
<!-- id:propsTable.sourceFile.desciption -->
<td style="vertical-align: middle;">The source file to inspect.</td>
<!-- /id:propsTable.sourceFile.desciption -->
</tr>
<!-- /id:propsTable.sourceFile -->
<!-- id:propsTable.funcName -->
<tr>
<!-- id:propsTable.funcName.name -->
<td style="vertical-align: middle;"><code>funcName</code></td>
<!-- /id:propsTable.funcName.name -->
<!-- id:propsTable.funcName.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.funcName.type -->
<!-- id:propsTable.funcName.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.funcName.req -->
<!-- id:propsTable.funcName.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.funcName.default -->
<!-- id:propsTable.funcName.desciption -->
<td style="vertical-align: middle;">The name of the function to locate.</td>
<!-- /id:propsTable.funcName.desciption -->
</tr>
<!-- /id:propsTable.funcName -->
<!-- id:propsTable.sourceOffset -->
<tr>
<!-- id:propsTable.sourceOffset.name -->
<td style="vertical-align: middle;"><code>sourceOffset</code></td>
<!-- /id:propsTable.sourceOffset.name -->
<!-- id:propsTable.sourceOffset.type -->
<td style="vertical-align: middle; text-align: center;"><code>number</code></td>
<!-- /id:propsTable.sourceOffset.type -->
<!-- id:propsTable.sourceOffset.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.sourceOffset.req -->
<!-- id:propsTable.sourceOffset.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.sourceOffset.default -->
<!-- id:propsTable.sourceOffset.desciption -->
<td style="vertical-align: middle;">The offset within the source file to locate the function at.</td>
<!-- /id:propsTable.sourceOffset.desciption -->
</tr>
<!-- /id:propsTable.sourceOffset -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: ExtractedFunctionNode | undefined
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The function node at the specified offset, or undefined if not found.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:b9f46a3b4fd59a91fd7313e605cc4a564bb399d9be9b21e28367b8ef7d887519 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
const result = getFuncAtOffset(sourceFile, funcName, sourceOffset);
// result: ExtractedFunctionNode | undefined
```
<!-- /id:example -->
<!-- odm:example-hash:60d811b225bb12aa3a4623a85e4cd096d4fa18d8b928e5bca80d0b24ec7b3780 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `getExportedFuncs(sourceFile, true).filter`, `getExportedFuncs`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:40409339a426e31f2c69f92173041889fe12e7e5b45cf1a1d200de2bf730381c -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `ts-morph`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:a0234e6c8ebb855b8615d4c9f017cf79b6e5a8d7d97ba8a32b2d9f6f18fa40fc -->



---
<br>
<br>

<!-- component-type:generic -->

<!-- odm:generated-baseline:eyJbXCJnZXRGdW5jSnNEb2NEZWNsYXJhdGlvblwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjM4ZDI1ZDc4MTYwNzMxZWE0YTMzYWI0MzQ1ZmZjMDVlMmIwM2Q2YmEzZTEyNzIyY2MxM2RjMTgwOGI3YTJhZjkiLCJzZWxlY3RlZCI6IjM4ZDI1ZDc4MTYwNzMxZWE0YTMzYWI0MzQ1ZmZjMDVlMmIwM2Q2YmEzZTEyNzIyY2MxM2RjMTgwOGI3YTJhZjkiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jSnNEb2NEZWNsYXJhdGlvblwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiI2Zjc3MjI1ZGY5MGU5MWQ3MTI4MDc0NTQ1N2IxNTRjZTgwY2EyNzE2MzkzZDlhMTM4MWFmZDE2MDZmZjJmMWJlIiwic2VsZWN0ZWQiOiI2Zjc3MjI1ZGY5MGU5MWQ3MTI4MDc0NTQ1N2IxNTRjZTgwY2EyNzE2MzkzZDlhMTM4MWFmZDE2MDZmZjJmMWJlIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY0pzRG9jRGVjbGFyYXRpb25cIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jSnNEb2NEZWNsYXJhdGlvblwiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY0pzRG9jRGVjbGFyYXRpb25cIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jSnNEb2NEZWNsYXJhdGlvblwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiIyNzBmYTdjZTRmNzA2NDkzZTY3YzY3MmFmNTY0ZWRhM2JhMTU5MDczYmY5MmIzZjViNDE3MzFkY2Q4ZGVkNTljIiwic2VsZWN0ZWQiOiIyNzBmYTdjZTRmNzA2NDkzZTY3YzY3MmFmNTY0ZWRhM2JhMTU5MDczYmY5MmIzZjViNDE3MzFkY2Q4ZGVkNTljIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY0pzRG9jRGVjbGFyYXRpb25cIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jSnNEb2NEZWNsYXJhdGlvblwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiJmYmE2ZDkzMDhmZTNlYjAyNDA2Zjk0YTVlZTQ1OTBkNjUyOTE1Zjg5MDM3ZWMwNTU0Y2JhYjgxNmRmNTY5YTBmIiwic2VsZWN0ZWQiOiJmYmE2ZDkzMDhmZTNlYjAyNDA2Zjk0YTVlZTQ1OTBkNjUyOTE1Zjg5MDM3ZWMwNTU0Y2JhYjgxNmRmNTY5YTBmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY0pzRG9jRGVjbGFyYXRpb25cIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jSnNEb2NEZWNsYXJhdGlvblwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiIyYWMwOGQ4ZTg3OWUzMmIxNjJmYjk3MzAyNjBmNjgwODcwMTQxOTkxMjhkYTI3MTgxYjlmMjc1MjU5YWNjM2JkIiwic2VsZWN0ZWQiOiIyYWMwOGQ4ZTg3OWUzMmIxNjJmYjk3MzAyNjBmNjgwODcwMTQxOTkxMjhkYTI3MTgxYjlmMjc1MjU5YWNjM2JkIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY0pzRG9jRGVjbGFyYXRpb25cIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jSnNEb2NEZWNsYXJhdGlvblwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIyMWVkMzE2Mzk1ZTA1Yjk4MDlmZDJhNzkwYWY2MGJjNmM0MGM2ZGFjMGFmZjk2NTMzN2FhZjEzN2ViMWQxYzExIiwic2VsZWN0ZWQiOiIyMWVkMzE2Mzk1ZTA1Yjk4MDlmZDJhNzkwYWY2MGJjNmM0MGM2ZGFjMGFmZjk2NTMzN2FhZjEzN2ViMWQxYzExIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY0pzRG9jRGVjbGFyYXRpb25cIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jSnNEb2NEZWNsYXJhdGlvblwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiNTczMTIyMTQ2YjY1NmMyZjcxNjkzNTVmYjE5ZWM5MzIyNTZkMWM3Nzk2MmZlM2U3NWY1N2ZkMjE0YjRiNjJhNSIsInNlbGVjdGVkIjoiNTczMTIyMTQ2YjY1NmMyZjcxNjkzNTVmYjE5ZWM5MzIyNTZkMWM3Nzk2MmZlM2U3NWY1N2ZkMjE0YjRiNjJhNSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmNKc0RvY0RlY2xhcmF0aW9uXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmNKc0RvY0RlY2xhcmF0aW9uXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmNKc0RvY0RlY2xhcmF0aW9uXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jSnNEb2NEZWNsYXJhdGlvblwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYTAyMzRlNmM4ZWJiODU1Yjg2MTVkNGM5ZjAxN2NmNzliNmU1YThkN2Q5N2JhOGEzMmIyZDlmNmYxOGZhNDBmYyIsInNlbGVjdGVkIjoiYTAyMzRlNmM4ZWJiODU1Yjg2MTVkNGM5ZjAxN2NmNzliNmU1YThkN2Q5N2JhOGEzMmIyZDlmNmYxOGZhNDBmYyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmNKc0RvY0RlY2xhcmF0aW9uXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNjkzNmVkMTc4YTU3OTViOTZhOTlhYmIyZDVhYzAzNzI5NzYzMDU1YjMwMzlhNjQ2ZThlNTNiYmIzZDk5ZjMyMyIsInNlbGVjdGVkIjoiNjkzNmVkMTc4YTU3OTViOTZhOTlhYmIyZDVhYzAzNzI5NzYzMDU1YjMwMzlhNjQ2ZThlNTNiYmIzZDk5ZjMyMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmNKc0RvY3NcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiI1ZmVmYWEyOTkwMTVkMDhmNTkzYjkzMjY4OTVmOTJmNjA2ZTFjODUxZGQ5YmE1MjhjZTM3NTE4MmI2Y2ZlNjUwIiwic2VsZWN0ZWQiOiI1ZmVmYWEyOTkwMTVkMDhmNTkzYjkzMjY4OTVmOTJmNjA2ZTFjODUxZGQ5YmE1MjhjZTM3NTE4MmI2Y2ZlNjUwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY0pzRG9jc1wiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiIzY2M3ZDgyMjU4MWUxODg0OWI1Yjk4MTUwYTdkNTliZjFhYTk3MzNmMDM5Y2YxZjBiNzYxYmI1YzY4N2RhODA0Iiwic2VsZWN0ZWQiOiIzY2M3ZDgyMjU4MWUxODg0OWI1Yjk4MTUwYTdkNTliZjFhYTk3MzNmMDM5Y2YxZjBiNzYxYmI1YzY4N2RhODA0IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY0pzRG9jc1wiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmNKc0RvY3NcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmNKc0RvY3NcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jSnNEb2NzXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6IjE3OGE1NzNmYTNlN2QzZjg1YTEyMTNhMmIxNWExNmQ1ZDg0NWZjMDA5MzhmMDBmNmMxY2RlZTAwZGVkMGQzZjQiLCJzZWxlY3RlZCI6IjE3OGE1NzNmYTNlN2QzZjg1YTEyMTNhMmIxNWExNmQ1ZDg0NWZjMDA5MzhmMDBmNmMxY2RlZTAwZGVkMGQzZjQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jSnNEb2NzXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY0pzRG9jc1wiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiI4Yzk4ZjA0NjAzMmFjOTgwMTgxOTExNmU2NGRiM2FjNWQ4YTQyMTJmYWQ4NTIyMDllMjY5MmEyNGRhN2EzYzcxIiwic2VsZWN0ZWQiOiI4Yzk4ZjA0NjAzMmFjOTgwMTgxOTExNmU2NGRiM2FjNWQ4YTQyMTJmYWQ4NTIyMDllMjY5MmEyNGRhN2EzYzcxIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY0pzRG9jc1wiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmNKc0RvY3NcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiOWNjYTZlM2Y0NmZmMTgwYTJjNjVmNDE4NmFhYjZkZDE0OWVkNWM1OGU3MjQ2NzZmODQ1YjJkNjg3ZDBlMTI5MSIsInNlbGVjdGVkIjoiOWNjYTZlM2Y0NmZmMTgwYTJjNjVmNDE4NmFhYjZkZDE0OWVkNWM1OGU3MjQ2NzZmODQ1YjJkNjg3ZDBlMTI5MSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmNKc0RvY3NcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jSnNEb2NzXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6ImVhMjgwZTNiMzAxOGQwZGM1NjJhODdmNjY1NDA1M2Y2ZGM0Y2U4YzU2OTU4NzBhOTgzNzk0ZTNhYTk3Mjc2YjYiLCJzZWxlY3RlZCI6ImVhMjgwZTNiMzAxOGQwZGM1NjJhODdmNjY1NDA1M2Y2ZGM0Y2U4YzU2OTU4NzBhOTgzNzk0ZTNhYTk3Mjc2YjYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jSnNEb2NzXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY0pzRG9jc1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiOTQ4MDhiZDEzNmYwN2IzOTNkZWQyOTA1ZWRkZmM3MWI2MGU2NzllYmU1YWRlMGE3ZWYwYjllMzFjNmIwNzg0ZSIsInNlbGVjdGVkIjoiOTQ4MDhiZDEzNmYwN2IzOTNkZWQyOTA1ZWRkZmM3MWI2MGU2NzllYmU1YWRlMGE3ZWYwYjllMzFjNmIwNzg0ZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmNKc0RvY3NcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY0pzRG9jc1wiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jSnNEb2NzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jSnNEb2NzXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJhMDIzNGU2YzhlYmI4NTViODYxNWQ0YzlmMDE3Y2Y3OWI2ZTVhOGQ3ZDk3YmE4YTMyYjJkOWY2ZjE4ZmE0MGZjIiwic2VsZWN0ZWQiOiJhMDIzNGU2YzhlYmI4NTViODYxNWQ0YzlmMDE3Y2Y3OWI2ZTVhOGQ3ZDk3YmE4YTMyYjJkOWY2ZjE4ZmE0MGZjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY0pzRG9jc1wiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJzZWxlY3RlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRKc0RvY1BhcmFtTmFtZVwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6ImVhOTZlZDU4Njk0ODUzNTVlNGZiN2I0MzkyOGIzMTY5NmU4YzE1NWM3YjE5NWEzMzYxYzlhYzU4YjRkY2VmZjAiLCJzZWxlY3RlZCI6ImVhOTZlZDU4Njk0ODUzNTVlNGZiN2I0MzkyOGIzMTY5NmU4YzE1NWM3YjE5NWEzMzYxYzlhYzU4YjRkY2VmZjAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRKc0RvY1BhcmFtTmFtZVwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJhMzJjYzdiY2U0MTBiZjBlMDFkZDJlZmFmN2UzN2U4NWMwMzI3ODJlNzJmNDUyYmNlOWNmNmJhYzg3NzI5NDJlIiwic2VsZWN0ZWQiOiJhMzJjYzdiY2U0MTBiZjBlMDFkZDJlZmFmN2UzN2U4NWMwMzI3ODJlNzJmNDUyYmNlOWNmNmJhYzg3NzI5NDJlIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0SnNEb2NQYXJhbU5hbWVcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRKc0RvY1BhcmFtTmFtZVwiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0SnNEb2NQYXJhbU5hbWVcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRKc0RvY1BhcmFtTmFtZVwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiIxMjAzMzgzZDQwMWMxNzFhZjRhMDM0ODYyZDk4MDI5YzE5OTk4MTMzYTJlYjdlM2E5YWRiNWZiNDNhMjBiYzU5Iiwic2VsZWN0ZWQiOiIxMjAzMzgzZDQwMWMxNzFhZjRhMDM0ODYyZDk4MDI5YzE5OTk4MTMzYTJlYjdlM2E5YWRiNWZiNDNhMjBiYzU5IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0SnNEb2NQYXJhbU5hbWVcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRKc0RvY1BhcmFtTmFtZVwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiI1NmY1MzYzZGM4YmU0MmFiOTQxOGNhZTA3MTQ0MmViNjdjMTA0OTk0MWMyNGZjMzNjMzRhZmJiMjM1YzlhZjAzIiwic2VsZWN0ZWQiOiI1NmY1MzYzZGM4YmU0MmFiOTQxOGNhZTA3MTQ0MmViNjdjMTA0OTk0MWMyNGZjMzNjMzRhZmJiMjM1YzlhZjAzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0SnNEb2NQYXJhbU5hbWVcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRKc0RvY1BhcmFtTmFtZVwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiIwZDYwZjc3ODE3MjU1MDkyM2E1OWQwM2FjOGRhNTk3MmRjNGI5M2IxY2M3N2ZmMGQ5ODY0MGQ1NWIzMjFkYjNkIiwic2VsZWN0ZWQiOiIwZDYwZjc3ODE3MjU1MDkyM2E1OWQwM2FjOGRhNTk3MmRjNGI5M2IxY2M3N2ZmMGQ5ODY0MGQ1NWIzMjFkYjNkIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0SnNEb2NQYXJhbU5hbWVcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRKc0RvY1BhcmFtTmFtZVwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiI0NjgwOTVkYTk2MmI5ZGI0OTYxYmJkOWIzN2EyZjZkYmIzNjJiODc1NTllYzVmNjk0ZGU3ZTM5NmI2ZDU4ODlkIiwic2VsZWN0ZWQiOiI0NjgwOTVkYTk2MmI5ZGI0OTYxYmJkOWIzN2EyZjZkYmIzNjJiODc1NTllYzVmNjk0ZGU3ZTM5NmI2ZDU4ODlkIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0SnNEb2NQYXJhbU5hbWVcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRKc0RvY1BhcmFtTmFtZVwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiOGZlYzk0ZjhkYWQwMDk1YjQ4MDhlMDJlNzNkZDQ3ZDY2OTVlZTdkMDExNjEzYmFkNGVmMWYyNTA4ZjYxMTJmMyIsInNlbGVjdGVkIjoiOGZlYzk0ZjhkYWQwMDk1YjQ4MDhlMDJlNzNkZDQ3ZDY2OTVlZTdkMDExNjEzYmFkNGVmMWYyNTA4ZjYxMTJmMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEpzRG9jUGFyYW1OYW1lXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEpzRG9jUGFyYW1OYW1lXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEpzRG9jUGFyYW1OYW1lXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRKc0RvY1BhcmFtTmFtZVwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYTAyMzRlNmM4ZWJiODU1Yjg2MTVkNGM5ZjAxN2NmNzliNmU1YThkN2Q5N2JhOGEzMmIyZDlmNmYxOGZhNDBmYyIsInNlbGVjdGVkIjoiYTAyMzRlNmM4ZWJiODU1Yjg2MTVkNGM5ZjAxN2NmNzliNmU1YThkN2Q5N2JhOGEzMmIyZDlmNmYxOGZhNDBmYyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEpzRG9jUGFyYW1OYW1lXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNjkzNmVkMTc4YTU3OTViOTZhOTlhYmIyZDVhYzAzNzI5NzYzMDU1YjMwMzlhNjQ2ZThlNTNiYmIzZDk5ZjMyMyIsInNlbGVjdGVkIjoiNjkzNmVkMTc4YTU3OTViOTZhOTlhYmIyZDVhYzAzNzI5NzYzMDU1YjMwMzlhNjQ2ZThlNTNiYmIzZDk5ZjMyMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmNQYXJhbU5hbWVzXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiMDFhNGFiMWY4YzNiODAxYzVhODU0YzhmNTY1MmFhZjM0NTY2NGRiZjFmNDYwNDVmOGU5MjVmYWE0MDRiNDZlYSIsInNlbGVjdGVkIjoiMDFhNGFiMWY4YzNiODAxYzVhODU0YzhmNTY1MmFhZjM0NTY2NGRiZjFmNDYwNDVmOGU5MjVmYWE0MDRiNDZlYSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmNQYXJhbU5hbWVzXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImViOTIzNDg3MjBlMWRkOTVmOTAxYmIyNThhYzJkMDYxODI4YWI3YjgzYmQwYjEwMjg3YThmNjkwMzQ1NTI5OGYiLCJzZWxlY3RlZCI6ImViOTIzNDg3MjBlMWRkOTVmOTAxYmIyNThhYzJkMDYxODI4YWI3YjgzYmQwYjEwMjg3YThmNjkwMzQ1NTI5OGYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jUGFyYW1OYW1lc1wiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmNQYXJhbU5hbWVzXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jUGFyYW1OYW1lc1wiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmNQYXJhbU5hbWVzXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6IjFhMGMyMjdiYzE2ZTU4YjEyMTBjYmM0YjlmMDI2NmYzYzNkZTY1MjVkNGJkZGFhY2E5MmEwMTZmM2FjOTY0NTciLCJzZWxlY3RlZCI6IjFhMGMyMjdiYzE2ZTU4YjEyMTBjYmM0YjlmMDI2NmYzYzNkZTY1MjVkNGJkZGFhY2E5MmEwMTZmM2FjOTY0NTciLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jUGFyYW1OYW1lc1wiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmNQYXJhbU5hbWVzXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6ImRkYjRiZTRkMmUyNDhhZmRmMzc5ZTRiYjlhZjRmYjYyYjAyM2NlZTU0YWRhZjE2ODZiNTE2MTVmMDg1ZTk5ODMiLCJzZWxlY3RlZCI6ImRkYjRiZTRkMmUyNDhhZmRmMzc5ZTRiYjlhZjRmYjYyYjAyM2NlZTU0YWRhZjE2ODZiNTE2MTVmMDg1ZTk5ODMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jUGFyYW1OYW1lc1wiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmNQYXJhbU5hbWVzXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6IjgxOTVlMTEwZDBiY2YwMWYxYWRkN2NkY2Y2MDc3OWM1M2VmNDZhZTAxNzEyNGVmYzlmZDZjMjA4YzVjY2E3NmMiLCJzZWxlY3RlZCI6IjgxOTVlMTEwZDBiY2YwMWYxYWRkN2NkY2Y2MDc3OWM1M2VmNDZhZTAxNzEyNGVmYzlmZDZjMjA4YzVjY2E3NmMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jUGFyYW1OYW1lc1wiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmNQYXJhbU5hbWVzXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6ImFhOWZlYmIyODRhOGM1YmQwMjlkNGZjODJlYWM5NGZjZTBhMGNiNmI0MWE5YzQ3ZjU1ZmRlNmY3ZjliMzc5MWEiLCJzZWxlY3RlZCI6ImFhOWZlYmIyODRhOGM1YmQwMjlkNGZjODJlYWM5NGZjZTBhMGNiNmI0MWE5YzQ3ZjU1ZmRlNmY3ZjliMzc5MWEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jUGFyYW1OYW1lc1wiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmNQYXJhbU5hbWVzXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJlZjQ4YTkzMjM1YjIwZWE1ZjkwNTc2NDZlNTI3NWI2NWUwMjIzMzJiNDE5MjVkYTNhNjg2YzY4YzM4MDM2Y2JjIiwic2VsZWN0ZWQiOiJlZjQ4YTkzMjM1YjIwZWE1ZjkwNTc2NDZlNTI3NWI2NWUwMjIzMzJiNDE5MjVkYTNhNjg2YzY4YzM4MDM2Y2JjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY1BhcmFtTmFtZXNcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY1BhcmFtTmFtZXNcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY1BhcmFtTmFtZXNcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmNQYXJhbU5hbWVzXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJhMDIzNGU2YzhlYmI4NTViODYxNWQ0YzlmMDE3Y2Y3OWI2ZTVhOGQ3ZDk3YmE4YTMyYjJkOWY2ZjE4ZmE0MGZjIiwic2VsZWN0ZWQiOiJhMDIzNGU2YzhlYmI4NTViODYxNWQ0YzlmMDE3Y2Y3OWI2ZTVhOGQ3ZDk3YmE4YTMyYjJkOWY2ZjE4ZmE0MGZjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY1BhcmFtTmFtZXNcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI2OTM2ZWQxNzhhNTc5NWI5NmE5OWFiYjJkNWFjMDM3Mjk3NjMwNTViMzAzOWE2NDZlOGU1M2JiYjNkOTlmMzIzIiwic2VsZWN0ZWQiOiI2OTM2ZWQxNzhhNTc5NWI5NmE5OWFiYjJkNWFjMDM3Mjk3NjMwNTViMzAzOWE2NDZlOGU1M2JiYjNkOTlmMzIzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RXhwb3J0ZWRGdW5jc1wiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjI3NDEwMTc3YzcxMjBmNGIxMzlkMzhlODliYzhlMDM3YzU3YTY5NGYxODJkYjVhOTE3OGZmZjRkZWIzNWYzMmYiLCJzZWxlY3RlZCI6IjI3NDEwMTc3YzcxMjBmNGIxMzlkMzhlODliYzhlMDM3YzU3YTY5NGYxODJkYjVhOTE3OGZmZjRkZWIzNWYzMmYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRFeHBvcnRlZEZ1bmNzXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImEzMGM0OTRiNTFjMDgwZTg4ZTJjN2UyNGExNGYwODdhNzVkNTRmNDZkNTViYjAwNTBiYTZiNWNiZjRmYTFhMzUiLCJzZWxlY3RlZCI6ImEzMGM0OTRiNTFjMDgwZTg4ZTJjN2UyNGExNGYwODdhNzVkNTRmNDZkNTViYjAwNTBiYTZiNWNiZjRmYTFhMzUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRFeHBvcnRlZEZ1bmNzXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RXhwb3J0ZWRGdW5jc1wiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RXhwb3J0ZWRGdW5jc1wiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEV4cG9ydGVkRnVuY3NcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiN2Y0M2MyMmRkNWVmMDgwOTc3MWVmZGU2MjZkMTEzNjIwZTZlM2E0N2UxOTEwZDRhZjk0NmQwZjdiYjBiMDhkZCIsInNlbGVjdGVkIjoiN2Y0M2MyMmRkNWVmMDgwOTc3MWVmZGU2MjZkMTEzNjIwZTZlM2E0N2UxOTEwZDRhZjk0NmQwZjdiYjBiMDhkZCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEV4cG9ydGVkRnVuY3NcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRFeHBvcnRlZEZ1bmNzXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjgwYmJiYTZjZjAyNGM1OTU3YjIxODcxMGVmOTI2ZWZiYzkyYzllOTU5YjA5ODliMjk0NzEyZjNkZTBlZDE3OWYiLCJzZWxlY3RlZCI6IjgwYmJiYTZjZjAyNGM1OTU3YjIxODcxMGVmOTI2ZWZiYzkyYzllOTU5YjA5ODliMjk0NzEyZjNkZTBlZDE3OWYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRFeHBvcnRlZEZ1bmNzXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RXhwb3J0ZWRGdW5jc1wiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI5MmVmNmExMTg3ZTQ5OTg5Zjc4OWYxZDBiYjY4M2JmM2Y4MmIyYzQyNDkwZmQzOWY4ZDQ4MTMwNTJkY2FlNjY1Iiwic2VsZWN0ZWQiOiI5MmVmNmExMTg3ZTQ5OTg5Zjc4OWYxZDBiYjY4M2JmM2Y4MmIyYzQyNDkwZmQzOWY4ZDQ4MTMwNTJkY2FlNjY1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RXhwb3J0ZWRGdW5jc1wiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEV4cG9ydGVkRnVuY3NcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMmJkODIyMWQ2MTMyYmI0YWQzOTUyMzgzNTJmMWFjM2E0MmMwMGY0YjU3NjMzMWY0NjRmMGNlYmM4Y2Q4MmQ1MSIsInNlbGVjdGVkIjoiMmJkODIyMWQ2MTMyYmI0YWQzOTUyMzgzNTJmMWFjM2E0MmMwMGY0YjU3NjMzMWY0NjRmMGNlYmM4Y2Q4MmQ1MSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEV4cG9ydGVkRnVuY3NcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRFeHBvcnRlZEZ1bmNzXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJiNTRmYjVmNTU3YjI1NGIxNjk4MjIyOWE2NGY2ODMzZjc3Y2EzYzAxMWI1OWM4ZmI5ZGE5NmQ4N2U5MmQzM2RkIiwic2VsZWN0ZWQiOiJiNTRmYjVmNTU3YjI1NGIxNjk4MjIyOWE2NGY2ODMzZjc3Y2EzYzAxMWI1OWM4ZmI5ZGE5NmQ4N2U5MmQzM2RkIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RXhwb3J0ZWRGdW5jc1wiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRFeHBvcnRlZEZ1bmNzXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEV4cG9ydGVkRnVuY3NcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEV4cG9ydGVkRnVuY3NcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImEwMjM0ZTZjOGViYjg1NWI4NjE1ZDRjOWYwMTdjZjc5YjZlNWE4ZDdkOTdiYThhMzJiMmQ5ZjZmMThmYTQwZmMiLCJzZWxlY3RlZCI6ImEwMjM0ZTZjOGViYjg1NWI4NjE1ZDRjOWYwMTdjZjc5YjZlNWE4ZDdkOTdiYThhMzJiMmQ5ZjZmMThmYTQwZmMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRFeHBvcnRlZEZ1bmNzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNjkzNmVkMTc4YTU3OTViOTZhOTlhYmIyZDVhYzAzNzI5NzYzMDU1YjMwMzlhNjQ2ZThlNTNiYmIzZDk5ZjMyMyIsInNlbGVjdGVkIjoiNjkzNmVkMTc4YTU3OTViOTZhOTlhYmIyZDVhYzAzNzI5NzYzMDU1YjMwMzlhNjQ2ZThlNTNiYmIzZDk5ZjMyMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmNBdE9mZnNldFwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjUwOTYyYTU5YzY2NjBkODQyMjY5MmQ0YWM0ZjFkMjQwZjEyZGU4N2M4ZTUzMWYyOWIxOWMwYzc1OWNjNmNhZmUiLCJzZWxlY3RlZCI6IjUwOTYyYTU5YzY2NjBkODQyMjY5MmQ0YWM0ZjFkMjQwZjEyZGU4N2M4ZTUzMWYyOWIxOWMwYzc1OWNjNmNhZmUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jQXRPZmZzZXRcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiYWZlNzE2MGFmNWUyMDBlZTRiNTY1NDA1ZGIxMmYyMjQ0MjM0MmE5ZDRkMzNiMzA2ZTYxYzNlMDYzNzM4NWZmYiIsInNlbGVjdGVkIjoiYWZlNzE2MGFmNWUyMDBlZTRiNTY1NDA1ZGIxMmYyMjQ0MjM0MmE5ZDRkMzNiMzA2ZTYxYzNlMDYzNzM4NWZmYiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmNBdE9mZnNldFwiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmNBdE9mZnNldFwiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY0F0T2Zmc2V0XCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY0F0T2Zmc2V0XCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6ImY3MmNjZjFiYjEzNDYzNjYzNDFkMjJjZmQ0YzQxODQ2YzYwMGE4MTkzZGQ4YjQ0YTRmZGM5MGFhY2Q5NWJjMzMiLCJzZWxlY3RlZCI6ImY3MmNjZjFiYjEzNDYzNjYzNDFkMjJjZmQ0YzQxODQ2YzYwMGE4MTkzZGQ4YjQ0YTRmZGM5MGFhY2Q5NWJjMzMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jQXRPZmZzZXRcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jQXRPZmZzZXRcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiNjg4ZmNiM2ExMjMxNGE2ZDdkNTUxOTExNGM4YzM4NTczZjMzOTc3ODRmMjZjMjI5Y2M0ZmRiOTE2MWU4YmZlNCIsInNlbGVjdGVkIjoiNjg4ZmNiM2ExMjMxNGE2ZDdkNTUxOTExNGM4YzM4NTczZjMzOTc3ODRmMjZjMjI5Y2M0ZmRiOTE2MWU4YmZlNCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmNBdE9mZnNldFwiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmNBdE9mZnNldFwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiJiOWY0NmEzYjRmZDU5YTkxZmQ3MzEzZTYwNWNjNGE1NjRiYjM5OWQ5YmU5YjIxZTI4MzY3YjhlZjdkODg3NTE5Iiwic2VsZWN0ZWQiOiJiOWY0NmEzYjRmZDU5YTkxZmQ3MzEzZTYwNWNjNGE1NjRiYjM5OWQ5YmU5YjIxZTI4MzY3YjhlZjdkODg3NTE5IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY0F0T2Zmc2V0XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY0F0T2Zmc2V0XCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjYwZDgxMWIyMjViYjEyYWEzYTQ2MjNhODVlNGNkMDk2ZDRmYTE4ZDhiOTI4ZTViY2E4MGQwYjI0ZWM3YjM3ODAiLCJzZWxlY3RlZCI6IjYwZDgxMWIyMjViYjEyYWEzYTQ2MjNhODVlNGNkMDk2ZDRmYTE4ZDhiOTI4ZTViY2E4MGQwYjI0ZWM3YjM3ODAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jQXRPZmZzZXRcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jQXRPZmZzZXRcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjQwNDA5MzM5YTQyNmUzMWYyYzY5ZjkyMTczMDQxODg5ZmUxMmU3ZTViNDVjZjFhMWQyMDBkZTJiZjczMDM4MWMiLCJzZWxlY3RlZCI6IjQwNDA5MzM5YTQyNmUzMWYyYzY5ZjkyMTczMDQxODg5ZmUxMmU3ZTViNDVjZjFhMWQyMDBkZTJiZjczMDM4MWMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jQXRPZmZzZXRcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY0F0T2Zmc2V0XCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmNBdE9mZnNldFwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY0F0T2Zmc2V0XCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJhMDIzNGU2YzhlYmI4NTViODYxNWQ0YzlmMDE3Y2Y3OWI2ZTVhOGQ3ZDk3YmE4YTMyYjJkOWY2ZjE4ZmE0MGZjIiwic2VsZWN0ZWQiOiJhMDIzNGU2YzhlYmI4NTViODYxNWQ0YzlmMDE3Y2Y3OWI2ZTVhOGQ3ZDk3YmE4YTMyYjJkOWY2ZjE4ZmE0MGZjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY0F0T2Zmc2V0XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYzQ4YjIzNWM5Y2M1NjMwZmUzZTY3ZTUwMjAzMGNiMThjMjJmNzRhNGUzOTg3ZGQwM2MwNGYyMTU4Zjc1ZDM1MCIsInNlbGVjdGVkIjoiYzQ4YjIzNWM5Y2M1NjMwZmUzZTY3ZTUwMjAzMGNiMThjMjJmNzRhNGUzOTg3ZGQwM2MwNGYyMTU4Zjc1ZDM1MCIsImNvbmZpcm1lZCI6dHJ1ZX19 -->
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
