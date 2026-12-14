---
fileName: "[githubBugIssues.ts](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/fileSync/markdown/githubBugIssues.ts)"
componentType: generic
Status: alpha
Platforms: Both
lastReviewed: 2026-12-14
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
node
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:545ea538461003efdc8c81c244531b003f6f26cfccf6c0073b3239fdedf49446 -->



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
node
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:545ea538461003efdc8c81c244531b003f6f26cfccf6c0073b3239fdedf49446 -->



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
node
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:545ea538461003efdc8c81c244531b003f6f26cfccf6c0073b3239fdedf49446 -->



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

<!-- odm:generated-baseline:eyJbXCJnZXRHaXRIdWJCdWdJc3N1ZVVybFwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjhjMTk0YmYyNzNjYjM4MWRkNmEzNDRhMTc3ODQxNTEwMTk4MTYwNmMzMjUwZDA5MmJiZTdkYTIzM2JiYjMyYzAiLCJzZWxlY3RlZCI6IjhjMTk0YmYyNzNjYjM4MWRkNmEzNDRhMTc3ODQxNTEwMTk4MTYwNmMzMjUwZDA5MmJiZTdkYTIzM2JiYjMyYzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRHaXRIdWJCdWdJc3N1ZVVybFwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJhN2RjMzVmMzBhOWU1NWRhNTQwYzkwOTBiYmE5NjAyNjZkZjk0YzRiODAyMGJlN2E0ZGI2YWM2MDk2NjVlN2UxIiwic2VsZWN0ZWQiOiJhN2RjMzVmMzBhOWU1NWRhNTQwYzkwOTBiYmE5NjAyNjZkZjk0YzRiODAyMGJlN2E0ZGI2YWM2MDk2NjVlN2UxIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0R2l0SHViQnVnSXNzdWVVcmxcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRHaXRIdWJCdWdJc3N1ZVVybFwiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0R2l0SHViQnVnSXNzdWVVcmxcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRHaXRIdWJCdWdJc3N1ZVVybFwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiJmZjI1NmM3NTFjMTQyZmYzMDU0OTA0NmYzMjliMmJlYzcyZDZlMjQwMzQ3YzI4NTUyNTU4MmI1MzdhYWRhZjI3Iiwic2VsZWN0ZWQiOiJmZjI1NmM3NTFjMTQyZmYzMDU0OTA0NmYzMjliMmJlYzcyZDZlMjQwMzQ3YzI4NTUyNTU4MmI1MzdhYWRhZjI3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0R2l0SHViQnVnSXNzdWVVcmxcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRHaXRIdWJCdWdJc3N1ZVVybFwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiJhMDZlMWE2ZWIwNzllZWNiMDgyNWFhMjEyMWNlMTlkYWM0NGNhYWM5MTkyYWQzYjQxYTVlYjdkYzJlYzJiMTRlIiwic2VsZWN0ZWQiOiJhMDZlMWE2ZWIwNzllZWNiMDgyNWFhMjEyMWNlMTlkYWM0NGNhYWM5MTkyYWQzYjQxYTVlYjdkYzJlYzJiMTRlIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0R2l0SHViQnVnSXNzdWVVcmxcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRHaXRIdWJCdWdJc3N1ZVVybFwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI0ZGU3OGI1NTM1Mzg3YTFhNGMzNjUxMDczMzZmZTBkMjc1OGMwMjU2ZjdhNzI2ZWE4MDE3NmQ0NmZiOTAzYzQzIiwic2VsZWN0ZWQiOiI0ZGU3OGI1NTM1Mzg3YTFhNGMzNjUxMDczMzZmZTBkMjc1OGMwMjU2ZjdhNzI2ZWE4MDE3NmQ0NmZiOTAzYzQzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0R2l0SHViQnVnSXNzdWVVcmxcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRHaXRIdWJCdWdJc3N1ZVVybFwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIzMDQ4NjRlNGRmNGMyYTIxODUzMGFhMDFkNzY0NGE1MzA5ZjZjMzExMmQyODg4MzZmODgzNGY2MGNlNTkwMzQ2Iiwic2VsZWN0ZWQiOiIzMDQ4NjRlNGRmNGMyYTIxODUzMGFhMDFkNzY0NGE1MzA5ZjZjMzExMmQyODg4MzZmODgzNGY2MGNlNTkwMzQ2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0R2l0SHViQnVnSXNzdWVVcmxcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRHaXRIdWJCdWdJc3N1ZVVybFwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTcwZjFiMTg2NWMxMzdjNzIxMGJlMWEyMWYwNjUwNjQ1MjllZjNiYmNiYjAxZmFkZjVlNGJiYjM0ZWY5YjQwOCIsInNlbGVjdGVkIjoiZTcwZjFiMTg2NWMxMzdjNzIxMGJlMWEyMWYwNjUwNjQ1MjllZjNiYmNiYjAxZmFkZjVlNGJiYjM0ZWY5YjQwOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEdpdEh1YkJ1Z0lzc3VlVXJsXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEdpdEh1YkJ1Z0lzc3VlVXJsXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEdpdEh1YkJ1Z0lzc3VlVXJsXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRHaXRIdWJCdWdJc3N1ZVVybFwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMWZjMGM3ODUzMzJlODBmYjkzMWM3YTExMzIzZjI3YWJiNDdhMGE3ZjhiYmRmMjNmZmNhM2NhYzQ2NDk3YjIxYyIsInNlbGVjdGVkIjoiMWZjMGM3ODUzMzJlODBmYjkzMWM3YTExMzIzZjI3YWJiNDdhMGE3ZjhiYmRmMjNmZmNhM2NhYzQ2NDk3YjIxYyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEdpdEh1YkJ1Z0lzc3VlVXJsXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNjkzNmVkMTc4YTU3OTViOTZhOTlhYmIyZDVhYzAzNzI5NzYzMDU1YjMwMzlhNjQ2ZThlNTNiYmIzZDk5ZjMyMyIsInNlbGVjdGVkIjoiNjkzNmVkMTc4YTU3OTViOTZhOTlhYmIyZDVhYzAzNzI5NzYzMDU1YjMwMzlhNjQ2ZThlNTNiYmIzZDk5ZjMyMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEdpdEh1YkJ1Z0lzc3VlU3RhdGVcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiJlZjkyZDRkODk0ZGM5YTFhM2NmMGEzMWNkOTY0MTcxN2MzZDEzNGM3OWI0YWFlYjdlMWRmMDZhMWQzNzhkNDlmIiwic2VsZWN0ZWQiOiJlZjkyZDRkODk0ZGM5YTFhM2NmMGEzMWNkOTY0MTcxN2MzZDEzNGM3OWI0YWFlYjdlMWRmMDZhMWQzNzhkNDlmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0R2l0SHViQnVnSXNzdWVTdGF0ZVwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiIwMGE3YzdhOWMzY2MyZDJhNzgyYzNkODEyNjYyMDA5M2Q1ZjUxYjM5OTM5ODdjZWMzMjFiZDQwYTZlNDA1ZWUzIiwic2VsZWN0ZWQiOiIwMGE3YzdhOWMzY2MyZDJhNzgyYzNkODEyNjYyMDA5M2Q1ZjUxYjM5OTM5ODdjZWMzMjFiZDQwYTZlNDA1ZWUzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0R2l0SHViQnVnSXNzdWVTdGF0ZVwiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEdpdEh1YkJ1Z0lzc3VlU3RhdGVcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEdpdEh1YkJ1Z0lzc3VlU3RhdGVcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRHaXRIdWJCdWdJc3N1ZVN0YXRlXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6ImE4Y2Y0ZTdkYTM2YTI4MDE0MmY0OWM5Zjg4ZmJmZTIxZDg4ZjQ3OTM4Njk3ODk5ZDlmNDg0MWNhNDJhZjRmOGUiLCJzZWxlY3RlZCI6ImE4Y2Y0ZTdkYTM2YTI4MDE0MmY0OWM5Zjg4ZmJmZTIxZDg4ZjQ3OTM4Njk3ODk5ZDlmNDg0MWNhNDJhZjRmOGUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRHaXRIdWJCdWdJc3N1ZVN0YXRlXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0R2l0SHViQnVnSXNzdWVTdGF0ZVwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiJkNjYxOTVlNDA4MDI2ZDAzZTZmOGRiY2E1MWYzNjY5ZTIwNmM1N2E0YWU4Yzc3ODhmYTEwZDY5MTBkYmM1ZjFlIiwic2VsZWN0ZWQiOiJkNjYxOTVlNDA4MDI2ZDAzZTZmOGRiY2E1MWYzNjY5ZTIwNmM1N2E0YWU4Yzc3ODhmYTEwZDY5MTBkYmM1ZjFlIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0R2l0SHViQnVnSXNzdWVTdGF0ZVwiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEdpdEh1YkJ1Z0lzc3VlU3RhdGVcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiMWVkZmU2OWFkY2EwMTkzMmVkYzkxM2QzNTU3YzY5YzhkYzE5YzU2M2I0Y2M0ODEwY2ZjZTRmZGI2ZTJlNTJhYiIsInNlbGVjdGVkIjoiMWVkZmU2OWFkY2EwMTkzMmVkYzkxM2QzNTU3YzY5YzhkYzE5YzU2M2I0Y2M0ODEwY2ZjZTRmZGI2ZTJlNTJhYiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEdpdEh1YkJ1Z0lzc3VlU3RhdGVcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRHaXRIdWJCdWdJc3N1ZVN0YXRlXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc4YWNkOWE2OWJiYzliMmYzNjhiMjhhZTU0NzUwNzIwY2U3M2M0ZTMzNDliZmQ2NDNiYjk2NTQ0MzM0YWQ3OTYiLCJzZWxlY3RlZCI6Ijc4YWNkOWE2OWJiYzliMmYzNjhiMjhhZTU0NzUwNzIwY2U3M2M0ZTMzNDliZmQ2NDNiYjk2NTQ0MzM0YWQ3OTYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRHaXRIdWJCdWdJc3N1ZVN0YXRlXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0R2l0SHViQnVnSXNzdWVTdGF0ZVwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiN2Q1YTMwYjJmZGYwNjI2MGUyZjRhZWU1N2ZlMzU4ZmJmMjc4YWFlZGZlZDIxOGNiYzFhMTUzZjI4OWZiYmZlNSIsInNlbGVjdGVkIjoiN2Q1YTMwYjJmZGYwNjI2MGUyZjRhZWU1N2ZlMzU4ZmJmMjc4YWFlZGZlZDIxOGNiYzFhMTUzZjI4OWZiYmZlNSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEdpdEh1YkJ1Z0lzc3VlU3RhdGVcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0R2l0SHViQnVnSXNzdWVTdGF0ZVwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRHaXRIdWJCdWdJc3N1ZVN0YXRlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRHaXRIdWJCdWdJc3N1ZVN0YXRlXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIyNTExYzFjMmI2MTc3MTMyOWJjZDkwMjI1MGI4MTE0MTcwMDU3NTQ4ODAxZjY2ZTM2MGNkMzJhNDg4MzMwMmI1Iiwic2VsZWN0ZWQiOiIyNTExYzFjMmI2MTc3MTMyOWJjZDkwMjI1MGI4MTE0MTcwMDU3NTQ4ODAxZjY2ZTM2MGNkMzJhNDg4MzMwMmI1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0R2l0SHViQnVnSXNzdWVTdGF0ZVwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJzZWxlY3RlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc0dpdEh1YkJ1Z1Zpc2libGVcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiJiZjIyMTBjMjc0ZGY0MmNhMmYzZjQ4Y2M2MzI4M2I0ODI3ODQ2NTNkM2E2NzIyYjgxODA2ZmY2MTk0MjBjNTFkIiwic2VsZWN0ZWQiOiJiZjIyMTBjMjc0ZGY0MmNhMmYzZjQ4Y2M2MzI4M2I0ODI3ODQ2NTNkM2E2NzIyYjgxODA2ZmY2MTk0MjBjNTFkIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNHaXRIdWJCdWdWaXNpYmxlXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjU5ZTVkOThmMmVlOTYzOTc1OGViNjMyZmRhNzMwYmY2YjJiYmFjYzQxZjNiY2NkYmM2MDkyNjUzMGEzZTY2MzIiLCJzZWxlY3RlZCI6IjU5ZTVkOThmMmVlOTYzOTc1OGViNjMyZmRhNzMwYmY2YjJiYmFjYzQxZjNiY2NkYmM2MDkyNjUzMGEzZTY2MzIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc0dpdEh1YkJ1Z1Zpc2libGVcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc0dpdEh1YkJ1Z1Zpc2libGVcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzR2l0SHViQnVnVmlzaWJsZVwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzR2l0SHViQnVnVmlzaWJsZVwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiIyNjIzMmE1ZmYxMGU3MDRlNjQzYTJlYmFlYmRmODc4YTZhNzNlY2MxMDgwYTIxNmU2N2NiMWQyZmQ0NTA4OWMxIiwic2VsZWN0ZWQiOiIyNjIzMmE1ZmYxMGU3MDRlNjQzYTJlYmFlYmRmODc4YTZhNzNlY2MxMDgwYTIxNmU2N2NiMWQyZmQ0NTA4OWMxIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNHaXRIdWJCdWdWaXNpYmxlXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNHaXRIdWJCdWdWaXNpYmxlXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjgxYWIxZWExNzNjMGZiM2ZhODYxYjViYTIxN2M3OTZjMjI3MzM0MzYwMGJkNGFhY2EyYjg4MjUzM2RiN2EzNjgiLCJzZWxlY3RlZCI6IjgxYWIxZWExNzNjMGZiM2ZhODYxYjViYTIxN2M3OTZjMjI3MzM0MzYwMGJkNGFhY2EyYjg4MjUzM2RiN2EzNjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc0dpdEh1YkJ1Z1Zpc2libGVcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc0dpdEh1YkJ1Z1Zpc2libGVcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiMWU3ZDljNDk0Y2I5YTEyYTQzOGYwYzlmZGM0MDZmNDI5NDk3ZWVhNWMyOTJkMjU4M2Y5OWM2YzhiZmFlYTFhNSIsInNlbGVjdGVkIjoiMWU3ZDljNDk0Y2I5YTEyYTQzOGYwYzlmZGM0MDZmNDI5NDk3ZWVhNWMyOTJkMjU4M2Y5OWM2YzhiZmFlYTFhNSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzR2l0SHViQnVnVmlzaWJsZVwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzR2l0SHViQnVnVmlzaWJsZVwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJkM2Y0YWE3OGJlMjg2ZGNmMTMwMjk5YzI5MmM4ZTg0OWUyYjY0YWFjNWU5NWE5ODQxNjE5NzY2ZWM0MTIwMTgzIiwic2VsZWN0ZWQiOiJkM2Y0YWE3OGJlMjg2ZGNmMTMwMjk5YzI5MmM4ZTg0OWUyYjY0YWFjNWU5NWE5ODQxNjE5NzY2ZWM0MTIwMTgzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNHaXRIdWJCdWdWaXNpYmxlXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNHaXRIdWJCdWdWaXNpYmxlXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJhMjZlY2ZiYTQyZDdhZmY0OTM2ZDU0NGYxNjliNTFiYmMzYTRmYzg3NjE5ZDNlNjNjYzU4MDk4OTVmMmVhNmQ3Iiwic2VsZWN0ZWQiOiJhMjZlY2ZiYTQyZDdhZmY0OTM2ZDU0NGYxNjliNTFiYmMzYTRmYzg3NjE5ZDNlNjNjYzU4MDk4OTVmMmVhNmQ3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNHaXRIdWJCdWdWaXNpYmxlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzR2l0SHViQnVnVmlzaWJsZVwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc0dpdEh1YkJ1Z1Zpc2libGVcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzR2l0SHViQnVnVmlzaWJsZVwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMzZhN2UwM2EzMzU3YjFmZjIyOGZkNjUyMzgzMGUzNzlhZmFiZTEyMWYzNjQ0OTBlZWFiODBmOTczMmEzOThmYSIsInNlbGVjdGVkIjoiMzZhN2UwM2EzMzU3YjFmZjIyOGZkNjUyMzgzMGUzNzlhZmFiZTEyMWYzNjQ0OTBlZWFiODBmOTczMmEzOThmYSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzR2l0SHViQnVnVmlzaWJsZVwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJzZWxlY3RlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvbkRpZENoYW5nZUdpdEh1YkJ1Z0lzc3Vlc1wiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6ImViZjg1MjRmOWI0MGRkZWZkYjMwMTUwNzNmMmM5ZGYzODE1Yjc3ZDg2N2FjMTA4ZDJhZjcwZjE4NTM1Y2ViM2EiLCJzZWxlY3RlZCI6ImViZjg1MjRmOWI0MGRkZWZkYjMwMTUwNzNmMmM5ZGYzODE1Yjc3ZDg2N2FjMTA4ZDJhZjcwZjE4NTM1Y2ViM2EiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvbkRpZENoYW5nZUdpdEh1YkJ1Z0lzc3Vlc1wiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiIwMzY3MzI0MmM4Mzc3NzE3OTJkMzViNmI3NDA5Njc0ZGZiMzhjODczNmM2ZmM3N2MwNmNiMGVkMjYwY2NiOGY1Iiwic2VsZWN0ZWQiOiIwMzY3MzI0MmM4Mzc3NzE3OTJkMzViNmI3NDA5Njc0ZGZiMzhjODczNmM2ZmM3N2MwNmNiMGVkMjYwY2NiOGY1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wib25EaWRDaGFuZ2VHaXRIdWJCdWdJc3N1ZXNcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvbkRpZENoYW5nZUdpdEh1YkJ1Z0lzc3Vlc1wiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wib25EaWRDaGFuZ2VHaXRIdWJCdWdJc3N1ZXNcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvbkRpZENoYW5nZUdpdEh1YkJ1Z0lzc3Vlc1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiIzMTRhOTBmNDhjMmJjMGMzOGRjMmUxY2Y0MjhlMmQ2NTMxOGVlMjkwNjhjOGRiNWJmNTJjNDA0NjdkNDA1NmFhIiwic2VsZWN0ZWQiOiIzMTRhOTBmNDhjMmJjMGMzOGRjMmUxY2Y0MjhlMmQ2NTMxOGVlMjkwNjhjOGRiNWJmNTJjNDA0NjdkNDA1NmFhIiwiY29uZmlybWVkIjp0cnVlfSwiW1wib25EaWRDaGFuZ2VHaXRIdWJCdWdJc3N1ZXNcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvbkRpZENoYW5nZUdpdEh1YkJ1Z0lzc3Vlc1wiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIxMDIzZWMwZWQ2YWQyYWQwZDVhYzNmNDZiZTljZTRlODlhZWEzNWFmMGYyZDljYzViYzgyMThkNWQ1ZDNiOTQ4Iiwic2VsZWN0ZWQiOiIxMDIzZWMwZWQ2YWQyYWQwZDVhYzNmNDZiZTljZTRlODlhZWEzNWFmMGYyZDljYzViYzgyMThkNWQ1ZDNiOTQ4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wib25EaWRDaGFuZ2VHaXRIdWJCdWdJc3N1ZXNcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvbkRpZENoYW5nZUdpdEh1YkJ1Z0lzc3Vlc1wiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3ODAzZTVjNjM3Y2UwMmY4NDUwZWVlMGZmMDIwMmExMzRkNTAwZTIyM2ZmYjE4NjA5OWI4NzJlZjJiNzNiNDExIiwic2VsZWN0ZWQiOiI3ODAzZTVjNjM3Y2UwMmY4NDUwZWVlMGZmMDIwMmExMzRkNTAwZTIyM2ZmYjE4NjA5OWI4NzJlZjJiNzNiNDExIiwiY29uZmlybWVkIjp0cnVlfSwiW1wib25EaWRDaGFuZ2VHaXRIdWJCdWdJc3N1ZXNcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvbkRpZENoYW5nZUdpdEh1YkJ1Z0lzc3Vlc1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJmOTllZGZhZjM2MGI5ZWYyMTk5ZGEzNGJiZDkzNWVmOWRmYmI3MmRjMjZlNjM3M2FlNzhkZmExNTFjZmJlOGUxIiwic2VsZWN0ZWQiOiJmOTllZGZhZjM2MGI5ZWYyMTk5ZGEzNGJiZDkzNWVmOWRmYmI3MmRjMjZlNjM3M2FlNzhkZmExNTFjZmJlOGUxIiwiY29uZmlybWVkIjp0cnVlfSwiW1wib25EaWRDaGFuZ2VHaXRIdWJCdWdJc3N1ZXNcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvbkRpZENoYW5nZUdpdEh1YkJ1Z0lzc3Vlc1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMTI4OWMzMDk4NDJmOTc2OGE1ZDg1ZDc2MmUxM2M2MDMwMmE0ZTc4YzQ2YTcxODEzOGEwMjRkOWQ2Zjk2NjdlZiIsInNlbGVjdGVkIjoiMTI4OWMzMDk4NDJmOTc2OGE1ZDg1ZDc2MmUxM2M2MDMwMmE0ZTc4YzQ2YTcxODEzOGEwMjRkOWQ2Zjk2NjdlZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9uRGlkQ2hhbmdlR2l0SHViQnVnSXNzdWVzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9uRGlkQ2hhbmdlR2l0SHViQnVnSXNzdWVzXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9uRGlkQ2hhbmdlR2l0SHViQnVnSXNzdWVzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvbkRpZENoYW5nZUdpdEh1YkJ1Z0lzc3Vlc1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMzZhN2UwM2EzMzU3YjFmZjIyOGZkNjUyMzgzMGUzNzlhZmFiZTEyMWYzNjQ0OTBlZWFiODBmOTczMmEzOThmYSIsInNlbGVjdGVkIjoiMzZhN2UwM2EzMzU3YjFmZjIyOGZkNjUyMzgzMGUzNzlhZmFiZTEyMWYzNjQ0OTBlZWFiODBmOTczMmEzOThmYSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9uRGlkQ2hhbmdlR2l0SHViQnVnSXNzdWVzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNjkzNmVkMTc4YTU3OTViOTZhOTlhYmIyZDVhYzAzNzI5NzYzMDU1YjMwMzlhNjQ2ZThlNTNiYmIzZDk5ZjMyMyIsInNlbGVjdGVkIjoiNjkzNmVkMTc4YTU3OTViOTZhOTlhYmIyZDVhYzAzNzI5NzYzMDU1YjMwMzlhNjQ2ZThlNTNiYmIzZDk5ZjMyMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlY29yZE9wZW5HaXRIdWJCdWdJc3N1ZXNcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiI5N2NkZTBhMjMxZGRhM2QwNWRkZTRkZTE2ZThhM2Q3ZWUxNWM4ZDcwYWQ3OGM1YTIyMWJiMjFmN2MyYjYwMzUwIiwic2VsZWN0ZWQiOiI5N2NkZTBhMjMxZGRhM2QwNWRkZTRkZTE2ZThhM2Q3ZWUxNWM4ZDcwYWQ3OGM1YTIyMWJiMjFmN2MyYjYwMzUwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVjb3JkT3BlbkdpdEh1YkJ1Z0lzc3Vlc1wiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJhM2Q3MjJjYTI3YjkxYzc2NjBmMTUxZTViZjc5NzFlOWIzODU4OTY1ZDhhZGFmOGEyMTQ2ZDdlNTg2Y2ExN2UzIiwic2VsZWN0ZWQiOiJhM2Q3MjJjYTI3YjkxYzc2NjBmMTUxZTViZjc5NzFlOWIzODU4OTY1ZDhhZGFmOGEyMTQ2ZDdlNTg2Y2ExN2UzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVjb3JkT3BlbkdpdEh1YkJ1Z0lzc3Vlc1wiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlY29yZE9wZW5HaXRIdWJCdWdJc3N1ZXNcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlY29yZE9wZW5HaXRIdWJCdWdJc3N1ZXNcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWNvcmRPcGVuR2l0SHViQnVnSXNzdWVzXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6ImNmNDNlNzQyMzZhNjgyYjUyZDI1YjljY2U1OTY1YjgxMDNjZjkwZDE4ZmM5OTA1N2EwYjhiMTI1NzVmZTFmNzgiLCJzZWxlY3RlZCI6ImNmNDNlNzQyMzZhNjgyYjUyZDI1YjljY2U1OTY1YjgxMDNjZjkwZDE4ZmM5OTA1N2EwYjhiMTI1NzVmZTFmNzgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWNvcmRPcGVuR2l0SHViQnVnSXNzdWVzXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVjb3JkT3BlbkdpdEh1YkJ1Z0lzc3Vlc1wiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiI1M2Q3ODlhMDcyOWYzNGI4MWJkMzZlMDhmNTdjYTMwZjg2YmM0NjIyNzQzMzVhOTIxMjUzZWZlM2IxMmZmZTI3Iiwic2VsZWN0ZWQiOiI1M2Q3ODlhMDcyOWYzNGI4MWJkMzZlMDhmNTdjYTMwZjg2YmM0NjIyNzQzMzVhOTIxMjUzZWZlM2IxMmZmZTI3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVjb3JkT3BlbkdpdEh1YkJ1Z0lzc3Vlc1wiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlY29yZE9wZW5HaXRIdWJCdWdJc3N1ZXNcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiNDdhNmRiNTNlZDk2ZDZjNTZjMzJhNzZhZmUwNGI1YmJiMWJmOGZlNmU4MmZhYTk5YmZjZWNlZTVhMTExOTkzMSIsInNlbGVjdGVkIjoiNDdhNmRiNTNlZDk2ZDZjNTZjMzJhNzZhZmUwNGI1YmJiMWJmOGZlNmU4MmZhYTk5YmZjZWNlZTVhMTExOTkzMSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlY29yZE9wZW5HaXRIdWJCdWdJc3N1ZXNcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWNvcmRPcGVuR2l0SHViQnVnSXNzdWVzXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiI4MWVlMGJhNzA4NzZlM2Q5Zjc2M2Q5NDgyOTU5NDYxZWQ3M2I2ZjcxNTBlYzM1NDI3MmZlMTgzMjA0OGZhZTM3Iiwic2VsZWN0ZWQiOiI4MWVlMGJhNzA4NzZlM2Q5Zjc2M2Q5NDgyOTU5NDYxZWQ3M2I2ZjcxNTBlYzM1NDI3MmZlMTgzMjA0OGZhZTM3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVjb3JkT3BlbkdpdEh1YkJ1Z0lzc3Vlc1wiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWNvcmRPcGVuR2l0SHViQnVnSXNzdWVzXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiZGNhMmY0ZWRmODNlNjNkMjkyNGY4MjFmNjg3NDRhMDBmNDhhN2YzZDhmZTE5ODk1MjIzZmYyNGRiZjQ3NTJlNCIsInNlbGVjdGVkIjoiZGNhMmY0ZWRmODNlNjNkMjkyNGY4MjFmNjg3NDRhMDBmNDhhN2YzZDhmZTE5ODk1MjIzZmYyNGRiZjQ3NTJlNCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlY29yZE9wZW5HaXRIdWJCdWdJc3N1ZXNcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlY29yZE9wZW5HaXRIdWJCdWdJc3N1ZXNcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjM2YTdlMDNhMzM1N2IxZmYyMjhmZDY1MjM4MzBlMzc5YWZhYmUxMjFmMzY0NDkwZWVhYjgwZjk3MzJhMzk4ZmEiLCJzZWxlY3RlZCI6IjM2YTdlMDNhMzM1N2IxZmYyMjhmZDY1MjM4MzBlMzc5YWZhYmUxMjFmMzY0NDkwZWVhYjgwZjk3MzJhMzk4ZmEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWNvcmRPcGVuR2l0SHViQnVnSXNzdWVzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNjkzNmVkMTc4YTU3OTViOTZhOTlhYmIyZDVhYzAzNzI5NzYzMDU1YjMwMzlhNjQ2ZThlNTNiYmIzZDk5ZjMyMyIsInNlbGVjdGVkIjoiNjkzNmVkMTc4YTU3OTViOTZhOTlhYmIyZDVhYzAzNzI5NzYzMDU1YjMwMzlhNjQ2ZThlNTNiYmIzZDk5ZjMyMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInRyYWNrR2l0SHViQnVnSXNzdWVzXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiNjRmYjc1MTgzNmI3NTFkZDk0OWRlYmNiYjMzMjI4ZGI4ZTc5NTFkZDIwMjM2Y2JkODgxOWFiZDJiNzdkYzkzZCIsInNlbGVjdGVkIjoiNjRmYjc1MTgzNmI3NTFkZDk0OWRlYmNiYjMzMjI4ZGI4ZTc5NTFkZDIwMjM2Y2JkODgxOWFiZDJiNzdkYzkzZCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInRyYWNrR2l0SHViQnVnSXNzdWVzXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjcyZTM5NGU4MGQ2YmZiYjcyMjQ2Zjc1ZGVjM2FkMjVjOTUyZTljNTJlMmFiYjJjY2VmOWUyNDg4ZWIwNWYxYmMiLCJzZWxlY3RlZCI6IjcyZTM5NGU4MGQ2YmZiYjcyMjQ2Zjc1ZGVjM2FkMjVjOTUyZTljNTJlMmFiYjJjY2VmOWUyNDg4ZWIwNWYxYmMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ0cmFja0dpdEh1YkJ1Z0lzc3Vlc1wiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInRyYWNrR2l0SHViQnVnSXNzdWVzXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ0cmFja0dpdEh1YkJ1Z0lzc3Vlc1wiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInRyYWNrR2l0SHViQnVnSXNzdWVzXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6IjFjY2VhNmU2NDY5NDg3M2VhM2YxMWQ1YTkyMDhlNzJmODQ2N2I0NDcxMTc4ZGEwNTMzOGZhNjk0MGFhMzgxODciLCJzZWxlY3RlZCI6IjFjY2VhNmU2NDY5NDg3M2VhM2YxMWQ1YTkyMDhlNzJmODQ2N2I0NDcxMTc4ZGEwNTMzOGZhNjk0MGFhMzgxODciLCJjb25maXJtZWQiOnRydWV9LCJbXCJ0cmFja0dpdEh1YkJ1Z0lzc3Vlc1wiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInRyYWNrR2l0SHViQnVnSXNzdWVzXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjM2ODRkNDNlNTRhZTliNDEyZDFhMWFhNWIzODdmMWM1N2VmZjJjMDM2OGY4MmIyZDk2NzI5YWY2ZDJmN2YyMTEiLCJzZWxlY3RlZCI6IjM2ODRkNDNlNTRhZTliNDEyZDFhMWFhNWIzODdmMWM1N2VmZjJjMDM2OGY4MmIyZDk2NzI5YWY2ZDJmN2YyMTEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ0cmFja0dpdEh1YkJ1Z0lzc3Vlc1wiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInRyYWNrR2l0SHViQnVnSXNzdWVzXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjBhMTM5Njg3ODU4NjcwMTAxYzA1ODY3YmFiMjgxYjJiYjIxM2RiZDliZWZiYWRkNGQ4ZmVhMjRiNjMzOWRjOWIiLCJzZWxlY3RlZCI6IjBhMTM5Njg3ODU4NjcwMTAxYzA1ODY3YmFiMjgxYjJiYjIxM2RiZDliZWZiYWRkNGQ4ZmVhMjRiNjMzOWRjOWIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ0cmFja0dpdEh1YkJ1Z0lzc3Vlc1wiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInRyYWNrR2l0SHViQnVnSXNzdWVzXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiI0YjUyMTU3ZWFjNjUxZDQyMWNlZjIzNGY3ODdhNWQ4MmZmNjNlNTc0MDY2MDEzZDFiMjVmZjQzMTc4YTU1ZDgzIiwic2VsZWN0ZWQiOiI0YjUyMTU3ZWFjNjUxZDQyMWNlZjIzNGY3ODdhNWQ4MmZmNjNlNTc0MDY2MDEzZDFiMjVmZjQzMTc4YTU1ZDgzIiwiY29uZmlybWVkIjp0cnVlfSwiW1widHJhY2tHaXRIdWJCdWdJc3N1ZXNcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1widHJhY2tHaXRIdWJCdWdJc3N1ZXNcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIyNjBhZjQxMzkyYjc5MTIyMmFjMzFjZmYwODYwYWNlZTc0MzlkMTM0MDg3NGE3NDdkMmRlNjJjMGFhMTI1YmFjIiwic2VsZWN0ZWQiOiIyNjBhZjQxMzkyYjc5MTIyMmFjMzFjZmYwODYwYWNlZTc0MzlkMTM0MDg3NGE3NDdkMmRlNjJjMGFhMTI1YmFjIiwiY29uZmlybWVkIjp0cnVlfSwiW1widHJhY2tHaXRIdWJCdWdJc3N1ZXNcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInRyYWNrR2l0SHViQnVnSXNzdWVzXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIzNmE3ZTAzYTMzNTdiMWZmMjI4ZmQ2NTIzODMwZTM3OWFmYWJlMTIxZjM2NDQ5MGVlYWI4MGY5NzMyYTM5OGZhIiwic2VsZWN0ZWQiOiIzNmE3ZTAzYTMzNTdiMWZmMjI4ZmQ2NTIzODMwZTM3OWFmYWJlMTIxZjM2NDQ5MGVlYWI4MGY5NzMyYTM5OGZhIiwiY29uZmlybWVkIjp0cnVlfSwiW1widHJhY2tHaXRIdWJCdWdJc3N1ZXNcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI2OTM2ZWQxNzhhNTc5NWI5NmE5OWFiYjJkNWFjMDM3Mjk3NjMwNTViMzAzOWE2NDZlOGU1M2JiYjNkOTlmMzIzIiwic2VsZWN0ZWQiOiI2OTM2ZWQxNzhhNTc5NWI5NmE5OWFiYjJkNWFjMDM3Mjk3NjMwNTViMzAzOWE2NDZlOGU1M2JiYjNkOTlmMzIzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW5pdGlhbGl6ZUdpdEh1YkJ1Z0lzc3Vlc1wiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjYzOTJiM2NhMTIzOWI1MmIwYTMwNTJlMWZlNmZkYjhiY2NmMmEzMWMzYTE2YzNkOTcwNTc0NDc0YzA2MmZjZjUiLCJzZWxlY3RlZCI6IjYzOTJiM2NhMTIzOWI1MmIwYTMwNTJlMWZlNmZkYjhiY2NmMmEzMWMzYTE2YzNkOTcwNTc0NDc0YzA2MmZjZjUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbml0aWFsaXplR2l0SHViQnVnSXNzdWVzXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjA3ZDZhY2FjYTg0N2MwMThiYzM2NjlhYjZjNDRmOGZjOGNiNGE2OGY0MTNiMmU2MDRhNmVkYTBmM2MwZDBjZTEiLCJzZWxlY3RlZCI6IjA3ZDZhY2FjYTg0N2MwMThiYzM2NjlhYjZjNDRmOGZjOGNiNGE2OGY0MTNiMmU2MDRhNmVkYTBmM2MwZDBjZTEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbml0aWFsaXplR2l0SHViQnVnSXNzdWVzXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW5pdGlhbGl6ZUdpdEh1YkJ1Z0lzc3Vlc1wiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW5pdGlhbGl6ZUdpdEh1YkJ1Z0lzc3Vlc1wiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImluaXRpYWxpemVHaXRIdWJCdWdJc3N1ZXNcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiYjVjYzU3M2JlYTZkNjc4YzBmYTYyNzg2YzIzOWYwMDAyZmU2YjY1NTM2Yzg1YjU3OTU1YzQ0NTkzZDg1NzJmMyIsInNlbGVjdGVkIjoiYjVjYzU3M2JlYTZkNjc4YzBmYTYyNzg2YzIzOWYwMDAyZmU2YjY1NTM2Yzg1YjU3OTU1YzQ0NTkzZDg1NzJmMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImluaXRpYWxpemVHaXRIdWJCdWdJc3N1ZXNcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbml0aWFsaXplR2l0SHViQnVnSXNzdWVzXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjEwMjNlYzBlZDZhZDJhZDBkNWFjM2Y0NmJlOWNlNGU4OWFlYTM1YWYwZjJkOWNjNWJjODIxOGQ1ZDVkM2I5NDgiLCJzZWxlY3RlZCI6IjEwMjNlYzBlZDZhZDJhZDBkNWFjM2Y0NmJlOWNlNGU4OWFlYTM1YWYwZjJkOWNjNWJjODIxOGQ1ZDVkM2I5NDgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbml0aWFsaXplR2l0SHViQnVnSXNzdWVzXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW5pdGlhbGl6ZUdpdEh1YkJ1Z0lzc3Vlc1wiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI5YjcyMGFlNjhmZTRkNTlhZTc1MmM5YWIzMzQ3MTY2NzJhNzlhMjMyOGRmNTkxOGUxZDNmZDVmOGIwMWY2YjA5Iiwic2VsZWN0ZWQiOiI5YjcyMGFlNjhmZTRkNTlhZTc1MmM5YWIzMzQ3MTY2NzJhNzlhMjMyOGRmNTkxOGUxZDNmZDVmOGIwMWY2YjA5IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW5pdGlhbGl6ZUdpdEh1YkJ1Z0lzc3Vlc1wiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImluaXRpYWxpemVHaXRIdWJCdWdJc3N1ZXNcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiYmY1MTA2ZjYxYzhhOTY0ZTYxYjY4Zjc1ZTJmMTljNmNkNjg5OTc1ZmZhMjJhYzMzYTI2ZTYzODM5OTEwNWFmOCIsInNlbGVjdGVkIjoiYmY1MTA2ZjYxYzhhOTY0ZTYxYjY4Zjc1ZTJmMTljNmNkNjg5OTc1ZmZhMjJhYzMzYTI2ZTYzODM5OTEwNWFmOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImluaXRpYWxpemVHaXRIdWJCdWdJc3N1ZXNcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbml0aWFsaXplR2l0SHViQnVnSXNzdWVzXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiI1ODRiYWE4MThkN2Q0ZWNkNmRlMDc5ZjViYjU5YTY1OTg5N2M5M2ExZjdiNjc1ZTJjZTA4Y2IyZTA5YzUxY2JhIiwic2VsZWN0ZWQiOiI1ODRiYWE4MThkN2Q0ZWNkNmRlMDc5ZjViYjU5YTY1OTg5N2M5M2ExZjdiNjc1ZTJjZTA4Y2IyZTA5YzUxY2JhIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW5pdGlhbGl6ZUdpdEh1YkJ1Z0lzc3Vlc1wiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbml0aWFsaXplR2l0SHViQnVnSXNzdWVzXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImluaXRpYWxpemVHaXRIdWJCdWdJc3N1ZXNcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImluaXRpYWxpemVHaXRIdWJCdWdJc3N1ZXNcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjU0NWVhNTM4NDYxMDAzZWZkYzhjODFjMjQ0NTMxYjAwM2Y2ZjI2Y2ZjY2Y2YzAwNzNiMzIzOWZkZWRmNDk0NDYiLCJzZWxlY3RlZCI6IjU0NWVhNTM4NDYxMDAzZWZkYzhjODFjMjQ0NTMxYjAwM2Y2ZjI2Y2ZjY2Y2YzAwNzNiMzIzOWZkZWRmNDk0NDYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbml0aWFsaXplR2l0SHViQnVnSXNzdWVzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNjkzNmVkMTc4YTU3OTViOTZhOTlhYmIyZDVhYzAzNzI5NzYzMDU1YjMwMzlhNjQ2ZThlNTNiYmIzZDk5ZjMyMyIsInNlbGVjdGVkIjoiNjkzNmVkMTc4YTU3OTViOTZhOTlhYmIyZDVhYzAzNzI5NzYzMDU1YjMwMzlhNjQ2ZThlNTNiYmIzZDk5ZjMyMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEdpdEh1YkJ1Z0F1dGhlbnRpY2F0aW9uXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiOGM2NTdjMmY0ZTRlZTUwMGZiNzM4Yzg5NDAwMmY1ZDg5NjM5YWM0YzkwOGU5M2M2MDMyODIyMGJhYTFlZTUxYyIsInNlbGVjdGVkIjoiOGM2NTdjMmY0ZTRlZTUwMGZiNzM4Yzg5NDAwMmY1ZDg5NjM5YWM0YzkwOGU5M2M2MDMyODIyMGJhYTFlZTUxYyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEdpdEh1YkJ1Z0F1dGhlbnRpY2F0aW9uXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUwM2I5MzljNGNjNzRmNjExM2NiYjJkOWEwOWZiOGNkMDE3NDAwMDc4OTBhMDFiZmM1NTMwNmU5NjQyYjI0MDAiLCJzZWxlY3RlZCI6ImUwM2I5MzljNGNjNzRmNjExM2NiYjJkOWEwOWZiOGNkMDE3NDAwMDc4OTBhMDFiZmM1NTMwNmU5NjQyYjI0MDAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRHaXRIdWJCdWdBdXRoZW50aWNhdGlvblwiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEdpdEh1YkJ1Z0F1dGhlbnRpY2F0aW9uXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRHaXRIdWJCdWdBdXRoZW50aWNhdGlvblwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEdpdEh1YkJ1Z0F1dGhlbnRpY2F0aW9uXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6IjU1MTQ1YmEwMGUyOWI4ZTA5MGFmYjU2M2U3NzFjMWFiZTQ1NjI0NzhjZGI5NzdjZDUxYTM2MmFhZjFmM2M2NWQiLCJzZWxlY3RlZCI6IjU1MTQ1YmEwMGUyOWI4ZTA5MGFmYjU2M2U3NzFjMWFiZTQ1NjI0NzhjZGI5NzdjZDUxYTM2MmFhZjFmM2M2NWQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRHaXRIdWJCdWdBdXRoZW50aWNhdGlvblwiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEdpdEh1YkJ1Z0F1dGhlbnRpY2F0aW9uXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjJiMjA0ODhhZTg1ZjkxN2Q5Mzc3YWViYjlmNDE2ZTAyMzJlN2E4YWFmYjIxODZhODFiMDA2YWJhMjY2ZTE5NDEiLCJzZWxlY3RlZCI6IjJiMjA0ODhhZTg1ZjkxN2Q5Mzc3YWViYjlmNDE2ZTAyMzJlN2E4YWFmYjIxODZhODFiMDA2YWJhMjY2ZTE5NDEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRHaXRIdWJCdWdBdXRoZW50aWNhdGlvblwiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEdpdEh1YkJ1Z0F1dGhlbnRpY2F0aW9uXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6ImE0YmRlNmYyZmZhZWM3MmUwNzM4OTU4NjRjNzJlYTdhMThkYmU0ZWJiZGY3MjU1YjI1YWViOTg5ODE4ZDE1MmUiLCJzZWxlY3RlZCI6ImE0YmRlNmYyZmZhZWM3MmUwNzM4OTU4NjRjNzJlYTdhMThkYmU0ZWJiZGY3MjU1YjI1YWViOTg5ODE4ZDE1MmUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRHaXRIdWJCdWdBdXRoZW50aWNhdGlvblwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEdpdEh1YkJ1Z0F1dGhlbnRpY2F0aW9uXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjVkYTVjMDIyODljMTE2MjRjN2RhMjAwY2ZmOTM3YjIyMWYwOWUxMzhmZTY3YjBmYjM1MTJmYTZiZTY4ZjhhNGQiLCJzZWxlY3RlZCI6IjVkYTVjMDIyODljMTE2MjRjN2RhMjAwY2ZmOTM3YjIyMWYwOWUxMzhmZTY3YjBmYjM1MTJmYTZiZTY4ZjhhNGQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRHaXRIdWJCdWdBdXRoZW50aWNhdGlvblwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEdpdEh1YkJ1Z0F1dGhlbnRpY2F0aW9uXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiI4Y2EyMDlhY2U4NGQxODBlZTJmN2VmM2UxMGEwYTI5ZDA1ZjVhZjkyYjIyYWI5NGRkZWZiYzIwOWE5MzI0NTRjIiwic2VsZWN0ZWQiOiI4Y2EyMDlhY2U4NGQxODBlZTJmN2VmM2UxMGEwYTI5ZDA1ZjVhZjkyYjIyYWI5NGRkZWZiYzIwOWE5MzI0NTRjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0R2l0SHViQnVnQXV0aGVudGljYXRpb25cIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0R2l0SHViQnVnQXV0aGVudGljYXRpb25cIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0R2l0SHViQnVnQXV0aGVudGljYXRpb25cIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEdpdEh1YkJ1Z0F1dGhlbnRpY2F0aW9uXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI1NDVlYTUzODQ2MTAwM2VmZGM4YzgxYzI0NDUzMWIwMDNmNmYyNmNmY2NmNmMwMDczYjMyMzlmZGVkZjQ5NDQ2Iiwic2VsZWN0ZWQiOiI1NDVlYTUzODQ2MTAwM2VmZGM4YzgxYzI0NDUzMWIwMDNmNmYyNmNmY2NmNmMwMDczYjMyMzlmZGVkZjQ5NDQ2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0R2l0SHViQnVnQXV0aGVudGljYXRpb25cIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI2OTM2ZWQxNzhhNTc5NWI5NmE5OWFiYjJkNWFjMDM3Mjk3NjMwNTViMzAzOWE2NDZlOGU1M2JiYjNkOTlmMzIzIiwic2VsZWN0ZWQiOiI2OTM2ZWQxNzhhNTc5NWI5NmE5OWFiYjJkNWFjMDM3Mjk3NjMwNTViMzAzOWE2NDZlOGU1M2JiYjNkOTlmMzIzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZmV0Y2hHaXRIdWJCdWdSZXNwb25zZVwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6ImY2MjJmNmM3ODc4YzA2NzZiNzY3NjM2ODRhYzJmYzUzMTU5OGNkMGVmNDYyMmQ0MTQ4ODJkZDdhNjA5YzNiOTAiLCJzZWxlY3RlZCI6ImY2MjJmNmM3ODc4YzA2NzZiNzY3NjM2ODRhYzJmYzUzMTU5OGNkMGVmNDYyMmQ0MTQ4ODJkZDdhNjA5YzNiOTAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJmZXRjaEdpdEh1YkJ1Z1Jlc3BvbnNlXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjMxMTQ1N2Q3ZTMyNzg5NmYzMWY0ODExMDI3NGE5NDBhOWQzOTIzZGRhMzAzMTAxMDViYTIzOWU2YmFkMDg4OTUiLCJzZWxlY3RlZCI6IjMxMTQ1N2Q3ZTMyNzg5NmYzMWY0ODExMDI3NGE5NDBhOWQzOTIzZGRhMzAzMTAxMDViYTIzOWU2YmFkMDg4OTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJmZXRjaEdpdEh1YkJ1Z1Jlc3BvbnNlXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZmV0Y2hHaXRIdWJCdWdSZXNwb25zZVwiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZmV0Y2hHaXRIdWJCdWdSZXNwb25zZVwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImZldGNoR2l0SHViQnVnUmVzcG9uc2VcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiYzMxNTA3MDJjNjAwOTYyMTVmZmM3YmI4YzMxYTZlMGY1ZGVlYTU3M2UxZTg5NDQ5NGQyNDMyNzUxNjRhZWRlYyIsInNlbGVjdGVkIjoiYzMxNTA3MDJjNjAwOTYyMTVmZmM3YmI4YzMxYTZlMGY1ZGVlYTU3M2UxZTg5NDQ5NGQyNDMyNzUxNjRhZWRlYyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImZldGNoR2l0SHViQnVnUmVzcG9uc2VcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJmZXRjaEdpdEh1YkJ1Z1Jlc3BvbnNlXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjRiZDIxNjBhYzY1MDMwZTlkYWI0ZmNjNDkwMTRmMjE3ODMyYjg3ODhjNDE0YWU3ZjYyNGFjZjUwMzEzNmIzMGYiLCJzZWxlY3RlZCI6IjRiZDIxNjBhYzY1MDMwZTlkYWI0ZmNjNDkwMTRmMjE3ODMyYjg3ODhjNDE0YWU3ZjYyNGFjZjUwMzEzNmIzMGYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJmZXRjaEdpdEh1YkJ1Z1Jlc3BvbnNlXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZmV0Y2hHaXRIdWJCdWdSZXNwb25zZVwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiJlZWU2YzYwZjU1YTMwMWJmMzFlYWZkYWQ5NzkyZGNhMmY5MmNhZTZhNTY3MTFhNGNkYzMzODdkOTMzYWI0M2U0Iiwic2VsZWN0ZWQiOiJlZWU2YzYwZjU1YTMwMWJmMzFlYWZkYWQ5NzkyZGNhMmY5MmNhZTZhNTY3MTFhNGNkYzMzODdkOTMzYWI0M2U0IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZmV0Y2hHaXRIdWJCdWdSZXNwb25zZVwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImZldGNoR2l0SHViQnVnUmVzcG9uc2VcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiY2MyZTIxZTdiYjNmYmY5MzNiNWY2YzNmYmUwNTM3MjYyYmFjN2I3NWQ1YTBlYjE3ZTZlMmE1ZTdkYTVlOTk3MiIsInNlbGVjdGVkIjoiY2MyZTIxZTdiYjNmYmY5MzNiNWY2YzNmYmUwNTM3MjYyYmFjN2I3NWQ1YTBlYjE3ZTZlMmE1ZTdkYTVlOTk3MiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImZldGNoR2l0SHViQnVnUmVzcG9uc2VcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJmZXRjaEdpdEh1YkJ1Z1Jlc3BvbnNlXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJjYzlhYmUzNDVmYTM1MGNiMTczMzBlZWUwNDZiYmYzMTU2MjQ0MmVhNjY2YjU3OWM0MTY5MjI3Njk4YWVjZjZiIiwic2VsZWN0ZWQiOiJjYzlhYmUzNDVmYTM1MGNiMTczMzBlZWUwNDZiYmYzMTU2MjQ0MmVhNjY2YjU3OWM0MTY5MjI3Njk4YWVjZjZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZmV0Y2hHaXRIdWJCdWdSZXNwb25zZVwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJmZXRjaEdpdEh1YkJ1Z1Jlc3BvbnNlXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiZGFmZGE5NDc4YTkxMjg5MzQ0MjljZTlhZGQ2OGZjODIwOTg2YzI0MTc1YmNjOTJiZmYzNTlmYjEzMGFjZjc2MyIsInNlbGVjdGVkIjoiZGFmZGE5NDc4YTkxMjg5MzQ0MjljZTlhZGQ2OGZjODIwOTg2YzI0MTc1YmNjOTJiZmYzNTlmYjEzMGFjZjc2MyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImZldGNoR2l0SHViQnVnUmVzcG9uc2VcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImZldGNoR2l0SHViQnVnUmVzcG9uc2VcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjU0NWVhNTM4NDYxMDAzZWZkYzhjODFjMjQ0NTMxYjAwM2Y2ZjI2Y2ZjY2Y2YzAwNzNiMzIzOWZkZWRmNDk0NDYiLCJzZWxlY3RlZCI6IjU0NWVhNTM4NDYxMDAzZWZkYzhjODFjMjQ0NTMxYjAwM2Y2ZjI2Y2ZjY2Y2YzAwNzNiMzIzOWZkZWRmNDk0NDYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJmZXRjaEdpdEh1YkJ1Z1Jlc3BvbnNlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNjkzNmVkMTc4YTU3OTViOTZhOTlhYmIyZDVhYzAzNzI5NzYzMDU1YjMwMzlhNjQ2ZThlNTNiYmIzZDk5ZjMyMyIsInNlbGVjdGVkIjoiNjkzNmVkMTc4YTU3OTViOTZhOTlhYmIyZDVhYzAzNzI5NzYzMDU1YjMwMzlhNjQ2ZThlNTNiYmIzZDk5ZjMyMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlZnJlc2hHaXRIdWJCdWdJc3N1ZXNcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiI5ZWVjN2I0ODZkYzk4ZWI0NmNiZTI5OTkzZTNkZjE3YjEzM2RlMzQzNGU0MDdjYzAxNTFkZTI2ZjVhN2EwMzkzIiwic2VsZWN0ZWQiOiI5ZWVjN2I0ODZkYzk4ZWI0NmNiZTI5OTkzZTNkZjE3YjEzM2RlMzQzNGU0MDdjYzAxNTFkZTI2ZjVhN2EwMzkzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVmcmVzaEdpdEh1YkJ1Z0lzc3Vlc1wiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiI0MTZlYmJlZGM3NWYyY2Y2MjlmZjE0OTJiZmY0NGQwNjQ2MzkxMmE2MzkxNjM1NTYwYWVlODIwMjgyYTU5MTczIiwic2VsZWN0ZWQiOiI0MTZlYmJlZGM3NWYyY2Y2MjlmZjE0OTJiZmY0NGQwNjQ2MzkxMmE2MzkxNjM1NTYwYWVlODIwMjgyYTU5MTczIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVmcmVzaEdpdEh1YkJ1Z0lzc3Vlc1wiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlZnJlc2hHaXRIdWJCdWdJc3N1ZXNcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlZnJlc2hHaXRIdWJCdWdJc3N1ZXNcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWZyZXNoR2l0SHViQnVnSXNzdWVzXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6ImNhMjEyYTc4ODc2NDkyYjdmMzdjNTgxZDJhZjc2OWViY2VkYjczNzk2MmZmYTQ5OWMzNmRlNGI2MjRjNzljMjciLCJzZWxlY3RlZCI6ImNhMjEyYTc4ODc2NDkyYjdmMzdjNTgxZDJhZjc2OWViY2VkYjczNzk2MmZmYTQ5OWMzNmRlNGI2MjRjNzljMjciLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWZyZXNoR2l0SHViQnVnSXNzdWVzXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVmcmVzaEdpdEh1YkJ1Z0lzc3Vlc1wiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiI1M2Q3ODlhMDcyOWYzNGI4MWJkMzZlMDhmNTdjYTMwZjg2YmM0NjIyNzQzMzVhOTIxMjUzZWZlM2IxMmZmZTI3Iiwic2VsZWN0ZWQiOiI1M2Q3ODlhMDcyOWYzNGI4MWJkMzZlMDhmNTdjYTMwZjg2YmM0NjIyNzQzMzVhOTIxMjUzZWZlM2IxMmZmZTI3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVmcmVzaEdpdEh1YkJ1Z0lzc3Vlc1wiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlZnJlc2hHaXRIdWJCdWdJc3N1ZXNcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiNTg2NGEzYTYyYmVhYjQyMmQxZDBkYmE5YzQ1MTkyMWY3YjA2NWIxMjFiODI1NzQxZDMyYjQ3NDg2NDdlOTdmMyIsInNlbGVjdGVkIjoiNTg2NGEzYTYyYmVhYjQyMmQxZDBkYmE5YzQ1MTkyMWY3YjA2NWIxMjFiODI1NzQxZDMyYjQ3NDg2NDdlOTdmMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlZnJlc2hHaXRIdWJCdWdJc3N1ZXNcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWZyZXNoR2l0SHViQnVnSXNzdWVzXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiI0NDIyZWE3OWMzNTA1ODRlMzhjZjBlMjIwYTQ1N2E0ZTEyYjA0NWIxODk5MGE4Y2Y4ZmNjOTFlMzMxMzM0NzI5Iiwic2VsZWN0ZWQiOiI0NDIyZWE3OWMzNTA1ODRlMzhjZjBlMjIwYTQ1N2E0ZTEyYjA0NWIxODk5MGE4Y2Y4ZmNjOTFlMzMxMzM0NzI5IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVmcmVzaEdpdEh1YkJ1Z0lzc3Vlc1wiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWZyZXNoR2l0SHViQnVnSXNzdWVzXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlZnJlc2hHaXRIdWJCdWdJc3N1ZXNcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlZnJlc2hHaXRIdWJCdWdJc3N1ZXNcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjI1MTFjMWMyYjYxNzcxMzI5YmNkOTAyMjUwYjgxMTQxNzAwNTc1NDg4MDFmNjZlMzYwY2QzMmE0ODgzMzAyYjUiLCJzZWxlY3RlZCI6IjI1MTFjMWMyYjYxNzcxMzI5YmNkOTAyMjUwYjgxMTQxNzAwNTc1NDg4MDFmNjZlMzYwY2QzMmE0ODgzMzAyYjUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWZyZXNoR2l0SHViQnVnSXNzdWVzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYzQ4YjIzNWM5Y2M1NjMwZmUzZTY3ZTUwMjAzMGNiMThjMjJmNzRhNGUzOTg3ZGQwM2MwNGYyMTU4Zjc1ZDM1MCIsInNlbGVjdGVkIjoiYzQ4YjIzNWM5Y2M1NjMwZmUzZTY3ZTUwMjAzMGNiMThjMjJmNzRhNGUzOTg3ZGQwM2MwNGYyMTU4Zjc1ZDM1MCIsImNvbmZpcm1lZCI6dHJ1ZX19 -->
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
