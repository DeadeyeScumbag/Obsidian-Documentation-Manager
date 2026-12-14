---
fileName: "[githubRepositoryBugs.ts](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/views/githubRepositoryBugs.ts)"
componentType: generic
Status: alpha
Platforms: Both
lastReviewed: 2026-12-13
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

<!-- odm:excluded-functions:W1sicGFyc2VHaXRIdWJSZW1vdGVSZXBvc2l0b3J5IiwiIyBwYXJzZUdpdEh1YlJlbW90ZVJlcG9zaXRvcnlcbi0tLVxuPCEtLSBpZDpmdW5jdGlvbkRlc2NyaXB0aW9uIC0tPlxuUGFyc2VzIHRoZSBHaXRIdWIgcmVtb3RlIHJlcG9zaXRvcnkgaW5mb3JtYXRpb24gZnJvbSB0aGUgZ2l2ZW4gcmVtb3RlcyBzdHJpbmcuXG48IS0tIC9pZDpmdW5jdGlvbkRlc2NyaXB0aW9uIC0tPlxuPCEtLSBvZG06ZGVzY3JpcHRpb24taGFzaDo1NzU5N2U3YWMzMjJkMTY2OGIwYzcyY2Q2MzdlMDA5N2ZjZjE3YmNmY2IwOGJiMjA0ODA3NzA3Y2MxZmQ0Nzk2IC0tPlxuIyMgQXJndW1lbnRzXG4tLS1cbjwhLS0gaWQ6ZXh0ZW5kcyAtLT5cblxuPCEtLSAvaWQ6ZXh0ZW5kcyAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZSAtLT5cbjx0YWJsZT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFkZXIgLS0-XG48dHI-XG48IS0tIGlkOnByb3BzVGFibGUuaGVhZGVyLm5hbWUgLS0-XG48dGggc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPk5hbWU8L3RoPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIubmFtZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFkZXIudHlwZSAtLT5cbjx0aCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj5UeXBlPC90aD5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhZGVyLnR5cGUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuaGVhZGVyLnJlcXVpcmVkIC0tPlxuPHRoIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPlJlcXVpcmVkPC90aD5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhZGVyLnJlcXVpcmVkIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWRlci5kZWZhdWx0IC0tPlxuPHRoIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPkRlZmF1bHQ8L3RoPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIuZGVmYXVsdCAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFkZXIuZGVzY3JpcHRpb24gLS0-XG48dGggc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPkRlc2NyaXB0aW9uPC90aD5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhZGVyLmRlc2NyaXB0aW9uIC0tPlxuPC90cj5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhZGVyIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLnJlbW90ZXMgLS0-XG48dHI-XG48IS0tIGlkOnByb3BzVGFibGUucmVtb3Rlcy5uYW1lIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTtcIj48Y29kZT5yZW1vdGVzPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLnJlbW90ZXMubmFtZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5yZW1vdGVzLnR5cGUgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-c3RyaW5nPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLnJlbW90ZXMudHlwZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5yZW1vdGVzLnJlcSAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj48Y29kZT50cnVlPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLnJlbW90ZXMucmVxIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLnJlbW90ZXMuZGVmYXVsdCAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj48Y29kZT4tPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLnJlbW90ZXMuZGVmYXVsdCAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5yZW1vdGVzLmRlc2NpcHRpb24gLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPlRoZSBzdHJpbmcgY29udGFpbmluZyBHaXQgcmVtb3RlIGNvbmZpZ3VyYXRpb25zLjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLnJlbW90ZXMuZGVzY2lwdGlvbiAtLT5cbjwvdHI-XG48IS0tIC9pZDpwcm9wc1RhYmxlLnJlbW90ZXMgLS0-XG48L3RhYmxlPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZSAtLT5cblxuPCEtLSBpZDpyZXR1cm5zIC0tPlxuIyMjIFJldHVybnM6IHN0cmluZ1xuPCEtLSAvaWQ6cmV0dXJucyAtLT5cbjwhLS0gaWQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlscyAtLT5cblRoZSBHaXRIdWIgcmVwb3NpdG9yeSBpbiB0aGUgZm9ybWF0IGBvd25lci9yZXBvc2l0b3J5YC5cbjwhLS0gL2lkOmZ1bmN0aW9uLXJldHVybkRldGFpbHMgLS0-XG48IS0tIG9kbTpmdW5jdGlvbi1kZXRhaWwtaGFzaDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzOjZiMDBmOTBlODdmM2QzMzgzNDc0NzU3ZTU4ZmQwZGFiOGEzYjNkMGJlZGM5NjFmNzU0M2UzMjBhOWVjNTA4MDYgLS0-XG5cbjwhLS0gaWQ6ZXhhbXBsZSAtLT5cbiMjIyBVc2FnZSBleGFtcGxlXG5cbmBgYHRzXG4vLyBSZXBsYWNlIGFyZ3VtZW50IHBsYWNlaG9sZGVycyB3aXRoIHZhbHVlcyBmcm9tIHlvdXIgYXBwbGljYXRpb24uXG5jb25zdCByZXN1bHQgPSBwYXJzZUdpdEh1YlJlbW90ZVJlcG9zaXRvcnkocmVtb3Rlcyk7XG4vLyByZXN1bHQ6IHN0cmluZ1xuYGBgXG48IS0tIC9pZDpleGFtcGxlIC0tPlxuPCEtLSBvZG06ZXhhbXBsZS1oYXNoOjFiZTM3NTk4ZjM5YmVjY2NmZmUyYzZkOWY5MDA1MmU4YmQyZGFkNThiOGZkNjFlNzc4MGFhNGY4ODBkYTRmNjQgLS0-XG5cbiMjIyBTaWRlIGVmZmVjdHNcblxuPCEtLSBpZDpmdW5jdGlvbi1zaWRlRWZmZWN0cyAtLT5cbk5lZWRzIHJldmlldy4gT2JzZXJ2ZWQgY2FsbHM6IGByZW1vdGVzLmluZGV4T2ZgLCBgcmVtb3Rlcy5zbGljZWAsIGAvXnJlbW90ZVxcLiguKylcXC51cmxcXHMrKC4rKSQvLmV4ZWNgLCBgbGluZS50cmltYCwgYC9eKD86aHR0cHM6XFwvXFwvZ2l0aHViXFwuY29tXFwvfGdpdEBnaXRodWJcXC5jb206fHNzaDpcXC9cXC9naXRAZ2l0aHViXFwuY29tXFwvKShbQS1aYS16MC05LV0rKVxcLyhbQS1aYS16MC05Xy4tXSs_KSg_OlxcLmdpdCk_XFwvPyQvaS5leGVjYCwgYFtcIi5cIiwgXCIuLlwiXS5pbmNsdWRlc2AsIGByZXBvc2l0b3J5LnRvTG93ZXJDYXNlYCwgYGNhbmRpZGF0ZXMuc2V0YCwgYG9yaWdpbnMuc2V0YCwgYChvcmlnaW5zLnNpemUgPyBvcmlnaW5zIDogY2FuZGlkYXRlcykudmFsdWVzYC5cbjwhLS0gL2lkOmZ1bmN0aW9uLXNpZGVFZmZlY3RzIC0tPlxuPCEtLSBvZG06ZnVuY3Rpb24tZGV0YWlsLWhhc2g6ZnVuY3Rpb24tc2lkZUVmZmVjdHM6MjY2ZmQxYjgyNDAzOTY5M2NmOTQ2OTJkM2Y2NDQ4ZTIyZTg5N2Q4MmYyNGRjYjlkN2M0ZTAzOWM3MjNlZDYzMiAtLT5cblxuIyMjIEZhaWx1cmUgYmVoYXZpb3JcblxuPCEtLSBpZDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3IgLS0-XG5OZWVkcyByZXZpZXcuXG48IS0tIC9pZDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3IgLS0-XG48IS0tIG9kbTpmdW5jdGlvbi1kZXRhaWwtaGFzaDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3I6YzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiAtLT5cblxuIyMjIEVudmlyb25tZW50XG5cbjwhLS0gaWQ6ZnVuY3Rpb24tZW52aXJvbm1lbnQgLS0-XG5OZWVkcyByZXZpZXcuIE9ic2VydmVkIGltcG9ydHM6IG5vbmUuXG48IS0tIC9pZDpmdW5jdGlvbi1lbnZpcm9ubWVudCAtLT5cbjwhLS0gb2RtOmZ1bmN0aW9uLWRldGFpbC1oYXNoOmZ1bmN0aW9uLWVudmlyb25tZW50OjRhMzE3N2YzMTk2Y2M4ZWI4NzVkZTNmZjdjZDE0ZDlkOGI5NjI2NDQwNzg5MTMwMjZhNDc1NTE3M2RlZDI0M2UgLS0-XG5cbiMjIyBCdWdzXG5cblxuLS0tXG48YnI-XG48YnI-XG5cblxuIl0sWyJpc1JlcG9zaXRvcnlCdWciLCIjIGlzUmVwb3NpdG9yeUJ1Z1xuLS0tXG48IS0tIGlkOmZ1bmN0aW9uRGVzY3JpcHRpb24gLS0-XG5cbjwhLS0gL2lkOmZ1bmN0aW9uRGVzY3JpcHRpb24gLS0-XG48IS0tIG9kbTpkZXNjcmlwdGlvbi1oYXNoOmUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUgLS0-XG4jIyBBcmd1bWVudHNcbi0tLVxuPCEtLSBpZDpleHRlbmRzIC0tPlxuXG48IS0tIC9pZDpleHRlbmRzIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlIC0tPlxuPHRhYmxlPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWRlciAtLT5cbjx0cj5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFkZXIubmFtZSAtLT5cbjx0aCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-TmFtZTwvdGg-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmhlYWRlci5uYW1lIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWRlci50eXBlIC0tPlxuPHRoIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPlR5cGU8L3RoPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIudHlwZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFkZXIucmVxdWlyZWQgLS0-XG48dGggc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-UmVxdWlyZWQ8L3RoPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIucmVxdWlyZWQgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuaGVhZGVyLmRlZmF1bHQgLS0-XG48dGggc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-RGVmYXVsdDwvdGg-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmhlYWRlci5kZWZhdWx0IC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWRlci5kZXNjcmlwdGlvbiAtLT5cbjx0aCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-RGVzY3JpcHRpb248L3RoPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIuZGVzY3JpcHRpb24gLS0-XG48L3RyPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIgLS0-XG48IS0tIGlkOnByb3BzVGFibGUudmFsdWUgLS0-XG48dHI-XG48IS0tIGlkOnByb3BzVGFibGUudmFsdWUubmFtZSAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-PGNvZGU-dmFsdWU8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUudmFsdWUubmFtZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS52YWx1ZS50eXBlIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPnVua25vd248L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUudmFsdWUudHlwZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS52YWx1ZS5yZXEgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-dHJ1ZTwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS52YWx1ZS5yZXEgLS0-XG48IS0tIGlkOnByb3BzVGFibGUudmFsdWUuZGVmYXVsdCAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj48Y29kZT4tPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLnZhbHVlLmRlZmF1bHQgLS0-XG48IS0tIGlkOnByb3BzVGFibGUudmFsdWUuZGVzY2lwdGlvbiAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUudmFsdWUuZGVzY2lwdGlvbiAtLT5cbjwvdHI-XG48IS0tIC9pZDpwcm9wc1RhYmxlLnZhbHVlIC0tPlxuPC90YWJsZT5cbjwhLS0gL2lkOnByb3BzVGFibGUgLS0-XG5cbjwhLS0gaWQ6cmV0dXJucyAtLT5cbiMjIyBSZXR1cm5zOiBib29sZWFuXG48IS0tIC9pZDpyZXR1cm5zIC0tPlxuPCEtLSBpZDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzIC0tPlxuTmVlZHMgcmV2aWV3LlxuPCEtLSAvaWQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlscyAtLT5cbjwhLS0gb2RtOmZ1bmN0aW9uLWRldGFpbC1oYXNoOmZ1bmN0aW9uLXJldHVybkRldGFpbHM6YzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiAtLT5cblxuPCEtLSBpZDpleGFtcGxlIC0tPlxuIyMjIFVzYWdlIGV4YW1wbGVcblxuYGBgdHNcbi8vIFJlcGxhY2UgYXJndW1lbnQgcGxhY2Vob2xkZXJzIHdpdGggdmFsdWVzIGZyb20geW91ciBhcHBsaWNhdGlvbi5cbmNvbnN0IHJlc3VsdCA9IGlzUmVwb3NpdG9yeUJ1Zyh2YWx1ZSk7XG4vLyByZXN1bHQ6IGJvb2xlYW5cbmBgYFxuPCEtLSAvaWQ6ZXhhbXBsZSAtLT5cbjwhLS0gb2RtOmV4YW1wbGUtaGFzaDpjMDAyYmRkOWNhYzkwYzU4NDhiZjc0MTA0MzI3YzE5MjQ0ZjQ1YWJkNDc1ODdmZjcxMmQ5N2EyYzc4ZmQxYmRkIC0tPlxuXG4jIyMgU2lkZSBlZmZlY3RzXG5cbjwhLS0gaWQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHMgLS0-XG5OZWVkcyByZXZpZXcuIE9ic2VydmVkIGNhbGxzOiBgZ2V0R2l0SHViQnVnSXNzdWVVcmxgLCBgTnVtYmVyLmlzU2FmZUludGVnZXJgLlxuPCEtLSAvaWQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHMgLS0-XG48IS0tIG9kbTpmdW5jdGlvbi1kZXRhaWwtaGFzaDpmdW5jdGlvbi1zaWRlRWZmZWN0czpmMGNlNDc1MTg1ZTNlYmQ3MzE2MjEyNDBkNTVkOGE2OGM4ZjBjNDc4OGY1MTRlNDc2OGIxMmYzZmJiNjJhMmUxIC0tPlxuXG4jIyMgRmFpbHVyZSBiZWhhdmlvclxuXG48IS0tIGlkOmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvciAtLT5cbk5lZWRzIHJldmlldy5cbjwhLS0gL2lkOmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvciAtLT5cbjwhLS0gb2RtOmZ1bmN0aW9uLWRldGFpbC1oYXNoOmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvcjpjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIC0tPlxuXG4jIyMgRW52aXJvbm1lbnRcblxuPCEtLSBpZDpmdW5jdGlvbi1lbnZpcm9ubWVudCAtLT5cbk5lZWRzIHJldmlldy5cbjwhLS0gL2lkOmZ1bmN0aW9uLWVudmlyb25tZW50IC0tPlxuPCEtLSBvZG06ZnVuY3Rpb24tZGV0YWlsLWhhc2g6ZnVuY3Rpb24tZW52aXJvbm1lbnQ6YzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiAtLT5cblxuIyMjIEJ1Z3NcblxuXG4tLS1cbjxicj5cbjxicj5cblxuXG4iXSxbImZldGNoT3BlblJlcG9zaXRvcnlCdWdzIiwiIyBmZXRjaE9wZW5SZXBvc2l0b3J5QnVnc1xuLS0tXG48IS0tIGlkOmZ1bmN0aW9uRGVzY3JpcHRpb24gLS0-XG5GZXRjaGVzIHRoZSBvcGVuIGlzc3VlcyBsYWJlbGVkIHdpdGggdGhlIHNwZWNpZmllZCBsYWJlbCBmcm9tIHRoZSBnaXZlbiBHaXRIdWIgcmVwb3NpdG9yeS5cbjwhLS0gL2lkOmZ1bmN0aW9uRGVzY3JpcHRpb24gLS0-XG48IS0tIG9kbTpkZXNjcmlwdGlvbi1oYXNoOmEwMTUwYjFjODdkYzE4ZDdmN2YxZjYwZGM3N2UxMjgwMzI0ODEwNzI0Mjk0NzU2MGYyZGJjOWYxMWM2Mzk3ZTUgLS0-XG4jIyBBcmd1bWVudHNcbi0tLVxuPCEtLSBpZDpleHRlbmRzIC0tPlxuXG48IS0tIC9pZDpleHRlbmRzIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlIC0tPlxuPHRhYmxlPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWRlciAtLT5cbjx0cj5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFkZXIubmFtZSAtLT5cbjx0aCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-TmFtZTwvdGg-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmhlYWRlci5uYW1lIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWRlci50eXBlIC0tPlxuPHRoIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPlR5cGU8L3RoPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIudHlwZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFkZXIucmVxdWlyZWQgLS0-XG48dGggc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-UmVxdWlyZWQ8L3RoPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIucmVxdWlyZWQgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuaGVhZGVyLmRlZmF1bHQgLS0-XG48dGggc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-RGVmYXVsdDwvdGg-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmhlYWRlci5kZWZhdWx0IC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWRlci5kZXNjcmlwdGlvbiAtLT5cbjx0aCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-RGVzY3JpcHRpb248L3RoPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIuZGVzY3JpcHRpb24gLS0-XG48L3RyPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIgLS0-XG48IS0tIGlkOnByb3BzVGFibGUucmVwb3NpdG9yeSAtLT5cbjx0cj5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5yZXBvc2l0b3J5Lm5hbWUgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPjxjb2RlPnJlcG9zaXRvcnk8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUucmVwb3NpdG9yeS5uYW1lIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLnJlcG9zaXRvcnkudHlwZSAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj48Y29kZT5zdHJpbmc8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUucmVwb3NpdG9yeS50eXBlIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLnJlcG9zaXRvcnkucmVxIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPnRydWU8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUucmVwb3NpdG9yeS5yZXEgLS0-XG48IS0tIGlkOnByb3BzVGFibGUucmVwb3NpdG9yeS5kZWZhdWx0IC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPi08L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUucmVwb3NpdG9yeS5kZWZhdWx0IC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLnJlcG9zaXRvcnkuZGVzY2lwdGlvbiAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-VGhlIEdpdEh1YiByZXBvc2l0b3J5IGluIHRoZSBmb3JtYXQgYG93bmVyL3JlcG9zaXRvcnlgLjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLnJlcG9zaXRvcnkuZGVzY2lwdGlvbiAtLT5cbjwvdHI-XG48IS0tIC9pZDpwcm9wc1RhYmxlLnJlcG9zaXRvcnkgLS0-XG48IS0tIGlkOnByb3BzVGFibGUubGFiZWwgLS0-XG48dHI-XG48IS0tIGlkOnByb3BzVGFibGUubGFiZWwubmFtZSAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-PGNvZGU-bGFiZWw8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUubGFiZWwubmFtZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5sYWJlbC50eXBlIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPnN0cmluZzwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5sYWJlbC50eXBlIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmxhYmVsLnJlcSAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj48Y29kZT50cnVlPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmxhYmVsLnJlcSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5sYWJlbC5kZWZhdWx0IC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPi08L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUubGFiZWwuZGVmYXVsdCAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5sYWJlbC5kZXNjaXB0aW9uIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTtcIj5UaGUgbGFiZWwgdG8gZmlsdGVyIG9wZW4gaXNzdWVzIGJ5LjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmxhYmVsLmRlc2NpcHRpb24gLS0-XG48L3RyPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5sYWJlbCAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5hdXRoZW50aWNhdGUgLS0-XG48dHI-XG48IS0tIGlkOnByb3BzVGFibGUuYXV0aGVudGljYXRlLm5hbWUgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPjxjb2RlPmF1dGhlbnRpY2F0ZTwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5hdXRoZW50aWNhdGUubmFtZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5hdXRoZW50aWNhdGUudHlwZSAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj48Y29kZT5ib29sZWFuPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmF1dGhlbnRpY2F0ZS50eXBlIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmF1dGhlbnRpY2F0ZS5yZXEgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-dHJ1ZTwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5hdXRoZW50aWNhdGUucmVxIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmF1dGhlbnRpY2F0ZS5kZWZhdWx0IC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPi08L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUuYXV0aGVudGljYXRlLmRlZmF1bHQgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuYXV0aGVudGljYXRlLmRlc2NpcHRpb24gLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPldoZXRoZXIgdG8gYXV0aGVudGljYXRlIHRoZSByZXF1ZXN0IHVzaW5nIEdpdEh1YiBjcmVkZW50aWFscy48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5hdXRoZW50aWNhdGUuZGVzY2lwdGlvbiAtLT5cbjwvdHI-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmF1dGhlbnRpY2F0ZSAtLT5cbjwvdGFibGU-XG48IS0tIC9pZDpwcm9wc1RhYmxlIC0tPlxuXG48IS0tIGlkOnJldHVybnMgLS0-XG4jIyMgUmV0dXJuczogUHJvbWlzZSZsdDtSZXBvc2l0b3J5QnVnW10mZ3Q7XG48IS0tIC9pZDpyZXR1cm5zIC0tPlxuPCEtLSBpZDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzIC0tPlxuQSBwcm9taXNlIHRoYXQgcmVzb2x2ZXMgdG8gYW4gYXJyYXkgb2YgcmVwb3NpdG9yeSBidWdzLlxuPCEtLSAvaWQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlscyAtLT5cbjwhLS0gb2RtOmZ1bmN0aW9uLWRldGFpbC1oYXNoOmZ1bmN0aW9uLXJldHVybkRldGFpbHM6YmRiNzhhMGZiMDA0MGYwNTdhNmNhM2M1MTY3N2M1NWM2OGNhYzEzMzVjYmM1MDUyYzdiY2EwNWY5N2JlZDQ5YSAtLT5cblxuPCEtLSBpZDpleGFtcGxlIC0tPlxuIyMjIFVzYWdlIGV4YW1wbGVcblxuYGBgdHNcbi8vIFJ1biBpbnNpZGUgYW4gYXN5bmMgZnVuY3Rpb24uXG4vLyBSZXBsYWNlIGFyZ3VtZW50IHBsYWNlaG9sZGVycyB3aXRoIHZhbHVlcyBmcm9tIHlvdXIgYXBwbGljYXRpb24uXG5jb25zdCByZXN1bHQgPSBhd2FpdCBmZXRjaE9wZW5SZXBvc2l0b3J5QnVncyhyZXBvc2l0b3J5LCBsYWJlbCwgYXV0aGVudGljYXRlKTtcbi8vIHJlc3VsdDogUmVwb3NpdG9yeUJ1Z1tdXG5gYGBcbjwhLS0gL2lkOmV4YW1wbGUgLS0-XG48IS0tIG9kbTpleGFtcGxlLWhhc2g6Y2M5YTdiYjE1YWZmYTM1NmU0NTYzZGE1ZTQ0ZTE0NWRhNDRhMTYwMGMyMmZiOTk1MjNhMTFmYTVlNzA2NDAyZCAtLT5cblxuIyMjIFNpZGUgZWZmZWN0c1xuXG48IS0tIGlkOmZ1bmN0aW9uLXNpZGVFZmZlY3RzIC0tPlxuTmVlZHMgcmV2aWV3LiBPYnNlcnZlZCBjYWxsczogYGdldEdpdEh1YkJ1Z0F1dGhlbnRpY2F0aW9uYCwgYFN0cmluZ2AsIGBmZXRjaEdpdEh1YkJ1Z1Jlc3BvbnNlYCwgYHJlc3BvbnNlLmpzb25gLCBgQXJyYXkuaXNBcnJheWAsIGBpc1JlcG9zaXRvcnlCdWdgLCBgbmV3IFVSTChidWcuaXNzdWVVcmwpLnBhdGhuYW1lLnRvTG93ZXJDYXNlYCwgYGAgYC8ke3JlcG9zaXRvcnl9L2lzc3Vlcy8ke2J1Zy5pc3N1ZU51bWJlcn1gLnRvTG93ZXJDYXNlIGBgLCBgaXNzdWVzLnNldGAsIGBidWcuaXNzdWVVcmwudG9Mb3dlckNhc2VgLCBgLzwoW14-XSspPjtcXHMqcmVsPVwibmV4dFwiLy5leGVjYCwgYHJlc3BvbnNlLmhlYWRlcnMuZ2V0YCwgYG5leHRQYWdlLnBhdGhuYW1lLnRvTG93ZXJDYXNlYCwgYGAgYC9yZXBvcy8ke3JlcG9zaXRvcnl9L2lzc3Vlc2AudG9Mb3dlckNhc2UgYGAsIGBOdW1iZXJgLCBgbmV4dFBhZ2Uuc2VhcmNoUGFyYW1zLmdldGAsIGBpc3N1ZXMudmFsdWVzYC5cbjwhLS0gL2lkOmZ1bmN0aW9uLXNpZGVFZmZlY3RzIC0tPlxuPCEtLSBvZG06ZnVuY3Rpb24tZGV0YWlsLWhhc2g6ZnVuY3Rpb24tc2lkZUVmZmVjdHM6NjU0YjlhMWJjZDg0NzE1ZjJlMjUwOWJhZTU5MTRlOTMzZjdmMTQ2ZTU4OWJmYWNkMDcwOTFjNzU1NGEyZDJjMyAtLT5cblxuIyMjIEZhaWx1cmUgYmVoYXZpb3JcblxuPCEtLSBpZDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3IgLS0-XG5OZWVkcyByZXZpZXcuIE9ic2VydmVkIHRocm93IG1lc3NhZ2VzOiBgR2l0SHViIHJldHVybmVkIGFuIGludmFsaWQgcmVwb3NpdG9yeSBpc3N1ZSBsaXN0LmAsIGBHaXRIdWIgcmV0dXJuZWQgYW4gaW52YWxpZCByZXBvc2l0b3J5IGlzc3VlLmAsIGBHaXRIdWIgcmV0dXJuZWQgaW52YWxpZCBpc3N1ZSBwYWdpbmF0aW9uLmAuXG48IS0tIC9pZDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3IgLS0-XG48IS0tIG9kbTpmdW5jdGlvbi1kZXRhaWwtaGFzaDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3I6ZjlhYmFmN2M2MTRlZmZjZGEwY2MyNTU3NjhjNzBkMWE2MzVkM2UzZjE1NjZjNmExNjU5ZDdkMTNlYWViNGY3ZCAtLT5cblxuIyMjIEVudmlyb25tZW50XG5cbjwhLS0gaWQ6ZnVuY3Rpb24tZW52aXJvbm1lbnQgLS0-XG5OZWVkcyByZXZpZXcuIE9ic2VydmVkIGltcG9ydHM6IGAuLi9maWxlU3luYy9tYXJrZG93bi9naXRodWJCdWdJc3N1ZXNgLlxuPCEtLSAvaWQ6ZnVuY3Rpb24tZW52aXJvbm1lbnQgLS0-XG48IS0tIG9kbTpmdW5jdGlvbi1kZXRhaWwtaGFzaDpmdW5jdGlvbi1lbnZpcm9ubWVudDo3NWZkZjU1MjdkMjgyZTVjMWE5ODM3MGU3MmFlMTUwZDczZmZjMmY4OTMzMDViMGJhMDdlYjc3MTJhMzhkYjg4IC0tPlxuXG4jIyMgQnVnc1xuXG5cbi0tLVxuPGJyPlxuPGJyPlxuXG4iXV0 -->
<!-- component-type:generic -->

<!-- odm:generated-baseline:eyJbXCJwYXJzZUdpdEh1YlJlbW90ZVJlcG9zaXRvcnlcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiI4NTFlMTYxMmUxNTQyNmZiMDgyZTA1ZDkwMWViMWZmNjg4NzhlNTBjMDZlZjljM2ZjZTI5YWY1ZGViNTg0ZTkzIiwic2VsZWN0ZWQiOiI4NTFlMTYxMmUxNTQyNmZiMDgyZTA1ZDkwMWViMWZmNjg4NzhlNTBjMDZlZjljM2ZjZTI5YWY1ZGViNTg0ZTkzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicGFyc2VHaXRIdWJSZW1vdGVSZXBvc2l0b3J5XCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjU3NTk3ZTdhYzMyMmQxNjY4YjBjNzJjZDYzN2UwMDk3ZmNmMTdiY2ZjYjA4YmIyMDQ4MDc3MDdjYzFmZDQ3OTYiLCJzZWxlY3RlZCI6IjU3NTk3ZTdhYzMyMmQxNjY4YjBjNzJjZDYzN2UwMDk3ZmNmMTdiY2ZjYjA4YmIyMDQ4MDc3MDdjYzFmZDQ3OTYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwYXJzZUdpdEh1YlJlbW90ZVJlcG9zaXRvcnlcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwYXJzZUdpdEh1YlJlbW90ZVJlcG9zaXRvcnlcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInBhcnNlR2l0SHViUmVtb3RlUmVwb3NpdG9yeVwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInBhcnNlR2l0SHViUmVtb3RlUmVwb3NpdG9yeVwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI1MDMyNjRkYzVjNWRiY2FjY2UxMTc3NGMxM2M1ZTU5ZmQzZTYyNjAwZTE4YjNiZjY0YTczY2E1YTRiMTBlNWExIiwic2VsZWN0ZWQiOiI1MDMyNjRkYzVjNWRiY2FjY2UxMTc3NGMxM2M1ZTU5ZmQzZTYyNjAwZTE4YjNiZjY0YTczY2E1YTRiMTBlNWExIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicGFyc2VHaXRIdWJSZW1vdGVSZXBvc2l0b3J5XCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicGFyc2VHaXRIdWJSZW1vdGVSZXBvc2l0b3J5XCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjU2ZjUzNjNkYzhiZTQyYWI5NDE4Y2FlMDcxNDQyZWI2N2MxMDQ5OTQxYzI0ZmMzM2MzNGFmYmIyMzVjOWFmMDMiLCJzZWxlY3RlZCI6IjU2ZjUzNjNkYzhiZTQyYWI5NDE4Y2FlMDcxNDQyZWI2N2MxMDQ5OTQxYzI0ZmMzM2MzNGFmYmIyMzVjOWFmMDMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwYXJzZUdpdEh1YlJlbW90ZVJlcG9zaXRvcnlcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwYXJzZUdpdEh1YlJlbW90ZVJlcG9zaXRvcnlcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNmIwMGY5MGU4N2YzZDMzODM0NzQ3NTdlNThmZDBkYWI4YTNiM2QwYmVkYzk2MWY3NTQzZTMyMGE5ZWM1MDgwNiIsInNlbGVjdGVkIjoiNmIwMGY5MGU4N2YzZDMzODM0NzQ3NTdlNThmZDBkYWI4YTNiM2QwYmVkYzk2MWY3NTQzZTMyMGE5ZWM1MDgwNiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInBhcnNlR2l0SHViUmVtb3RlUmVwb3NpdG9yeVwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInBhcnNlR2l0SHViUmVtb3RlUmVwb3NpdG9yeVwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIxYmUzNzU5OGYzOWJlY2NjZmZlMmM2ZDlmOTAwNTJlOGJkMmRhZDU4YjhmZDYxZTc3ODBhYTRmODgwZGE0ZjY0Iiwic2VsZWN0ZWQiOiIxYmUzNzU5OGYzOWJlY2NjZmZlMmM2ZDlmOTAwNTJlOGJkMmRhZDU4YjhmZDYxZTc3ODBhYTRmODgwZGE0ZjY0IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicGFyc2VHaXRIdWJSZW1vdGVSZXBvc2l0b3J5XCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicGFyc2VHaXRIdWJSZW1vdGVSZXBvc2l0b3J5XCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIyNjZmZDFiODI0MDM5NjkzY2Y5NDY5MmQzZjY0NDhlMjJlODk3ZDgyZjI0ZGNiOWQ3YzRlMDM5YzcyM2VkNjMyIiwic2VsZWN0ZWQiOiIyNjZmZDFiODI0MDM5NjkzY2Y5NDY5MmQzZjY0NDhlMjJlODk3ZDgyZjI0ZGNiOWQ3YzRlMDM5YzcyM2VkNjMyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicGFyc2VHaXRIdWJSZW1vdGVSZXBvc2l0b3J5XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInBhcnNlR2l0SHViUmVtb3RlUmVwb3NpdG9yeVwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwYXJzZUdpdEh1YlJlbW90ZVJlcG9zaXRvcnlcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInBhcnNlR2l0SHViUmVtb3RlUmVwb3NpdG9yeVwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNGEzMTc3ZjMxOTZjYzhlYjg3NWRlM2ZmN2NkMTRkOWQ4Yjk2MjY0NDA3ODkxMzAyNmE0NzU1MTczZGVkMjQzZSIsInNlbGVjdGVkIjoiNGEzMTc3ZjMxOTZjYzhlYjg3NWRlM2ZmN2NkMTRkOWQ4Yjk2MjY0NDA3ODkxMzAyNmE0NzU1MTczZGVkMjQzZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInBhcnNlR2l0SHViUmVtb3RlUmVwb3NpdG9yeVwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJzZWxlY3RlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc1JlcG9zaXRvcnlCdWdcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiJkYjAwNzYxODZiMTA2MmZhYmM1ZDU3ZmY5M2UyNjU0MTc5OTk0Nzg0NmU2MDg4NGMyNTQ5NjY0Y2QyOWE1YTlhIiwic2VsZWN0ZWQiOiJkYjAwNzYxODZiMTA2MmZhYmM1ZDU3ZmY5M2UyNjU0MTc5OTk0Nzg0NmU2MDg4NGMyNTQ5NjY0Y2QyOWE1YTlhIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNSZXBvc2l0b3J5QnVnXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc1JlcG9zaXRvcnlCdWdcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc1JlcG9zaXRvcnlCdWdcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzUmVwb3NpdG9yeUJ1Z1wiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzUmVwb3NpdG9yeUJ1Z1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiJhNzBmZWRhYTc3M2YxZGMxMDlkMDczZTRiZjAzMGE5ZTkzY2Q3NzZlMjA5ZWMxMzFiMGE1MDI0N2FkZDMxZjkwIiwic2VsZWN0ZWQiOiJhNzBmZWRhYTc3M2YxZGMxMDlkMDczZTRiZjAzMGE5ZTkzY2Q3NzZlMjA5ZWMxMzFiMGE1MDI0N2FkZDMxZjkwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNSZXBvc2l0b3J5QnVnXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNSZXBvc2l0b3J5QnVnXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjgxYWIxZWExNzNjMGZiM2ZhODYxYjViYTIxN2M3OTZjMjI3MzM0MzYwMGJkNGFhY2EyYjg4MjUzM2RiN2EzNjgiLCJzZWxlY3RlZCI6IjgxYWIxZWExNzNjMGZiM2ZhODYxYjViYTIxN2M3OTZjMjI3MzM0MzYwMGJkNGFhY2EyYjg4MjUzM2RiN2EzNjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc1JlcG9zaXRvcnlCdWdcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc1JlcG9zaXRvcnlCdWdcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzUmVwb3NpdG9yeUJ1Z1wiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzUmVwb3NpdG9yeUJ1Z1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJjMDAyYmRkOWNhYzkwYzU4NDhiZjc0MTA0MzI3YzE5MjQ0ZjQ1YWJkNDc1ODdmZjcxMmQ5N2EyYzc4ZmQxYmRkIiwic2VsZWN0ZWQiOiJjMDAyYmRkOWNhYzkwYzU4NDhiZjc0MTA0MzI3YzE5MjQ0ZjQ1YWJkNDc1ODdmZjcxMmQ5N2EyYzc4ZmQxYmRkIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNSZXBvc2l0b3J5QnVnXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNSZXBvc2l0b3J5QnVnXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJmMGNlNDc1MTg1ZTNlYmQ3MzE2MjEyNDBkNTVkOGE2OGM4ZjBjNDc4OGY1MTRlNDc2OGIxMmYzZmJiNjJhMmUxIiwic2VsZWN0ZWQiOiJmMGNlNDc1MTg1ZTNlYmQ3MzE2MjEyNDBkNTVkOGE2OGM4ZjBjNDc4OGY1MTRlNDc2OGIxMmYzZmJiNjJhMmUxIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNSZXBvc2l0b3J5QnVnXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzUmVwb3NpdG9yeUJ1Z1wiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc1JlcG9zaXRvcnlCdWdcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzUmVwb3NpdG9yeUJ1Z1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzUmVwb3NpdG9yeUJ1Z1wiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJzZWxlY3RlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJmZXRjaE9wZW5SZXBvc2l0b3J5QnVnc1wiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjBhOTdiMjJlOTFjMjMyMjM2ZTE0Y2YwZjJlNjcyNWQ0YWVjOTUxYTFkYmFjOWMzYWQ3MDg0MWU4MzhhMTdkYWUiLCJzZWxlY3RlZCI6IjBhOTdiMjJlOTFjMjMyMjM2ZTE0Y2YwZjJlNjcyNWQ0YWVjOTUxYTFkYmFjOWMzYWQ3MDg0MWU4MzhhMTdkYWUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJmZXRjaE9wZW5SZXBvc2l0b3J5QnVnc1wiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJhMDE1MGIxYzg3ZGMxOGQ3ZjdmMWY2MGRjNzdlMTI4MDMyNDgxMDcyNDI5NDc1NjBmMmRiYzlmMTFjNjM5N2U1Iiwic2VsZWN0ZWQiOiJhMDE1MGIxYzg3ZGMxOGQ3ZjdmMWY2MGRjNzdlMTI4MDMyNDgxMDcyNDI5NDc1NjBmMmRiYzlmMTFjNjM5N2U1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZmV0Y2hPcGVuUmVwb3NpdG9yeUJ1Z3NcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJmZXRjaE9wZW5SZXBvc2l0b3J5QnVnc1wiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZmV0Y2hPcGVuUmVwb3NpdG9yeUJ1Z3NcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJmZXRjaE9wZW5SZXBvc2l0b3J5QnVnc1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiJlYzI5ZDI2N2Q3MWNlNTgwOTI3MDg3MmQxMTJjOGViMTk5NGQ1N2IyODMwNDU0NmIwMjRjZTc2Yjk4YmJiMWU5Iiwic2VsZWN0ZWQiOiJlYzI5ZDI2N2Q3MWNlNTgwOTI3MDg3MmQxMTJjOGViMTk5NGQ1N2IyODMwNDU0NmIwMjRjZTc2Yjk4YmJiMWU5IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZmV0Y2hPcGVuUmVwb3NpdG9yeUJ1Z3NcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJmZXRjaE9wZW5SZXBvc2l0b3J5QnVnc1wiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiJlYTk0YjBhOGJhZDZjMWY1MGYxZDRiZDVjZTRlYTFkYzk3YWRmZTU3YjdmNjJmOTZkZjU2ODg3NDBmNzZiZmQ0Iiwic2VsZWN0ZWQiOiJlYTk0YjBhOGJhZDZjMWY1MGYxZDRiZDVjZTRlYTFkYzk3YWRmZTU3YjdmNjJmOTZkZjU2ODg3NDBmNzZiZmQ0IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZmV0Y2hPcGVuUmVwb3NpdG9yeUJ1Z3NcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJmZXRjaE9wZW5SZXBvc2l0b3J5QnVnc1wiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiJiZGI3OGEwZmIwMDQwZjA1N2E2Y2EzYzUxNjc3YzU1YzY4Y2FjMTMzNWNiYzUwNTJjN2JjYTA1Zjk3YmVkNDlhIiwic2VsZWN0ZWQiOiJiZGI3OGEwZmIwMDQwZjA1N2E2Y2EzYzUxNjc3YzU1YzY4Y2FjMTMzNWNiYzUwNTJjN2JjYTA1Zjk3YmVkNDlhIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZmV0Y2hPcGVuUmVwb3NpdG9yeUJ1Z3NcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJmZXRjaE9wZW5SZXBvc2l0b3J5QnVnc1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJjYzlhN2JiMTVhZmZhMzU2ZTQ1NjNkYTVlNDRlMTQ1ZGE0NGExNjAwYzIyZmI5OTUyM2ExMWZhNWU3MDY0MDJkIiwic2VsZWN0ZWQiOiJjYzlhN2JiMTVhZmZhMzU2ZTQ1NjNkYTVlNDRlMTQ1ZGE0NGExNjAwYzIyZmI5OTUyM2ExMWZhNWU3MDY0MDJkIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZmV0Y2hPcGVuUmVwb3NpdG9yeUJ1Z3NcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJmZXRjaE9wZW5SZXBvc2l0b3J5QnVnc1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiNjU0YjlhMWJjZDg0NzE1ZjJlMjUwOWJhZTU5MTRlOTMzZjdmMTQ2ZTU4OWJmYWNkMDcwOTFjNzU1NGEyZDJjMyIsInNlbGVjdGVkIjoiNjU0YjlhMWJjZDg0NzE1ZjJlMjUwOWJhZTU5MTRlOTMzZjdmMTQ2ZTU4OWJmYWNkMDcwOTFjNzU1NGEyZDJjMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImZldGNoT3BlblJlcG9zaXRvcnlCdWdzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImZldGNoT3BlblJlcG9zaXRvcnlCdWdzXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiZjlhYmFmN2M2MTRlZmZjZGEwY2MyNTU3NjhjNzBkMWE2MzVkM2UzZjE1NjZjNmExNjU5ZDdkMTNlYWViNGY3ZCIsInNlbGVjdGVkIjoiZjlhYmFmN2M2MTRlZmZjZGEwY2MyNTU3NjhjNzBkMWE2MzVkM2UzZjE1NjZjNmExNjU5ZDdkMTNlYWViNGY3ZCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImZldGNoT3BlblJlcG9zaXRvcnlCdWdzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJmZXRjaE9wZW5SZXBvc2l0b3J5QnVnc1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNzVmZGY1NTI3ZDI4MmU1YzFhOTgzNzBlNzJhZTE1MGQ3M2ZmYzJmODkzMzA1YjBiYTA3ZWI3NzEyYTM4ZGI4OCIsInNlbGVjdGVkIjoiNzVmZGY1NTI3ZDI4MmU1YzFhOTgzNzBlNzJhZTE1MGQ3M2ZmYzJmODkzMzA1YjBiYTA3ZWI3NzEyYTM4ZGI4OCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImZldGNoT3BlblJlcG9zaXRvcnlCdWdzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNjY3NWYwOWQ0ODBiMDhkZDcyZmY5MmNlZTdlMGQyZmZiMzE4YTM4NzJmNzY5ZjQ1NTlmNTA5NTczMmYyNDBiOSIsInNlbGVjdGVkIjoiNjY3NWYwOWQ0ODBiMDhkZDcyZmY5MmNlZTdlMGQyZmZiMzE4YTM4NzJmNzY5ZjQ1NTlmNTA5NTczMmYyNDBiOSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInBhcnNlR2l0SHViUmVtb3RlUmVwb1wiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjIwYjg1OGM0Y2Y0ZmZkMzNlMjViYTkwMmM0ODcwYTIwYzlhNjYwYmE0MDA5M2M5MDZlZTQ4NjljMWU0YTFmZjciLCJzZWxlY3RlZCI6IjIwYjg1OGM0Y2Y0ZmZkMzNlMjViYTkwMmM0ODcwYTIwYzlhNjYwYmE0MDA5M2M5MDZlZTQ4NjljMWU0YTFmZjciLCJjb25maXJtZWQiOnRydWV9LCJbXCJwYXJzZUdpdEh1YlJlbW90ZVJlcG9cIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiNTc1OTdlN2FjMzIyZDE2NjhiMGM3MmNkNjM3ZTAwOTdmY2YxN2JjZmNiMDhiYjIwNDgwNzcwN2NjMWZkNDc5NiIsInNlbGVjdGVkIjoiNTc1OTdlN2FjMzIyZDE2NjhiMGM3MmNkNjM3ZTAwOTdmY2YxN2JjZmNiMDhiYjIwNDgwNzcwN2NjMWZkNDc5NiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInBhcnNlR2l0SHViUmVtb3RlUmVwb1wiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInBhcnNlR2l0SHViUmVtb3RlUmVwb1wiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicGFyc2VHaXRIdWJSZW1vdGVSZXBvXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicGFyc2VHaXRIdWJSZW1vdGVSZXBvXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6IjUwMzI2NGRjNWM1ZGJjYWNjZTExNzc0YzEzYzVlNTlmZDNlNjI2MDBlMThiM2JmNjRhNzNjYTVhNGIxMGU1YTEiLCJzZWxlY3RlZCI6IjUwMzI2NGRjNWM1ZGJjYWNjZTExNzc0YzEzYzVlNTlmZDNlNjI2MDBlMThiM2JmNjRhNzNjYTVhNGIxMGU1YTEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwYXJzZUdpdEh1YlJlbW90ZVJlcG9cIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwYXJzZUdpdEh1YlJlbW90ZVJlcG9cIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiNTZmNTM2M2RjOGJlNDJhYjk0MThjYWUwNzE0NDJlYjY3YzEwNDk5NDFjMjRmYzMzYzM0YWZiYjIzNWM5YWYwMyIsInNlbGVjdGVkIjoiNTZmNTM2M2RjOGJlNDJhYjk0MThjYWUwNzE0NDJlYjY3YzEwNDk5NDFjMjRmYzMzYzM0YWZiYjIzNWM5YWYwMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInBhcnNlR2l0SHViUmVtb3RlUmVwb1wiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInBhcnNlR2l0SHViUmVtb3RlUmVwb1wiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI2YjAwZjkwZTg3ZjNkMzM4MzQ3NDc1N2U1OGZkMGRhYjhhM2IzZDBiZWRjOTYxZjc1NDNlMzIwYTllYzUwODA2Iiwic2VsZWN0ZWQiOiI2YjAwZjkwZTg3ZjNkMzM4MzQ3NDc1N2U1OGZkMGRhYjhhM2IzZDBiZWRjOTYxZjc1NDNlMzIwYTllYzUwODA2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicGFyc2VHaXRIdWJSZW1vdGVSZXBvXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicGFyc2VHaXRIdWJSZW1vdGVSZXBvXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjY4YjNiY2ExMGExNjE0NmYxMjJlMGU1ODkxZGU1Njk2YTM4MzRjYTk1OTQ3MjMxZjYxMjQzNzU3MGJjZWU1ZjgiLCJzZWxlY3RlZCI6IjY4YjNiY2ExMGExNjE0NmYxMjJlMGU1ODkxZGU1Njk2YTM4MzRjYTk1OTQ3MjMxZjYxMjQzNzU3MGJjZWU1ZjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwYXJzZUdpdEh1YlJlbW90ZVJlcG9cIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwYXJzZUdpdEh1YlJlbW90ZVJlcG9cIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjYzNDNjYzZlZDZmZWQwODQ0YmYzMmEyNTk0OTlmN2ZkMTU1MTc1ZDBiMDRlY2NhNjg0M2E1MTcyZTMwZjc1ZTciLCJzZWxlY3RlZCI6IjYzNDNjYzZlZDZmZWQwODQ0YmYzMmEyNTk0OTlmN2ZkMTU1MTc1ZDBiMDRlY2NhNjg0M2E1MTcyZTMwZjc1ZTciLCJjb25maXJtZWQiOnRydWV9LCJbXCJwYXJzZUdpdEh1YlJlbW90ZVJlcG9cIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicGFyc2VHaXRIdWJSZW1vdGVSZXBvXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInBhcnNlR2l0SHViUmVtb3RlUmVwb1wiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicGFyc2VHaXRIdWJSZW1vdGVSZXBvXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI0YTMxNzdmMzE5NmNjOGViODc1ZGUzZmY3Y2QxNGQ5ZDhiOTYyNjQ0MDc4OTEzMDI2YTQ3NTUxNzNkZWQyNDNlIiwic2VsZWN0ZWQiOiI0YTMxNzdmMzE5NmNjOGViODc1ZGUzZmY3Y2QxNGQ5ZDhiOTYyNjQ0MDc4OTEzMDI2YTQ3NTUxNzNkZWQyNDNlIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicGFyc2VHaXRIdWJSZW1vdGVSZXBvXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsInNlbGVjdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzUmVwb0J1Z1wiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6ImE4NTJhOGI5Njk5ZTBiNDMzN2QxNjBmMjYzOWZkM2Y1MjJkNTgwYjRlZDkxZDA1OGRiNjE1MzU4MzdkZWI1MWQiLCJzZWxlY3RlZCI6ImE4NTJhOGI5Njk5ZTBiNDMzN2QxNjBmMjYzOWZkM2Y1MjJkNTgwYjRlZDkxZDA1OGRiNjE1MzU4MzdkZWI1MWQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc1JlcG9CdWdcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZmE3YTMyMTE5ZDk1ZGI0M2Y2MTRhNTcxNjk1ZjVlODE0ZGZjMDg0NDcxYmIwYTQ4NDk2NGUyZmFlZDg3ZDNlNiIsInNlbGVjdGVkIjoiZmE3YTMyMTE5ZDk1ZGI0M2Y2MTRhNTcxNjk1ZjVlODE0ZGZjMDg0NDcxYmIwYTQ4NDk2NGUyZmFlZDg3ZDNlNiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzUmVwb0J1Z1wiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzUmVwb0J1Z1wiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNSZXBvQnVnXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNSZXBvQnVnXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6IjM0M2JhOGNjYjdlZTY1NDA3ZmZjMDc5ZjBmOTg3Y2ZhNGJhNjZiYjllZmExYzlmZmQ3MzAxY2I2ZmY5MjY1YzYiLCJzZWxlY3RlZCI6IjM0M2JhOGNjYjdlZTY1NDA3ZmZjMDc5ZjBmOTg3Y2ZhNGJhNjZiYjllZmExYzlmZmQ3MzAxY2I2ZmY5MjY1YzYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc1JlcG9CdWdcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc1JlcG9CdWdcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiODFhYjFlYTE3M2MwZmIzZmE4NjFiNWJhMjE3Yzc5NmMyMjczMzQzNjAwYmQ0YWFjYTJiODgyNTMzZGI3YTM2OCIsInNlbGVjdGVkIjoiODFhYjFlYTE3M2MwZmIzZmE4NjFiNWJhMjE3Yzc5NmMyMjczMzQzNjAwYmQ0YWFjYTJiODgyNTMzZGI3YTM2OCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzUmVwb0J1Z1wiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzUmVwb0J1Z1wiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiJlODYxODE0YzQ5YTQ1YjU5MDMzNmQzOGIyNjA1Y2U2MWNiYjYwZjI4MjMzOTgzNjA0OTJiODZkMDdjZWYwMDJiIiwic2VsZWN0ZWQiOiJlODYxODE0YzQ5YTQ1YjU5MDMzNmQzOGIyNjA1Y2U2MWNiYjYwZjI4MjMzOTgzNjA0OTJiODZkMDdjZWYwMDJiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNSZXBvQnVnXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNSZXBvQnVnXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjdmYTljYzdjMTA1MmZjNmY3ZDZmZWFjYjQxYmE5YTQzZGM3OTY1M2IyOTRmMDU2YzA4ZDIzNWZkZGI0YzQ5NDEiLCJzZWxlY3RlZCI6IjdmYTljYzdjMTA1MmZjNmY3ZDZmZWFjYjQxYmE5YTQzZGM3OTY1M2IyOTRmMDU2YzA4ZDIzNWZkZGI0YzQ5NDEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc1JlcG9CdWdcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc1JlcG9CdWdcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6ImYwY2U0NzUxODVlM2ViZDczMTYyMTI0MGQ1NWQ4YTY4YzhmMGM0Nzg4ZjUxNGU0NzY4YjEyZjNmYmI2MmEyZTEiLCJzZWxlY3RlZCI6ImYwY2U0NzUxODVlM2ViZDczMTYyMTI0MGQ1NWQ4YTY4YzhmMGM0Nzg4ZjUxNGU0NzY4YjEyZjNmYmI2MmEyZTEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc1JlcG9CdWdcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNSZXBvQnVnXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzUmVwb0J1Z1wiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNSZXBvQnVnXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI3NWZkZjU1MjdkMjgyZTVjMWE5ODM3MGU3MmFlMTUwZDczZmZjMmY4OTMzMDViMGJhMDdlYjc3MTJhMzhkYjg4Iiwic2VsZWN0ZWQiOiI3NWZkZjU1MjdkMjgyZTVjMWE5ODM3MGU3MmFlMTUwZDczZmZjMmY4OTMzMDViMGJhMDdlYjc3MTJhMzhkYjg4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNSZXBvQnVnXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsInNlbGVjdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImZldGNoT3BlblJlcG9CdWdzXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiODU1MDI0Yjg4OWFkNmY1YjhjZGY3ZGFjNWY3NGNhNjBmNGUyYWZmZmI2MjJkOWVkZDFkNjBjY2M4OGViZGEzMSIsInNlbGVjdGVkIjoiODU1MDI0Yjg4OWFkNmY1YjhjZGY3ZGFjNWY3NGNhNjBmNGUyYWZmZmI2MjJkOWVkZDFkNjBjY2M4OGViZGEzMSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImZldGNoT3BlblJlcG9CdWdzXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImEwMTUwYjFjODdkYzE4ZDdmN2YxZjYwZGM3N2UxMjgwMzI0ODEwNzI0Mjk0NzU2MGYyZGJjOWYxMWM2Mzk3ZTUiLCJzZWxlY3RlZCI6ImEwMTUwYjFjODdkYzE4ZDdmN2YxZjYwZGM3N2UxMjgwMzI0ODEwNzI0Mjk0NzU2MGYyZGJjOWYxMWM2Mzk3ZTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJmZXRjaE9wZW5SZXBvQnVnc1wiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImZldGNoT3BlblJlcG9CdWdzXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJmZXRjaE9wZW5SZXBvQnVnc1wiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImZldGNoT3BlblJlcG9CdWdzXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6ImVjMjlkMjY3ZDcxY2U1ODA5MjcwODcyZDExMmM4ZWIxOTk0ZDU3YjI4MzA0NTQ2YjAyNGNlNzZiOThiYmIxZTkiLCJzZWxlY3RlZCI6ImVjMjlkMjY3ZDcxY2U1ODA5MjcwODcyZDExMmM4ZWIxOTk0ZDU3YjI4MzA0NTQ2YjAyNGNlNzZiOThiYmIxZTkiLCJjb25maXJtZWQiOnRydWV9LCJbXCJmZXRjaE9wZW5SZXBvQnVnc1wiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImZldGNoT3BlblJlcG9CdWdzXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6ImVhOTRiMGE4YmFkNmMxZjUwZjFkNGJkNWNlNGVhMWRjOTdhZGZlNTdiN2Y2MmY5NmRmNTY4ODc0MGY3NmJmZDQiLCJzZWxlY3RlZCI6ImVhOTRiMGE4YmFkNmMxZjUwZjFkNGJkNWNlNGVhMWRjOTdhZGZlNTdiN2Y2MmY5NmRmNTY4ODc0MGY3NmJmZDQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJmZXRjaE9wZW5SZXBvQnVnc1wiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImZldGNoT3BlblJlcG9CdWdzXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6ImJkYjc4YTBmYjAwNDBmMDU3YTZjYTNjNTE2NzdjNTVjNjhjYWMxMzM1Y2JjNTA1MmM3YmNhMDVmOTdiZWQ0OWEiLCJzZWxlY3RlZCI6ImJkYjc4YTBmYjAwNDBmMDU3YTZjYTNjNTE2NzdjNTVjNjhjYWMxMzM1Y2JjNTA1MmM3YmNhMDVmOTdiZWQ0OWEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJmZXRjaE9wZW5SZXBvQnVnc1wiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImZldGNoT3BlblJlcG9CdWdzXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6ImI5MTA0Nzg5NzUzZjVmMDdmN2NkN2Q5Y2QxOWQ0YjdmZTExMWQxMDBjMzA1ZDc4ZmIzYjRmYzUxOWZmZTUxZGMiLCJzZWxlY3RlZCI6ImI5MTA0Nzg5NzUzZjVmMDdmN2NkN2Q5Y2QxOWQ0YjdmZTExMWQxMDBjMzA1ZDc4ZmIzYjRmYzUxOWZmZTUxZGMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJmZXRjaE9wZW5SZXBvQnVnc1wiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImZldGNoT3BlblJlcG9CdWdzXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIxODhjZWVhZmJmZjE5ZmVmMmUwNjRiNGM5MmFjOTdkMjc5ZjkyYjU5ZmM5MjUxZDdjNDkxNWYxZTVkMGU2Mjk2Iiwic2VsZWN0ZWQiOiIxODhjZWVhZmJmZjE5ZmVmMmUwNjRiNGM5MmFjOTdkMjc5ZjkyYjU5ZmM5MjUxZDdjNDkxNWYxZTVkMGU2Mjk2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZmV0Y2hPcGVuUmVwb0J1Z3NcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZmV0Y2hPcGVuUmVwb0J1Z3NcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJmOWFiYWY3YzYxNGVmZmNkYTBjYzI1NTc2OGM3MGQxYTYzNWQzZTNmMTU2NmM2YTE2NTlkN2QxM2VhZWI0ZjdkIiwic2VsZWN0ZWQiOiJmOWFiYWY3YzYxNGVmZmNkYTBjYzI1NTc2OGM3MGQxYTYzNWQzZTNmMTU2NmM2YTE2NTlkN2QxM2VhZWI0ZjdkIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZmV0Y2hPcGVuUmVwb0J1Z3NcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImZldGNoT3BlblJlcG9CdWdzXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI3NWZkZjU1MjdkMjgyZTVjMWE5ODM3MGU3MmFlMTUwZDczZmZjMmY4OTMzMDViMGJhMDdlYjc3MTJhMzhkYjg4Iiwic2VsZWN0ZWQiOiI3NWZkZjU1MjdkMjgyZTVjMWE5ODM3MGU3MmFlMTUwZDczZmZjMmY4OTMzMDViMGJhMDdlYjc3MTJhMzhkYjg4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZmV0Y2hPcGVuUmVwb0J1Z3NcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI2Njc1ZjA5ZDQ4MGIwOGRkNzJmZjkyY2VlN2UwZDJmZmIzMThhMzg3MmY3NjlmNDU1OWY1MDk1NzMyZjI0MGI5Iiwic2VsZWN0ZWQiOiI2Njc1ZjA5ZDQ4MGIwOGRkNzJmZjkyY2VlN2UwZDJmZmIzMThhMzg3MmY3NjlmNDU1OWY1MDk1NzMyZjI0MGI5IiwiY29uZmlybWVkIjp0cnVlfX0 -->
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
