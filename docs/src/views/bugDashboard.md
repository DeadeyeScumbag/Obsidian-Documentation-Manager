---
fileName: "[bugDashboard.ts](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/views/bugDashboard.ts)"
componentType: generic
Status: alpha
Platforms: Both
lastReviewed: 2026-12-12
reviewedBy: ""
Author:
  - deadman
whereUsed:
  - "[documentationPanel](src/views/documentationPanel.md)"
  - "[BugSummary](src/views/components/display/BugSummary.md)"
---
# parseGitHubRemoteRepository
---
<!-- id:functionDescription -->
Parses the GitHub remote repository information from the given remotes string.
<!-- /id:functionDescription -->
<!-- odm:description-hash:57597e7ac322d1668b0c72cd637e0097fcf17bcfcb08bb204807707cc1fd4796 -->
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
<!-- id:propsTable.remotes -->
<tr>
<!-- id:propsTable.remotes.name -->
<td style="vertical-align: middle;"><code>remotes</code></td>
<!-- /id:propsTable.remotes.name -->
<!-- id:propsTable.remotes.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.remotes.type -->
<!-- id:propsTable.remotes.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.remotes.req -->
<!-- id:propsTable.remotes.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.remotes.default -->
<!-- id:propsTable.remotes.desciption -->
<td style="vertical-align: middle;">The string containing Git remote configurations.</td>
<!-- /id:propsTable.remotes.desciption -->
</tr>
<!-- /id:propsTable.remotes -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: string
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The GitHub repository in the format `owner/repository`.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:6b00f90e87f3d3383474757e58fd0dab8a3b3d0bedc961f7543e320a9ec50806 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
// remotes: string (required) - The string containing Git remote configurations.
const result = parseGitHubRemoteRepository(remotes);
// result: string
```
<!-- /id:example -->
<!-- odm:example-hash:6c2bc9168ba09a1c8bcaa9dbcb35d3fe13144fd2d3521ebe8afad07e831c060f -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `remotes
    .trim()
    .split(/\r?\n/)
    .flatMap`, `remotes
    .trim()
    .split`, `remotes
    .trim`, `candidates.filter`, `new Map(
      (origins.length ? origins : candidates).map(({ repository }) => [
        repository.toLowerCase(),
        repository,
      ]),
    ).values`, `(origins.length ? origins : candidates).map`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:19367302d60bd0a91e5c0eaaa7dba67a571860d2125008125b04c9aea8eb9982 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: none.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:4a3177f3196cc8eb875de3ff7cd14d9d8b962644078913026a4755173ded243e -->



---
<br>
<br>


# fetchOpenRepositoryBugs
---
<!-- id:functionDescription -->
Fetches the open issues labeled with the specified label from the given GitHub repository.
<!-- /id:functionDescription -->
<!-- odm:description-hash:a0150b1c87dc18d7f7f1f60dc77e12803248107242947560f2dbc9f11c6397e5 -->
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
<!-- id:propsTable.repository -->
<tr>
<!-- id:propsTable.repository.name -->
<td style="vertical-align: middle;"><code>repository</code></td>
<!-- /id:propsTable.repository.name -->
<!-- id:propsTable.repository.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.repository.type -->
<!-- id:propsTable.repository.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.repository.req -->
<!-- id:propsTable.repository.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.repository.default -->
<!-- id:propsTable.repository.desciption -->
<td style="vertical-align: middle;">The GitHub repository in the format `owner/repository`.</td>
<!-- /id:propsTable.repository.desciption -->
</tr>
<!-- /id:propsTable.repository -->
<!-- id:propsTable.label -->
<tr>
<!-- id:propsTable.label.name -->
<td style="vertical-align: middle;"><code>label</code></td>
<!-- /id:propsTable.label.name -->
<!-- id:propsTable.label.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.label.type -->
<!-- id:propsTable.label.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.label.req -->
<!-- id:propsTable.label.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.label.default -->
<!-- id:propsTable.label.desciption -->
<td style="vertical-align: middle;">The label to filter open issues by.</td>
<!-- /id:propsTable.label.desciption -->
</tr>
<!-- /id:propsTable.label -->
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
<td style="vertical-align: middle;">Whether to authenticate the request using GitHub credentials.</td>
<!-- /id:propsTable.authenticate.desciption -->
</tr>
<!-- /id:propsTable.authenticate -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;RepositoryBug[]&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
A promise that resolves to an array of repository bugs.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:bdb78a0fb0040f057a6ca3c51677c55c68cac1335cbc5052c7bca05f97bed49a -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
// repository: string (required) - The GitHub repository in the format `owner/repository`.
// label: string (required) - The label to filter open issues by.
// authenticate: boolean (required) - Whether to authenticate the request using GitHub credentials.
const result = await fetchOpenRepositoryBugs(repository, label, authenticate);
// result: RepositoryBug[]
```
<!-- /id:example -->
<!-- odm:example-hash:c37d48124da9705e81ad1858460e446e711e49f89f1d2d924d43a2964c242915 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `getGitHubBugAuthentication`, `String`, `fetchGitHubBugResponse`, `response.json`, `Array.isArray`, `isRepositoryBug`, `new URL(bug.issueUrl).pathname.toLowerCase`, `` `/${repository}/issues/${bug.issueNumber}`.toLowerCase ``, `issues.set`, `bug.issueUrl.toLowerCase`, `/<([^>]+)>;\s*rel="next"/.exec`, `response.headers.get`, `nextPage.pathname.toLowerCase`, `` `/repos/${repository}/issues`.toLowerCase ``, `Number`, `nextPage.searchParams.get`, `issues.values`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:654b9a1bcd84715f2e2509bae5914e933f7f146e589bfacd07091c7554a2d2c3 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review. Observed throw messages: `GitHub returned an invalid repository issue list.`, `GitHub returned an invalid repository issue.`, `GitHub returned invalid issue pagination.`.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:f9abaf7c614effcda0cc255768c70d1a635d3e3f1566c6a1659d7d13eaeb4f7d -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `../fileSync/markdown/githubBugIssues`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:75fdf5527d282e5c1a98370e72ae150d73ffc2f893305b0ba07eb7712a38db88 -->



---
<br>
<br>


# BugDashboardCache.refresh
---
<!-- id:functionDescription -->
Refreshes the bug dashboard report by collecting local and GitHub repository bugs.
<!-- /id:functionDescription -->
<!-- odm:description-hash:116f723612523a9fb93f3471b3453b2620c076a4aef7e40573ed464dab88dca1 -->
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
<td style="vertical-align: middle;">The root directory of the repository.</td>
<!-- /id:propsTable.root.desciption -->
</tr>
<!-- /id:propsTable.root -->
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
<td style="vertical-align: middle;">The source directories to analyze for local bugs.</td>
<!-- /id:propsTable.sourceRoots.desciption -->
</tr>
<!-- /id:propsTable.sourceRoots -->
<!-- id:propsTable.documentationRoot -->
<tr>
<!-- id:propsTable.documentationRoot.name -->
<td style="vertical-align: middle;"><code>documentationRoot</code></td>
<!-- /id:propsTable.documentationRoot.name -->
<!-- id:propsTable.documentationRoot.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.documentationRoot.type -->
<!-- id:propsTable.documentationRoot.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.documentationRoot.req -->
<!-- id:propsTable.documentationRoot.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.documentationRoot.default -->
<!-- id:propsTable.documentationRoot.desciption -->
<td style="vertical-align: middle;">The root directory of the documentation.</td>
<!-- /id:propsTable.documentationRoot.desciption -->
</tr>
<!-- /id:propsTable.documentationRoot -->
<!-- id:propsTable.label -->
<tr>
<!-- id:propsTable.label.name -->
<td style="vertical-align: middle;"><code>label</code></td>
<!-- /id:propsTable.label.name -->
<!-- id:propsTable.label.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.label.type -->
<!-- id:propsTable.label.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.label.req -->
<!-- id:propsTable.label.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.label.default -->
<!-- id:propsTable.label.desciption -->
<td style="vertical-align: middle;">The GitHub label to filter issues by.</td>
<!-- /id:propsTable.label.desciption -->
</tr>
<!-- /id:propsTable.label -->
<!-- id:propsTable.force -->
<tr>
<!-- id:propsTable.force.name -->
<td style="vertical-align: middle;"><code>force</code></td>
<!-- /id:propsTable.force.name -->
<!-- id:propsTable.force.type -->
<td style="vertical-align: middle; text-align: center;"><code>boolean</code></td>
<!-- /id:propsTable.force.type -->
<!-- id:propsTable.force.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.force.req -->
<!-- id:propsTable.force.default -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.force.default -->
<!-- id:propsTable.force.desciption -->
<td style="vertical-align: middle;">Whether to force refresh the report, ignoring cached data.</td>
<!-- /id:propsTable.force.desciption -->
</tr>
<!-- /id:propsTable.force -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;BugDashboardReport&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The bug dashboard report containing local and repository bugs.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:7be1e581f684f7906e26d2036781ca76e7376a1a41dc63d62df257cadbf11d08 -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
// root: string (required) - The root directory of the repository.
// sourceRoots: string[] (required) - The source directories to analyze for local bugs.
// documentationRoot: string (required) - The root directory of the documentation.
// label: string (required) - The GitHub label to filter issues by.
// force: boolean (optional; default: false) - Whether to force refresh the report, ignoring cached data.
// Replace `instance` with an existing class instance.
const result = await instance.refresh(root, sourceRoots, documentationRoot, label, force);
// result: BugDashboardReport
```
<!-- /id:example -->
<!-- odm:example-hash:9b5b115482b224e78b59ef5503d5cee068c895a77ea9f1235d0ac196932f478a -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `label.trim`, `this.local.set`, `this.readLocalBugs`, `console.error`, `getErrorMessage`, `runGit`, `parseGitHubRemoteRepository`, `report.repository.toLowerCase`, `this.repositories.get`, `this.storage?.get`, `Number.isFinite`, `Array.isArray`, `saved.issues.every`, `this.repositories.set`, `this.failures.get`, `Date.now`, `this.failures.delete`, `fetchOpenRepositoryBugs`, `recordOpenGitHubBugIssues`, `cached.issues.map`, `this.storage?.update`, `this.failures.has`, `this.failures.set`, `mergeBugs`, `this.local.get`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:bcce6bd19324ff87bca25906a0a67c3a322cc18041627ca8677c2a086f360c79 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review. Observed throw messages: `The GitHub bug label cannot be empty.`, `The cached GitHub repository bugs are invalid.`.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:02f12e4c15ffdb90cee0fb7ad1b41a0b42f5da5cd85211dd75c0eaf476128013 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `../errorMessage`, `../fileSync/markdown/githubBugIssues`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:cdcf8d68d6702196cd30b72a4f66ee1c150bcb30cd75a2689bde87b2a2419395 -->



---
<br>
<br>

<!-- component-type:generic -->

<!-- odm:generated-baseline:eyJbXCJwYXJzZUdpdEh1YlJlbW90ZVJlcG9zaXRvcnlcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiI4NTFlMTYxMmUxNTQyNmZiMDgyZTA1ZDkwMWViMWZmNjg4NzhlNTBjMDZlZjljM2ZjZTI5YWY1ZGViNTg0ZTkzIiwic2VsZWN0ZWQiOiI4NTFlMTYxMmUxNTQyNmZiMDgyZTA1ZDkwMWViMWZmNjg4NzhlNTBjMDZlZjljM2ZjZTI5YWY1ZGViNTg0ZTkzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicGFyc2VHaXRIdWJSZW1vdGVSZXBvc2l0b3J5XCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjU3NTk3ZTdhYzMyMmQxNjY4YjBjNzJjZDYzN2UwMDk3ZmNmMTdiY2ZjYjA4YmIyMDQ4MDc3MDdjYzFmZDQ3OTYiLCJzZWxlY3RlZCI6IjU3NTk3ZTdhYzMyMmQxNjY4YjBjNzJjZDYzN2UwMDk3ZmNmMTdiY2ZjYjA4YmIyMDQ4MDc3MDdjYzFmZDQ3OTYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwYXJzZUdpdEh1YlJlbW90ZVJlcG9zaXRvcnlcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwYXJzZUdpdEh1YlJlbW90ZVJlcG9zaXRvcnlcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInBhcnNlR2l0SHViUmVtb3RlUmVwb3NpdG9yeVwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInBhcnNlR2l0SHViUmVtb3RlUmVwb3NpdG9yeVwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI1MDMyNjRkYzVjNWRiY2FjY2UxMTc3NGMxM2M1ZTU5ZmQzZTYyNjAwZTE4YjNiZjY0YTczY2E1YTRiMTBlNWExIiwic2VsZWN0ZWQiOiI1MDMyNjRkYzVjNWRiY2FjY2UxMTc3NGMxM2M1ZTU5ZmQzZTYyNjAwZTE4YjNiZjY0YTczY2E1YTRiMTBlNWExIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicGFyc2VHaXRIdWJSZW1vdGVSZXBvc2l0b3J5XCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicGFyc2VHaXRIdWJSZW1vdGVSZXBvc2l0b3J5XCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjU2ZjUzNjNkYzhiZTQyYWI5NDE4Y2FlMDcxNDQyZWI2N2MxMDQ5OTQxYzI0ZmMzM2MzNGFmYmIyMzVjOWFmMDMiLCJzZWxlY3RlZCI6IjU2ZjUzNjNkYzhiZTQyYWI5NDE4Y2FlMDcxNDQyZWI2N2MxMDQ5OTQxYzI0ZmMzM2MzNGFmYmIyMzVjOWFmMDMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwYXJzZUdpdEh1YlJlbW90ZVJlcG9zaXRvcnlcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwYXJzZUdpdEh1YlJlbW90ZVJlcG9zaXRvcnlcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNmIwMGY5MGU4N2YzZDMzODM0NzQ3NTdlNThmZDBkYWI4YTNiM2QwYmVkYzk2MWY3NTQzZTMyMGE5ZWM1MDgwNiIsInNlbGVjdGVkIjoiNmIwMGY5MGU4N2YzZDMzODM0NzQ3NTdlNThmZDBkYWI4YTNiM2QwYmVkYzk2MWY3NTQzZTMyMGE5ZWM1MDgwNiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInBhcnNlR2l0SHViUmVtb3RlUmVwb3NpdG9yeVwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInBhcnNlR2l0SHViUmVtb3RlUmVwb3NpdG9yeVwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiI2YzJiYzkxNjhiYTA5YTFjOGJjYWE5ZGJjYjM1ZDNmZTEzMTQ0ZmQyZDM1MjFlYmU4YWZhZDA3ZTgzMWMwNjBmIiwic2VsZWN0ZWQiOiI2YzJiYzkxNjhiYTA5YTFjOGJjYWE5ZGJjYjM1ZDNmZTEzMTQ0ZmQyZDM1MjFlYmU4YWZhZDA3ZTgzMWMwNjBmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicGFyc2VHaXRIdWJSZW1vdGVSZXBvc2l0b3J5XCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicGFyc2VHaXRIdWJSZW1vdGVSZXBvc2l0b3J5XCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIxOTM2NzMwMmQ2MGJkMGE5MWU1YzBlYWFhN2RiYTY3YTU3MTg2MGQyMTI1MDA4MTI1YjA0YzlhZWE4ZWI5OTgyIiwic2VsZWN0ZWQiOiIxOTM2NzMwMmQ2MGJkMGE5MWU1YzBlYWFhN2RiYTY3YTU3MTg2MGQyMTI1MDA4MTI1YjA0YzlhZWE4ZWI5OTgyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicGFyc2VHaXRIdWJSZW1vdGVSZXBvc2l0b3J5XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInBhcnNlR2l0SHViUmVtb3RlUmVwb3NpdG9yeVwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwYXJzZUdpdEh1YlJlbW90ZVJlcG9zaXRvcnlcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInBhcnNlR2l0SHViUmVtb3RlUmVwb3NpdG9yeVwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNGEzMTc3ZjMxOTZjYzhlYjg3NWRlM2ZmN2NkMTRkOWQ4Yjk2MjY0NDA3ODkxMzAyNmE0NzU1MTczZGVkMjQzZSIsInNlbGVjdGVkIjoiNGEzMTc3ZjMxOTZjYzhlYjg3NWRlM2ZmN2NkMTRkOWQ4Yjk2MjY0NDA3ODkxMzAyNmE0NzU1MTczZGVkMjQzZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInBhcnNlR2l0SHViUmVtb3RlUmVwb3NpdG9yeVwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJzZWxlY3RlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJmZXRjaE9wZW5SZXBvc2l0b3J5QnVnc1wiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjBhOTdiMjJlOTFjMjMyMjM2ZTE0Y2YwZjJlNjcyNWQ0YWVjOTUxYTFkYmFjOWMzYWQ3MDg0MWU4MzhhMTdkYWUiLCJzZWxlY3RlZCI6IjBhOTdiMjJlOTFjMjMyMjM2ZTE0Y2YwZjJlNjcyNWQ0YWVjOTUxYTFkYmFjOWMzYWQ3MDg0MWU4MzhhMTdkYWUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJmZXRjaE9wZW5SZXBvc2l0b3J5QnVnc1wiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJhMDE1MGIxYzg3ZGMxOGQ3ZjdmMWY2MGRjNzdlMTI4MDMyNDgxMDcyNDI5NDc1NjBmMmRiYzlmMTFjNjM5N2U1Iiwic2VsZWN0ZWQiOiJhMDE1MGIxYzg3ZGMxOGQ3ZjdmMWY2MGRjNzdlMTI4MDMyNDgxMDcyNDI5NDc1NjBmMmRiYzlmMTFjNjM5N2U1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZmV0Y2hPcGVuUmVwb3NpdG9yeUJ1Z3NcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJmZXRjaE9wZW5SZXBvc2l0b3J5QnVnc1wiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZmV0Y2hPcGVuUmVwb3NpdG9yeUJ1Z3NcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJmZXRjaE9wZW5SZXBvc2l0b3J5QnVnc1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiJlYzI5ZDI2N2Q3MWNlNTgwOTI3MDg3MmQxMTJjOGViMTk5NGQ1N2IyODMwNDU0NmIwMjRjZTc2Yjk4YmJiMWU5Iiwic2VsZWN0ZWQiOiJlYzI5ZDI2N2Q3MWNlNTgwOTI3MDg3MmQxMTJjOGViMTk5NGQ1N2IyODMwNDU0NmIwMjRjZTc2Yjk4YmJiMWU5IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZmV0Y2hPcGVuUmVwb3NpdG9yeUJ1Z3NcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJmZXRjaE9wZW5SZXBvc2l0b3J5QnVnc1wiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiJlYTk0YjBhOGJhZDZjMWY1MGYxZDRiZDVjZTRlYTFkYzk3YWRmZTU3YjdmNjJmOTZkZjU2ODg3NDBmNzZiZmQ0Iiwic2VsZWN0ZWQiOiJlYTk0YjBhOGJhZDZjMWY1MGYxZDRiZDVjZTRlYTFkYzk3YWRmZTU3YjdmNjJmOTZkZjU2ODg3NDBmNzZiZmQ0IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZmV0Y2hPcGVuUmVwb3NpdG9yeUJ1Z3NcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJmZXRjaE9wZW5SZXBvc2l0b3J5QnVnc1wiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiJiZGI3OGEwZmIwMDQwZjA1N2E2Y2EzYzUxNjc3YzU1YzY4Y2FjMTMzNWNiYzUwNTJjN2JjYTA1Zjk3YmVkNDlhIiwic2VsZWN0ZWQiOiJiZGI3OGEwZmIwMDQwZjA1N2E2Y2EzYzUxNjc3YzU1YzY4Y2FjMTMzNWNiYzUwNTJjN2JjYTA1Zjk3YmVkNDlhIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZmV0Y2hPcGVuUmVwb3NpdG9yeUJ1Z3NcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJmZXRjaE9wZW5SZXBvc2l0b3J5QnVnc1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJjMzdkNDgxMjRkYTk3MDVlODFhZDE4NTg0NjBlNDQ2ZTcxMWU0OWY4OWYxZDJkOTI0ZDQzYTI5NjRjMjQyOTE1Iiwic2VsZWN0ZWQiOiJjMzdkNDgxMjRkYTk3MDVlODFhZDE4NTg0NjBlNDQ2ZTcxMWU0OWY4OWYxZDJkOTI0ZDQzYTI5NjRjMjQyOTE1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZmV0Y2hPcGVuUmVwb3NpdG9yeUJ1Z3NcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJmZXRjaE9wZW5SZXBvc2l0b3J5QnVnc1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiNjU0YjlhMWJjZDg0NzE1ZjJlMjUwOWJhZTU5MTRlOTMzZjdmMTQ2ZTU4OWJmYWNkMDcwOTFjNzU1NGEyZDJjMyIsInNlbGVjdGVkIjoiNjU0YjlhMWJjZDg0NzE1ZjJlMjUwOWJhZTU5MTRlOTMzZjdmMTQ2ZTU4OWJmYWNkMDcwOTFjNzU1NGEyZDJjMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImZldGNoT3BlblJlcG9zaXRvcnlCdWdzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImZldGNoT3BlblJlcG9zaXRvcnlCdWdzXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiZjlhYmFmN2M2MTRlZmZjZGEwY2MyNTU3NjhjNzBkMWE2MzVkM2UzZjE1NjZjNmExNjU5ZDdkMTNlYWViNGY3ZCIsInNlbGVjdGVkIjoiZjlhYmFmN2M2MTRlZmZjZGEwY2MyNTU3NjhjNzBkMWE2MzVkM2UzZjE1NjZjNmExNjU5ZDdkMTNlYWViNGY3ZCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImZldGNoT3BlblJlcG9zaXRvcnlCdWdzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJmZXRjaE9wZW5SZXBvc2l0b3J5QnVnc1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNzVmZGY1NTI3ZDI4MmU1YzFhOTgzNzBlNzJhZTE1MGQ3M2ZmYzJmODkzMzA1YjBiYTA3ZWI3NzEyYTM4ZGI4OCIsInNlbGVjdGVkIjoiNzVmZGY1NTI3ZDI4MmU1YzFhOTgzNzBlNzJhZTE1MGQ3M2ZmYzJmODkzMzA1YjBiYTA3ZWI3NzEyYTM4ZGI4OCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImZldGNoT3BlblJlcG9zaXRvcnlCdWdzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsInNlbGVjdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkJ1Z0Rhc2hib2FyZENhY2hlLnJlZnJlc2hcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiIxODkxMjhjMjBiN2ZlM2ZkODc1N2JhY2EzNDc0MmM0OWI4YjA1YWI5ZWM4OTAwNmQ0OTFjYTBiMDE2YzQ3OTdmIiwic2VsZWN0ZWQiOiIxODkxMjhjMjBiN2ZlM2ZkODc1N2JhY2EzNDc0MmM0OWI4YjA1YWI5ZWM4OTAwNmQ0OTFjYTBiMDE2YzQ3OTdmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiQnVnRGFzaGJvYXJkQ2FjaGUucmVmcmVzaFwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiIxMTZmNzIzNjEyNTIzYTlmYjkzZjM0NzFiMzQ1M2IyNjIwYzA3NmE0YWVmN2U0MDU3M2VkNDY0ZGFiODhkY2ExIiwic2VsZWN0ZWQiOiIxMTZmNzIzNjEyNTIzYTlmYjkzZjM0NzFiMzQ1M2IyNjIwYzA3NmE0YWVmN2U0MDU3M2VkNDY0ZGFiODhkY2ExIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiQnVnRGFzaGJvYXJkQ2FjaGUucmVmcmVzaFwiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkJ1Z0Rhc2hib2FyZENhY2hlLnJlZnJlc2hcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkJ1Z0Rhc2hib2FyZENhY2hlLnJlZnJlc2hcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJCdWdEYXNoYm9hcmRDYWNoZS5yZWZyZXNoXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6IjNkODc0ZTQ4MGI2YWZmNjllODc2ZjU1ZmQyMzhhNzRiYmYyY2U3ZWJlYWVjNzdkMDI0MWJmOWM4MGZjOTY0NGYiLCJzZWxlY3RlZCI6IjNkODc0ZTQ4MGI2YWZmNjllODc2ZjU1ZmQyMzhhNzRiYmYyY2U3ZWJlYWVjNzdkMDI0MWJmOWM4MGZjOTY0NGYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJCdWdEYXNoYm9hcmRDYWNoZS5yZWZyZXNoXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiQnVnRGFzaGJvYXJkQ2FjaGUucmVmcmVzaFwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiJhYTY3MGEyYzgwOGVhNWM2ZmNhMTYyMmUwMWJiOTgyZjYxZTJiZDM4MzQxMzZlMzhlNGMwZmJjMWNlYzg3MTM5Iiwic2VsZWN0ZWQiOiJhYTY3MGEyYzgwOGVhNWM2ZmNhMTYyMmUwMWJiOTgyZjYxZTJiZDM4MzQxMzZlMzhlNGMwZmJjMWNlYzg3MTM5IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiQnVnRGFzaGJvYXJkQ2FjaGUucmVmcmVzaFwiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkJ1Z0Rhc2hib2FyZENhY2hlLnJlZnJlc2hcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiN2JlMWU1ODFmNjg0Zjc5MDZlMjZkMjAzNjc4MWNhNzZlNzM3NmExYTQxZGM2M2Q2MmRmMjU3Y2FkYmYxMWQwOCIsInNlbGVjdGVkIjoiN2JlMWU1ODFmNjg0Zjc5MDZlMjZkMjAzNjc4MWNhNzZlNzM3NmExYTQxZGM2M2Q2MmRmMjU3Y2FkYmYxMWQwOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkJ1Z0Rhc2hib2FyZENhY2hlLnJlZnJlc2hcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJCdWdEYXNoYm9hcmRDYWNoZS5yZWZyZXNoXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjliNWIxMTU0ODJiMjI0ZTc4YjU5ZWY1NTAzZDVjZWUwNjhjODk1YTc3ZWE5ZjEyMzVkMGFjMTk2OTMyZjQ3OGEiLCJzZWxlY3RlZCI6IjliNWIxMTU0ODJiMjI0ZTc4YjU5ZWY1NTAzZDVjZWUwNjhjODk1YTc3ZWE5ZjEyMzVkMGFjMTk2OTMyZjQ3OGEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJCdWdEYXNoYm9hcmRDYWNoZS5yZWZyZXNoXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiQnVnRGFzaGJvYXJkQ2FjaGUucmVmcmVzaFwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiYmNjZTZiZDE5MzI0ZmY4N2JjYTI1OTA2YTBhNjdjM2EzMjJjYzE4MDQxNjI3Y2E4Njc3YzJhMDg2ZjM2MGM3OSIsInNlbGVjdGVkIjoiYmNjZTZiZDE5MzI0ZmY4N2JjYTI1OTA2YTBhNjdjM2EzMjJjYzE4MDQxNjI3Y2E4Njc3YzJhMDg2ZjM2MGM3OSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkJ1Z0Rhc2hib2FyZENhY2hlLnJlZnJlc2hcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiQnVnRGFzaGJvYXJkQ2FjaGUucmVmcmVzaFwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAyZjEyZTRjMTVmZmRiOTBjZWUwZmI3YWQxYjQxYTBiNDJmNWRhNWNkODUyMTFkZDc1YzBlYWY0NzYxMjgwMTMiLCJzZWxlY3RlZCI6IjAyZjEyZTRjMTVmZmRiOTBjZWUwZmI3YWQxYjQxYTBiNDJmNWRhNWNkODUyMTFkZDc1YzBlYWY0NzYxMjgwMTMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJCdWdEYXNoYm9hcmRDYWNoZS5yZWZyZXNoXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJCdWdEYXNoYm9hcmRDYWNoZS5yZWZyZXNoXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJjZGNmOGQ2OGQ2NzAyMTk2Y2QzMGI3MmE0ZjY2ZWUxYzE1MGJjYjMwY2Q3NWEyNjg5YmRlODdiMmEyNDE5Mzk1Iiwic2VsZWN0ZWQiOiJjZGNmOGQ2OGQ2NzAyMTk2Y2QzMGI3MmE0ZjY2ZWUxYzE1MGJjYjMwY2Q3NWEyNjg5YmRlODdiMmEyNDE5Mzk1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiQnVnRGFzaGJvYXJkQ2FjaGUucmVmcmVzaFwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjY2NzVmMDlkNDgwYjA4ZGQ3MmZmOTJjZWU3ZTBkMmZmYjMxOGEzODcyZjc2OWY0NTU5ZjUwOTU3MzJmMjQwYjkiLCJzZWxlY3RlZCI6IjY2NzVmMDlkNDgwYjA4ZGQ3MmZmOTJjZWU3ZTBkMmZmYjMxOGEzODcyZjc2OWY0NTU5ZjUwOTU3MzJmMjQwYjkiLCJjb25maXJtZWQiOnRydWV9fQ -->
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
