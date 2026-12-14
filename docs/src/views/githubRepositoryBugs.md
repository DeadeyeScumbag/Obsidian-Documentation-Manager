---
fileName: "[githubRepositoryBugs.ts](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/views/githubRepositoryBugs.ts)"
componentType: generic
Status: alpha
Platforms: Both
lastReviewed: 2026-12-14
reviewedBy: ""
Author:
  - deadman
whereUsed:
  - "[bugAggregation](src/views/bugAggregation.md)"
  - "[documentActions](src/views/documentActions.md)"
  - "[documentationPanel](src/views/documentationPanel.md)"
  - "[BugSummary](src/views/components/display/BugSummary.md)"
---
# parseGitHubRemoteRepo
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
const result = parseGitHubRemoteRepo(remotes);
// result: string
```
<!-- /id:example -->
<!-- odm:example-hash:68b3bca10a16146f122e0e5891de5696a3834ca95947231f612437570bcee5f8 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `remotes.indexOf`, `remotes.slice`, `/^remote\.(.+)\.url\s+(.+)$/.exec`, `line.trim`, `/^(?:https:\/\/github\.com\/|git@github\.com:|ssh:\/\/git@github\.com\/)([A-Za-z0-9-]+)\/([A-Za-z0-9_.-]+?)(?:\.git)?\/?$/i.exec`, `[".", ".."].includes`, `repo.toLowerCase`, `candidates.set`, `origins.set`, `(origins.size ? origins : candidates).values`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:6343cc6ed6fed0844bf32a259499f7fd155175d0b04ecca6843a5172e30f75e7 -->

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


# isRepoBug
---
<!-- id:functionDescription -->
Checks if the given value conforms to the `RepositoryBug` interface.
<!-- /id:functionDescription -->
<!-- odm:description-hash:fa7a32119d95db43f614a571695f5e814dfc084471bb0a484964e2faed87d3e6 -->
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
`true` if the value is a valid repository bug, otherwise `false`.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:e861814c49a45b590336d38b2605ce61cbb60f2823398360492b86d07cef002b -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
const result = isRepoBug(value);
// result: boolean
```
<!-- /id:example -->
<!-- odm:example-hash:7fa9cc7c1052fc6f7d6feacb41ba9a43dc79653b294f056c08d235fddb4c4941 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `getGitHubBugIssueUrl`, `Number.isSafeInteger`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:f0ce475185e3ebd731621240d55d8a68c8f0c4788f514e4768b12f3fbb62a2e1 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `../fileSync/markdown/githubBugIssues`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:75fdf5527d282e5c1a98370e72ae150d73ffc2f893305b0ba07eb7712a38db88 -->



---
<br>
<br>


# fetchOpenRepoBugs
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
const result = await fetchOpenRepoBugs(repository, label, authenticate);
// result: RepositoryBug[]
```
<!-- /id:example -->
<!-- odm:example-hash:b9104789753f5f07f7cd7d9cd19d4b7fe111d100c305d78fb3b4fc519ffe51dc -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `getGitHubBugAuthentication`, `String`, `fetchGitHubBugResponse`, `response.json`, `Array.isArray`, `isRepoBug`, `new URL(bug.issueUrl).pathname.toLowerCase`, `` `/${repository}/issues/${bug.issueNumber}`.toLowerCase ``, `issues.set`, `bug.issueUrl.toLowerCase`, `/<([^>]+)>;\s*rel="next"/.exec`, `response.headers.get`, `nextPage.pathname.toLowerCase`, `` `/repos/${repository}/issues`.toLowerCase ``, `Number`, `nextPage.searchParams.get`, `issues.values`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:188ceeafbff19fef2e064b4c92ac97d279f92b59fc9251d7c4915f1e5d0e6296 -->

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

<!-- component-type:generic -->

<!-- odm:generated-baseline:eyJbXCJwYXJzZUdpdEh1YlJlbW90ZVJlcG9cIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiIyMGI4NThjNGNmNGZmZDMzZTI1YmE5MDJjNDg3MGEyMGM5YTY2MGJhNDAwOTNjOTA2ZWU0ODY5YzFlNGExZmY3Iiwic2VsZWN0ZWQiOiIyMGI4NThjNGNmNGZmZDMzZTI1YmE5MDJjNDg3MGEyMGM5YTY2MGJhNDAwOTNjOTA2ZWU0ODY5YzFlNGExZmY3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicGFyc2VHaXRIdWJSZW1vdGVSZXBvXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjU3NTk3ZTdhYzMyMmQxNjY4YjBjNzJjZDYzN2UwMDk3ZmNmMTdiY2ZjYjA4YmIyMDQ4MDc3MDdjYzFmZDQ3OTYiLCJzZWxlY3RlZCI6IjU3NTk3ZTdhYzMyMmQxNjY4YjBjNzJjZDYzN2UwMDk3ZmNmMTdiY2ZjYjA4YmIyMDQ4MDc3MDdjYzFmZDQ3OTYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwYXJzZUdpdEh1YlJlbW90ZVJlcG9cIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwYXJzZUdpdEh1YlJlbW90ZVJlcG9cIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInBhcnNlR2l0SHViUmVtb3RlUmVwb1wiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInBhcnNlR2l0SHViUmVtb3RlUmVwb1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI1MDMyNjRkYzVjNWRiY2FjY2UxMTc3NGMxM2M1ZTU5ZmQzZTYyNjAwZTE4YjNiZjY0YTczY2E1YTRiMTBlNWExIiwic2VsZWN0ZWQiOiI1MDMyNjRkYzVjNWRiY2FjY2UxMTc3NGMxM2M1ZTU5ZmQzZTYyNjAwZTE4YjNiZjY0YTczY2E1YTRiMTBlNWExIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicGFyc2VHaXRIdWJSZW1vdGVSZXBvXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicGFyc2VHaXRIdWJSZW1vdGVSZXBvXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjU2ZjUzNjNkYzhiZTQyYWI5NDE4Y2FlMDcxNDQyZWI2N2MxMDQ5OTQxYzI0ZmMzM2MzNGFmYmIyMzVjOWFmMDMiLCJzZWxlY3RlZCI6IjU2ZjUzNjNkYzhiZTQyYWI5NDE4Y2FlMDcxNDQyZWI2N2MxMDQ5OTQxYzI0ZmMzM2MzNGFmYmIyMzVjOWFmMDMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwYXJzZUdpdEh1YlJlbW90ZVJlcG9cIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwYXJzZUdpdEh1YlJlbW90ZVJlcG9cIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNmIwMGY5MGU4N2YzZDMzODM0NzQ3NTdlNThmZDBkYWI4YTNiM2QwYmVkYzk2MWY3NTQzZTMyMGE5ZWM1MDgwNiIsInNlbGVjdGVkIjoiNmIwMGY5MGU4N2YzZDMzODM0NzQ3NTdlNThmZDBkYWI4YTNiM2QwYmVkYzk2MWY3NTQzZTMyMGE5ZWM1MDgwNiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInBhcnNlR2l0SHViUmVtb3RlUmVwb1wiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInBhcnNlR2l0SHViUmVtb3RlUmVwb1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiI2OGIzYmNhMTBhMTYxNDZmMTIyZTBlNTg5MWRlNTY5NmEzODM0Y2E5NTk0NzIzMWY2MTI0Mzc1NzBiY2VlNWY4Iiwic2VsZWN0ZWQiOiI2OGIzYmNhMTBhMTYxNDZmMTIyZTBlNTg5MWRlNTY5NmEzODM0Y2E5NTk0NzIzMWY2MTI0Mzc1NzBiY2VlNWY4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicGFyc2VHaXRIdWJSZW1vdGVSZXBvXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicGFyc2VHaXRIdWJSZW1vdGVSZXBvXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiI2MzQzY2M2ZWQ2ZmVkMDg0NGJmMzJhMjU5NDk5ZjdmZDE1NTE3NWQwYjA0ZWNjYTY4NDNhNTE3MmUzMGY3NWU3Iiwic2VsZWN0ZWQiOiI2MzQzY2M2ZWQ2ZmVkMDg0NGJmMzJhMjU5NDk5ZjdmZDE1NTE3NWQwYjA0ZWNjYTY4NDNhNTE3MmUzMGY3NWU3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicGFyc2VHaXRIdWJSZW1vdGVSZXBvXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInBhcnNlR2l0SHViUmVtb3RlUmVwb1wiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwYXJzZUdpdEh1YlJlbW90ZVJlcG9cIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInBhcnNlR2l0SHViUmVtb3RlUmVwb1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNGEzMTc3ZjMxOTZjYzhlYjg3NWRlM2ZmN2NkMTRkOWQ4Yjk2MjY0NDA3ODkxMzAyNmE0NzU1MTczZGVkMjQzZSIsInNlbGVjdGVkIjoiNGEzMTc3ZjMxOTZjYzhlYjg3NWRlM2ZmN2NkMTRkOWQ4Yjk2MjY0NDA3ODkxMzAyNmE0NzU1MTczZGVkMjQzZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInBhcnNlR2l0SHViUmVtb3RlUmVwb1wiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJzZWxlY3RlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc1JlcG9CdWdcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiJhODUyYThiOTY5OWUwYjQzMzdkMTYwZjI2MzlmZDNmNTIyZDU4MGI0ZWQ5MWQwNThkYjYxNTM1ODM3ZGViNTFkIiwic2VsZWN0ZWQiOiJhODUyYThiOTY5OWUwYjQzMzdkMTYwZjI2MzlmZDNmNTIyZDU4MGI0ZWQ5MWQwNThkYjYxNTM1ODM3ZGViNTFkIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNSZXBvQnVnXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImZhN2EzMjExOWQ5NWRiNDNmNjE0YTU3MTY5NWY1ZTgxNGRmYzA4NDQ3MWJiMGE0ODQ5NjRlMmZhZWQ4N2QzZTYiLCJzZWxlY3RlZCI6ImZhN2EzMjExOWQ5NWRiNDNmNjE0YTU3MTY5NWY1ZTgxNGRmYzA4NDQ3MWJiMGE0ODQ5NjRlMmZhZWQ4N2QzZTYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc1JlcG9CdWdcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc1JlcG9CdWdcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzUmVwb0J1Z1wiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzUmVwb0J1Z1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiIzNDNiYThjY2I3ZWU2NTQwN2ZmYzA3OWYwZjk4N2NmYTRiYTY2YmI5ZWZhMWM5ZmZkNzMwMWNiNmZmOTI2NWM2Iiwic2VsZWN0ZWQiOiIzNDNiYThjY2I3ZWU2NTQwN2ZmYzA3OWYwZjk4N2NmYTRiYTY2YmI5ZWZhMWM5ZmZkNzMwMWNiNmZmOTI2NWM2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNSZXBvQnVnXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNSZXBvQnVnXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjgxYWIxZWExNzNjMGZiM2ZhODYxYjViYTIxN2M3OTZjMjI3MzM0MzYwMGJkNGFhY2EyYjg4MjUzM2RiN2EzNjgiLCJzZWxlY3RlZCI6IjgxYWIxZWExNzNjMGZiM2ZhODYxYjViYTIxN2M3OTZjMjI3MzM0MzYwMGJkNGFhY2EyYjg4MjUzM2RiN2EzNjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc1JlcG9CdWdcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc1JlcG9CdWdcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTg2MTgxNGM0OWE0NWI1OTAzMzZkMzhiMjYwNWNlNjFjYmI2MGYyODIzMzk4MzYwNDkyYjg2ZDA3Y2VmMDAyYiIsInNlbGVjdGVkIjoiZTg2MTgxNGM0OWE0NWI1OTAzMzZkMzhiMjYwNWNlNjFjYmI2MGYyODIzMzk4MzYwNDkyYjg2ZDA3Y2VmMDAyYiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzUmVwb0J1Z1wiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzUmVwb0J1Z1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3ZmE5Y2M3YzEwNTJmYzZmN2Q2ZmVhY2I0MWJhOWE0M2RjNzk2NTNiMjk0ZjA1NmMwOGQyMzVmZGRiNGM0OTQxIiwic2VsZWN0ZWQiOiI3ZmE5Y2M3YzEwNTJmYzZmN2Q2ZmVhY2I0MWJhOWE0M2RjNzk2NTNiMjk0ZjA1NmMwOGQyMzVmZGRiNGM0OTQxIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNSZXBvQnVnXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNSZXBvQnVnXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJmMGNlNDc1MTg1ZTNlYmQ3MzE2MjEyNDBkNTVkOGE2OGM4ZjBjNDc4OGY1MTRlNDc2OGIxMmYzZmJiNjJhMmUxIiwic2VsZWN0ZWQiOiJmMGNlNDc1MTg1ZTNlYmQ3MzE2MjEyNDBkNTVkOGE2OGM4ZjBjNDc4OGY1MTRlNDc2OGIxMmYzZmJiNjJhMmUxIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNSZXBvQnVnXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzUmVwb0J1Z1wiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc1JlcG9CdWdcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzUmVwb0J1Z1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNzVmZGY1NTI3ZDI4MmU1YzFhOTgzNzBlNzJhZTE1MGQ3M2ZmYzJmODkzMzA1YjBiYTA3ZWI3NzEyYTM4ZGI4OCIsInNlbGVjdGVkIjoiNzVmZGY1NTI3ZDI4MmU1YzFhOTgzNzBlNzJhZTE1MGQ3M2ZmYzJmODkzMzA1YjBiYTA3ZWI3NzEyYTM4ZGI4OCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzUmVwb0J1Z1wiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJzZWxlY3RlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJmZXRjaE9wZW5SZXBvQnVnc1wiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6Ijg1NTAyNGI4ODlhZDZmNWI4Y2RmN2RhYzVmNzRjYTYwZjRlMmFmZmZiNjIyZDllZGQxZDYwY2NjODhlYmRhMzEiLCJzZWxlY3RlZCI6Ijg1NTAyNGI4ODlhZDZmNWI4Y2RmN2RhYzVmNzRjYTYwZjRlMmFmZmZiNjIyZDllZGQxZDYwY2NjODhlYmRhMzEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJmZXRjaE9wZW5SZXBvQnVnc1wiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJhMDE1MGIxYzg3ZGMxOGQ3ZjdmMWY2MGRjNzdlMTI4MDMyNDgxMDcyNDI5NDc1NjBmMmRiYzlmMTFjNjM5N2U1Iiwic2VsZWN0ZWQiOiJhMDE1MGIxYzg3ZGMxOGQ3ZjdmMWY2MGRjNzdlMTI4MDMyNDgxMDcyNDI5NDc1NjBmMmRiYzlmMTFjNjM5N2U1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZmV0Y2hPcGVuUmVwb0J1Z3NcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJmZXRjaE9wZW5SZXBvQnVnc1wiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZmV0Y2hPcGVuUmVwb0J1Z3NcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJmZXRjaE9wZW5SZXBvQnVnc1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiJlYzI5ZDI2N2Q3MWNlNTgwOTI3MDg3MmQxMTJjOGViMTk5NGQ1N2IyODMwNDU0NmIwMjRjZTc2Yjk4YmJiMWU5Iiwic2VsZWN0ZWQiOiJlYzI5ZDI2N2Q3MWNlNTgwOTI3MDg3MmQxMTJjOGViMTk5NGQ1N2IyODMwNDU0NmIwMjRjZTc2Yjk4YmJiMWU5IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZmV0Y2hPcGVuUmVwb0J1Z3NcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJmZXRjaE9wZW5SZXBvQnVnc1wiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiJlYTk0YjBhOGJhZDZjMWY1MGYxZDRiZDVjZTRlYTFkYzk3YWRmZTU3YjdmNjJmOTZkZjU2ODg3NDBmNzZiZmQ0Iiwic2VsZWN0ZWQiOiJlYTk0YjBhOGJhZDZjMWY1MGYxZDRiZDVjZTRlYTFkYzk3YWRmZTU3YjdmNjJmOTZkZjU2ODg3NDBmNzZiZmQ0IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZmV0Y2hPcGVuUmVwb0J1Z3NcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJmZXRjaE9wZW5SZXBvQnVnc1wiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiJiZGI3OGEwZmIwMDQwZjA1N2E2Y2EzYzUxNjc3YzU1YzY4Y2FjMTMzNWNiYzUwNTJjN2JjYTA1Zjk3YmVkNDlhIiwic2VsZWN0ZWQiOiJiZGI3OGEwZmIwMDQwZjA1N2E2Y2EzYzUxNjc3YzU1YzY4Y2FjMTMzNWNiYzUwNTJjN2JjYTA1Zjk3YmVkNDlhIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZmV0Y2hPcGVuUmVwb0J1Z3NcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJmZXRjaE9wZW5SZXBvQnVnc1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJiOTEwNDc4OTc1M2Y1ZjA3ZjdjZDdkOWNkMTlkNGI3ZmUxMTFkMTAwYzMwNWQ3OGZiM2I0ZmM1MTlmZmU1MWRjIiwic2VsZWN0ZWQiOiJiOTEwNDc4OTc1M2Y1ZjA3ZjdjZDdkOWNkMTlkNGI3ZmUxMTFkMTAwYzMwNWQ3OGZiM2I0ZmM1MTlmZmU1MWRjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZmV0Y2hPcGVuUmVwb0J1Z3NcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJmZXRjaE9wZW5SZXBvQnVnc1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMTg4Y2VlYWZiZmYxOWZlZjJlMDY0YjRjOTJhYzk3ZDI3OWY5MmI1OWZjOTI1MWQ3YzQ5MTVmMWU1ZDBlNjI5NiIsInNlbGVjdGVkIjoiMTg4Y2VlYWZiZmYxOWZlZjJlMDY0YjRjOTJhYzk3ZDI3OWY5MmI1OWZjOTI1MWQ3YzQ5MTVmMWU1ZDBlNjI5NiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImZldGNoT3BlblJlcG9CdWdzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImZldGNoT3BlblJlcG9CdWdzXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiZjlhYmFmN2M2MTRlZmZjZGEwY2MyNTU3NjhjNzBkMWE2MzVkM2UzZjE1NjZjNmExNjU5ZDdkMTNlYWViNGY3ZCIsInNlbGVjdGVkIjoiZjlhYmFmN2M2MTRlZmZjZGEwY2MyNTU3NjhjNzBkMWE2MzVkM2UzZjE1NjZjNmExNjU5ZDdkMTNlYWViNGY3ZCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImZldGNoT3BlblJlcG9CdWdzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJmZXRjaE9wZW5SZXBvQnVnc1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNzVmZGY1NTI3ZDI4MmU1YzFhOTgzNzBlNzJhZTE1MGQ3M2ZmYzJmODkzMzA1YjBiYTA3ZWI3NzEyYTM4ZGI4OCIsInNlbGVjdGVkIjoiNzVmZGY1NTI3ZDI4MmU1YzFhOTgzNzBlNzJhZTE1MGQ3M2ZmYzJmODkzMzA1YjBiYTA3ZWI3NzEyYTM4ZGI4OCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImZldGNoT3BlblJlcG9CdWdzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYzQ4YjIzNWM5Y2M1NjMwZmUzZTY3ZTUwMjAzMGNiMThjMjJmNzRhNGUzOTg3ZGQwM2MwNGYyMTU4Zjc1ZDM1MCIsInNlbGVjdGVkIjoiYzQ4YjIzNWM5Y2M1NjMwZmUzZTY3ZTUwMjAzMGNiMThjMjJmNzRhNGUzOTg3ZGQwM2MwNGYyMTU4Zjc1ZDM1MCIsImNvbmZpcm1lZCI6dHJ1ZX19 -->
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
