---
fileName: "[githubBugIssues.ts](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/fileSync/markdown/githubBugIssues.ts)"
componentType: generic
Status: alpha
Platforms: Both
lastReviewed: 2026-12-12
reviewedBy: ""
Author:
  - deadman
whereUsed:
  - "[extension](extension.md)"
  - "[bugDashboard](src/views/bugDashboard.md)"
  - "[documentationPanel](src/views/documentationPanel.md)"
  - "[crud](src/fileSync/markdown/crud.md)"
  - "[jsDocBugs](src/fileSync/markdown/jsDocBugs.md)"
---
# getGitHubBugIssueUrl
---
<!-- id:functionDescription -->

<!-- /id:functionDescription -->
<!-- odm:description-hash:e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855 -->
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
<!-- id:propsTable.description -->
<tr>
<!-- id:propsTable.description.name -->
<td style="vertical-align: middle;"><code>description</code></td>
<!-- /id:propsTable.description.name -->
<!-- id:propsTable.description.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.description.type -->
<!-- id:propsTable.description.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.description.req -->
<!-- id:propsTable.description.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.description.default -->
<!-- id:propsTable.description.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.description.desciption -->
</tr>
<!-- /id:propsTable.description -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: string | undefined
<!-- /id:returns -->
<!-- id:function-returnDetails -->
Needs review.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
// description: string (required)
const result = getGitHubBugIssueUrl(description);
// result: string | undefined
```
<!-- /id:example -->
<!-- odm:example-hash:9e272db78cae68eaabdc16e67f7c82a8598a5f29edc34612e57e28bbca45667a -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `/https:\/\/github\.com\/[A-Za-z0-9-]+\/[A-Za-z0-9_.-]+\/issues\/[1-9]\d*(?![\w/#?%-]|\.\w)/.exec`, `url.slice`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:e70f1b1865c137c7210be1a21f065064529ef3bbcbb01fadf5e4bbb34ef9b408 -->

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


# getGitHubBugIssueState
---
<!-- id:functionDescription -->

<!-- /id:functionDescription -->
<!-- odm:description-hash:e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855 -->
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
<!-- id:propsTable.description -->
<tr>
<!-- id:propsTable.description.name -->
<td style="vertical-align: middle;"><code>description</code></td>
<!-- /id:propsTable.description.name -->
<!-- id:propsTable.description.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.description.type -->
<!-- id:propsTable.description.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.description.req -->
<!-- id:propsTable.description.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.description.default -->
<!-- id:propsTable.description.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.description.desciption -->
</tr>
<!-- /id:propsTable.description -->
<!-- id:propsTable.root -->
<tr>
<!-- id:propsTable.root.name -->
<td style="vertical-align: middle;"><code>root</code></td>
<!-- /id:propsTable.root.name -->
<!-- id:propsTable.root.type -->
<td style="vertical-align: middle; text-align: center;"><code>string | undefined</code></td>
<!-- /id:propsTable.root.type -->
<!-- id:propsTable.root.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.root.req -->
<!-- id:propsTable.root.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.root.default -->
<!-- id:propsTable.root.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.root.desciption -->
</tr>
<!-- /id:propsTable.root -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: IssueState | undefined
<!-- /id:returns -->
<!-- id:function-returnDetails -->
Needs review.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
// description: string (required)
// root: string | undefined (optional)
const result = getGitHubBugIssueState(description, root);
// result: IssueState | undefined
```
<!-- /id:example -->
<!-- odm:example-hash:80df9d7d36ca76b64aceb1905084fbbe3ce82df07f59b41a411b58f49fad1169 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `getGitHubBugIssueUrl`, `workspace(root ?? projectRoot).issues.get`, `workspace`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:7d5a30b2fdf06260e2f4aee57fe358fbf278aaedfed218cbc1a153f289fbbfe5 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `../../config`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:2511c1c2b61771329bcd902250b8114170057548801f66e360cd32a4883302b5 -->



---
<br>
<br>


# isGitHubBugVisible
---
<!-- id:functionDescription -->

<!-- /id:functionDescription -->
<!-- odm:description-hash:e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855 -->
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
<!-- id:propsTable.description -->
<tr>
<!-- id:propsTable.description.name -->
<td style="vertical-align: middle;"><code>description</code></td>
<!-- /id:propsTable.description.name -->
<!-- id:propsTable.description.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.description.type -->
<!-- id:propsTable.description.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.description.req -->
<!-- id:propsTable.description.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.description.default -->
<!-- id:propsTable.description.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.description.desciption -->
</tr>
<!-- /id:propsTable.description -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: boolean
<!-- /id:returns -->
<!-- id:function-returnDetails -->
Needs review.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
// description: string (required)
const result = isGitHubBugVisible(description);
// result: boolean
```
<!-- /id:example -->
<!-- odm:example-hash:a0238620d7ceb1e173e85b86db7950d2a82a78bebcb4fa3fe14b25520caf4ae4 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `getGitHubBugIssueState`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:a26ecfba42d7aff4936d544f169b51bbc3a4fc87619d3e63cc5809895f2ea6d7 -->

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


# onDidChangeGitHubBugIssues
---
<!-- id:functionDescription -->

<!-- /id:functionDescription -->
<!-- odm:description-hash:e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855 -->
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
<!-- id:propsTable.listener -->
<tr>
<!-- id:propsTable.listener.name -->
<td style="vertical-align: middle;"><code>listener</code></td>
<!-- /id:propsTable.listener.name -->
<!-- id:propsTable.listener.type -->
<td style="vertical-align: middle; text-align: center;"><code>(root: string) => void</code></td>
<!-- /id:propsTable.listener.type -->
<!-- id:propsTable.listener.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.listener.req -->
<!-- id:propsTable.listener.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.listener.default -->
<!-- id:propsTable.listener.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.listener.desciption -->
</tr>
<!-- /id:propsTable.listener -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: vscode.Disposable
<!-- /id:returns -->
<!-- id:function-returnDetails -->
Needs review.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
// listener: (root: string) => void (required)
const result = onDidChangeGitHubBugIssues(listener);
// result: vscode.Disposable
```
<!-- /id:example -->
<!-- odm:example-hash:75a49196bc309a54deeff6f5861e550e8b686b58af8015100412b2c9d9e1dfd6 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `listeners.add`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:1289c309842f9768a5d85d762e13c60302a4e78c46a718138a024d9d6f9667ef -->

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


# recordOpenGitHubBugIssues
---
<!-- id:functionDescription -->

<!-- /id:functionDescription -->
<!-- odm:description-hash:e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855 -->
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
<!-- id:propsTable.root -->
<tr>
<!-- id:propsTable.root.name -->
<td style="vertical-align: middle;"><code>root</code></td>
<!-- /id:propsTable.root.name -->
<!-- id:propsTable.root.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.root.type -->
<!-- id:propsTable.root.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.root.req -->
<!-- id:propsTable.root.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.root.default -->
<!-- id:propsTable.root.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.root.desciption -->
</tr>
<!-- /id:propsTable.root -->
<!-- id:propsTable.urls -->
<tr>
<!-- id:propsTable.urls.name -->
<td style="vertical-align: middle;"><code>urls</code></td>
<!-- /id:propsTable.urls.name -->
<!-- id:propsTable.urls.type -->
<td style="vertical-align: middle; text-align: center;"><code>Iterable<string></code></td>
<!-- /id:propsTable.urls.type -->
<!-- id:propsTable.urls.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.urls.req -->
<!-- id:propsTable.urls.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.urls.default -->
<!-- id:propsTable.urls.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.urls.desciption -->
</tr>
<!-- /id:propsTable.urls -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;void&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
Needs review.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
// root: string (required)
// urls: Iterable<string> (required)
await recordOpenGitHubBugIssues(root, urls);
```
<!-- /id:example -->
<!-- odm:example-hash:99a806520c9952bc32b5715d1e0549e94aed32ba7e447b1bace50bf8cbff010a -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `workspace`, `data.issues.keys`, `[...data.sources.values()].flatMap`, `data.sources.values`, `getGitHubBugIssueUrl`, `[...knownUrls].filter`, `data.issues.get`, `data.changed.add`, `data.issues.set`, `Date.now`, `storage.update`, `issueSnapshot`, `scheduleRefresh`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:81ee0ba70876e3d9f763d9482959461ed73b6f7150ec354272fe1832048fae37 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review. Observed throw messages: `The GitHub issue URL is invalid.`.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:dca2f4edf83e63d2924f821f68744a00f48a7f3d8fe19895223ff24dbf4752e4 -->

### Environment

<!-- id:function-environment -->
Needs review.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->



---
<br>
<br>


# trackGitHubBugIssues
---
<!-- id:functionDescription -->

<!-- /id:functionDescription -->
<!-- odm:description-hash:e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855 -->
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
<!-- id:propsTable.sourcePath -->
<tr>
<!-- id:propsTable.sourcePath.name -->
<td style="vertical-align: middle;"><code>sourcePath</code></td>
<!-- /id:propsTable.sourcePath.name -->
<!-- id:propsTable.sourcePath.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.sourcePath.type -->
<!-- id:propsTable.sourcePath.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.sourcePath.req -->
<!-- id:propsTable.sourcePath.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.sourcePath.default -->
<!-- id:propsTable.sourcePath.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.sourcePath.desciption -->
</tr>
<!-- /id:propsTable.sourcePath -->
<!-- id:propsTable.descriptions -->
<tr>
<!-- id:propsTable.descriptions.name -->
<td style="vertical-align: middle;"><code>descriptions</code></td>
<!-- /id:propsTable.descriptions.name -->
<!-- id:propsTable.descriptions.type -->
<td style="vertical-align: middle; text-align: center;"><code>Iterable<string></code></td>
<!-- /id:propsTable.descriptions.type -->
<!-- id:propsTable.descriptions.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.descriptions.req -->
<!-- id:propsTable.descriptions.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.descriptions.default -->
<!-- id:propsTable.descriptions.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.descriptions.desciption -->
</tr>
<!-- /id:propsTable.descriptions -->
<!-- id:propsTable.root -->
<tr>
<!-- id:propsTable.root.name -->
<td style="vertical-align: middle;"><code>root</code></td>
<!-- /id:propsTable.root.name -->
<!-- id:propsTable.root.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.root.type -->
<!-- id:propsTable.root.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.root.req -->
<!-- id:propsTable.root.default -->
<td style="vertical-align: middle; text-align: center;"><code>projectRoot</code></td>
<!-- /id:propsTable.root.default -->
<!-- id:propsTable.root.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.root.desciption -->
</tr>
<!-- /id:propsTable.root -->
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
// sourcePath: string (required)
// descriptions: Iterable<string> (required)
// root: string (optional; default: projectRoot)
trackGitHubBugIssues(sourcePath, descriptions, root);
```
<!-- /id:example -->
<!-- odm:example-hash:ff20700b9021bac33e00df1ca9928a72b42de0755d6d96140466497b55d004d2 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `path.isAbsolute`, `sourcePath.split(/[\\/]/).includes`, `sourcePath.split`, `workspace`, `getGitHubBugIssueUrl`, `urls.add`, `data.sources.get`, `[...urls].some`, `data.sources.set`, `data.sources.delete`, `scheduleRefresh`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:4b52157eac651d421cef234f787a5d82ff63e574066013d1b25ff43178a55d83 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review. Observed throw messages: `The GitHub bug source path must stay inside its workspace.`.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:260af41392b791222ac31cff0860acee7439d1340874a747d2de62c0aa125bac -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `../../config`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:2511c1c2b61771329bcd902250b8114170057548801f66e360cd32a4883302b5 -->



---
<br>
<br>


# initializeGitHubBugIssues
---
<!-- id:functionDescription -->

<!-- /id:functionDescription -->
<!-- odm:description-hash:e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855 -->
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
<!-- id:propsTable.workspaceStorage -->
<tr>
<!-- id:propsTable.workspaceStorage.name -->
<td style="vertical-align: middle;"><code>workspaceStorage</code></td>
<!-- /id:propsTable.workspaceStorage.name -->
<!-- id:propsTable.workspaceStorage.type -->
<td style="vertical-align: middle; text-align: center;"><code>vscode.Memento</code></td>
<!-- /id:propsTable.workspaceStorage.type -->
<!-- id:propsTable.workspaceStorage.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.workspaceStorage.req -->
<!-- id:propsTable.workspaceStorage.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.workspaceStorage.default -->
<!-- id:propsTable.workspaceStorage.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.workspaceStorage.desciption -->
</tr>
<!-- /id:propsTable.workspaceStorage -->
<!-- id:propsTable.changed -->
<tr>
<!-- id:propsTable.changed.name -->
<td style="vertical-align: middle;"><code>changed</code></td>
<!-- /id:propsTable.changed.name -->
<!-- id:propsTable.changed.type -->
<td style="vertical-align: middle; text-align: center;"><code>(root: string, sources: string[]) => Promise<boolean | void></code></td>
<!-- /id:propsTable.changed.type -->
<!-- id:propsTable.changed.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.changed.req -->
<!-- id:propsTable.changed.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.changed.default -->
<!-- id:propsTable.changed.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.changed.desciption -->
</tr>
<!-- /id:propsTable.changed -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: vscode.Disposable
<!-- /id:returns -->
<!-- id:function-returnDetails -->
Needs review.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
// workspaceStorage: vscode.Memento (required)
// changed: (root: string, sources: string[]) => Promise<boolean | void> (required)
const result = initializeGitHubBugIssues(workspaceStorage, changed);
// result: vscode.Disposable
```
<!-- /id:example -->
<!-- odm:example-hash:1b927da80b31026be1e29e40b80eee56d16ba4ca170d266bbcc3663bca98f6d8 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `clearTimeout`, `pendingRoots.clear`, `workspaces.clear`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:584baa818d7d4ecd6de079f5bb59a659897c93a1f7b675e2ce08cb2e09c51cba -->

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


# getGitHubBugAuthentication
---
<!-- id:functionDescription -->

<!-- /id:functionDescription -->
<!-- odm:description-hash:e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855 -->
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
<!-- id:propsTable.authenticate -->
<tr>
<!-- id:propsTable.authenticate.name -->
<td style="vertical-align: middle;"><code>authenticate</code></td>
<!-- /id:propsTable.authenticate.name -->
<!-- id:propsTable.authenticate.type -->
<td style="vertical-align: middle; text-align: center;"><code>boolean</code></td>
<!-- /id:propsTable.authenticate.type -->
<!-- id:propsTable.authenticate.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.authenticate.req -->
<!-- id:propsTable.authenticate.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.authenticate.default -->
<!-- id:propsTable.authenticate.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.authenticate.desciption -->
</tr>
<!-- /id:propsTable.authenticate -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;vscode.AuthenticationSession | undefined&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
Needs review.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
// authenticate: boolean (required)
const result = await getGitHubBugAuthentication(authenticate);
// result: vscode.AuthenticationSession | undefined
```
<!-- /id:example -->
<!-- odm:example-hash:743343f416892170a20b5c5ef1b6da04261d30de3118d70eb95e641c858046d2 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `api.authentication.getSession`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:8ca209ace84d180ee2f7ef3e10a0a29d05f5af92b22ab94ddefbc209a932454c -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `vscode`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:bd5214c9a69f847d669ca6205e1318ffd735368b1355bb270667efcff10cc0f7 -->



---
<br>
<br>


# fetchGitHubBugResponse
---
<!-- id:functionDescription -->

<!-- /id:functionDescription -->
<!-- odm:description-hash:e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855 -->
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
<!-- id:propsTable.url -->
<tr>
<!-- id:propsTable.url.name -->
<td style="vertical-align: middle;"><code>url</code></td>
<!-- /id:propsTable.url.name -->
<!-- id:propsTable.url.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.url.type -->
<!-- id:propsTable.url.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.url.req -->
<!-- id:propsTable.url.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.url.default -->
<!-- id:propsTable.url.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.url.desciption -->
</tr>
<!-- /id:propsTable.url -->
<!-- id:propsTable.token -->
<tr>
<!-- id:propsTable.token.name -->
<td style="vertical-align: middle;"><code>token</code></td>
<!-- /id:propsTable.token.name -->
<!-- id:propsTable.token.type -->
<td style="vertical-align: middle; text-align: center;"><code>string | undefined</code></td>
<!-- /id:propsTable.token.type -->
<!-- id:propsTable.token.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.token.req -->
<!-- id:propsTable.token.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.token.default -->
<!-- id:propsTable.token.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.token.desciption -->
</tr>
<!-- /id:propsTable.token -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;Response&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
Needs review.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
// url: string (required)
// token: string | undefined (required)
const result = await fetchGitHubBugResponse(url, token);
// result: Response
```
<!-- /id:example -->
<!-- odm:example-hash:73fd6b7ebd38170ffd9291a4d1386972f343ed9ae2c655711ec021b713de3821 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `fetch`, `AbortSignal.timeout`, `response.headers.get`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:cc9abe345fa350cb17330eee046bbf31562442ea666b579c4169227698aecf6b -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review. Observed throw messages: `GitHub bugs can only be read from the GitHub API.`, `GitHub rate limit reached. Retry Refresh GitHub Bugs later.`.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:dafda9478a9128934429ce9add68fc820986c24175bcc92bff359fb130acf763 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed runtime references: `fetch`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:9bdcce10b6900a5f052fe081e167e48a67494919559ec34c50a540c90a841322 -->



---
<br>
<br>


# refreshGitHubBugIssues
---
<!-- id:functionDescription -->

<!-- /id:functionDescription -->
<!-- odm:description-hash:e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855 -->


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
<!-- id:propsTable.announce -->
<tr>
<!-- id:propsTable.announce.name -->
<td style="vertical-align: middle;"><code>announce</code></td>
<!-- /id:propsTable.announce.name -->
<!-- id:propsTable.announce.type -->
<td style="vertical-align: middle; text-align: center;"><code>boolean</code></td>
<!-- /id:propsTable.announce.type -->
<!-- id:propsTable.announce.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.announce.req -->
<!-- id:propsTable.announce.default -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.announce.default -->
<!-- id:propsTable.announce.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.announce.desciption -->
</tr>
<!-- /id:propsTable.announce -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;void&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
Needs review.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
// announce: boolean (optional; default: true)
await refreshGitHubBugIssues(announce);
```
<!-- /id:example -->
<!-- odm:example-hash:da87b31086fce8aba0657dd1ab00a13ff851d759f174340bd2811967938259db -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `refresh`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:4422ea79c350584e38cf0e220a457a4e12b045b18990a8cf8fcc91e331334729 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `../../config`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:2511c1c2b61771329bcd902250b8114170057548801f66e360cd32a4883302b5 -->



---
<br>
<br>

<!-- component-type:generic -->

<!-- odm:generated-baseline:eyJbXCJnZXRHaXRIdWJCdWdJc3N1ZVVybFwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjhjMTk0YmYyNzNjYjM4MWRkNmEzNDRhMTc3ODQxNTEwMTk4MTYwNmMzMjUwZDA5MmJiZTdkYTIzM2JiYjMyYzAiLCJzZWxlY3RlZCI6IjhjMTk0YmYyNzNjYjM4MWRkNmEzNDRhMTc3ODQxNTEwMTk4MTYwNmMzMjUwZDA5MmJiZTdkYTIzM2JiYjMyYzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRHaXRIdWJCdWdJc3N1ZVVybFwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0R2l0SHViQnVnSXNzdWVVcmxcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRHaXRIdWJCdWdJc3N1ZVVybFwiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0R2l0SHViQnVnSXNzdWVVcmxcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRHaXRIdWJCdWdJc3N1ZVVybFwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiJiZTM0ODNmYjUzMGZlOTdmMjE3YmFmMjliZjg0MGJjNWQwNzM2YWVjYmE4NjYwM2MwN2QzZmFjZTViMTUyZDJlIiwic2VsZWN0ZWQiOiJiZTM0ODNmYjUzMGZlOTdmMjE3YmFmMjliZjg0MGJjNWQwNzM2YWVjYmE4NjYwM2MwN2QzZmFjZTViMTUyZDJlIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0R2l0SHViQnVnSXNzdWVVcmxcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRHaXRIdWJCdWdJc3N1ZVVybFwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiJhMDZlMWE2ZWIwNzllZWNiMDgyNWFhMjEyMWNlMTlkYWM0NGNhYWM5MTkyYWQzYjQxYTVlYjdkYzJlYzJiMTRlIiwic2VsZWN0ZWQiOiJhMDZlMWE2ZWIwNzllZWNiMDgyNWFhMjEyMWNlMTlkYWM0NGNhYWM5MTkyYWQzYjQxYTVlYjdkYzJlYzJiMTRlIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0R2l0SHViQnVnSXNzdWVVcmxcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRHaXRIdWJCdWdJc3N1ZVVybFwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0R2l0SHViQnVnSXNzdWVVcmxcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRHaXRIdWJCdWdJc3N1ZVVybFwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiI5ZTI3MmRiNzhjYWU2OGVhYWJkYzE2ZTY3ZjdjODJhODU5OGE1ZjI5ZWRjMzQ2MTJlNTdlMjhiYmNhNDU2NjdhIiwic2VsZWN0ZWQiOiI5ZTI3MmRiNzhjYWU2OGVhYWJkYzE2ZTY3ZjdjODJhODU5OGE1ZjI5ZWRjMzQ2MTJlNTdlMjhiYmNhNDU2NjdhIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0R2l0SHViQnVnSXNzdWVVcmxcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRHaXRIdWJCdWdJc3N1ZVVybFwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTcwZjFiMTg2NWMxMzdjNzIxMGJlMWEyMWYwNjUwNjQ1MjllZjNiYmNiYjAxZmFkZjVlNGJiYjM0ZWY5YjQwOCIsInNlbGVjdGVkIjoiZTcwZjFiMTg2NWMxMzdjNzIxMGJlMWEyMWYwNjUwNjQ1MjllZjNiYmNiYjAxZmFkZjVlNGJiYjM0ZWY5YjQwOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEdpdEh1YkJ1Z0lzc3VlVXJsXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEdpdEh1YkJ1Z0lzc3VlVXJsXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEdpdEh1YkJ1Z0lzc3VlVXJsXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRHaXRIdWJCdWdJc3N1ZVVybFwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEdpdEh1YkJ1Z0lzc3VlVXJsXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsInNlbGVjdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEdpdEh1YkJ1Z0lzc3VlU3RhdGVcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiJlZjkyZDRkODk0ZGM5YTFhM2NmMGEzMWNkOTY0MTcxN2MzZDEzNGM3OWI0YWFlYjdlMWRmMDZhMWQzNzhkNDlmIiwic2VsZWN0ZWQiOiJlZjkyZDRkODk0ZGM5YTFhM2NmMGEzMWNkOTY0MTcxN2MzZDEzNGM3OWI0YWFlYjdlMWRmMDZhMWQzNzhkNDlmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0R2l0SHViQnVnSXNzdWVTdGF0ZVwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0R2l0SHViQnVnSXNzdWVTdGF0ZVwiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEdpdEh1YkJ1Z0lzc3VlU3RhdGVcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEdpdEh1YkJ1Z0lzc3VlU3RhdGVcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRHaXRIdWJCdWdJc3N1ZVN0YXRlXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6ImIyNmFjY2VmM2Y0NzVjMDM5ZDQ2N2VkZjFlMjNlNjJhMzZhNDkwMmZjNjFkZDk0MDI4NTE3YzQ4NTg0ZjNiMDIiLCJzZWxlY3RlZCI6ImIyNmFjY2VmM2Y0NzVjMDM5ZDQ2N2VkZjFlMjNlNjJhMzZhNDkwMmZjNjFkZDk0MDI4NTE3YzQ4NTg0ZjNiMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRHaXRIdWJCdWdJc3N1ZVN0YXRlXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0R2l0SHViQnVnSXNzdWVTdGF0ZVwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiJkNjYxOTVlNDA4MDI2ZDAzZTZmOGRiY2E1MWYzNjY5ZTIwNmM1N2E0YWU4Yzc3ODhmYTEwZDY5MTBkYmM1ZjFlIiwic2VsZWN0ZWQiOiJkNjYxOTVlNDA4MDI2ZDAzZTZmOGRiY2E1MWYzNjY5ZTIwNmM1N2E0YWU4Yzc3ODhmYTEwZDY5MTBkYmM1ZjFlIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0R2l0SHViQnVnSXNzdWVTdGF0ZVwiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEdpdEh1YkJ1Z0lzc3VlU3RhdGVcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEdpdEh1YkJ1Z0lzc3VlU3RhdGVcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRHaXRIdWJCdWdJc3N1ZVN0YXRlXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjgwZGY5ZDdkMzZjYTc2YjY0YWNlYjE5MDUwODRmYmJlM2NlODJkZjA3ZjU5YjQxYTQxMWI1OGY0OWZhZDExNjkiLCJzZWxlY3RlZCI6IjgwZGY5ZDdkMzZjYTc2YjY0YWNlYjE5MDUwODRmYmJlM2NlODJkZjA3ZjU5YjQxYTQxMWI1OGY0OWZhZDExNjkiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRHaXRIdWJCdWdJc3N1ZVN0YXRlXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0R2l0SHViQnVnSXNzdWVTdGF0ZVwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiN2Q1YTMwYjJmZGYwNjI2MGUyZjRhZWU1N2ZlMzU4ZmJmMjc4YWFlZGZlZDIxOGNiYzFhMTUzZjI4OWZiYmZlNSIsInNlbGVjdGVkIjoiN2Q1YTMwYjJmZGYwNjI2MGUyZjRhZWU1N2ZlMzU4ZmJmMjc4YWFlZGZlZDIxOGNiYzFhMTUzZjI4OWZiYmZlNSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEdpdEh1YkJ1Z0lzc3VlU3RhdGVcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0R2l0SHViQnVnSXNzdWVTdGF0ZVwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRHaXRIdWJCdWdJc3N1ZVN0YXRlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRHaXRIdWJCdWdJc3N1ZVN0YXRlXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIyNTExYzFjMmI2MTc3MTMyOWJjZDkwMjI1MGI4MTE0MTcwMDU3NTQ4ODAxZjY2ZTM2MGNkMzJhNDg4MzMwMmI1Iiwic2VsZWN0ZWQiOiIyNTExYzFjMmI2MTc3MTMyOWJjZDkwMjI1MGI4MTE0MTcwMDU3NTQ4ODAxZjY2ZTM2MGNkMzJhNDg4MzMwMmI1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0R2l0SHViQnVnSXNzdWVTdGF0ZVwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJzZWxlY3RlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc0dpdEh1YkJ1Z1Zpc2libGVcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiJiZjIyMTBjMjc0ZGY0MmNhMmYzZjQ4Y2M2MzI4M2I0ODI3ODQ2NTNkM2E2NzIyYjgxODA2ZmY2MTk0MjBjNTFkIiwic2VsZWN0ZWQiOiJiZjIyMTBjMjc0ZGY0MmNhMmYzZjQ4Y2M2MzI4M2I0ODI3ODQ2NTNkM2E2NzIyYjgxODA2ZmY2MTk0MjBjNTFkIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNHaXRIdWJCdWdWaXNpYmxlXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc0dpdEh1YkJ1Z1Zpc2libGVcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc0dpdEh1YkJ1Z1Zpc2libGVcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzR2l0SHViQnVnVmlzaWJsZVwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzR2l0SHViQnVnVmlzaWJsZVwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiJiZTM0ODNmYjUzMGZlOTdmMjE3YmFmMjliZjg0MGJjNWQwNzM2YWVjYmE4NjYwM2MwN2QzZmFjZTViMTUyZDJlIiwic2VsZWN0ZWQiOiJiZTM0ODNmYjUzMGZlOTdmMjE3YmFmMjliZjg0MGJjNWQwNzM2YWVjYmE4NjYwM2MwN2QzZmFjZTViMTUyZDJlIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNHaXRIdWJCdWdWaXNpYmxlXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNHaXRIdWJCdWdWaXNpYmxlXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjgxYWIxZWExNzNjMGZiM2ZhODYxYjViYTIxN2M3OTZjMjI3MzM0MzYwMGJkNGFhY2EyYjg4MjUzM2RiN2EzNjgiLCJzZWxlY3RlZCI6IjgxYWIxZWExNzNjMGZiM2ZhODYxYjViYTIxN2M3OTZjMjI3MzM0MzYwMGJkNGFhY2EyYjg4MjUzM2RiN2EzNjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc0dpdEh1YkJ1Z1Zpc2libGVcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc0dpdEh1YkJ1Z1Zpc2libGVcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzR2l0SHViQnVnVmlzaWJsZVwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzR2l0SHViQnVnVmlzaWJsZVwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJhMDIzODYyMGQ3Y2ViMWUxNzNlODViODZkYjc5NTBkMmE4MmE3OGJlYmNiNGZhM2ZlMTRiMjU1MjBjYWY0YWU0Iiwic2VsZWN0ZWQiOiJhMDIzODYyMGQ3Y2ViMWUxNzNlODViODZkYjc5NTBkMmE4MmE3OGJlYmNiNGZhM2ZlMTRiMjU1MjBjYWY0YWU0IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNHaXRIdWJCdWdWaXNpYmxlXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNHaXRIdWJCdWdWaXNpYmxlXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJhMjZlY2ZiYTQyZDdhZmY0OTM2ZDU0NGYxNjliNTFiYmMzYTRmYzg3NjE5ZDNlNjNjYzU4MDk4OTVmMmVhNmQ3Iiwic2VsZWN0ZWQiOiJhMjZlY2ZiYTQyZDdhZmY0OTM2ZDU0NGYxNjliNTFiYmMzYTRmYzg3NjE5ZDNlNjNjYzU4MDk4OTVmMmVhNmQ3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNHaXRIdWJCdWdWaXNpYmxlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzR2l0SHViQnVnVmlzaWJsZVwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc0dpdEh1YkJ1Z1Zpc2libGVcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzR2l0SHViQnVnVmlzaWJsZVwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzR2l0SHViQnVnVmlzaWJsZVwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJzZWxlY3RlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ0cmFja0dpdEh1YkJ1Z0lzc3Vlc1wiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjY0ZmI3NTE4MzZiNzUxZGQ5NDlkZWJjYmIzMzIyOGRiOGU3OTUxZGQyMDIzNmNiZDg4MTlhYmQyYjc3ZGM5M2QiLCJzZWxlY3RlZCI6IjY0ZmI3NTE4MzZiNzUxZGQ5NDlkZWJjYmIzMzIyOGRiOGU3OTUxZGQyMDIzNmNiZDg4MTlhYmQyYjc3ZGM5M2QiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ0cmFja0dpdEh1YkJ1Z0lzc3Vlc1wiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1widHJhY2tHaXRIdWJCdWdJc3N1ZXNcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ0cmFja0dpdEh1YkJ1Z0lzc3Vlc1wiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1widHJhY2tHaXRIdWJCdWdJc3N1ZXNcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ0cmFja0dpdEh1YkJ1Z0lzc3Vlc1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiIzODdkMGI1MWIzNzRiNTNlMjViMWExMTk4MTVjMDg1ZmE4NGYyZDQwMDY0MzcwNThiZmNhNWI3OWE3OWE0YzA4Iiwic2VsZWN0ZWQiOiIzODdkMGI1MWIzNzRiNTNlMjViMWExMTk4MTVjMDg1ZmE4NGYyZDQwMDY0MzcwNThiZmNhNWI3OWE3OWE0YzA4IiwiY29uZmlybWVkIjp0cnVlfSwiW1widHJhY2tHaXRIdWJCdWdJc3N1ZXNcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ0cmFja0dpdEh1YkJ1Z0lzc3Vlc1wiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIzNjg0ZDQzZTU0YWU5YjQxMmQxYTFhYTViMzg3ZjFjNTdlZmYyYzAzNjhmODJiMmQ5NjcyOWFmNmQyZjdmMjExIiwic2VsZWN0ZWQiOiIzNjg0ZDQzZTU0YWU5YjQxMmQxYTFhYTViMzg3ZjFjNTdlZmYyYzAzNjhmODJiMmQ5NjcyOWFmNmQyZjdmMjExIiwiY29uZmlybWVkIjp0cnVlfSwiW1widHJhY2tHaXRIdWJCdWdJc3N1ZXNcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ0cmFja0dpdEh1YkJ1Z0lzc3Vlc1wiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1widHJhY2tHaXRIdWJCdWdJc3N1ZXNcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ0cmFja0dpdEh1YkJ1Z0lzc3Vlc1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJmZjIwNzAwYjkwMjFiYWMzM2UwMGRmMWNhOTkyOGE3MmI0MmRlMDc1NWQ2ZDk2MTQwNDY2NDk3YjU1ZDAwNGQyIiwic2VsZWN0ZWQiOiJmZjIwNzAwYjkwMjFiYWMzM2UwMGRmMWNhOTkyOGE3MmI0MmRlMDc1NWQ2ZDk2MTQwNDY2NDk3YjU1ZDAwNGQyIiwiY29uZmlybWVkIjp0cnVlfSwiW1widHJhY2tHaXRIdWJCdWdJc3N1ZXNcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ0cmFja0dpdEh1YkJ1Z0lzc3Vlc1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiNGI1MjE1N2VhYzY1MWQ0MjFjZWYyMzRmNzg3YTVkODJmZjYzZTU3NDA2NjAxM2QxYjI1ZmY0MzE3OGE1NWQ4MyIsInNlbGVjdGVkIjoiNGI1MjE1N2VhYzY1MWQ0MjFjZWYyMzRmNzg3YTVkODJmZjYzZTU3NDA2NjAxM2QxYjI1ZmY0MzE3OGE1NWQ4MyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInRyYWNrR2l0SHViQnVnSXNzdWVzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInRyYWNrR2l0SHViQnVnSXNzdWVzXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMjYwYWY0MTM5MmI3OTEyMjJhYzMxY2ZmMDg2MGFjZWU3NDM5ZDEzNDA4NzRhNzQ3ZDJkZTYyYzBhYTEyNWJhYyIsInNlbGVjdGVkIjoiMjYwYWY0MTM5MmI3OTEyMjJhYzMxY2ZmMDg2MGFjZWU3NDM5ZDEzNDA4NzRhNzQ3ZDJkZTYyYzBhYTEyNWJhYyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInRyYWNrR2l0SHViQnVnSXNzdWVzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ0cmFja0dpdEh1YkJ1Z0lzc3Vlc1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjUxMWMxYzJiNjE3NzEzMjliY2Q5MDIyNTBiODExNDE3MDA1NzU0ODgwMWY2NmUzNjBjZDMyYTQ4ODMzMDJiNSIsInNlbGVjdGVkIjoiMjUxMWMxYzJiNjE3NzEzMjliY2Q5MDIyNTBiODExNDE3MDA1NzU0ODgwMWY2NmUzNjBjZDMyYTQ4ODMzMDJiNSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInRyYWNrR2l0SHViQnVnSXNzdWVzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsInNlbGVjdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImluaXRpYWxpemVHaXRIdWJCdWdJc3N1ZXNcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiI2MzkyYjNjYTEyMzliNTJiMGEzMDUyZTFmZTZmZGI4YmNjZjJhMzFjM2ExNmMzZDk3MDU3NDQ3NGMwNjJmY2Y1Iiwic2VsZWN0ZWQiOiI2MzkyYjNjYTEyMzliNTJiMGEzMDUyZTFmZTZmZGI4YmNjZjJhMzFjM2ExNmMzZDk3MDU3NDQ3NGMwNjJmY2Y1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW5pdGlhbGl6ZUdpdEh1YkJ1Z0lzc3Vlc1wiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW5pdGlhbGl6ZUdpdEh1YkJ1Z0lzc3Vlc1wiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImluaXRpYWxpemVHaXRIdWJCdWdJc3N1ZXNcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImluaXRpYWxpemVHaXRIdWJCdWdJc3N1ZXNcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbml0aWFsaXplR2l0SHViQnVnSXNzdWVzXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6IjQ0NDBlYTcyY2NiODBhMjExNTg1ODg2MDZkYTVhMTRiOTk2Nzk5YTliNzc2NTBiNDljMzk4ODBjNzc5NzdmMjYiLCJzZWxlY3RlZCI6IjQ0NDBlYTcyY2NiODBhMjExNTg1ODg2MDZkYTVhMTRiOTk2Nzk5YTliNzc2NTBiNDljMzk4ODBjNzc5NzdmMjYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbml0aWFsaXplR2l0SHViQnVnSXNzdWVzXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW5pdGlhbGl6ZUdpdEh1YkJ1Z0lzc3Vlc1wiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIxMDIzZWMwZWQ2YWQyYWQwZDVhYzNmNDZiZTljZTRlODlhZWEzNWFmMGYyZDljYzViYzgyMThkNWQ1ZDNiOTQ4Iiwic2VsZWN0ZWQiOiIxMDIzZWMwZWQ2YWQyYWQwZDVhYzNmNDZiZTljZTRlODlhZWEzNWFmMGYyZDljYzViYzgyMThkNWQ1ZDNiOTQ4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW5pdGlhbGl6ZUdpdEh1YkJ1Z0lzc3Vlc1wiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImluaXRpYWxpemVHaXRIdWJCdWdJc3N1ZXNcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImluaXRpYWxpemVHaXRIdWJCdWdJc3N1ZXNcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbml0aWFsaXplR2l0SHViQnVnSXNzdWVzXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjFiOTI3ZGE4MGIzMTAyNmJlMWUyOWU0MGI4MGVlZTU2ZDE2YmE0Y2ExNzBkMjY2YmJjYzM2NjNiY2E5OGY2ZDgiLCJzZWxlY3RlZCI6IjFiOTI3ZGE4MGIzMTAyNmJlMWUyOWU0MGI4MGVlZTU2ZDE2YmE0Y2ExNzBkMjY2YmJjYzM2NjNiY2E5OGY2ZDgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbml0aWFsaXplR2l0SHViQnVnSXNzdWVzXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW5pdGlhbGl6ZUdpdEh1YkJ1Z0lzc3Vlc1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiNTg0YmFhODE4ZDdkNGVjZDZkZTA3OWY1YmI1OWE2NTk4OTdjOTNhMWY3YjY3NWUyY2UwOGNiMmUwOWM1MWNiYSIsInNlbGVjdGVkIjoiNTg0YmFhODE4ZDdkNGVjZDZkZTA3OWY1YmI1OWE2NTk4OTdjOTNhMWY3YjY3NWUyY2UwOGNiMmUwOWM1MWNiYSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImluaXRpYWxpemVHaXRIdWJCdWdJc3N1ZXNcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW5pdGlhbGl6ZUdpdEh1YkJ1Z0lzc3Vlc1wiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbml0aWFsaXplR2l0SHViQnVnSXNzdWVzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbml0aWFsaXplR2l0SHViQnVnSXNzdWVzXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW5pdGlhbGl6ZUdpdEh1YkJ1Z0lzc3Vlc1wiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJzZWxlY3RlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWZyZXNoR2l0SHViQnVnSXNzdWVzXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiOWVlYzdiNDg2ZGM5OGViNDZjYmUyOTk5M2UzZGYxN2IxMzNkZTM0MzRlNDA3Y2MwMTUxZGUyNmY1YTdhMDM5MyIsInNlbGVjdGVkIjoiOWVlYzdiNDg2ZGM5OGViNDZjYmUyOTk5M2UzZGYxN2IxMzNkZTM0MzRlNDA3Y2MwMTUxZGUyNmY1YTdhMDM5MyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlZnJlc2hHaXRIdWJCdWdJc3N1ZXNcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlZnJlc2hHaXRIdWJCdWdJc3N1ZXNcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWZyZXNoR2l0SHViQnVnSXNzdWVzXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjUzZDc4OWEwNzI5ZjM0YjgxYmQzNmUwOGY1N2NhMzBmODZiYzQ2MjI3NDMzNWE5MjEyNTNlZmUzYjEyZmZlMjciLCJzZWxlY3RlZCI6IjUzZDc4OWEwNzI5ZjM0YjgxYmQzNmUwOGY1N2NhMzBmODZiYzQ2MjI3NDMzNWE5MjEyNTNlZmUzYjEyZmZlMjciLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWZyZXNoR2l0SHViQnVnSXNzdWVzXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVmcmVzaEdpdEh1YkJ1Z0lzc3Vlc1wiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVmcmVzaEdpdEh1YkJ1Z0lzc3Vlc1wiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlZnJlc2hHaXRIdWJCdWdJc3N1ZXNcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiZGE4N2IzMTA4NmZjZThhYmEwNjU3ZGQxYWIwMGExM2ZmODUxZDc1OWYxNzQzNDBiZDI4MTE5Njc5MzgyNTlkYiIsInNlbGVjdGVkIjoiZGE4N2IzMTA4NmZjZThhYmEwNjU3ZGQxYWIwMGExM2ZmODUxZDc1OWYxNzQzNDBiZDI4MTE5Njc5MzgyNTlkYiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlZnJlc2hHaXRIdWJCdWdJc3N1ZXNcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWZyZXNoR2l0SHViQnVnSXNzdWVzXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiI0NDIyZWE3OWMzNTA1ODRlMzhjZjBlMjIwYTQ1N2E0ZTEyYjA0NWIxODk5MGE4Y2Y4ZmNjOTFlMzMxMzM0NzI5Iiwic2VsZWN0ZWQiOiI0NDIyZWE3OWMzNTA1ODRlMzhjZjBlMjIwYTQ1N2E0ZTEyYjA0NWIxODk5MGE4Y2Y4ZmNjOTFlMzMxMzM0NzI5IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVmcmVzaEdpdEh1YkJ1Z0lzc3Vlc1wiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWZyZXNoR2l0SHViQnVnSXNzdWVzXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlZnJlc2hHaXRIdWJCdWdJc3N1ZXNcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlZnJlc2hHaXRIdWJCdWdJc3N1ZXNcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjI1MTFjMWMyYjYxNzcxMzI5YmNkOTAyMjUwYjgxMTQxNzAwNTc1NDg4MDFmNjZlMzYwY2QzMmE0ODgzMzAyYjUiLCJzZWxlY3RlZCI6IjI1MTFjMWMyYjYxNzcxMzI5YmNkOTAyMjUwYjgxMTQxNzAwNTc1NDg4MDFmNjZlMzYwY2QzMmE0ODgzMzAyYjUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWZyZXNoR2l0SHViQnVnSXNzdWVzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNjY3NWYwOWQ0ODBiMDhkZDcyZmY5MmNlZTdlMGQyZmZiMzE4YTM4NzJmNzY5ZjQ1NTlmNTA5NTczMmYyNDBiOSIsInNlbGVjdGVkIjoiNjY3NWYwOWQ0ODBiMDhkZDcyZmY5MmNlZTdlMGQyZmZiMzE4YTM4NzJmNzY5ZjQ1NTlmNTA5NTczMmYyNDBiOSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9uRGlkQ2hhbmdlR2l0SHViQnVnSXNzdWVzXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiZWJmODUyNGY5YjQwZGRlZmRiMzAxNTA3M2YyYzlkZjM4MTViNzdkODY3YWMxMDhkMmFmNzBmMTg1MzVjZWIzYSIsInNlbGVjdGVkIjoiZWJmODUyNGY5YjQwZGRlZmRiMzAxNTA3M2YyYzlkZjM4MTViNzdkODY3YWMxMDhkMmFmNzBmMTg1MzVjZWIzYSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9uRGlkQ2hhbmdlR2l0SHViQnVnSXNzdWVzXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvbkRpZENoYW5nZUdpdEh1YkJ1Z0lzc3Vlc1wiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9uRGlkQ2hhbmdlR2l0SHViQnVnSXNzdWVzXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvbkRpZENoYW5nZUdpdEh1YkJ1Z0lzc3Vlc1wiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9uRGlkQ2hhbmdlR2l0SHViQnVnSXNzdWVzXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6IjRkZmFjNzAzMTI5YmM1ODA1YTUxZWFhYmIxNjE5NzdmZTRhNjA3ODE0ZTBmMDM0NmM2Y2ZhNjJiMjg3Y2MwNWEiLCJzZWxlY3RlZCI6IjRkZmFjNzAzMTI5YmM1ODA1YTUxZWFhYmIxNjE5NzdmZTRhNjA3ODE0ZTBmMDM0NmM2Y2ZhNjJiMjg3Y2MwNWEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvbkRpZENoYW5nZUdpdEh1YkJ1Z0lzc3Vlc1wiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9uRGlkQ2hhbmdlR2l0SHViQnVnSXNzdWVzXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjEwMjNlYzBlZDZhZDJhZDBkNWFjM2Y0NmJlOWNlNGU4OWFlYTM1YWYwZjJkOWNjNWJjODIxOGQ1ZDVkM2I5NDgiLCJzZWxlY3RlZCI6IjEwMjNlYzBlZDZhZDJhZDBkNWFjM2Y0NmJlOWNlNGU4OWFlYTM1YWYwZjJkOWNjNWJjODIxOGQ1ZDVkM2I5NDgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvbkRpZENoYW5nZUdpdEh1YkJ1Z0lzc3Vlc1wiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9uRGlkQ2hhbmdlR2l0SHViQnVnSXNzdWVzXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvbkRpZENoYW5nZUdpdEh1YkJ1Z0lzc3Vlc1wiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9uRGlkQ2hhbmdlR2l0SHViQnVnSXNzdWVzXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTQ5MTk2YmMzMDlhNTRkZWVmZjZmNTg2MWU1NTBlOGI2ODZiNThhZjgwMTUxMDA0MTJiMmM5ZDllMWRmZDYiLCJzZWxlY3RlZCI6Ijc1YTQ5MTk2YmMzMDlhNTRkZWVmZjZmNTg2MWU1NTBlOGI2ODZiNThhZjgwMTUxMDA0MTJiMmM5ZDllMWRmZDYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvbkRpZENoYW5nZUdpdEh1YkJ1Z0lzc3Vlc1wiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9uRGlkQ2hhbmdlR2l0SHViQnVnSXNzdWVzXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIxMjg5YzMwOTg0MmY5NzY4YTVkODVkNzYyZTEzYzYwMzAyYTRlNzhjNDZhNzE4MTM4YTAyNGQ5ZDZmOTY2N2VmIiwic2VsZWN0ZWQiOiIxMjg5YzMwOTg0MmY5NzY4YTVkODVkNzYyZTEzYzYwMzAyYTRlNzhjNDZhNzE4MTM4YTAyNGQ5ZDZmOTY2N2VmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wib25EaWRDaGFuZ2VHaXRIdWJCdWdJc3N1ZXNcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wib25EaWRDaGFuZ2VHaXRIdWJCdWdJc3N1ZXNcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wib25EaWRDaGFuZ2VHaXRIdWJCdWdJc3N1ZXNcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9uRGlkQ2hhbmdlR2l0SHViQnVnSXNzdWVzXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wib25EaWRDaGFuZ2VHaXRIdWJCdWdJc3N1ZXNcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4Iiwic2VsZWN0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0R2l0SHViQnVnQXV0aGVudGljYXRpb25cIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiI4YzY1N2MyZjRlNGVlNTAwZmI3MzhjODk0MDAyZjVkODk2MzlhYzRjOTA4ZTkzYzYwMzI4MjIwYmFhMWVlNTFjIiwic2VsZWN0ZWQiOiI4YzY1N2MyZjRlNGVlNTAwZmI3MzhjODk0MDAyZjVkODk2MzlhYzRjOTA4ZTkzYzYwMzI4MjIwYmFhMWVlNTFjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0R2l0SHViQnVnQXV0aGVudGljYXRpb25cIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEdpdEh1YkJ1Z0F1dGhlbnRpY2F0aW9uXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0R2l0SHViQnVnQXV0aGVudGljYXRpb25cIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEdpdEh1YkJ1Z0F1dGhlbnRpY2F0aW9uXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0R2l0SHViQnVnQXV0aGVudGljYXRpb25cIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDRiYmM2ZjQ0MmZkNTNiNDdmNDE0NDMwOTg2YTllM2QxY2MwMzQ5MDRmOGU0Y2Y3MjIxZmFjYzYzMzMzYmY5NCIsInNlbGVjdGVkIjoiMDRiYmM2ZjQ0MmZkNTNiNDdmNDE0NDMwOTg2YTllM2QxY2MwMzQ5MDRmOGU0Y2Y3MjIxZmFjYzYzMzMzYmY5NCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEdpdEh1YkJ1Z0F1dGhlbnRpY2F0aW9uXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0R2l0SHViQnVnQXV0aGVudGljYXRpb25cIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMmIyMDQ4OGFlODVmOTE3ZDkzNzdhZWJiOWY0MTZlMDIzMmU3YThhYWZiMjE4NmE4MWIwMDZhYmEyNjZlMTk0MSIsInNlbGVjdGVkIjoiMmIyMDQ4OGFlODVmOTE3ZDkzNzdhZWJiOWY0MTZlMDIzMmU3YThhYWZiMjE4NmE4MWIwMDZhYmEyNjZlMTk0MSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEdpdEh1YkJ1Z0F1dGhlbnRpY2F0aW9uXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0R2l0SHViQnVnQXV0aGVudGljYXRpb25cIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEdpdEh1YkJ1Z0F1dGhlbnRpY2F0aW9uXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0R2l0SHViQnVnQXV0aGVudGljYXRpb25cIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzQzMzQzZjQxNjg5MjE3MGEyMGI1YzVlZjFiNmRhMDQyNjFkMzBkZTMxMThkNzBlYjk1ZTY0MWM4NTgwNDZkMiIsInNlbGVjdGVkIjoiNzQzMzQzZjQxNjg5MjE3MGEyMGI1YzVlZjFiNmRhMDQyNjFkMzBkZTMxMThkNzBlYjk1ZTY0MWM4NTgwNDZkMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEdpdEh1YkJ1Z0F1dGhlbnRpY2F0aW9uXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0R2l0SHViQnVnQXV0aGVudGljYXRpb25cIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjhjYTIwOWFjZTg0ZDE4MGVlMmY3ZWYzZTEwYTBhMjlkMDVmNWFmOTJiMjJhYjk0ZGRlZmJjMjA5YTkzMjQ1NGMiLCJzZWxlY3RlZCI6IjhjYTIwOWFjZTg0ZDE4MGVlMmY3ZWYzZTEwYTBhMjlkMDVmNWFmOTJiMjJhYjk0ZGRlZmJjMjA5YTkzMjQ1NGMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRHaXRIdWJCdWdBdXRoZW50aWNhdGlvblwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRHaXRIdWJCdWdBdXRoZW50aWNhdGlvblwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRHaXRIdWJCdWdBdXRoZW50aWNhdGlvblwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0R2l0SHViQnVnQXV0aGVudGljYXRpb25cIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImJkNTIxNGM5YTY5Zjg0N2Q2NjljYTYyMDVlMTMxOGZmZDczNTM2OGIxMzU1YmIyNzA2NjdlZmNmZjEwY2MwZjciLCJzZWxlY3RlZCI6ImJkNTIxNGM5YTY5Zjg0N2Q2NjljYTYyMDVlMTMxOGZmZDczNTM2OGIxMzU1YmIyNzA2NjdlZmNmZjEwY2MwZjciLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRHaXRIdWJCdWdBdXRoZW50aWNhdGlvblwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJzZWxlY3RlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJmZXRjaEdpdEh1YkJ1Z1Jlc3BvbnNlXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiZjYyMmY2Yzc4NzhjMDY3NmI3Njc2MzY4NGFjMmZjNTMxNTk4Y2QwZWY0NjIyZDQxNDg4MmRkN2E2MDljM2I5MCIsInNlbGVjdGVkIjoiZjYyMmY2Yzc4NzhjMDY3NmI3Njc2MzY4NGFjMmZjNTMxNTk4Y2QwZWY0NjIyZDQxNDg4MmRkN2E2MDljM2I5MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImZldGNoR2l0SHViQnVnUmVzcG9uc2VcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImZldGNoR2l0SHViQnVnUmVzcG9uc2VcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJmZXRjaEdpdEh1YkJ1Z1Jlc3BvbnNlXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJmZXRjaEdpdEh1YkJ1Z1Jlc3BvbnNlXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZmV0Y2hHaXRIdWJCdWdSZXNwb25zZVwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiIzOTM3N2E0NDVlNWViMzI4MmMzM2M5NTNiNDI0MWVlMGMwOGFjNWMyMjZmZTgwODc1NTA1NGVmZWI5MDdmNTVkIiwic2VsZWN0ZWQiOiIzOTM3N2E0NDVlNWViMzI4MmMzM2M5NTNiNDI0MWVlMGMwOGFjNWMyMjZmZTgwODc1NTA1NGVmZWI5MDdmNTVkIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZmV0Y2hHaXRIdWJCdWdSZXNwb25zZVwiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImZldGNoR2l0SHViQnVnUmVzcG9uc2VcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiNGJkMjE2MGFjNjUwMzBlOWRhYjRmY2M0OTAxNGYyMTc4MzJiODc4OGM0MTRhZTdmNjI0YWNmNTAzMTM2YjMwZiIsInNlbGVjdGVkIjoiNGJkMjE2MGFjNjUwMzBlOWRhYjRmY2M0OTAxNGYyMTc4MzJiODc4OGM0MTRhZTdmNjI0YWNmNTAzMTM2YjMwZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImZldGNoR2l0SHViQnVnUmVzcG9uc2VcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJmZXRjaEdpdEh1YkJ1Z1Jlc3BvbnNlXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJmZXRjaEdpdEh1YkJ1Z1Jlc3BvbnNlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZmV0Y2hHaXRIdWJCdWdSZXNwb25zZVwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3M2ZkNmI3ZWJkMzgxNzBmZmQ5MjkxYTRkMTM4Njk3MmYzNDNlZDlhZTJjNjU1NzExZWMwMjFiNzEzZGUzODIxIiwic2VsZWN0ZWQiOiI3M2ZkNmI3ZWJkMzgxNzBmZmQ5MjkxYTRkMTM4Njk3MmYzNDNlZDlhZTJjNjU1NzExZWMwMjFiNzEzZGUzODIxIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZmV0Y2hHaXRIdWJCdWdSZXNwb25zZVwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImZldGNoR2l0SHViQnVnUmVzcG9uc2VcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6ImNjOWFiZTM0NWZhMzUwY2IxNzMzMGVlZTA0NmJiZjMxNTYyNDQyZWE2NjZiNTc5YzQxNjkyMjc2OThhZWNmNmIiLCJzZWxlY3RlZCI6ImNjOWFiZTM0NWZhMzUwY2IxNzMzMGVlZTA0NmJiZjMxNTYyNDQyZWE2NjZiNTc5YzQxNjkyMjc2OThhZWNmNmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJmZXRjaEdpdEh1YkJ1Z1Jlc3BvbnNlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImZldGNoR2l0SHViQnVnUmVzcG9uc2VcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJkYWZkYTk0NzhhOTEyODkzNDQyOWNlOWFkZDY4ZmM4MjA5ODZjMjQxNzViY2M5MmJmZjM1OWZiMTMwYWNmNzYzIiwic2VsZWN0ZWQiOiJkYWZkYTk0NzhhOTEyODkzNDQyOWNlOWFkZDY4ZmM4MjA5ODZjMjQxNzViY2M5MmJmZjM1OWZiMTMwYWNmNzYzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZmV0Y2hHaXRIdWJCdWdSZXNwb25zZVwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZmV0Y2hHaXRIdWJCdWdSZXNwb25zZVwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiOWJkY2NlMTBiNjkwMGE1ZjA1MmZlMDgxZTE2N2U0OGE2NzQ5NDkxOTU1OWVjMzRjNTBhNTQwYzkwYTg0MTMyMiIsInNlbGVjdGVkIjoiOWJkY2NlMTBiNjkwMGE1ZjA1MmZlMDgxZTE2N2U0OGE2NzQ5NDkxOTU1OWVjMzRjNTBhNTQwYzkwYTg0MTMyMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImZldGNoR2l0SHViQnVnUmVzcG9uc2VcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4Iiwic2VsZWN0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVjb3JkT3BlbkdpdEh1YkJ1Z0lzc3Vlc1wiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6Ijk3Y2RlMGEyMzFkZGEzZDA1ZGRlNGRlMTZlOGEzZDdlZTE1YzhkNzBhZDc4YzVhMjIxYmIyMWY3YzJiNjAzNTAiLCJzZWxlY3RlZCI6Ijk3Y2RlMGEyMzFkZGEzZDA1ZGRlNGRlMTZlOGEzZDdlZTE1YzhkNzBhZDc4YzVhMjIxYmIyMWY3YzJiNjAzNTAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWNvcmRPcGVuR2l0SHViQnVnSXNzdWVzXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWNvcmRPcGVuR2l0SHViQnVnSXNzdWVzXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVjb3JkT3BlbkdpdEh1YkJ1Z0lzc3Vlc1wiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVjb3JkT3BlbkdpdEh1YkJ1Z0lzc3Vlc1wiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlY29yZE9wZW5HaXRIdWJCdWdJc3N1ZXNcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNTg5YzdiNTdlZTc0ZmU1NTA1NTE1NzgzYzIzZWQ5NGM3ZGJhMDNjNjE4YzY2MDY2Y2I5MTkzYmRmZTI3MWU1OCIsInNlbGVjdGVkIjoiNTg5YzdiNTdlZTc0ZmU1NTA1NTE1NzgzYzIzZWQ5NGM3ZGJhMDNjNjE4YzY2MDY2Y2I5MTkzYmRmZTI3MWU1OCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlY29yZE9wZW5HaXRIdWJCdWdJc3N1ZXNcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWNvcmRPcGVuR2l0SHViQnVnSXNzdWVzXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjUzZDc4OWEwNzI5ZjM0YjgxYmQzNmUwOGY1N2NhMzBmODZiYzQ2MjI3NDMzNWE5MjEyNTNlZmUzYjEyZmZlMjciLCJzZWxlY3RlZCI6IjUzZDc4OWEwNzI5ZjM0YjgxYmQzNmUwOGY1N2NhMzBmODZiYzQ2MjI3NDMzNWE5MjEyNTNlZmUzYjEyZmZlMjciLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWNvcmRPcGVuR2l0SHViQnVnSXNzdWVzXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVjb3JkT3BlbkdpdEh1YkJ1Z0lzc3Vlc1wiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVjb3JkT3BlbkdpdEh1YkJ1Z0lzc3Vlc1wiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlY29yZE9wZW5HaXRIdWJCdWdJc3N1ZXNcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiOTlhODA2NTIwYzk5NTJiYzMyYjU3MTVkMWUwNTQ5ZTk0YWVkMzJiYTdlNDQ3YjFiYWNlNTBiZjhjYmZmMDEwYSIsInNlbGVjdGVkIjoiOTlhODA2NTIwYzk5NTJiYzMyYjU3MTVkMWUwNTQ5ZTk0YWVkMzJiYTdlNDQ3YjFiYWNlNTBiZjhjYmZmMDEwYSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlY29yZE9wZW5HaXRIdWJCdWdJc3N1ZXNcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWNvcmRPcGVuR2l0SHViQnVnSXNzdWVzXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiI4MWVlMGJhNzA4NzZlM2Q5Zjc2M2Q5NDgyOTU5NDYxZWQ3M2I2ZjcxNTBlYzM1NDI3MmZlMTgzMjA0OGZhZTM3Iiwic2VsZWN0ZWQiOiI4MWVlMGJhNzA4NzZlM2Q5Zjc2M2Q5NDgyOTU5NDYxZWQ3M2I2ZjcxNTBlYzM1NDI3MmZlMTgzMjA0OGZhZTM3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVjb3JkT3BlbkdpdEh1YkJ1Z0lzc3Vlc1wiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWNvcmRPcGVuR2l0SHViQnVnSXNzdWVzXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiZGNhMmY0ZWRmODNlNjNkMjkyNGY4MjFmNjg3NDRhMDBmNDhhN2YzZDhmZTE5ODk1MjIzZmYyNGRiZjQ3NTJlNCIsInNlbGVjdGVkIjoiZGNhMmY0ZWRmODNlNjNkMjkyNGY4MjFmNjg3NDRhMDBmNDhhN2YzZDhmZTE5ODk1MjIzZmYyNGRiZjQ3NTJlNCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlY29yZE9wZW5HaXRIdWJCdWdJc3N1ZXNcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlY29yZE9wZW5HaXRIdWJCdWdJc3N1ZXNcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWNvcmRPcGVuR2l0SHViQnVnSXNzdWVzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsInNlbGVjdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlZnJlc2hHaXRIdWJCdWdJc3N1ZXNcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlZnJlc2hHaXRIdWJCdWdJc3N1ZXNcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWZyZXNoR2l0SHViQnVnSXNzdWVzXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6ImFjMDQxODkxZWNjMWJiYzE3NGVkNjI0Yzg2ZTk1NDJkMGNkNjg0MWE2N2NiOTU1MGZhODQ1NzBlMjI4N2UxMDAiLCJzZWxlY3RlZCI6ImFjMDQxODkxZWNjMWJiYzE3NGVkNjI0Yzg2ZTk1NDJkMGNkNjg0MWE2N2NiOTU1MGZhODQ1NzBlMjI4N2UxMDAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWZyZXNoR2l0SHViQnVnSXNzdWVzXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfX0 -->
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
