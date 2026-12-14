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
  - "[bugAggregation](src/views/bugAggregation.md)"
  - "[bugDashboard](src/views/bugDashboard.md)"
  - "[documentationPanel](src/views/documentationPanel.md)"
  - "[githubRepositoryBugs](src/views/githubRepositoryBugs.md)"
  - "[crud](src/fileSync/markdown/crud.md)"
  - "[jsDocBugs](src/fileSync/markdown/jsDocBugs.md)"
---
# getGitHubBugIssueUrl
---
<!-- id:functionDescription -->
Returns the GitHub issue URL if it exists in the description, otherwise undefined.
<!-- /id:functionDescription -->
<!-- odm:description-hash:a7dc35f30a9e55da540c9090bba960266df94c4b8020be7a4db6ac609665e7e1 -->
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
<td style="vertical-align: middle;">The text to search for a GitHub issue URL.</td>
<!-- /id:propsTable.description.desciption -->
</tr>
<!-- /id:propsTable.description -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: string | undefined
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The GitHub issue URL if found, otherwise undefined.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:4de78b5535387a1a4c365107336fe0d2758c0256f7a726ea80176d46fb903c43 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
const result = getGitHubBugIssueUrl(description);
// result: string | undefined
```
<!-- /id:example -->
<!-- odm:example-hash:304864e4df4c2a218530aa01d7644a5309f6c3112d288836f8834f60ce590346 -->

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
Node.js
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:1fc0c785332e80fb931c7a11323f27abb47a0a7f8bbdf23ffca3cac46497b21c -->



---
<br>
<br>


# getGitHubBugIssueState
---
<!-- id:functionDescription -->
Returns the state of the GitHub issue referenced in the description, if available.
<!-- /id:functionDescription -->
<!-- odm:description-hash:00a7c7a9c3cc2d2a782c3d8126620093d5f51b3993987cec321bd40a6e405ee3 -->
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
<td style="vertical-align: middle;">The text containing the GitHub issue URL.</td>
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
<td style="vertical-align: middle;">The root directory of the workspace.</td>
<!-- /id:propsTable.root.desciption -->
</tr>
<!-- /id:propsTable.root -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: IssueState | undefined
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The state of the GitHub issue ("open", "closed", or "unverified") if available, otherwise undefined.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:1edfe69adca01932edc913d3557c69c8dc19c563b4cc4810cfce4fdb6e2e52ab -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
const result = getGitHubBugIssueState(description, root);
// result: IssueState | undefined
```
<!-- /id:example -->
<!-- odm:example-hash:78acd9a69bbc9b2f368b28ae54750720ce73c4e3349bfd643bb96544334ad796 -->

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
Determines whether the GitHub issue referenced in the description is visible (not closed).
<!-- /id:functionDescription -->
<!-- odm:description-hash:59e5d98f2ee9639758eb632fda730bf6b2bbacc41f3bccdbc60926530a3e6632 -->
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
<td style="vertical-align: middle;">The text containing the GitHub issue URL.</td>
<!-- /id:propsTable.description.desciption -->
</tr>
<!-- /id:propsTable.description -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: boolean
<!-- /id:returns -->
<!-- id:function-returnDetails -->
`true` if the GitHub issue is visible (not closed), otherwise `false`.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:1e7d9c494cb9a12a438f0c9fdc406f429497eea5c292d2583f99c6c8bfaea1a5 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
const result = isGitHubBugVisible(description);
// result: boolean
```
<!-- /id:example -->
<!-- odm:example-hash:d3f4aa78be286dcf130299c292c8e849e2b64aac5e95a9841619766ec4120183 -->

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
Needs review. Observed imports: `../../config`, `./githubBugIssues`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:36a7e03a3357b1ff228fd6523830e379afabe121f364490eeab80f9732a398fa -->



---
<br>
<br>


# onDidChangeGitHubBugIssues
---
<!-- id:functionDescription -->
Registers a listener that is called whenever the state of GitHub bug issues changes for a workspace.
<!-- /id:functionDescription -->
<!-- odm:description-hash:03673242c837771792d35b6b7409674dfb38c8736c6fc77c06cb0ed260ccb8f5 -->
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
<td style="vertical-align: middle;">The callback function to invoke when GitHub bug issues change.</td>
<!-- /id:propsTable.listener.desciption -->
</tr>
<!-- /id:propsTable.listener -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: vscode.Disposable
<!-- /id:returns -->
<!-- id:function-returnDetails -->
A disposable object that can be used to unregister the listener.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:7803e5c637ce02f8450eee0ff0202a134d500e223ffb186099b872ef2b73b411 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
const result = onDidChangeGitHubBugIssues(listener);
// result: vscode.Disposable
```
<!-- /id:example -->
<!-- odm:example-hash:f99edfaf360b9ef2199da34bbd935ef9dfbb72dc26e6373ae78dfa151cfbe8e1 -->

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
Needs review. Observed imports: `../../config`, `./githubBugIssues`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:36a7e03a3357b1ff228fd6523830e379afabe121f364490eeab80f9732a398fa -->



---
<br>
<br>


# recordOpenGitHubBugIssues
---
<!-- id:functionDescription -->
Records the specified GitHub bug issues as open for a given workspace.
<!-- /id:functionDescription -->
<!-- odm:description-hash:a3d722ca27b91c7660f151e5bf7971e9b3858965d8adaf8a2146d7e586ca17e3 -->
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
<td style="vertical-align: middle;">The root path of the workspace.</td>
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
<td style="vertical-align: middle;">The URLs of the GitHub issues to record as open.</td>
<!-- /id:propsTable.urls.desciption -->
</tr>
<!-- /id:propsTable.urls -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;void&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
A promise that resolves once the issues have been recorded.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:aa34bcab4127f7b9a74970311dba4c37d04c4d5c94fbee150c7b996998f67408 -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
await recordOpenGitHubBugIssues(root, urls);
```
<!-- /id:example -->
<!-- odm:example-hash:47a6db53ed96d6c56c32a76afe04b5bbb1bf8fe6e82faa99bfcecee5a1119931 -->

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
Needs review. Observed imports: `../../config`, `./githubBugIssues`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:36a7e03a3357b1ff228fd6523830e379afabe121f364490eeab80f9732a398fa -->



---
<br>
<br>


# trackGitHubBugIssues
---
<!-- id:functionDescription -->
Tracks the specified GitHub bug issues for a given source path within a workspace.
<!-- /id:functionDescription -->
<!-- odm:description-hash:72e394e80d6bfbb72246f75dec3ad25c952e9c52e2abb2ccef9e2488eb05f1bc -->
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
<td style="vertical-align: middle;">The relative path of the source file containing the GitHub issue references.</td>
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
<td style="vertical-align: middle;">The descriptions containing GitHub issue URLs to track.</td>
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
<td style="vertical-align: middle;">The root path of the workspace.</td>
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
trackGitHubBugIssues(sourcePath, descriptions, root);
```
<!-- /id:example -->
<!-- odm:example-hash:0a139687858670101c05867bab281b2bb213dbd9befbadd4d8fea24b6339dc9b -->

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
Needs review. Observed imports: `../../config`, `./githubBugIssues`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:36a7e03a3357b1ff228fd6523830e379afabe121f364490eeab80f9732a398fa -->



---
<br>
<br>


# initializeGitHubBugIssues
---
<!-- id:functionDescription -->
Initializes the GitHub bug issue tracking system with the specified workspace storage and change listener.
<!-- /id:functionDescription -->
<!-- odm:description-hash:07d6acaca847c018bc3669ab6c44f8fc8cb4a68f413b2e604a6eda0f3c0d0ce1 -->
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
<td style="vertical-align: middle;">The workspace storage to use for persisting GitHub bug issue data.</td>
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
<td style="vertical-align: middle;">The callback function to invoke when GitHub bug issues change for a workspace.</td>
<!-- /id:propsTable.changed.desciption -->
</tr>
<!-- /id:propsTable.changed -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: vscode.Disposable
<!-- /id:returns -->
<!-- id:function-returnDetails -->
A disposable object that can be used to clean up the tracking system.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:9b720ae68fe4d59ae752c9ab334716672a79a2328df5918e1d3fd5f8b01f6b09 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
const result = initializeGitHubBugIssues(workspaceStorage, changed);
// result: vscode.Disposable
```
<!-- /id:example -->
<!-- odm:example-hash:bf5106f61c8a964e61b68f75e2f19c6cd689975ffa22ac33a26e638399105af8 -->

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
Needs review. Observed imports: `vscode`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:bd5214c9a69f847d669ca6205e1318ffd735368b1355bb270667efcff10cc0f7 -->



---
<br>
<br>


# getGitHubBugAuthentication
---
<!-- id:functionDescription -->
Retrieves the GitHub authentication session for accessing GitHub bug issues.
<!-- /id:functionDescription -->
<!-- odm:description-hash:e03b939c4cc74f6113cbb2d9a09fb8cd01740007890a01bfc55306e9642b2400 -->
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
<td style="vertical-align: middle;">Whether to prompt the user for authentication if no session exists.</td>
<!-- /id:propsTable.authenticate.desciption -->
</tr>
<!-- /id:propsTable.authenticate -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;vscode.AuthenticationSession | undefined&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
A promise that resolves to the GitHub authentication session, or undefined if no session is available.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:a4bde6f2ffaec72e073895864c72ea7a18dbe4ebbdf7255b25aeb989818d152e -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
const result = await getGitHubBugAuthentication(authenticate);
// result: vscode.AuthenticationSession | undefined
```
<!-- /id:example -->
<!-- odm:example-hash:5da5c02289c11624c7da200cff937b221f09e138fe67b0fb3512fa6be68f8a4d -->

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
Fetches the response for a GitHub bug issue using the specified URL and authentication token.
<!-- /id:functionDescription -->
<!-- odm:description-hash:311457d7e327896f31f48110274a940a9d3923dda30310105ba239e6bad08895 -->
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
<td style="vertical-align: middle;">The URL of the GitHub bug issue.</td>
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
<td style="vertical-align: middle;">The GitHub authentication token, if available.</td>
<!-- /id:propsTable.token.desciption -->
</tr>
<!-- /id:propsTable.token -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;Response&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
A promise that resolves to the fetch response for the GitHub bug issue.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:eee6c60f55a301bf31eafdad9792dca2f92cae6a56711a4cdc3387d933ab43e4 -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
const result = await fetchGitHubBugResponse(url, token);
// result: Response
```
<!-- /id:example -->
<!-- odm:example-hash:cc2e21e7bb3fbf933b5f6c3fbe0537262bac7b75d5a0eb17e6e2a5e7da5e9972 -->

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
Refreshes the GitHub bug issues for the current project root.
<!-- /id:functionDescription -->
<!-- odm:description-hash:416ebbedc75f2cf629ff1492bff44d06463912a6391635560aee820282a59173 -->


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
<td style="vertical-align: middle;">Whether to show an information message upon completion.</td>
<!-- /id:propsTable.announce.desciption -->
</tr>
<!-- /id:propsTable.announce -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;void&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
A promise that resolves when the refresh operation is complete.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:6405aeb48093259283cd91cd5ec0a936f8f1a56246301e287cf7b9c78b0a1895 -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
await refreshGitHubBugIssues(announce);
```
<!-- /id:example -->
<!-- odm:example-hash:5864a3a62beab422d1d0dba9c451921f7b065b121b825741d32b4748647e97f3 -->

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

<!-- odm:generated-baseline:eyJbXCJnZXRHaXRIdWJCdWdJc3N1ZVVybFwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjhjMTk0YmYyNzNjYjM4MWRkNmEzNDRhMTc3ODQxNTEwMTk4MTYwNmMzMjUwZDA5MmJiZTdkYTIzM2JiYjMyYzAiLCJzZWxlY3RlZCI6IjhjMTk0YmYyNzNjYjM4MWRkNmEzNDRhMTc3ODQxNTEwMTk4MTYwNmMzMjUwZDA5MmJiZTdkYTIzM2JiYjMyYzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRHaXRIdWJCdWdJc3N1ZVVybFwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJhN2RjMzVmMzBhOWU1NWRhNTQwYzkwOTBiYmE5NjAyNjZkZjk0YzRiODAyMGJlN2E0ZGI2YWM2MDk2NjVlN2UxIiwic2VsZWN0ZWQiOiJhN2RjMzVmMzBhOWU1NWRhNTQwYzkwOTBiYmE5NjAyNjZkZjk0YzRiODAyMGJlN2E0ZGI2YWM2MDk2NjVlN2UxIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0R2l0SHViQnVnSXNzdWVVcmxcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRHaXRIdWJCdWdJc3N1ZVVybFwiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0R2l0SHViQnVnSXNzdWVVcmxcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRHaXRIdWJCdWdJc3N1ZVVybFwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiJmZjI1NmM3NTFjMTQyZmYzMDU0OTA0NmYzMjliMmJlYzcyZDZlMjQwMzQ3YzI4NTUyNTU4MmI1MzdhYWRhZjI3Iiwic2VsZWN0ZWQiOiJmZjI1NmM3NTFjMTQyZmYzMDU0OTA0NmYzMjliMmJlYzcyZDZlMjQwMzQ3YzI4NTUyNTU4MmI1MzdhYWRhZjI3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0R2l0SHViQnVnSXNzdWVVcmxcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRHaXRIdWJCdWdJc3N1ZVVybFwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiJhMDZlMWE2ZWIwNzllZWNiMDgyNWFhMjEyMWNlMTlkYWM0NGNhYWM5MTkyYWQzYjQxYTVlYjdkYzJlYzJiMTRlIiwic2VsZWN0ZWQiOiJhMDZlMWE2ZWIwNzllZWNiMDgyNWFhMjEyMWNlMTlkYWM0NGNhYWM5MTkyYWQzYjQxYTVlYjdkYzJlYzJiMTRlIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0R2l0SHViQnVnSXNzdWVVcmxcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRHaXRIdWJCdWdJc3N1ZVVybFwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI0ZGU3OGI1NTM1Mzg3YTFhNGMzNjUxMDczMzZmZTBkMjc1OGMwMjU2ZjdhNzI2ZWE4MDE3NmQ0NmZiOTAzYzQzIiwic2VsZWN0ZWQiOiI0ZGU3OGI1NTM1Mzg3YTFhNGMzNjUxMDczMzZmZTBkMjc1OGMwMjU2ZjdhNzI2ZWE4MDE3NmQ0NmZiOTAzYzQzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0R2l0SHViQnVnSXNzdWVVcmxcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRHaXRIdWJCdWdJc3N1ZVVybFwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIzMDQ4NjRlNGRmNGMyYTIxODUzMGFhMDFkNzY0NGE1MzA5ZjZjMzExMmQyODg4MzZmODgzNGY2MGNlNTkwMzQ2Iiwic2VsZWN0ZWQiOiIzMDQ4NjRlNGRmNGMyYTIxODUzMGFhMDFkNzY0NGE1MzA5ZjZjMzExMmQyODg4MzZmODgzNGY2MGNlNTkwMzQ2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0R2l0SHViQnVnSXNzdWVVcmxcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRHaXRIdWJCdWdJc3N1ZVVybFwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTcwZjFiMTg2NWMxMzdjNzIxMGJlMWEyMWYwNjUwNjQ1MjllZjNiYmNiYjAxZmFkZjVlNGJiYjM0ZWY5YjQwOCIsInNlbGVjdGVkIjoiZTcwZjFiMTg2NWMxMzdjNzIxMGJlMWEyMWYwNjUwNjQ1MjllZjNiYmNiYjAxZmFkZjVlNGJiYjM0ZWY5YjQwOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEdpdEh1YkJ1Z0lzc3VlVXJsXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEdpdEh1YkJ1Z0lzc3VlVXJsXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEdpdEh1YkJ1Z0lzc3VlVXJsXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRHaXRIdWJCdWdJc3N1ZVVybFwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMWZjMGM3ODUzMzJlODBmYjkzMWM3YTExMzIzZjI3YWJiNDdhMGE3ZjhiYmRmMjNmZmNhM2NhYzQ2NDk3YjIxYyIsInNlbGVjdGVkIjoiMWZjMGM3ODUzMzJlODBmYjkzMWM3YTExMzIzZjI3YWJiNDdhMGE3ZjhiYmRmMjNmZmNhM2NhYzQ2NDk3YjIxYyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEdpdEh1YkJ1Z0lzc3VlVXJsXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsInNlbGVjdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEdpdEh1YkJ1Z0lzc3VlU3RhdGVcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiJlZjkyZDRkODk0ZGM5YTFhM2NmMGEzMWNkOTY0MTcxN2MzZDEzNGM3OWI0YWFlYjdlMWRmMDZhMWQzNzhkNDlmIiwic2VsZWN0ZWQiOiJlZjkyZDRkODk0ZGM5YTFhM2NmMGEzMWNkOTY0MTcxN2MzZDEzNGM3OWI0YWFlYjdlMWRmMDZhMWQzNzhkNDlmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0R2l0SHViQnVnSXNzdWVTdGF0ZVwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiIwMGE3YzdhOWMzY2MyZDJhNzgyYzNkODEyNjYyMDA5M2Q1ZjUxYjM5OTM5ODdjZWMzMjFiZDQwYTZlNDA1ZWUzIiwic2VsZWN0ZWQiOiIwMGE3YzdhOWMzY2MyZDJhNzgyYzNkODEyNjYyMDA5M2Q1ZjUxYjM5OTM5ODdjZWMzMjFiZDQwYTZlNDA1ZWUzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0R2l0SHViQnVnSXNzdWVTdGF0ZVwiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEdpdEh1YkJ1Z0lzc3VlU3RhdGVcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEdpdEh1YkJ1Z0lzc3VlU3RhdGVcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRHaXRIdWJCdWdJc3N1ZVN0YXRlXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6ImE4Y2Y0ZTdkYTM2YTI4MDE0MmY0OWM5Zjg4ZmJmZTIxZDg4ZjQ3OTM4Njk3ODk5ZDlmNDg0MWNhNDJhZjRmOGUiLCJzZWxlY3RlZCI6ImE4Y2Y0ZTdkYTM2YTI4MDE0MmY0OWM5Zjg4ZmJmZTIxZDg4ZjQ3OTM4Njk3ODk5ZDlmNDg0MWNhNDJhZjRmOGUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRHaXRIdWJCdWdJc3N1ZVN0YXRlXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0R2l0SHViQnVnSXNzdWVTdGF0ZVwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiJkNjYxOTVlNDA4MDI2ZDAzZTZmOGRiY2E1MWYzNjY5ZTIwNmM1N2E0YWU4Yzc3ODhmYTEwZDY5MTBkYmM1ZjFlIiwic2VsZWN0ZWQiOiJkNjYxOTVlNDA4MDI2ZDAzZTZmOGRiY2E1MWYzNjY5ZTIwNmM1N2E0YWU4Yzc3ODhmYTEwZDY5MTBkYmM1ZjFlIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0R2l0SHViQnVnSXNzdWVTdGF0ZVwiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEdpdEh1YkJ1Z0lzc3VlU3RhdGVcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiMWVkZmU2OWFkY2EwMTkzMmVkYzkxM2QzNTU3YzY5YzhkYzE5YzU2M2I0Y2M0ODEwY2ZjZTRmZGI2ZTJlNTJhYiIsInNlbGVjdGVkIjoiMWVkZmU2OWFkY2EwMTkzMmVkYzkxM2QzNTU3YzY5YzhkYzE5YzU2M2I0Y2M0ODEwY2ZjZTRmZGI2ZTJlNTJhYiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEdpdEh1YkJ1Z0lzc3VlU3RhdGVcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRHaXRIdWJCdWdJc3N1ZVN0YXRlXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc4YWNkOWE2OWJiYzliMmYzNjhiMjhhZTU0NzUwNzIwY2U3M2M0ZTMzNDliZmQ2NDNiYjk2NTQ0MzM0YWQ3OTYiLCJzZWxlY3RlZCI6Ijc4YWNkOWE2OWJiYzliMmYzNjhiMjhhZTU0NzUwNzIwY2U3M2M0ZTMzNDliZmQ2NDNiYjk2NTQ0MzM0YWQ3OTYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRHaXRIdWJCdWdJc3N1ZVN0YXRlXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0R2l0SHViQnVnSXNzdWVTdGF0ZVwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiN2Q1YTMwYjJmZGYwNjI2MGUyZjRhZWU1N2ZlMzU4ZmJmMjc4YWFlZGZlZDIxOGNiYzFhMTUzZjI4OWZiYmZlNSIsInNlbGVjdGVkIjoiN2Q1YTMwYjJmZGYwNjI2MGUyZjRhZWU1N2ZlMzU4ZmJmMjc4YWFlZGZlZDIxOGNiYzFhMTUzZjI4OWZiYmZlNSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEdpdEh1YkJ1Z0lzc3VlU3RhdGVcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0R2l0SHViQnVnSXNzdWVTdGF0ZVwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRHaXRIdWJCdWdJc3N1ZVN0YXRlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRHaXRIdWJCdWdJc3N1ZVN0YXRlXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIyNTExYzFjMmI2MTc3MTMyOWJjZDkwMjI1MGI4MTE0MTcwMDU3NTQ4ODAxZjY2ZTM2MGNkMzJhNDg4MzMwMmI1Iiwic2VsZWN0ZWQiOiIyNTExYzFjMmI2MTc3MTMyOWJjZDkwMjI1MGI4MTE0MTcwMDU3NTQ4ODAxZjY2ZTM2MGNkMzJhNDg4MzMwMmI1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0R2l0SHViQnVnSXNzdWVTdGF0ZVwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJzZWxlY3RlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc0dpdEh1YkJ1Z1Zpc2libGVcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiJiZjIyMTBjMjc0ZGY0MmNhMmYzZjQ4Y2M2MzI4M2I0ODI3ODQ2NTNkM2E2NzIyYjgxODA2ZmY2MTk0MjBjNTFkIiwic2VsZWN0ZWQiOiJiZjIyMTBjMjc0ZGY0MmNhMmYzZjQ4Y2M2MzI4M2I0ODI3ODQ2NTNkM2E2NzIyYjgxODA2ZmY2MTk0MjBjNTFkIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNHaXRIdWJCdWdWaXNpYmxlXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjU5ZTVkOThmMmVlOTYzOTc1OGViNjMyZmRhNzMwYmY2YjJiYmFjYzQxZjNiY2NkYmM2MDkyNjUzMGEzZTY2MzIiLCJzZWxlY3RlZCI6IjU5ZTVkOThmMmVlOTYzOTc1OGViNjMyZmRhNzMwYmY2YjJiYmFjYzQxZjNiY2NkYmM2MDkyNjUzMGEzZTY2MzIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc0dpdEh1YkJ1Z1Zpc2libGVcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc0dpdEh1YkJ1Z1Zpc2libGVcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzR2l0SHViQnVnVmlzaWJsZVwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzR2l0SHViQnVnVmlzaWJsZVwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiIyNjIzMmE1ZmYxMGU3MDRlNjQzYTJlYmFlYmRmODc4YTZhNzNlY2MxMDgwYTIxNmU2N2NiMWQyZmQ0NTA4OWMxIiwic2VsZWN0ZWQiOiIyNjIzMmE1ZmYxMGU3MDRlNjQzYTJlYmFlYmRmODc4YTZhNzNlY2MxMDgwYTIxNmU2N2NiMWQyZmQ0NTA4OWMxIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNHaXRIdWJCdWdWaXNpYmxlXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNHaXRIdWJCdWdWaXNpYmxlXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjgxYWIxZWExNzNjMGZiM2ZhODYxYjViYTIxN2M3OTZjMjI3MzM0MzYwMGJkNGFhY2EyYjg4MjUzM2RiN2EzNjgiLCJzZWxlY3RlZCI6IjgxYWIxZWExNzNjMGZiM2ZhODYxYjViYTIxN2M3OTZjMjI3MzM0MzYwMGJkNGFhY2EyYjg4MjUzM2RiN2EzNjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc0dpdEh1YkJ1Z1Zpc2libGVcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc0dpdEh1YkJ1Z1Zpc2libGVcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiMWU3ZDljNDk0Y2I5YTEyYTQzOGYwYzlmZGM0MDZmNDI5NDk3ZWVhNWMyOTJkMjU4M2Y5OWM2YzhiZmFlYTFhNSIsInNlbGVjdGVkIjoiMWU3ZDljNDk0Y2I5YTEyYTQzOGYwYzlmZGM0MDZmNDI5NDk3ZWVhNWMyOTJkMjU4M2Y5OWM2YzhiZmFlYTFhNSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzR2l0SHViQnVnVmlzaWJsZVwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzR2l0SHViQnVnVmlzaWJsZVwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJkM2Y0YWE3OGJlMjg2ZGNmMTMwMjk5YzI5MmM4ZTg0OWUyYjY0YWFjNWU5NWE5ODQxNjE5NzY2ZWM0MTIwMTgzIiwic2VsZWN0ZWQiOiJkM2Y0YWE3OGJlMjg2ZGNmMTMwMjk5YzI5MmM4ZTg0OWUyYjY0YWFjNWU5NWE5ODQxNjE5NzY2ZWM0MTIwMTgzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNHaXRIdWJCdWdWaXNpYmxlXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNHaXRIdWJCdWdWaXNpYmxlXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJhMjZlY2ZiYTQyZDdhZmY0OTM2ZDU0NGYxNjliNTFiYmMzYTRmYzg3NjE5ZDNlNjNjYzU4MDk4OTVmMmVhNmQ3Iiwic2VsZWN0ZWQiOiJhMjZlY2ZiYTQyZDdhZmY0OTM2ZDU0NGYxNjliNTFiYmMzYTRmYzg3NjE5ZDNlNjNjYzU4MDk4OTVmMmVhNmQ3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNHaXRIdWJCdWdWaXNpYmxlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzR2l0SHViQnVnVmlzaWJsZVwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc0dpdEh1YkJ1Z1Zpc2libGVcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzR2l0SHViQnVnVmlzaWJsZVwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMzZhN2UwM2EzMzU3YjFmZjIyOGZkNjUyMzgzMGUzNzlhZmFiZTEyMWYzNjQ0OTBlZWFiODBmOTczMmEzOThmYSIsInNlbGVjdGVkIjoiMzZhN2UwM2EzMzU3YjFmZjIyOGZkNjUyMzgzMGUzNzlhZmFiZTEyMWYzNjQ0OTBlZWFiODBmOTczMmEzOThmYSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzR2l0SHViQnVnVmlzaWJsZVwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJzZWxlY3RlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ0cmFja0dpdEh1YkJ1Z0lzc3Vlc1wiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjY0ZmI3NTE4MzZiNzUxZGQ5NDlkZWJjYmIzMzIyOGRiOGU3OTUxZGQyMDIzNmNiZDg4MTlhYmQyYjc3ZGM5M2QiLCJzZWxlY3RlZCI6IjY0ZmI3NTE4MzZiNzUxZGQ5NDlkZWJjYmIzMzIyOGRiOGU3OTUxZGQyMDIzNmNiZDg4MTlhYmQyYjc3ZGM5M2QiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ0cmFja0dpdEh1YkJ1Z0lzc3Vlc1wiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiI3MmUzOTRlODBkNmJmYmI3MjI0NmY3NWRlYzNhZDI1Yzk1MmU5YzUyZTJhYmIyY2NlZjllMjQ4OGViMDVmMWJjIiwic2VsZWN0ZWQiOiI3MmUzOTRlODBkNmJmYmI3MjI0NmY3NWRlYzNhZDI1Yzk1MmU5YzUyZTJhYmIyY2NlZjllMjQ4OGViMDVmMWJjIiwiY29uZmlybWVkIjp0cnVlfSwiW1widHJhY2tHaXRIdWJCdWdJc3N1ZXNcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ0cmFja0dpdEh1YkJ1Z0lzc3Vlc1wiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1widHJhY2tHaXRIdWJCdWdJc3N1ZXNcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ0cmFja0dpdEh1YkJ1Z0lzc3Vlc1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiIxY2NlYTZlNjQ2OTQ4NzNlYTNmMTFkNWE5MjA4ZTcyZjg0NjdiNDQ3MTE3OGRhMDUzMzhmYTY5NDBhYTM4MTg3Iiwic2VsZWN0ZWQiOiIxY2NlYTZlNjQ2OTQ4NzNlYTNmMTFkNWE5MjA4ZTcyZjg0NjdiNDQ3MTE3OGRhMDUzMzhmYTY5NDBhYTM4MTg3IiwiY29uZmlybWVkIjp0cnVlfSwiW1widHJhY2tHaXRIdWJCdWdJc3N1ZXNcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ0cmFja0dpdEh1YkJ1Z0lzc3Vlc1wiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIzNjg0ZDQzZTU0YWU5YjQxMmQxYTFhYTViMzg3ZjFjNTdlZmYyYzAzNjhmODJiMmQ5NjcyOWFmNmQyZjdmMjExIiwic2VsZWN0ZWQiOiIzNjg0ZDQzZTU0YWU5YjQxMmQxYTFhYTViMzg3ZjFjNTdlZmYyYzAzNjhmODJiMmQ5NjcyOWFmNmQyZjdmMjExIiwiY29uZmlybWVkIjp0cnVlfSwiW1widHJhY2tHaXRIdWJCdWdJc3N1ZXNcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ0cmFja0dpdEh1YkJ1Z0lzc3Vlc1wiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1widHJhY2tHaXRIdWJCdWdJc3N1ZXNcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ0cmFja0dpdEh1YkJ1Z0lzc3Vlc1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwYTEzOTY4Nzg1ODY3MDEwMWMwNTg2N2JhYjI4MWIyYmIyMTNkYmQ5YmVmYmFkZDRkOGZlYTI0YjYzMzlkYzliIiwic2VsZWN0ZWQiOiIwYTEzOTY4Nzg1ODY3MDEwMWMwNTg2N2JhYjI4MWIyYmIyMTNkYmQ5YmVmYmFkZDRkOGZlYTI0YjYzMzlkYzliIiwiY29uZmlybWVkIjp0cnVlfSwiW1widHJhY2tHaXRIdWJCdWdJc3N1ZXNcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ0cmFja0dpdEh1YkJ1Z0lzc3Vlc1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiNGI1MjE1N2VhYzY1MWQ0MjFjZWYyMzRmNzg3YTVkODJmZjYzZTU3NDA2NjAxM2QxYjI1ZmY0MzE3OGE1NWQ4MyIsInNlbGVjdGVkIjoiNGI1MjE1N2VhYzY1MWQ0MjFjZWYyMzRmNzg3YTVkODJmZjYzZTU3NDA2NjAxM2QxYjI1ZmY0MzE3OGE1NWQ4MyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInRyYWNrR2l0SHViQnVnSXNzdWVzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInRyYWNrR2l0SHViQnVnSXNzdWVzXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMjYwYWY0MTM5MmI3OTEyMjJhYzMxY2ZmMDg2MGFjZWU3NDM5ZDEzNDA4NzRhNzQ3ZDJkZTYyYzBhYTEyNWJhYyIsInNlbGVjdGVkIjoiMjYwYWY0MTM5MmI3OTEyMjJhYzMxY2ZmMDg2MGFjZWU3NDM5ZDEzNDA4NzRhNzQ3ZDJkZTYyYzBhYTEyNWJhYyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInRyYWNrR2l0SHViQnVnSXNzdWVzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ0cmFja0dpdEh1YkJ1Z0lzc3Vlc1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMzZhN2UwM2EzMzU3YjFmZjIyOGZkNjUyMzgzMGUzNzlhZmFiZTEyMWYzNjQ0OTBlZWFiODBmOTczMmEzOThmYSIsInNlbGVjdGVkIjoiMzZhN2UwM2EzMzU3YjFmZjIyOGZkNjUyMzgzMGUzNzlhZmFiZTEyMWYzNjQ0OTBlZWFiODBmOTczMmEzOThmYSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInRyYWNrR2l0SHViQnVnSXNzdWVzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsInNlbGVjdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImluaXRpYWxpemVHaXRIdWJCdWdJc3N1ZXNcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiI2MzkyYjNjYTEyMzliNTJiMGEzMDUyZTFmZTZmZGI4YmNjZjJhMzFjM2ExNmMzZDk3MDU3NDQ3NGMwNjJmY2Y1Iiwic2VsZWN0ZWQiOiI2MzkyYjNjYTEyMzliNTJiMGEzMDUyZTFmZTZmZGI4YmNjZjJhMzFjM2ExNmMzZDk3MDU3NDQ3NGMwNjJmY2Y1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW5pdGlhbGl6ZUdpdEh1YkJ1Z0lzc3Vlc1wiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiIwN2Q2YWNhY2E4NDdjMDE4YmMzNjY5YWI2YzQ0ZjhmYzhjYjRhNjhmNDEzYjJlNjA0YTZlZGEwZjNjMGQwY2UxIiwic2VsZWN0ZWQiOiIwN2Q2YWNhY2E4NDdjMDE4YmMzNjY5YWI2YzQ0ZjhmYzhjYjRhNjhmNDEzYjJlNjA0YTZlZGEwZjNjMGQwY2UxIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW5pdGlhbGl6ZUdpdEh1YkJ1Z0lzc3Vlc1wiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImluaXRpYWxpemVHaXRIdWJCdWdJc3N1ZXNcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImluaXRpYWxpemVHaXRIdWJCdWdJc3N1ZXNcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbml0aWFsaXplR2l0SHViQnVnSXNzdWVzXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6ImI1Y2M1NzNiZWE2ZDY3OGMwZmE2Mjc4NmMyMzlmMDAwMmZlNmI2NTUzNmM4NWI1Nzk1NWM0NDU5M2Q4NTcyZjMiLCJzZWxlY3RlZCI6ImI1Y2M1NzNiZWE2ZDY3OGMwZmE2Mjc4NmMyMzlmMDAwMmZlNmI2NTUzNmM4NWI1Nzk1NWM0NDU5M2Q4NTcyZjMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbml0aWFsaXplR2l0SHViQnVnSXNzdWVzXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW5pdGlhbGl6ZUdpdEh1YkJ1Z0lzc3Vlc1wiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIxMDIzZWMwZWQ2YWQyYWQwZDVhYzNmNDZiZTljZTRlODlhZWEzNWFmMGYyZDljYzViYzgyMThkNWQ1ZDNiOTQ4Iiwic2VsZWN0ZWQiOiIxMDIzZWMwZWQ2YWQyYWQwZDVhYzNmNDZiZTljZTRlODlhZWEzNWFmMGYyZDljYzViYzgyMThkNWQ1ZDNiOTQ4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW5pdGlhbGl6ZUdpdEh1YkJ1Z0lzc3Vlc1wiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImluaXRpYWxpemVHaXRIdWJCdWdJc3N1ZXNcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiOWI3MjBhZTY4ZmU0ZDU5YWU3NTJjOWFiMzM0NzE2NjcyYTc5YTIzMjhkZjU5MThlMWQzZmQ1ZjhiMDFmNmIwOSIsInNlbGVjdGVkIjoiOWI3MjBhZTY4ZmU0ZDU5YWU3NTJjOWFiMzM0NzE2NjcyYTc5YTIzMjhkZjU5MThlMWQzZmQ1ZjhiMDFmNmIwOSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImluaXRpYWxpemVHaXRIdWJCdWdJc3N1ZXNcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbml0aWFsaXplR2l0SHViQnVnSXNzdWVzXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6ImJmNTEwNmY2MWM4YTk2NGU2MWI2OGY3NWUyZjE5YzZjZDY4OTk3NWZmYTIyYWMzM2EyNmU2MzgzOTkxMDVhZjgiLCJzZWxlY3RlZCI6ImJmNTEwNmY2MWM4YTk2NGU2MWI2OGY3NWUyZjE5YzZjZDY4OTk3NWZmYTIyYWMzM2EyNmU2MzgzOTkxMDVhZjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbml0aWFsaXplR2l0SHViQnVnSXNzdWVzXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW5pdGlhbGl6ZUdpdEh1YkJ1Z0lzc3Vlc1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiNTg0YmFhODE4ZDdkNGVjZDZkZTA3OWY1YmI1OWE2NTk4OTdjOTNhMWY3YjY3NWUyY2UwOGNiMmUwOWM1MWNiYSIsInNlbGVjdGVkIjoiNTg0YmFhODE4ZDdkNGVjZDZkZTA3OWY1YmI1OWE2NTk4OTdjOTNhMWY3YjY3NWUyY2UwOGNiMmUwOWM1MWNiYSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImluaXRpYWxpemVHaXRIdWJCdWdJc3N1ZXNcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW5pdGlhbGl6ZUdpdEh1YkJ1Z0lzc3Vlc1wiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbml0aWFsaXplR2l0SHViQnVnSXNzdWVzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbml0aWFsaXplR2l0SHViQnVnSXNzdWVzXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJiZDUyMTRjOWE2OWY4NDdkNjY5Y2E2MjA1ZTEzMThmZmQ3MzUzNjhiMTM1NWJiMjcwNjY3ZWZjZmYxMGNjMGY3Iiwic2VsZWN0ZWQiOiJiZDUyMTRjOWE2OWY4NDdkNjY5Y2E2MjA1ZTEzMThmZmQ3MzUzNjhiMTM1NWJiMjcwNjY3ZWZjZmYxMGNjMGY3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW5pdGlhbGl6ZUdpdEh1YkJ1Z0lzc3Vlc1wiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJzZWxlY3RlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWZyZXNoR2l0SHViQnVnSXNzdWVzXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiOWVlYzdiNDg2ZGM5OGViNDZjYmUyOTk5M2UzZGYxN2IxMzNkZTM0MzRlNDA3Y2MwMTUxZGUyNmY1YTdhMDM5MyIsInNlbGVjdGVkIjoiOWVlYzdiNDg2ZGM5OGViNDZjYmUyOTk5M2UzZGYxN2IxMzNkZTM0MzRlNDA3Y2MwMTUxZGUyNmY1YTdhMDM5MyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlZnJlc2hHaXRIdWJCdWdJc3N1ZXNcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiNDE2ZWJiZWRjNzVmMmNmNjI5ZmYxNDkyYmZmNDRkMDY0NjM5MTJhNjM5MTYzNTU2MGFlZTgyMDI4MmE1OTE3MyIsInNlbGVjdGVkIjoiNDE2ZWJiZWRjNzVmMmNmNjI5ZmYxNDkyYmZmNDRkMDY0NjM5MTJhNjM5MTYzNTU2MGFlZTgyMDI4MmE1OTE3MyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlZnJlc2hHaXRIdWJCdWdJc3N1ZXNcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWZyZXNoR2l0SHViQnVnSXNzdWVzXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjUzZDc4OWEwNzI5ZjM0YjgxYmQzNmUwOGY1N2NhMzBmODZiYzQ2MjI3NDMzNWE5MjEyNTNlZmUzYjEyZmZlMjciLCJzZWxlY3RlZCI6IjUzZDc4OWEwNzI5ZjM0YjgxYmQzNmUwOGY1N2NhMzBmODZiYzQ2MjI3NDMzNWE5MjEyNTNlZmUzYjEyZmZlMjciLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWZyZXNoR2l0SHViQnVnSXNzdWVzXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVmcmVzaEdpdEh1YkJ1Z0lzc3Vlc1wiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI2NDA1YWViNDgwOTMyNTkyODNjZDkxY2Q1ZWMwYTkzNmY4ZjFhNTYyNDYzMDFlMjg3Y2Y3YjljNzhiMGExODk1Iiwic2VsZWN0ZWQiOiI2NDA1YWViNDgwOTMyNTkyODNjZDkxY2Q1ZWMwYTkzNmY4ZjFhNTYyNDYzMDFlMjg3Y2Y3YjljNzhiMGExODk1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVmcmVzaEdpdEh1YkJ1Z0lzc3Vlc1wiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlZnJlc2hHaXRIdWJCdWdJc3N1ZXNcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiNTg2NGEzYTYyYmVhYjQyMmQxZDBkYmE5YzQ1MTkyMWY3YjA2NWIxMjFiODI1NzQxZDMyYjQ3NDg2NDdlOTdmMyIsInNlbGVjdGVkIjoiNTg2NGEzYTYyYmVhYjQyMmQxZDBkYmE5YzQ1MTkyMWY3YjA2NWIxMjFiODI1NzQxZDMyYjQ3NDg2NDdlOTdmMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlZnJlc2hHaXRIdWJCdWdJc3N1ZXNcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWZyZXNoR2l0SHViQnVnSXNzdWVzXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiI0NDIyZWE3OWMzNTA1ODRlMzhjZjBlMjIwYTQ1N2E0ZTEyYjA0NWIxODk5MGE4Y2Y4ZmNjOTFlMzMxMzM0NzI5Iiwic2VsZWN0ZWQiOiI0NDIyZWE3OWMzNTA1ODRlMzhjZjBlMjIwYTQ1N2E0ZTEyYjA0NWIxODk5MGE4Y2Y4ZmNjOTFlMzMxMzM0NzI5IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVmcmVzaEdpdEh1YkJ1Z0lzc3Vlc1wiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWZyZXNoR2l0SHViQnVnSXNzdWVzXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlZnJlc2hHaXRIdWJCdWdJc3N1ZXNcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlZnJlc2hHaXRIdWJCdWdJc3N1ZXNcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjI1MTFjMWMyYjYxNzcxMzI5YmNkOTAyMjUwYjgxMTQxNzAwNTc1NDg4MDFmNjZlMzYwY2QzMmE0ODgzMzAyYjUiLCJzZWxlY3RlZCI6IjI1MTFjMWMyYjYxNzcxMzI5YmNkOTAyMjUwYjgxMTQxNzAwNTc1NDg4MDFmNjZlMzYwY2QzMmE0ODgzMzAyYjUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWZyZXNoR2l0SHViQnVnSXNzdWVzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNjY3NWYwOWQ0ODBiMDhkZDcyZmY5MmNlZTdlMGQyZmZiMzE4YTM4NzJmNzY5ZjQ1NTlmNTA5NTczMmYyNDBiOSIsInNlbGVjdGVkIjoiNjY3NWYwOWQ0ODBiMDhkZDcyZmY5MmNlZTdlMGQyZmZiMzE4YTM4NzJmNzY5ZjQ1NTlmNTA5NTczMmYyNDBiOSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9uRGlkQ2hhbmdlR2l0SHViQnVnSXNzdWVzXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiZWJmODUyNGY5YjQwZGRlZmRiMzAxNTA3M2YyYzlkZjM4MTViNzdkODY3YWMxMDhkMmFmNzBmMTg1MzVjZWIzYSIsInNlbGVjdGVkIjoiZWJmODUyNGY5YjQwZGRlZmRiMzAxNTA3M2YyYzlkZjM4MTViNzdkODY3YWMxMDhkMmFmNzBmMTg1MzVjZWIzYSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9uRGlkQ2hhbmdlR2l0SHViQnVnSXNzdWVzXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjAzNjczMjQyYzgzNzc3MTc5MmQzNWI2Yjc0MDk2NzRkZmIzOGM4NzM2YzZmYzc3YzA2Y2IwZWQyNjBjY2I4ZjUiLCJzZWxlY3RlZCI6IjAzNjczMjQyYzgzNzc3MTc5MmQzNWI2Yjc0MDk2NzRkZmIzOGM4NzM2YzZmYzc3YzA2Y2IwZWQyNjBjY2I4ZjUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvbkRpZENoYW5nZUdpdEh1YkJ1Z0lzc3Vlc1wiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9uRGlkQ2hhbmdlR2l0SHViQnVnSXNzdWVzXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvbkRpZENoYW5nZUdpdEh1YkJ1Z0lzc3Vlc1wiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9uRGlkQ2hhbmdlR2l0SHViQnVnSXNzdWVzXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6IjMxNGE5MGY0OGMyYmMwYzM4ZGMyZTFjZjQyOGUyZDY1MzE4ZWUyOTA2OGM4ZGI1YmY1MmM0MDQ2N2Q0MDU2YWEiLCJzZWxlY3RlZCI6IjMxNGE5MGY0OGMyYmMwYzM4ZGMyZTFjZjQyOGUyZDY1MzE4ZWUyOTA2OGM4ZGI1YmY1MmM0MDQ2N2Q0MDU2YWEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvbkRpZENoYW5nZUdpdEh1YkJ1Z0lzc3Vlc1wiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9uRGlkQ2hhbmdlR2l0SHViQnVnSXNzdWVzXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjEwMjNlYzBlZDZhZDJhZDBkNWFjM2Y0NmJlOWNlNGU4OWFlYTM1YWYwZjJkOWNjNWJjODIxOGQ1ZDVkM2I5NDgiLCJzZWxlY3RlZCI6IjEwMjNlYzBlZDZhZDJhZDBkNWFjM2Y0NmJlOWNlNGU4OWFlYTM1YWYwZjJkOWNjNWJjODIxOGQ1ZDVkM2I5NDgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvbkRpZENoYW5nZUdpdEh1YkJ1Z0lzc3Vlc1wiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9uRGlkQ2hhbmdlR2l0SHViQnVnSXNzdWVzXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc4MDNlNWM2MzdjZTAyZjg0NTBlZWUwZmYwMjAyYTEzNGQ1MDBlMjIzZmZiMTg2MDk5Yjg3MmVmMmI3M2I0MTEiLCJzZWxlY3RlZCI6Ijc4MDNlNWM2MzdjZTAyZjg0NTBlZWUwZmYwMjAyYTEzNGQ1MDBlMjIzZmZiMTg2MDk5Yjg3MmVmMmI3M2I0MTEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvbkRpZENoYW5nZUdpdEh1YkJ1Z0lzc3Vlc1wiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9uRGlkQ2hhbmdlR2l0SHViQnVnSXNzdWVzXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6ImY5OWVkZmFmMzYwYjllZjIxOTlkYTM0YmJkOTM1ZWY5ZGZiYjcyZGMyNmU2MzczYWU3OGRmYTE1MWNmYmU4ZTEiLCJzZWxlY3RlZCI6ImY5OWVkZmFmMzYwYjllZjIxOTlkYTM0YmJkOTM1ZWY5ZGZiYjcyZGMyNmU2MzczYWU3OGRmYTE1MWNmYmU4ZTEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvbkRpZENoYW5nZUdpdEh1YkJ1Z0lzc3Vlc1wiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9uRGlkQ2hhbmdlR2l0SHViQnVnSXNzdWVzXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIxMjg5YzMwOTg0MmY5NzY4YTVkODVkNzYyZTEzYzYwMzAyYTRlNzhjNDZhNzE4MTM4YTAyNGQ5ZDZmOTY2N2VmIiwic2VsZWN0ZWQiOiIxMjg5YzMwOTg0MmY5NzY4YTVkODVkNzYyZTEzYzYwMzAyYTRlNzhjNDZhNzE4MTM4YTAyNGQ5ZDZmOTY2N2VmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wib25EaWRDaGFuZ2VHaXRIdWJCdWdJc3N1ZXNcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wib25EaWRDaGFuZ2VHaXRIdWJCdWdJc3N1ZXNcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wib25EaWRDaGFuZ2VHaXRIdWJCdWdJc3N1ZXNcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9uRGlkQ2hhbmdlR2l0SHViQnVnSXNzdWVzXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIzNmE3ZTAzYTMzNTdiMWZmMjI4ZmQ2NTIzODMwZTM3OWFmYWJlMTIxZjM2NDQ5MGVlYWI4MGY5NzMyYTM5OGZhIiwic2VsZWN0ZWQiOiIzNmE3ZTAzYTMzNTdiMWZmMjI4ZmQ2NTIzODMwZTM3OWFmYWJlMTIxZjM2NDQ5MGVlYWI4MGY5NzMyYTM5OGZhIiwiY29uZmlybWVkIjp0cnVlfSwiW1wib25EaWRDaGFuZ2VHaXRIdWJCdWdJc3N1ZXNcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4Iiwic2VsZWN0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0R2l0SHViQnVnQXV0aGVudGljYXRpb25cIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiI4YzY1N2MyZjRlNGVlNTAwZmI3MzhjODk0MDAyZjVkODk2MzlhYzRjOTA4ZTkzYzYwMzI4MjIwYmFhMWVlNTFjIiwic2VsZWN0ZWQiOiI4YzY1N2MyZjRlNGVlNTAwZmI3MzhjODk0MDAyZjVkODk2MzlhYzRjOTA4ZTkzYzYwMzI4MjIwYmFhMWVlNTFjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0R2l0SHViQnVnQXV0aGVudGljYXRpb25cIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTAzYjkzOWM0Y2M3NGY2MTEzY2JiMmQ5YTA5ZmI4Y2QwMTc0MDAwNzg5MGEwMWJmYzU1MzA2ZTk2NDJiMjQwMCIsInNlbGVjdGVkIjoiZTAzYjkzOWM0Y2M3NGY2MTEzY2JiMmQ5YTA5ZmI4Y2QwMTc0MDAwNzg5MGEwMWJmYzU1MzA2ZTk2NDJiMjQwMCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEdpdEh1YkJ1Z0F1dGhlbnRpY2F0aW9uXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0R2l0SHViQnVnQXV0aGVudGljYXRpb25cIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEdpdEh1YkJ1Z0F1dGhlbnRpY2F0aW9uXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0R2l0SHViQnVnQXV0aGVudGljYXRpb25cIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNTUxNDViYTAwZTI5YjhlMDkwYWZiNTYzZTc3MWMxYWJlNDU2MjQ3OGNkYjk3N2NkNTFhMzYyYWFmMWYzYzY1ZCIsInNlbGVjdGVkIjoiNTUxNDViYTAwZTI5YjhlMDkwYWZiNTYzZTc3MWMxYWJlNDU2MjQ3OGNkYjk3N2NkNTFhMzYyYWFmMWYzYzY1ZCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEdpdEh1YkJ1Z0F1dGhlbnRpY2F0aW9uXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0R2l0SHViQnVnQXV0aGVudGljYXRpb25cIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMmIyMDQ4OGFlODVmOTE3ZDkzNzdhZWJiOWY0MTZlMDIzMmU3YThhYWZiMjE4NmE4MWIwMDZhYmEyNjZlMTk0MSIsInNlbGVjdGVkIjoiMmIyMDQ4OGFlODVmOTE3ZDkzNzdhZWJiOWY0MTZlMDIzMmU3YThhYWZiMjE4NmE4MWIwMDZhYmEyNjZlMTk0MSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEdpdEh1YkJ1Z0F1dGhlbnRpY2F0aW9uXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0R2l0SHViQnVnQXV0aGVudGljYXRpb25cIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiYTRiZGU2ZjJmZmFlYzcyZTA3Mzg5NTg2NGM3MmVhN2ExOGRiZTRlYmJkZjcyNTViMjVhZWI5ODk4MThkMTUyZSIsInNlbGVjdGVkIjoiYTRiZGU2ZjJmZmFlYzcyZTA3Mzg5NTg2NGM3MmVhN2ExOGRiZTRlYmJkZjcyNTViMjVhZWI5ODk4MThkMTUyZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEdpdEh1YkJ1Z0F1dGhlbnRpY2F0aW9uXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0R2l0SHViQnVnQXV0aGVudGljYXRpb25cIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiNWRhNWMwMjI4OWMxMTYyNGM3ZGEyMDBjZmY5MzdiMjIxZjA5ZTEzOGZlNjdiMGZiMzUxMmZhNmJlNjhmOGE0ZCIsInNlbGVjdGVkIjoiNWRhNWMwMjI4OWMxMTYyNGM3ZGEyMDBjZmY5MzdiMjIxZjA5ZTEzOGZlNjdiMGZiMzUxMmZhNmJlNjhmOGE0ZCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEdpdEh1YkJ1Z0F1dGhlbnRpY2F0aW9uXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0R2l0SHViQnVnQXV0aGVudGljYXRpb25cIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjhjYTIwOWFjZTg0ZDE4MGVlMmY3ZWYzZTEwYTBhMjlkMDVmNWFmOTJiMjJhYjk0ZGRlZmJjMjA5YTkzMjQ1NGMiLCJzZWxlY3RlZCI6IjhjYTIwOWFjZTg0ZDE4MGVlMmY3ZWYzZTEwYTBhMjlkMDVmNWFmOTJiMjJhYjk0ZGRlZmJjMjA5YTkzMjQ1NGMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRHaXRIdWJCdWdBdXRoZW50aWNhdGlvblwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRHaXRIdWJCdWdBdXRoZW50aWNhdGlvblwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRHaXRIdWJCdWdBdXRoZW50aWNhdGlvblwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0R2l0SHViQnVnQXV0aGVudGljYXRpb25cIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImJkNTIxNGM5YTY5Zjg0N2Q2NjljYTYyMDVlMTMxOGZmZDczNTM2OGIxMzU1YmIyNzA2NjdlZmNmZjEwY2MwZjciLCJzZWxlY3RlZCI6ImJkNTIxNGM5YTY5Zjg0N2Q2NjljYTYyMDVlMTMxOGZmZDczNTM2OGIxMzU1YmIyNzA2NjdlZmNmZjEwY2MwZjciLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRHaXRIdWJCdWdBdXRoZW50aWNhdGlvblwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJzZWxlY3RlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJmZXRjaEdpdEh1YkJ1Z1Jlc3BvbnNlXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiZjYyMmY2Yzc4NzhjMDY3NmI3Njc2MzY4NGFjMmZjNTMxNTk4Y2QwZWY0NjIyZDQxNDg4MmRkN2E2MDljM2I5MCIsInNlbGVjdGVkIjoiZjYyMmY2Yzc4NzhjMDY3NmI3Njc2MzY4NGFjMmZjNTMxNTk4Y2QwZWY0NjIyZDQxNDg4MmRkN2E2MDljM2I5MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImZldGNoR2l0SHViQnVnUmVzcG9uc2VcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiMzExNDU3ZDdlMzI3ODk2ZjMxZjQ4MTEwMjc0YTk0MGE5ZDM5MjNkZGEzMDMxMDEwNWJhMjM5ZTZiYWQwODg5NSIsInNlbGVjdGVkIjoiMzExNDU3ZDdlMzI3ODk2ZjMxZjQ4MTEwMjc0YTk0MGE5ZDM5MjNkZGEzMDMxMDEwNWJhMjM5ZTZiYWQwODg5NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImZldGNoR2l0SHViQnVnUmVzcG9uc2VcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJmZXRjaEdpdEh1YkJ1Z1Jlc3BvbnNlXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJmZXRjaEdpdEh1YkJ1Z1Jlc3BvbnNlXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZmV0Y2hHaXRIdWJCdWdSZXNwb25zZVwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiJjMzE1MDcwMmM2MDA5NjIxNWZmYzdiYjhjMzFhNmUwZjVkZWVhNTczZTFlODk0NDk0ZDI0MzI3NTE2NGFlZGVjIiwic2VsZWN0ZWQiOiJjMzE1MDcwMmM2MDA5NjIxNWZmYzdiYjhjMzFhNmUwZjVkZWVhNTczZTFlODk0NDk0ZDI0MzI3NTE2NGFlZGVjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZmV0Y2hHaXRIdWJCdWdSZXNwb25zZVwiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImZldGNoR2l0SHViQnVnUmVzcG9uc2VcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiNGJkMjE2MGFjNjUwMzBlOWRhYjRmY2M0OTAxNGYyMTc4MzJiODc4OGM0MTRhZTdmNjI0YWNmNTAzMTM2YjMwZiIsInNlbGVjdGVkIjoiNGJkMjE2MGFjNjUwMzBlOWRhYjRmY2M0OTAxNGYyMTc4MzJiODc4OGM0MTRhZTdmNjI0YWNmNTAzMTM2YjMwZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImZldGNoR2l0SHViQnVnUmVzcG9uc2VcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJmZXRjaEdpdEh1YkJ1Z1Jlc3BvbnNlXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6ImVlZTZjNjBmNTVhMzAxYmYzMWVhZmRhZDk3OTJkY2EyZjkyY2FlNmE1NjcxMWE0Y2RjMzM4N2Q5MzNhYjQzZTQiLCJzZWxlY3RlZCI6ImVlZTZjNjBmNTVhMzAxYmYzMWVhZmRhZDk3OTJkY2EyZjkyY2FlNmE1NjcxMWE0Y2RjMzM4N2Q5MzNhYjQzZTQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJmZXRjaEdpdEh1YkJ1Z1Jlc3BvbnNlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZmV0Y2hHaXRIdWJCdWdSZXNwb25zZVwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJjYzJlMjFlN2JiM2ZiZjkzM2I1ZjZjM2ZiZTA1MzcyNjJiYWM3Yjc1ZDVhMGViMTdlNmUyYTVlN2RhNWU5OTcyIiwic2VsZWN0ZWQiOiJjYzJlMjFlN2JiM2ZiZjkzM2I1ZjZjM2ZiZTA1MzcyNjJiYWM3Yjc1ZDVhMGViMTdlNmUyYTVlN2RhNWU5OTcyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZmV0Y2hHaXRIdWJCdWdSZXNwb25zZVwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImZldGNoR2l0SHViQnVnUmVzcG9uc2VcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6ImNjOWFiZTM0NWZhMzUwY2IxNzMzMGVlZTA0NmJiZjMxNTYyNDQyZWE2NjZiNTc5YzQxNjkyMjc2OThhZWNmNmIiLCJzZWxlY3RlZCI6ImNjOWFiZTM0NWZhMzUwY2IxNzMzMGVlZTA0NmJiZjMxNTYyNDQyZWE2NjZiNTc5YzQxNjkyMjc2OThhZWNmNmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJmZXRjaEdpdEh1YkJ1Z1Jlc3BvbnNlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImZldGNoR2l0SHViQnVnUmVzcG9uc2VcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJkYWZkYTk0NzhhOTEyODkzNDQyOWNlOWFkZDY4ZmM4MjA5ODZjMjQxNzViY2M5MmJmZjM1OWZiMTMwYWNmNzYzIiwic2VsZWN0ZWQiOiJkYWZkYTk0NzhhOTEyODkzNDQyOWNlOWFkZDY4ZmM4MjA5ODZjMjQxNzViY2M5MmJmZjM1OWZiMTMwYWNmNzYzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZmV0Y2hHaXRIdWJCdWdSZXNwb25zZVwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZmV0Y2hHaXRIdWJCdWdSZXNwb25zZVwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiOWJkY2NlMTBiNjkwMGE1ZjA1MmZlMDgxZTE2N2U0OGE2NzQ5NDkxOTU1OWVjMzRjNTBhNTQwYzkwYTg0MTMyMiIsInNlbGVjdGVkIjoiOWJkY2NlMTBiNjkwMGE1ZjA1MmZlMDgxZTE2N2U0OGE2NzQ5NDkxOTU1OWVjMzRjNTBhNTQwYzkwYTg0MTMyMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImZldGNoR2l0SHViQnVnUmVzcG9uc2VcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4Iiwic2VsZWN0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVjb3JkT3BlbkdpdEh1YkJ1Z0lzc3Vlc1wiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6Ijk3Y2RlMGEyMzFkZGEzZDA1ZGRlNGRlMTZlOGEzZDdlZTE1YzhkNzBhZDc4YzVhMjIxYmIyMWY3YzJiNjAzNTAiLCJzZWxlY3RlZCI6Ijk3Y2RlMGEyMzFkZGEzZDA1ZGRlNGRlMTZlOGEzZDdlZTE1YzhkNzBhZDc4YzVhMjIxYmIyMWY3YzJiNjAzNTAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWNvcmRPcGVuR2l0SHViQnVnSXNzdWVzXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImEzZDcyMmNhMjdiOTFjNzY2MGYxNTFlNWJmNzk3MWU5YjM4NTg5NjVkOGFkYWY4YTIxNDZkN2U1ODZjYTE3ZTMiLCJzZWxlY3RlZCI6ImEzZDcyMmNhMjdiOTFjNzY2MGYxNTFlNWJmNzk3MWU5YjM4NTg5NjVkOGFkYWY4YTIxNDZkN2U1ODZjYTE3ZTMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWNvcmRPcGVuR2l0SHViQnVnSXNzdWVzXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVjb3JkT3BlbkdpdEh1YkJ1Z0lzc3Vlc1wiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVjb3JkT3BlbkdpdEh1YkJ1Z0lzc3Vlc1wiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlY29yZE9wZW5HaXRIdWJCdWdJc3N1ZXNcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiY2Y0M2U3NDIzNmE2ODJiNTJkMjViOWNjZTU5NjViODEwM2NmOTBkMThmYzk5MDU3YTBiOGIxMjU3NWZlMWY3OCIsInNlbGVjdGVkIjoiY2Y0M2U3NDIzNmE2ODJiNTJkMjViOWNjZTU5NjViODEwM2NmOTBkMThmYzk5MDU3YTBiOGIxMjU3NWZlMWY3OCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlY29yZE9wZW5HaXRIdWJCdWdJc3N1ZXNcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWNvcmRPcGVuR2l0SHViQnVnSXNzdWVzXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjUzZDc4OWEwNzI5ZjM0YjgxYmQzNmUwOGY1N2NhMzBmODZiYzQ2MjI3NDMzNWE5MjEyNTNlZmUzYjEyZmZlMjciLCJzZWxlY3RlZCI6IjUzZDc4OWEwNzI5ZjM0YjgxYmQzNmUwOGY1N2NhMzBmODZiYzQ2MjI3NDMzNWE5MjEyNTNlZmUzYjEyZmZlMjciLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWNvcmRPcGVuR2l0SHViQnVnSXNzdWVzXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVjb3JkT3BlbkdpdEh1YkJ1Z0lzc3Vlc1wiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiJhYTM0YmNhYjQxMjdmN2I5YTc0OTcwMzExZGJhNGMzN2QwNGM0ZDVjOTRmYmVlMTUwYzdiOTk2OTk4ZjY3NDA4Iiwic2VsZWN0ZWQiOiJhYTM0YmNhYjQxMjdmN2I5YTc0OTcwMzExZGJhNGMzN2QwNGM0ZDVjOTRmYmVlMTUwYzdiOTk2OTk4ZjY3NDA4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVjb3JkT3BlbkdpdEh1YkJ1Z0lzc3Vlc1wiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlY29yZE9wZW5HaXRIdWJCdWdJc3N1ZXNcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiNDdhNmRiNTNlZDk2ZDZjNTZjMzJhNzZhZmUwNGI1YmJiMWJmOGZlNmU4MmZhYTk5YmZjZWNlZTVhMTExOTkzMSIsInNlbGVjdGVkIjoiNDdhNmRiNTNlZDk2ZDZjNTZjMzJhNzZhZmUwNGI1YmJiMWJmOGZlNmU4MmZhYTk5YmZjZWNlZTVhMTExOTkzMSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlY29yZE9wZW5HaXRIdWJCdWdJc3N1ZXNcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWNvcmRPcGVuR2l0SHViQnVnSXNzdWVzXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiI4MWVlMGJhNzA4NzZlM2Q5Zjc2M2Q5NDgyOTU5NDYxZWQ3M2I2ZjcxNTBlYzM1NDI3MmZlMTgzMjA0OGZhZTM3Iiwic2VsZWN0ZWQiOiI4MWVlMGJhNzA4NzZlM2Q5Zjc2M2Q5NDgyOTU5NDYxZWQ3M2I2ZjcxNTBlYzM1NDI3MmZlMTgzMjA0OGZhZTM3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVjb3JkT3BlbkdpdEh1YkJ1Z0lzc3Vlc1wiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWNvcmRPcGVuR2l0SHViQnVnSXNzdWVzXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiZGNhMmY0ZWRmODNlNjNkMjkyNGY4MjFmNjg3NDRhMDBmNDhhN2YzZDhmZTE5ODk1MjIzZmYyNGRiZjQ3NTJlNCIsInNlbGVjdGVkIjoiZGNhMmY0ZWRmODNlNjNkMjkyNGY4MjFmNjg3NDRhMDBmNDhhN2YzZDhmZTE5ODk1MjIzZmYyNGRiZjQ3NTJlNCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlY29yZE9wZW5HaXRIdWJCdWdJc3N1ZXNcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlY29yZE9wZW5HaXRIdWJCdWdJc3N1ZXNcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjM2YTdlMDNhMzM1N2IxZmYyMjhmZDY1MjM4MzBlMzc5YWZhYmUxMjFmMzY0NDkwZWVhYjgwZjk3MzJhMzk4ZmEiLCJzZWxlY3RlZCI6IjM2YTdlMDNhMzM1N2IxZmYyMjhmZDY1MjM4MzBlMzc5YWZhYmUxMjFmMzY0NDkwZWVhYjgwZjk3MzJhMzk4ZmEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWNvcmRPcGVuR2l0SHViQnVnSXNzdWVzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsInNlbGVjdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlZnJlc2hHaXRIdWJCdWdJc3N1ZXNcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlZnJlc2hHaXRIdWJCdWdJc3N1ZXNcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWZyZXNoR2l0SHViQnVnSXNzdWVzXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6ImNhMjEyYTc4ODc2NDkyYjdmMzdjNTgxZDJhZjc2OWViY2VkYjczNzk2MmZmYTQ5OWMzNmRlNGI2MjRjNzljMjciLCJzZWxlY3RlZCI6ImNhMjEyYTc4ODc2NDkyYjdmMzdjNTgxZDJhZjc2OWViY2VkYjczNzk2MmZmYTQ5OWMzNmRlNGI2MjRjNzljMjciLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWZyZXNoR2l0SHViQnVnSXNzdWVzXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfX0 -->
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
