---
fileName: "[documentationHealth.ts](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/commands/documentationHealth.ts)"
componentType: generic
Status: alpha
Platforms: Both
lastReviewed: 2026-12-08
reviewedBy: ""
Author:
  - deadman
whereUsed:
  - "[documentationPanel](src/views/documentationPanel.md)"
  - "[documentHealthCache](src/views/documentHealthCache.md)"
---
# auditDoc
---
<!-- id:functionDescription -->
Audits the documentation for all source files and their paired markdown documentation.
This will check for missing or incomplete JSDoc comments and broken internal links.
<!-- /id:functionDescription -->
<!-- odm:description-hash:5182d0aea957853fb39d84be7b580e2a91115d4a1085fd04882d7a17520c4247 -->

<!-- id:returns -->
### Returns: Promise&lt;void&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
A promise that resolves when the audit is complete.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:abaa3595ac5bf550056aa9959c781e2c9f5af1052ecbd8e23c6c2dd2d2a89b88 -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
await auditDoc();
```
<!-- /id:example -->
<!-- odm:example-hash:a11aba164a56444a26d73ed6c92b2d59188185ae41d0579b1ddfe568653af828 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `getWatcherConfig`, `vscode.window.showWarningMessage`, `vscode.window.withProgress`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:55698e5c7398ad42d085217993a9a4804c53b00fcad57cb198d9287166764a4b -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `../config`, `vscode`, `node:path`, `../config/sourceEntries`, `../fileSync/markdown/obsidianLinkUpdates`, `node:fs/promises`, `../fileSync/markdown/documentationHealth`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:b18f0f69a625e2cd60f08f2da09c939da799b54e81a0148ca429e10458b6fa14 -->



---
<br>
<br>


# ProjectHealthController.needsReconciliation
---
<!-- id:functionDescription -->
Determines whether the project health needs to be reconciled based on the current time and interval.
<!-- /id:functionDescription -->
<!-- odm:description-hash:5d7ff642293f4121aac85b1520b2dfe3047d8b41b6cff6d6b82979d1cd7b4909 -->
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
<!-- id:propsTable.now -->
<tr>
<!-- id:propsTable.now.name -->
<td style="vertical-align: middle;"><code>now</code></td>
<!-- /id:propsTable.now.name -->
<!-- id:propsTable.now.type -->
<td style="vertical-align: middle; text-align: center;"><code>number</code></td>
<!-- /id:propsTable.now.type -->
<!-- id:propsTable.now.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.now.req -->
<!-- id:propsTable.now.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.now.default -->
<!-- id:propsTable.now.desciption -->
<td style="vertical-align: middle;">The current timestamp in milliseconds.</td>
<!-- /id:propsTable.now.desciption -->
</tr>
<!-- /id:propsTable.now -->
<!-- id:propsTable.intervalMs -->
<tr>
<!-- id:propsTable.intervalMs.name -->
<td style="vertical-align: middle;"><code>intervalMs</code></td>
<!-- /id:propsTable.intervalMs.name -->
<!-- id:propsTable.intervalMs.type -->
<td style="vertical-align: middle; text-align: center;"><code>number</code></td>
<!-- /id:propsTable.intervalMs.type -->
<!-- id:propsTable.intervalMs.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.intervalMs.req -->
<!-- id:propsTable.intervalMs.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.intervalMs.default -->
<!-- id:propsTable.intervalMs.desciption -->
<td style="vertical-align: middle;">The interval in milliseconds to determine if reconciliation is needed.</td>
<!-- /id:propsTable.intervalMs.desciption -->
</tr>
<!-- /id:propsTable.intervalMs -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: boolean
<!-- /id:returns -->
<!-- id:function-returnDetails -->
Whether the project health needs to be reconciled.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:b3ca1558f54fc1c1122481360f00323136005ea65cbfdc808d54949cc6fb554f -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
// Replace `instance` with an existing class instance.
const result = instance.needsReconciliation(now, intervalMs);
// result: boolean
```
<!-- /id:example -->
<!-- odm:example-hash:e21e7a71fe5ddae7a8f783c51b5da7f9c7d6ebf984962be200279e4cba2212e4 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `this.cache.needsReconciliation`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:467f638af0188ed0214a4823ae3ca96bd7cd7d7fbe2f0744e65a5f1ddd453ceb -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `../fileSync/paths`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:f91b9ea970b2b16c90b8018614c94303e75cf9dca59591ba18263f929a9ccd6f -->



---
<br>
<br>


# ProjectHealthController.invalidateSource
---
<!-- id:functionDescription -->
Invalidates the cached source for the specified target.
<!-- /id:functionDescription -->
<!-- odm:description-hash:36552b1d0eee0e69afd4e2c7cfebd3bfcbabaf1af54bfa90a809d091610fe372 -->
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
<!-- id:propsTable.target -->
<tr>
<!-- id:propsTable.target.name -->
<td style="vertical-align: middle;"><code>target</code></td>
<!-- /id:propsTable.target.name -->
<!-- id:propsTable.target.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.target.type -->
<!-- id:propsTable.target.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.target.req -->
<!-- id:propsTable.target.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.target.default -->
<!-- id:propsTable.target.desciption -->
<td style="vertical-align: middle;">The target to invalidate.</td>
<!-- /id:propsTable.target.desciption -->
</tr>
<!-- /id:propsTable.target -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: void
<!-- /id:returns -->
<!-- id:function-returnDetails -->
void
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:445be54d48a2e6294369c84c61cd0929209d4e1084536159bdf7002bddfe094b -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
// Replace `instance` with an existing class instance.
instance.invalidateSource(target);
```
<!-- /id:example -->
<!-- odm:example-hash:abf21dd3e6a465a08fcea78aa861462bed95bc7a8f524998a0cec7a23e00e9a3 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `this.cache.invalidateSource`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:b31c3ae49cbe7f96d06f2cfc88cbfb396e6f2c7b626c7fc1fbc552b3bfed1ec2 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `../fileSync/paths`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:f91b9ea970b2b16c90b8018614c94303e75cf9dca59591ba18263f929a9ccd6f -->



---
<br>
<br>


# ProjectHealthController.invalidateLinks
---
<!-- id:functionDescription -->
Invalidates the cached links for the specified target.
<!-- /id:functionDescription -->
<!-- odm:description-hash:1489ec9cabf2f21e79986f9d728851a8ef30a8edd41580f0587f5133f51c0f21 -->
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
<!-- id:propsTable.target -->
<tr>
<!-- id:propsTable.target.name -->
<td style="vertical-align: middle;"><code>target</code></td>
<!-- /id:propsTable.target.name -->
<!-- id:propsTable.target.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.target.type -->
<!-- id:propsTable.target.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.target.req -->
<!-- id:propsTable.target.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.target.default -->
<!-- id:propsTable.target.desciption -->
<td style="vertical-align: middle;">The target to invalidate.</td>
<!-- /id:propsTable.target.desciption -->
</tr>
<!-- /id:propsTable.target -->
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
// Replace `instance` with an existing class instance.
instance.invalidateLinks(target);
```
<!-- /id:example -->
<!-- odm:example-hash:e6cfd343cf8508da6b8859a7e850da3df9e5f14343162ae755d37303e2343acd -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `this.cache.invalidateLinks`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:10dc25c9f4f57f96d052de86a16263aad47ce71fe2655f9b4ec040d1097790ea -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `../fileSync/paths`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:f91b9ea970b2b16c90b8018614c94303e75cf9dca59591ba18263f929a9ccd6f -->



---
<br>
<br>


# ProjectHealthController.clear
---
<!-- id:functionDescription -->
Clears the entire project health cache.
<!-- /id:functionDescription -->
<!-- odm:description-hash:40cc87abe6d904b001b8f8d64d5cef3b4ee9b3cc66c7891dcef081567a0bd3b7 -->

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
// Replace `instance` with an existing class instance.
instance.clear();
```
<!-- /id:example -->
<!-- odm:example-hash:637d9136a977b7c941af9097726c3eddd9d04a7d1163a39fb59c65ab1b26c859 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `this.cache.clear`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:4ed7b2e487b3e56c8d5aeffbf7690f8b397febc594e5bb8a68e7c2cc102a60b6 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `../fileSync/paths`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:f91b9ea970b2b16c90b8018614c94303e75cf9dca59591ba18263f929a9ccd6f -->



---
<br>
<br>


# ProjectHealthController.schedule
---
<!-- id:functionDescription -->
Schedules a project health audit.
<!-- /id:functionDescription -->
<!-- odm:description-hash:066e36384be6ae0a5bd9530a54d6af2cee0b17f399bbd82d18ace3d0601e136c -->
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
<!-- id:propsTable._revision -->
<tr>
<!-- id:propsTable._revision.name -->
<td style="vertical-align: middle;"><code>_revision</code></td>
<!-- /id:propsTable._revision.name -->
<!-- id:propsTable._revision.type -->
<td style="vertical-align: middle; text-align: center;"><code>number</code></td>
<!-- /id:propsTable._revision.type -->
<!-- id:propsTable._revision.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable._revision.req -->
<!-- id:propsTable._revision.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable._revision.default -->
<!-- id:propsTable._revision.desciption -->
<td style="vertical-align: middle;">The revision number for the audit.</td>
<!-- /id:propsTable._revision.desciption -->
</tr>
<!-- /id:propsTable._revision -->
<!-- id:propsTable.hasActiveFileEvents -->
<tr>
<!-- id:propsTable.hasActiveFileEvents.name -->
<td style="vertical-align: middle;"><code>hasActiveFileEvents</code></td>
<!-- /id:propsTable.hasActiveFileEvents.name -->
<!-- id:propsTable.hasActiveFileEvents.type -->
<td style="vertical-align: middle; text-align: center;"><code>() => boolean</code></td>
<!-- /id:propsTable.hasActiveFileEvents.type -->
<!-- id:propsTable.hasActiveFileEvents.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.hasActiveFileEvents.req -->
<!-- id:propsTable.hasActiveFileEvents.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.hasActiveFileEvents.default -->
<!-- id:propsTable.hasActiveFileEvents.desciption -->
<td style="vertical-align: middle;">A function that returns whether there are active file events.</td>
<!-- /id:propsTable.hasActiveFileEvents.desciption -->
</tr>
<!-- /id:propsTable.hasActiveFileEvents -->
<!-- id:propsTable.onReport -->
<tr>
<!-- id:propsTable.onReport.name -->
<td style="vertical-align: middle;"><code>onReport</code></td>
<!-- /id:propsTable.onReport.name -->
<!-- id:propsTable.onReport.type -->
<td style="vertical-align: middle; text-align: center;"><code>(report: ProjectHealthReport) => void</code></td>
<!-- /id:propsTable.onReport.type -->
<!-- id:propsTable.onReport.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.onReport.req -->
<!-- id:propsTable.onReport.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.onReport.default -->
<!-- id:propsTable.onReport.desciption -->
<td style="vertical-align: middle;">A callback invoked with the audit report.</td>
<!-- /id:propsTable.onReport.desciption -->
</tr>
<!-- /id:propsTable.onReport -->
<!-- id:propsTable.onError -->
<tr>
<!-- id:propsTable.onError.name -->
<td style="vertical-align: middle;"><code>onError</code></td>
<!-- /id:propsTable.onError.name -->
<!-- id:propsTable.onError.type -->
<td style="vertical-align: middle; text-align: center;"><code>(error: unknown) => void</code></td>
<!-- /id:propsTable.onError.type -->
<!-- id:propsTable.onError.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.onError.req -->
<!-- id:propsTable.onError.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.onError.default -->
<!-- id:propsTable.onError.desciption -->
<td style="vertical-align: middle;">A callback invoked if an error occurs during the audit.</td>
<!-- /id:propsTable.onError.desciption -->
</tr>
<!-- /id:propsTable.onError -->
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
// Replace `instance` with an existing class instance.
instance.schedule(_revision, hasActiveFileEvents, onReport, onError);
```
<!-- /id:example -->
<!-- odm:example-hash:3b978179f859f9d075d8fe60c7fab15fcf7800710c44be8e7d001abbb542b4cf -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `this.abort`, `this.cancelTimer`, `hasActiveFileEvents`, `setTimeout`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:9eb3751147b2f3e08c990046f40d354397a915ad7277c1e036cc5e1f779053d0 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `../fileSync/paths`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:f91b9ea970b2b16c90b8018614c94303e75cf9dca59591ba18263f929a9ccd6f -->



---
<br>
<br>


# ProjectHealthController.cancelTimer
---
<!-- id:functionDescription -->
Cancels the scheduled project health audit timer, if any.
<!-- /id:functionDescription -->
<!-- odm:description-hash:19c220e7fdf7ea0c11d86662e071f240b43cbfe9622781c3a455ec38aaacb3f2 -->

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
// Replace `instance` with an existing class instance.
instance.cancelTimer();
```
<!-- /id:example -->
<!-- odm:example-hash:77f5b0041f95f658f8a0f5c8cb7c35302133364e11533a0fc47fc3f11afa2c86 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `clearTimeout`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:f67081e03cc0cc12421def16ff40ea72ef2551c4549ddbaba3642add1b43d042 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `../fileSync/paths`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:f91b9ea970b2b16c90b8018614c94303e75cf9dca59591ba18263f929a9ccd6f -->



---
<br>
<br>


# ProjectHealthController.abort
---
<!-- id:functionDescription -->
Aborts the ongoing project health audit, if any.
<!-- /id:functionDescription -->
<!-- odm:description-hash:4e5e31ebed2ee631345f556769add3ee06562ffd1c034610dffa2176f565b252 -->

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
// Replace `instance` with an existing class instance.
instance.abort();
```
<!-- /id:example -->
<!-- odm:example-hash:25d75adfe896882f4dd262ec1c74ba66b855eac6d7f0d37c5bccac9590f9d00a -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `this.abortController?.abort`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:c2dfb24952b4b9a19b9c0f1ab3cb25b3e3d8631fb24a99f1c2f52b74a71b7c58 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `../fileSync/paths`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:f91b9ea970b2b16c90b8018614c94303e75cf9dca59591ba18263f929a9ccd6f -->



---
<br>
<br>


# ProjectHealthController.dispose
---
<!-- id:functionDescription -->
Disposes the project health controller, cancelling any pending audits and timers.
<!-- /id:functionDescription -->
<!-- odm:description-hash:c78d3db925d960d00d7c2484add5b5be5958db73f4a99e886a8652d2adbbde33 -->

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
// Replace `instance` with an existing class instance.
instance.dispose();
```
<!-- /id:example -->
<!-- odm:example-hash:a21448b24d52daf3935ec10e7c849370888725f535e290872580c92bea657cc7 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `this.cancelTimer`, `this.abort`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:fcf5352f286f0e5c0f8882e0e139fd19f0d5dda3e547a0ad567a5ea68eb93ac1 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `../fileSync/paths`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:f91b9ea970b2b16c90b8018614c94303e75cf9dca59591ba18263f929a9ccd6f -->



---
<br>
<br>


# ProjectHealthCache.needsReconciliation
---
<!-- id:functionDescription -->
Determines whether the project health cache needs to be reconciled based on the given time and interval.
<!-- /id:functionDescription -->
<!-- odm:description-hash:ca4bf8f79ff8c9992a85cbf9ba85371ee604ede72e4a0ac94bef002099a52c88 -->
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
<!-- id:propsTable.now -->
<tr>
<!-- id:propsTable.now.name -->
<td style="vertical-align: middle;"><code>now</code></td>
<!-- /id:propsTable.now.name -->
<!-- id:propsTable.now.type -->
<td style="vertical-align: middle; text-align: center;"><code>number</code></td>
<!-- /id:propsTable.now.type -->
<!-- id:propsTable.now.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.now.req -->
<!-- id:propsTable.now.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.now.default -->
<!-- id:propsTable.now.desciption -->
<td style="vertical-align: middle;">The current timestamp in milliseconds.</td>
<!-- /id:propsTable.now.desciption -->
</tr>
<!-- /id:propsTable.now -->
<!-- id:propsTable.intervalMs -->
<tr>
<!-- id:propsTable.intervalMs.name -->
<td style="vertical-align: middle;"><code>intervalMs</code></td>
<!-- /id:propsTable.intervalMs.name -->
<!-- id:propsTable.intervalMs.type -->
<td style="vertical-align: middle; text-align: center;"><code>number</code></td>
<!-- /id:propsTable.intervalMs.type -->
<!-- id:propsTable.intervalMs.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.intervalMs.req -->
<!-- id:propsTable.intervalMs.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.intervalMs.default -->
<!-- id:propsTable.intervalMs.desciption -->
<td style="vertical-align: middle;">The interval in milliseconds to determine if reconciliation is needed.</td>
<!-- /id:propsTable.intervalMs.desciption -->
</tr>
<!-- /id:propsTable.intervalMs -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: boolean
<!-- /id:returns -->
<!-- id:function-returnDetails -->
`true` if the cache needs to be reconciled, `false` otherwise.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:5a31afd81f225c7260734971e76c78d281d310a3d5bf4c68cf2f12b1d9c6bc2e -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
// Replace `instance` with an existing class instance.
const result = instance.needsReconciliation(now, intervalMs);
// result: boolean
```
<!-- /id:example -->
<!-- odm:example-hash:e21e7a71fe5ddae7a8f783c51b5da7f9c7d6ebf984962be200279e4cba2212e4 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `../fileSync/paths`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:f91b9ea970b2b16c90b8018614c94303e75cf9dca59591ba18263f929a9ccd6f -->



---
<br>
<br>


# ProjectHealthCache.clear
---
<!-- id:functionDescription -->
Clears the project health cache, including all stored sources, markdown files, and the index.
<!-- /id:functionDescription -->
<!-- odm:description-hash:268538ceeaed411c7a3dcfb60c4072bb49fb4ffd61dc32f987bfa70d312d494a -->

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
// Replace `instance` with an existing class instance.
instance.clear();
```
<!-- /id:example -->
<!-- odm:example-hash:637d9136a977b7c941af9097726c3eddd9d04a7d1163a39fb59c65ab1b26c859 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `this.vault.invalidate`, `this.reset`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:bb324ef0d19f610833d66d1fd6b372688026ea771450b89c139898f68bad3bdf -->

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


# ProjectHealthCache.invalidateSource
---
<!-- id:functionDescription -->
Invalidates the cached health information for a specific source file.
This will mark the source as needing to be re-audited.
<!-- /id:functionDescription -->
<!-- odm:description-hash:547c1db82e15f2668eca4a9770143b8086baf25fb2cc404fa8067bb3401b6613 -->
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
<!-- id:propsTable.target -->
<tr>
<!-- id:propsTable.target.name -->
<td style="vertical-align: middle;"><code>target</code></td>
<!-- /id:propsTable.target.name -->
<!-- id:propsTable.target.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.target.type -->
<!-- id:propsTable.target.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.target.req -->
<!-- id:propsTable.target.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.target.default -->
<!-- id:propsTable.target.desciption -->
<td style="vertical-align: middle;">The path to the source file to invalidate.</td>
<!-- /id:propsTable.target.desciption -->
</tr>
<!-- /id:propsTable.target -->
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
// Replace `instance` with an existing class instance.
instance.invalidateSource(target);
```
<!-- /id:example -->
<!-- odm:example-hash:abf21dd3e6a465a08fcea78aa861462bed95bc7a8f524998a0cec7a23e00e9a3 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `this.sourceInventory.invalidate`, `this.sources.get`, `this.sources.set`, `this.sources.keys`, `isInsideRoot`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:9fe16cdfce88bacf0b448d6e159db9fc0c6ee298dea1021c58d06de26684451f -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `../fileSync/paths`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:f91b9ea970b2b16c90b8018614c94303e75cf9dca59591ba18263f929a9ccd6f -->



---
<br>
<br>


# ProjectHealthCache.invalidateLinks
---
<!-- id:functionDescription -->
Invalidates the cached documentation links for a specific target.
This will mark the relevant markdown files as needing to be re-checked.
<!-- /id:functionDescription -->
<!-- odm:description-hash:54c26b186c2fb77d1d6e6b9071be571c19f2873ffc7b2b991a02a2fa4e725005 -->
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
<!-- id:propsTable.target -->
<tr>
<!-- id:propsTable.target.name -->
<td style="vertical-align: middle;"><code>target</code></td>
<!-- /id:propsTable.target.name -->
<!-- id:propsTable.target.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.target.type -->
<!-- id:propsTable.target.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.target.req -->
<!-- id:propsTable.target.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.target.default -->
<!-- id:propsTable.target.desciption -->
<td style="vertical-align: middle;">The path to the target whose links should be invalidated.</td>
<!-- /id:propsTable.target.desciption -->
</tr>
<!-- /id:propsTable.target -->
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
// Replace `instance` with an existing class instance.
instance.invalidateLinks(target);
```
<!-- /id:example -->
<!-- odm:example-hash:e6cfd343cf8508da6b8859a7e850da3df9e5f14343162ae755d37303e2343acd -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `this.vault.invalidate`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:a954bd2cd4fd71c8fff2c0d4d5fb0aaf773288704a3cb1cf2e31f09d4c2e0643 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `../fileSync/paths`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:f91b9ea970b2b16c90b8018614c94303e75cf9dca59591ba18263f929a9ccd6f -->



---
<br>
<br>


# ProjectHealthCache.audit
---
<!-- id:functionDescription -->
Performs a full audit of the project's documentation health.
This will check all source files and their paired markdown documentation for completeness and correctness.
<!-- /id:functionDescription -->
<!-- odm:description-hash:e9e445bf6927e41507ae59de6bf68f7ab3af051a07f9a84f43d17a3c55a2c5d6 -->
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
<!-- id:propsTable.signal -->
<tr>
<!-- id:propsTable.signal.name -->
<td style="vertical-align: middle;"><code>signal</code></td>
<!-- /id:propsTable.signal.name -->
<!-- id:propsTable.signal.type -->
<td style="vertical-align: middle; text-align: center;"><code>AbortSignal | undefined</code></td>
<!-- /id:propsTable.signal.type -->
<!-- id:propsTable.signal.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.signal.req -->
<!-- id:propsTable.signal.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.signal.default -->
<!-- id:propsTable.signal.desciption -->
<td style="vertical-align: middle;">Optional abort signal to cancel the audit.</td>
<!-- /id:propsTable.signal.desciption -->
</tr>
<!-- /id:propsTable.signal -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;ProjectHealthReport&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The aggregated health report for the entire project.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:c24357973e1ff589c871ac9967cd7dad96d7c4c0ef38cb619e6b1db6be91f395 -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
// Replace `instance` with an existing class instance.
const result = await instance.audit(signal);
// result: ProjectHealthReport
```
<!-- /id:example -->
<!-- odm:example-hash:8c753f7de28c192af8e8bc37e64ebbb427e2ffc5d3aa0e5d83cf20cd7c79025d -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `getWatcherConfig`, `path.resolve`, `config.srcRoots.map`, `JSON.stringify`, `this.vault.invalidate`, `this.reset`, `this.storage?.get`, `fileStorage.load`, `isRecord`, `isProjectHealthIndex`, `console.warn`, `isProjectHealthSources`, `value.sources.some`, `this.sources.has`, `this.sources.set`, `isProjectHealthSnapshot`, `this.sources.keys`, `projectHealthBucket`, `this.bucketMembers.get`, `members.add`, `this.bucketMembers.set`, `Date.now`, `this.needsReconciliation`, `this.getCacheRefreshMs`, `this.vault.recheck`, `this.sourceInventory.load`, `this.loadIndex`, `issuesByFile.get`, `issues.push`, `issuesByFile.set`, `sourceFiles.filter`, `mapVaultFiles`, `filesToCheck.entries`, `versions.set`, `sourceFiles.entries`, `signal?.throwIfAborted`, `previousSources.next`, `this.sources.get`, `versions.has`, `reports.push`, `sources.set`, `versions.get`, `pairedMarkdownPath`, `index.hashesByPath.get`, `linksJsonByFile.get`, `index.linkAudit.checkedByFile.get`, `linksJsonByFile.set`, `sameVersion`, `hashContent`, `fs.readFile`, `this.vault.readContent`, `auditCurrentDoc`, `changedSources.push`, `changedPaths.add`, `sourceSet.has`, `prepareProjectHealthBuckets`, `Array.from`, `this.writeQueue.then`, `write.then`, `sources.has`, `members.delete`, `this.bucketMembers.delete`, `updateProjectHealthReport`, `createProjectHealthReport`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:1ceb0ae36c6f0d510dffc12b62de34e0c78e02e574618482085d27222e06404a -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review. Observed throw messages: `Project health cache changed during the audit.`.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:a035af859c41292d84c985beb5b82adc4983cbaee994020abff5f230c0859e40 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `../config`, `node:path`, `vscode`, `../config/sourceEntries`, `../fileSync/markdown/obsidianLinkUpdates`, `node:fs/promises`, `../fileSync/markdown/documentationHealth`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:92341f4b24b4e921432ddfc3bb5d9a8f859485d433d79da0bb41d24ce2303dc9 -->



---
<br>
<br>

<!-- odm:excluded-functions:W1siYXVkaXRQcm9qZWN0SGVhbHRoIiwiIyBhdWRpdFByb2plY3RIZWFsdGhcbi0tLVxuPCEtLSBpZDpmdW5jdGlvbkRlc2NyaXB0aW9uIC0tPlxuQXVkaXRzIHRoZSBvdmVyYWxsIGRvY3VtZW50YXRpb24gaGVhbHRoIG9mIHRoZSBwcm9qZWN0LCBpbmNsdWRpbmcgc291cmNlIGZpbGVzIGFuZCB0aGVpciBwYWlyZWQgbWFya2Rvd24gZG9jdW1lbnRhdGlvbi5cbjwhLS0gL2lkOmZ1bmN0aW9uRGVzY3JpcHRpb24gLS0-XG4jIyBBcmd1bWVudHNcbi0tLVxuPCEtLSBpZDpleHRlbmRzIC0tPlxuXG48IS0tIC9pZDpleHRlbmRzIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlIC0tPlxuPHRhYmxlPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWRlciAtLT5cbjx0cj5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFkZXIubmFtZSAtLT5cbjx0aCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-TmFtZTwvdGg-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmhlYWRlci5uYW1lIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWRlci50eXBlIC0tPlxuPHRoIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPlR5cGU8L3RoPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIudHlwZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFkZXIucmVxdWlyZWQgLS0-XG48dGggc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-UmVxdWlyZWQ8L3RoPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIucmVxdWlyZWQgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuaGVhZGVyLmRlZmF1bHQgLS0-XG48dGggc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-RGVmYXVsdDwvdGg-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmhlYWRlci5kZWZhdWx0IC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWRlci5kZXNjcmlwdGlvbiAtLT5cbjx0aCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-RGVzY3JpcHRpb248L3RoPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIuZGVzY3JpcHRpb24gLS0-XG48L3RyPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuc2lnbmFsIC0tPlxuPHRyPlxuPCEtLSBpZDpwcm9wc1RhYmxlLnNpZ25hbC5uYW1lIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTtcIj48Y29kZT5zaWduYWw8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUuc2lnbmFsLm5hbWUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuc2lnbmFsLnR5cGUgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-QWJvcnRTaWduYWwgfCB1bmRlZmluZWQ8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUuc2lnbmFsLnR5cGUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuc2lnbmFsLnJlcSAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj48Y29kZT5mYWxzZTwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5zaWduYWwucmVxIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLnNpZ25hbC5kZWZhdWx0IC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPi08L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUuc2lnbmFsLmRlZmF1bHQgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuc2lnbmFsLmRlc2NpcHRpb24gLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPk9wdGlvbmFsIGFib3J0IHNpZ25hbCB0byBjYW5jZWwgdGhlIGF1ZGl0LjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLnNpZ25hbC5kZXNjaXB0aW9uIC0tPlxuPC90cj5cbjwhLS0gL2lkOnByb3BzVGFibGUuc2lnbmFsIC0tPlxuPC90YWJsZT5cbjwhLS0gL2lkOnByb3BzVGFibGUgLS0-XG5cbjwhLS0gaWQ6cmV0dXJucyAtLT5cbiMjIyBSZXR1cm5zOiBQcm9taXNlJmx0O1Byb2plY3RIZWFsdGhSZXBvcnQmZ3Q7XG48IS0tIC9pZDpyZXR1cm5zIC0tPlxuPCEtLSBpZDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzIC0tPlxuVGhlIGFnZ3JlZ2F0ZWQgaGVhbHRoIHJlcG9ydCBmb3IgdGhlIGVudGlyZSBwcm9qZWN0LlxuPCEtLSAvaWQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlscyAtLT5cbjwhLS0gb2RtOmZ1bmN0aW9uLWRldGFpbC1oYXNoOmZ1bmN0aW9uLXJldHVybkRldGFpbHM6YzI0MzU3OTczZTFmZjU4OWM4NzFhYzk5NjdjZDdkYWQ5NmQ3YzRjMGVmMzhjYjYxOWU2YjFkYjZiZTkxZjM5NSAtLT5cblxuPCEtLSBpZDpleGFtcGxlIC0tPlxuIyMjIFVzYWdlIGV4YW1wbGVcblxuYGBgdHNcbi8vIFJ1biBpbnNpZGUgYW4gYXN5bmMgZnVuY3Rpb24uXG4vLyBSZXBsYWNlIGFyZ3VtZW50IHBsYWNlaG9sZGVycyB3aXRoIHZhbHVlcyBmcm9tIHlvdXIgYXBwbGljYXRpb24uXG4vLyBzaWduYWw6IEFib3J0U2lnbmFsIHwgdW5kZWZpbmVkIChvcHRpb25hbCkgLSBPcHRpb25hbCBhYm9ydCBzaWduYWwgdG8gY2FuY2VsIHRoZSBhdWRpdC5cbmNvbnN0IHJlc3VsdCA9IGF3YWl0IGF1ZGl0UHJvamVjdEhlYWx0aChzaWduYWwpO1xuLy8gcmVzdWx0OiBQcm9qZWN0SGVhbHRoUmVwb3J0XG5gYGBcbjwhLS0gL2lkOmV4YW1wbGUgLS0-XG48IS0tIG9kbTpleGFtcGxlLWhhc2g6NTJjZDNiZDMxMjRmNzEwNzhjMzc2NTAwZDcxZTA4MjEyMDNmZmFlYzM2YWVhYTY0MTZiNmRlZjI1NTM4NWMyMCAtLT5cblxuIyMjIFNpZGUgZWZmZWN0c1xuXG48IS0tIGlkOmZ1bmN0aW9uLXNpZGVFZmZlY3RzIC0tPlxuTmVlZHMgcmV2aWV3LiBPYnNlcnZlZCBjYWxsczogYG5ldyBQcm9qZWN0SGVhbHRoQ2FjaGUoKS5hdWRpdGAuXG48IS0tIC9pZDpmdW5jdGlvbi1zaWRlRWZmZWN0cyAtLT5cbjwhLS0gb2RtOmZ1bmN0aW9uLWRldGFpbC1oYXNoOmZ1bmN0aW9uLXNpZGVFZmZlY3RzOjQ3MjI2NGNmYmI5YmU4Y2UxNTQ5Nzk0ZjdkODVmNWNhNzlkYzFiMDdjNzk4OTM2OGViNjE3Y2E4MWM0Y2Y1NTcgLS0-XG5cbiMjIyBGYWlsdXJlIGJlaGF2aW9yXG5cbjwhLS0gaWQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yIC0tPlxuTmVlZHMgcmV2aWV3LlxuPCEtLSAvaWQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yIC0tPlxuPCEtLSBvZG06ZnVuY3Rpb24tZGV0YWlsLWhhc2g6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yOmMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIgLS0-XG5cbiMjIyBFbnZpcm9ubWVudFxuXG48IS0tIGlkOmZ1bmN0aW9uLWVudmlyb25tZW50IC0tPlxuTmVlZHMgcmV2aWV3LlxuPCEtLSAvaWQ6ZnVuY3Rpb24tZW52aXJvbm1lbnQgLS0-XG48IS0tIG9kbTpmdW5jdGlvbi1kZXRhaWwtaGFzaDpmdW5jdGlvbi1lbnZpcm9ubWVudDpjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIC0tPlxuXG5cbi0tLVxuPGJyPlxuPGJyPlxuXG5cbiJdLFsiYXVkaXRDdXJyZW50RG9jdW1lbnQiLCIjIGF1ZGl0Q3VycmVudERvY3VtZW50XG4tLS1cbjwhLS0gaWQ6ZnVuY3Rpb25EZXNjcmlwdGlvbiAtLT5cbkF1ZGl0cyB0aGUgY3VycmVudCBkb2N1bWVudGF0aW9uIGZvciBhIHNvdXJjZSBmaWxlLCBjaGVja2luZyBmb3IgbWlzc2luZyBvciBpbmNvbXBsZXRlIEpTRG9jIGNvbW1lbnRzIGFuZCBwYWlyZWQgbWFya2Rvd24gZG9jdW1lbnRhdGlvbi5cbjwhLS0gL2lkOmZ1bmN0aW9uRGVzY3JpcHRpb24gLS0-XG48IS0tIG9kbTpkZXNjcmlwdGlvbi1oYXNoOjk3YmE4OWQ0ZDRmMzQ0ZjZhYTViMGFmOGFiNzZiOTY4Zjc5NGIwMjUzNzgwNGUxNzg2YTAwMTc2Njc1MmFiN2IgLS0-XG4jIyBBcmd1bWVudHNcbi0tLVxuPCEtLSBpZDpleHRlbmRzIC0tPlxuXG48IS0tIC9pZDpleHRlbmRzIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlIC0tPlxuPHRhYmxlPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWRlciAtLT5cbjx0cj5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFkZXIubmFtZSAtLT5cbjx0aCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-TmFtZTwvdGg-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmhlYWRlci5uYW1lIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWRlci50eXBlIC0tPlxuPHRoIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPlR5cGU8L3RoPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIudHlwZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFkZXIucmVxdWlyZWQgLS0-XG48dGggc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-UmVxdWlyZWQ8L3RoPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIucmVxdWlyZWQgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuaGVhZGVyLmRlZmF1bHQgLS0-XG48dGggc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-RGVmYXVsdDwvdGg-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmhlYWRlci5kZWZhdWx0IC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWRlci5kZXNjcmlwdGlvbiAtLT5cbjx0aCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-RGVzY3JpcHRpb248L3RoPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIuZGVzY3JpcHRpb24gLS0-XG48L3RyPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuc291cmNlUGF0aCAtLT5cbjx0cj5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5zb3VyY2VQYXRoLm5hbWUgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPjxjb2RlPnNvdXJjZVBhdGg8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUuc291cmNlUGF0aC5uYW1lIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLnNvdXJjZVBhdGgudHlwZSAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj48Y29kZT5zdHJpbmc8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUuc291cmNlUGF0aC50eXBlIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLnNvdXJjZVBhdGgucmVxIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPnRydWU8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUuc291cmNlUGF0aC5yZXEgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuc291cmNlUGF0aC5kZWZhdWx0IC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPi08L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUuc291cmNlUGF0aC5kZWZhdWx0IC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLnNvdXJjZVBhdGguZGVzY2lwdGlvbiAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-VGhlIHBhdGggdG8gdGhlIHNvdXJjZSBmaWxlIGJlaW5nIGF1ZGl0ZWQuPC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUuc291cmNlUGF0aC5kZXNjaXB0aW9uIC0tPlxuPC90cj5cbjwhLS0gL2lkOnByb3BzVGFibGUuc291cmNlUGF0aCAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5tYXJrZG93blBhdGggLS0-XG48dHI-XG48IS0tIGlkOnByb3BzVGFibGUubWFya2Rvd25QYXRoLm5hbWUgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPjxjb2RlPm1hcmtkb3duUGF0aDwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5tYXJrZG93blBhdGgubmFtZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5tYXJrZG93blBhdGgudHlwZSAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj48Y29kZT5zdHJpbmc8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUubWFya2Rvd25QYXRoLnR5cGUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUubWFya2Rvd25QYXRoLnJlcSAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj48Y29kZT50cnVlPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLm1hcmtkb3duUGF0aC5yZXEgLS0-XG48IS0tIGlkOnByb3BzVGFibGUubWFya2Rvd25QYXRoLmRlZmF1bHQgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-LTwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5tYXJrZG93blBhdGguZGVmYXVsdCAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5tYXJrZG93blBhdGguZGVzY2lwdGlvbiAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-VGhlIHBhdGggdG8gdGhlIHBhaXJlZCBtYXJrZG93biBkb2N1bWVudGF0aW9uIGZpbGUuPC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUubWFya2Rvd25QYXRoLmRlc2NpcHRpb24gLS0-XG48L3RyPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5tYXJrZG93blBhdGggLS0-XG48IS0tIGlkOnByb3BzVGFibGUubWFya2Rvd24gLS0-XG48dHI-XG48IS0tIGlkOnByb3BzVGFibGUubWFya2Rvd24ubmFtZSAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-PGNvZGU-bWFya2Rvd248L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUubWFya2Rvd24ubmFtZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5tYXJrZG93bi50eXBlIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPnN0cmluZyB8IHVuZGVmaW5lZDwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5tYXJrZG93bi50eXBlIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLm1hcmtkb3duLnJlcSAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj48Y29kZT50cnVlPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLm1hcmtkb3duLnJlcSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5tYXJrZG93bi5kZWZhdWx0IC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPi08L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUubWFya2Rvd24uZGVmYXVsdCAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5tYXJrZG93bi5kZXNjaXB0aW9uIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTtcIj5UaGUgY29udGVudCBvZiB0aGUgcGFpcmVkIG1hcmtkb3duIGRvY3VtZW50YXRpb24gZmlsZSwgaWYgYXZhaWxhYmxlLjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLm1hcmtkb3duLmRlc2NpcHRpb24gLS0-XG48L3RyPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5tYXJrZG93biAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5kb2N1bWVudGF0aW9uUm9vdCAtLT5cbjx0cj5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5kb2N1bWVudGF0aW9uUm9vdC5uYW1lIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTtcIj48Y29kZT5kb2N1bWVudGF0aW9uUm9vdDwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5kb2N1bWVudGF0aW9uUm9vdC5uYW1lIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmRvY3VtZW50YXRpb25Sb290LnR5cGUgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-c3RyaW5nPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmRvY3VtZW50YXRpb25Sb290LnR5cGUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuZG9jdW1lbnRhdGlvblJvb3QucmVxIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPnRydWU8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUuZG9jdW1lbnRhdGlvblJvb3QucmVxIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmRvY3VtZW50YXRpb25Sb290LmRlZmF1bHQgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-LTwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5kb2N1bWVudGF0aW9uUm9vdC5kZWZhdWx0IC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmRvY3VtZW50YXRpb25Sb290LmRlc2NpcHRpb24gLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPlRoZSByb290IGRpcmVjdG9yeSBvZiB0aGUgZG9jdW1lbnRhdGlvbi48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5kb2N1bWVudGF0aW9uUm9vdC5kZXNjaXB0aW9uIC0tPlxuPC90cj5cbjwhLS0gL2lkOnByb3BzVGFibGUuZG9jdW1lbnRhdGlvblJvb3QgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuZG9jdW1lbnRzIC0tPlxuPHRyPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmRvY3VtZW50cy5uYW1lIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTtcIj48Y29kZT5kb2N1bWVudHM8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUuZG9jdW1lbnRzLm5hbWUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuZG9jdW1lbnRzLnR5cGUgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-TWFya2Rvd25GaWxlQ29udGVudFtdPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmRvY3VtZW50cy50eXBlIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmRvY3VtZW50cy5yZXEgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-dHJ1ZTwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5kb2N1bWVudHMucmVxIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmRvY3VtZW50cy5kZWZhdWx0IC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPi08L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUuZG9jdW1lbnRzLmRlZmF1bHQgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuZG9jdW1lbnRzLmRlc2NpcHRpb24gLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPlRoZSBjb2xsZWN0aW9uIG9mIG1hcmtkb3duIGZpbGUgY29udGVudHMuPC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUuZG9jdW1lbnRzLmRlc2NpcHRpb24gLS0-XG48L3RyPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5kb2N1bWVudHMgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuYXZhaWxhYmxlRmlsZXMgLS0-XG48dHI-XG48IS0tIGlkOnByb3BzVGFibGUuYXZhaWxhYmxlRmlsZXMubmFtZSAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-PGNvZGU-YXZhaWxhYmxlRmlsZXM8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUuYXZhaWxhYmxlRmlsZXMubmFtZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5hdmFpbGFibGVGaWxlcy50eXBlIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPnN0cmluZ1tdPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmF2YWlsYWJsZUZpbGVzLnR5cGUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuYXZhaWxhYmxlRmlsZXMucmVxIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPnRydWU8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUuYXZhaWxhYmxlRmlsZXMucmVxIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmF2YWlsYWJsZUZpbGVzLmRlZmF1bHQgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-LTwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5hdmFpbGFibGVGaWxlcy5kZWZhdWx0IC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmF2YWlsYWJsZUZpbGVzLmRlc2NpcHRpb24gLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPlRoZSBsaXN0IG9mIGF2YWlsYWJsZSBkb2N1bWVudGF0aW9uIGZpbGVzLjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmF2YWlsYWJsZUZpbGVzLmRlc2NpcHRpb24gLS0-XG48L3RyPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5hdmFpbGFibGVGaWxlcyAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS52YXVsdFJvb3QgLS0-XG48dHI-XG48IS0tIGlkOnByb3BzVGFibGUudmF1bHRSb290Lm5hbWUgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPjxjb2RlPnZhdWx0Um9vdDwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS52YXVsdFJvb3QubmFtZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS52YXVsdFJvb3QudHlwZSAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj48Y29kZT5zdHJpbmc8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUudmF1bHRSb290LnR5cGUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUudmF1bHRSb290LnJlcSAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj48Y29kZT5mYWxzZTwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS52YXVsdFJvb3QucmVxIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLnZhdWx0Um9vdC5kZWZhdWx0IC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPmRvY3VtZW50YXRpb25Sb290PC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLnZhdWx0Um9vdC5kZWZhdWx0IC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLnZhdWx0Um9vdC5kZXNjaXB0aW9uIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTtcIj5UaGUgcm9vdCBkaXJlY3Rvcnkgb2YgdGhlIHZhdWx0LCBkZWZhdWx0cyB0byB0aGUgZG9jdW1lbnRhdGlvbiByb290LjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLnZhdWx0Um9vdC5kZXNjaXB0aW9uIC0tPlxuPC90cj5cbjwhLS0gL2lkOnByb3BzVGFibGUudmF1bHRSb290IC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLnByb2plY3RMaW5rQXVkaXQgLS0-XG48dHI-XG48IS0tIGlkOnByb3BzVGFibGUucHJvamVjdExpbmtBdWRpdC5uYW1lIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTtcIj48Y29kZT5wcm9qZWN0TGlua0F1ZGl0PC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLnByb2plY3RMaW5rQXVkaXQubmFtZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5wcm9qZWN0TGlua0F1ZGl0LnR5cGUgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-RG9jdW1lbnRhdGlvbkxpbmtBdWRpdCB8IHVuZGVmaW5lZDwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5wcm9qZWN0TGlua0F1ZGl0LnR5cGUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUucHJvamVjdExpbmtBdWRpdC5yZXEgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-ZmFsc2U8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUucHJvamVjdExpbmtBdWRpdC5yZXEgLS0-XG48IS0tIGlkOnByb3BzVGFibGUucHJvamVjdExpbmtBdWRpdC5kZWZhdWx0IC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPi08L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUucHJvamVjdExpbmtBdWRpdC5kZWZhdWx0IC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLnByb2plY3RMaW5rQXVkaXQuZGVzY2lwdGlvbiAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-T3B0aW9uYWwgcHJvamVjdCBsaW5rIGF1ZGl0IGluZm9ybWF0aW9uLjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLnByb2plY3RMaW5rQXVkaXQuZGVzY2lwdGlvbiAtLT5cbjwvdHI-XG48IS0tIC9pZDpwcm9wc1RhYmxlLnByb2plY3RMaW5rQXVkaXQgLS0-XG48IS0tIGlkOnByb3BzVGFibGUubGlua0NhY2hlIC0tPlxuPHRyPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmxpbmtDYWNoZS5uYW1lIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTtcIj48Y29kZT5saW5rQ2FjaGU8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUubGlua0NhY2hlLm5hbWUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUubGlua0NhY2hlLnR5cGUgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-RG9jdW1lbnRhdGlvbkxpbmtDYWNoZSB8IHVuZGVmaW5lZDwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5saW5rQ2FjaGUudHlwZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5saW5rQ2FjaGUucmVxIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPmZhbHNlPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmxpbmtDYWNoZS5yZXEgLS0-XG48IS0tIGlkOnByb3BzVGFibGUubGlua0NhY2hlLmRlZmF1bHQgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-LTwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5saW5rQ2FjaGUuZGVmYXVsdCAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5saW5rQ2FjaGUuZGVzY2lwdGlvbiAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-T3B0aW9uYWwgY2FjaGUgZm9yIGRvY3VtZW50YXRpb24gbGlua3MuPC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUubGlua0NhY2hlLmRlc2NpcHRpb24gLS0-XG48L3RyPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5saW5rQ2FjaGUgLS0-XG48L3RhYmxlPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZSAtLT5cblxuPCEtLSBpZDpyZXR1cm5zIC0tPlxuIyMjIFJldHVybnM6IERvY3VtZW50YXRpb25IZWFsdGhSZXBvcnRcbjwhLS0gL2lkOnJldHVybnMgLS0-XG48IS0tIGlkOmZ1bmN0aW9uLXJldHVybkRldGFpbHMgLS0-XG5UaGUgaGVhbHRoIHJlcG9ydCBmb3IgdGhlIGN1cnJlbnQgZG9jdW1lbnRhdGlvbiBvZiB0aGUgc291cmNlIGZpbGUuXG48IS0tIC9pZDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzIC0tPlxuPCEtLSBvZG06ZnVuY3Rpb24tZGV0YWlsLWhhc2g6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsczo4MDFkZDNhYjdmMGM2MzM5MWIxMzcyNzFjMWJjYmM5ZmM5OTU0ZTJmYWVmOGUxMTZiNmRlOTkyNWM4ZTY2NWJlIC0tPlxuXG48IS0tIGlkOmV4YW1wbGUgLS0-XG4jIyMgVXNhZ2UgZXhhbXBsZVxuXG5gYGB0c1xuLy8gUmVwbGFjZSBhcmd1bWVudCBwbGFjZWhvbGRlcnMgd2l0aCB2YWx1ZXMgZnJvbSB5b3VyIGFwcGxpY2F0aW9uLlxuY29uc3QgcmVzdWx0ID0gYXVkaXRDdXJyZW50RG9jdW1lbnQoc291cmNlUGF0aCwgbWFya2Rvd25QYXRoLCBtYXJrZG93biwgZG9jdW1lbnRhdGlvblJvb3QsIGRvY3VtZW50cywgYXZhaWxhYmxlRmlsZXMsIHZhdWx0Um9vdCwgcHJvamVjdExpbmtBdWRpdCwgbGlua0NhY2hlKTtcbi8vIHJlc3VsdDogRG9jdW1lbnRhdGlvbkhlYWx0aFJlcG9ydFxuYGBgXG48IS0tIC9pZDpleGFtcGxlIC0tPlxuPCEtLSBvZG06ZXhhbXBsZS1oYXNoOjQ4ZjI2MTA1ZTI1ZTE4YTJkOTFhZDFkNDE5ODE3ZjcxNTljZDdhY2QwOTRhNDJiOTcxMzI3ODhjMGRjMjY2MzggLS0-XG5cbiMjIyBTaWRlIGVmZmVjdHNcblxuPCEtLSBpZDpmdW5jdGlvbi1zaWRlRWZmZWN0cyAtLT5cbk5lZWRzIHJldmlldy4gT2JzZXJ2ZWQgY2FsbHM6IGBnZXRTb3VyY2VGaWxlYCwgYGdldEV4cG9ydGVkRnVuY3Rpb25zYCwgYGluc3BlY3RGdW5jdGlvblNlY3Rpb25zYCwgYGZ1bmN0aW9ucy5tYXBgLCBgZnVuY3Rpb25zLmZpbHRlcmAsIGBkb2N1bWVudGVkRnVuY3Rpb25zLmZpbHRlcmAsIGBnZXRGdW5jdGlvbkRlc2NyaXB0aW9uKG5vZGUpLnRyaW1gLCBgZ2V0RnVuY3Rpb25EZXNjcmlwdGlvbmAsIGBmaW5kaW5ncy5wdXNoYCwgYE1hdGgubWF4YCwgYG5vZGUuZ2V0U3RhcnRMaW5lTnVtYmVyYCwgYG5vZGUuZ2V0U3RhcnRgLCBgZ2V0UGFyYW1ldGVyRGVzY3JpcHRpb25DaGVja3NgLCBgaGFzUmV0dXJuRGVzY3JpcHRpb25gLCBgc2VjdGlvbnM_LmdldGAsIGBnZXRDb250cmFjdEZpbmRpbmdzYCwgYGhhc1VzYWdlRXhhbXBsZWAsIGBmaW5kaW5ncy51bnNoaWZ0YCwgYHBhdGguYmFzZW5hbWVgLCBgaW5zcGVjdERvY3VtZW50YXRpb25MaW5rc2AsIGBkb2N1bWVudHMuZmlsdGVyYCwgYGF2YWlsYWJsZUZpbGVzLmluY2x1ZGVzYCwgYGxpbmtBdWRpdC5pc3N1ZXMuZmlsdGVyYCwgYGxpbmtBdWRpdC5jaGVja2VkQnlGaWxlLmdldGAsIGBwYXRoLnJlc29sdmVgLCBgY2FsY3VsYXRlRG9jdW1lbnRhdGlvbkhlYWx0aFNjb3JlYC5cbjwhLS0gL2lkOmZ1bmN0aW9uLXNpZGVFZmZlY3RzIC0tPlxuPCEtLSBvZG06ZnVuY3Rpb24tZGV0YWlsLWhhc2g6ZnVuY3Rpb24tc2lkZUVmZmVjdHM6MmRmNzMwOGRjMGQwYWRhMWRhNzJmNjM1MWRhNjA4MWRlYWVhYmU2OTM3MzMzMWU0N2IzZTE3NWIzMTFiZWJkMSAtLT5cblxuIyMjIEZhaWx1cmUgYmVoYXZpb3JcblxuPCEtLSBpZDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3IgLS0-XG5OZWVkcyByZXZpZXcuXG48IS0tIC9pZDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3IgLS0-XG48IS0tIG9kbTpmdW5jdGlvbi1kZXRhaWwtaGFzaDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3I6YzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiAtLT5cblxuIyMjIEVudmlyb25tZW50XG5cbjwhLS0gaWQ6ZnVuY3Rpb24tZW52aXJvbm1lbnQgLS0-XG5OZWVkcyByZXZpZXcuIE9ic2VydmVkIGltcG9ydHM6IGAuLi9maWxlU3luYy90c1BhcnNpbmdgLCBgLi4vY29uZmlnYCwgYC4uL2ZpbGVTeW5jL21hcmtkb3duL2RvY3VtZW50YXRpb25IZWFsdGhgLCBgLi4vZmlsZVN5bmMvdHNQYXJzaW5nL2pzRG9jSGVhbHRoYCwgYC4uL2ZpbGVTeW5jL21hcmtkb3duL2Z1bmN0aW9uRGV0YWlsc2AsIGAuLi9maWxlU3luYy9tYXJrZG93bi91c2FnZUV4YW1wbGVgLCBgbm9kZTpwYXRoYC5cbjwhLS0gL2lkOmZ1bmN0aW9uLWVudmlyb25tZW50IC0tPlxuPCEtLSBvZG06ZnVuY3Rpb24tZGV0YWlsLWhhc2g6ZnVuY3Rpb24tZW52aXJvbm1lbnQ6ZjA4ODRjODIyOGEyOGE0ZWNjODU1NzcwNzE1NjE3ZjMzZGRkZThhOWM0NzhjY2IzOWQ5Y2RiYjc5ODY4MmEwZSAtLT5cblxuIyMjIEJ1Z3NcblxuXG4tLS1cbjxicj5cbjxicj5cblxuXG4iXSxbImF1ZGl0RG9jdW1lbnRhdGlvbiIsIiMgYXVkaXREb2N1bWVudGF0aW9uXG4tLS1cbjwhLS0gaWQ6ZnVuY3Rpb25EZXNjcmlwdGlvbiAtLT5cbkF1ZGl0cyB0aGUgZG9jdW1lbnRhdGlvbiBmb3IgYWxsIHNvdXJjZSBmaWxlcyBhbmQgdGhlaXIgcGFpcmVkIG1hcmtkb3duIGRvY3VtZW50YXRpb24uXG5UaGlzIHdpbGwgY2hlY2sgZm9yIG1pc3Npbmcgb3IgaW5jb21wbGV0ZSBKU0RvYyBjb21tZW50cyBhbmQgYnJva2VuIGludGVybmFsIGxpbmtzLlxuPCEtLSAvaWQ6ZnVuY3Rpb25EZXNjcmlwdGlvbiAtLT5cbjwhLS0gb2RtOmRlc2NyaXB0aW9uLWhhc2g6NTE4MmQwYWVhOTU3ODUzZmIzOWQ4NGJlN2I1ODBlMmE5MTExNWQ0YTEwODVmZDA0ODgyZDdhMTc1MjBjNDI0NyAtLT5cblxuPCEtLSBpZDpyZXR1cm5zIC0tPlxuIyMjIFJldHVybnM6IFByb21pc2UmbHQ7dm9pZCZndDtcbjwhLS0gL2lkOnJldHVybnMgLS0-XG48IS0tIGlkOmZ1bmN0aW9uLXJldHVybkRldGFpbHMgLS0-XG5BIHByb21pc2UgdGhhdCByZXNvbHZlcyB3aGVuIHRoZSBhdWRpdCBpcyBjb21wbGV0ZS5cbjwhLS0gL2lkOmZ1bmN0aW9uLXJldHVybkRldGFpbHMgLS0-XG48IS0tIG9kbTpmdW5jdGlvbi1kZXRhaWwtaGFzaDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzOmFiYWEzNTk1YWM1YmY1NTAwNTZhYTk5NTljNzgxZTJjOWY1YWYxMDUyZWNiZDhlMjNjNmMyZGQyZDJhODliODggLS0-XG5cbjwhLS0gaWQ6ZXhhbXBsZSAtLT5cbiMjIyBVc2FnZSBleGFtcGxlXG5cbmBgYHRzXG4vLyBSdW4gaW5zaWRlIGFuIGFzeW5jIGZ1bmN0aW9uLlxuYXdhaXQgYXVkaXREb2N1bWVudGF0aW9uKCk7XG5gYGBcbjwhLS0gL2lkOmV4YW1wbGUgLS0-XG48IS0tIG9kbTpleGFtcGxlLWhhc2g6NjUzODcyZDE5ZDlmY2E1NTE0MTNkMTI2OWE3NTI0YzczZmM3YTRjY2EwY2JjMzhkZjFhMzE3MDM5ZWE5MTJkOCAtLT5cblxuIyMjIFNpZGUgZWZmZWN0c1xuXG48IS0tIGlkOmZ1bmN0aW9uLXNpZGVFZmZlY3RzIC0tPlxuTmVlZHMgcmV2aWV3LiBPYnNlcnZlZCBjYWxsczogYGdldFdhdGNoZXJDb25maWdgLCBgdnNjb2RlLndpbmRvdy5zaG93V2FybmluZ01lc3NhZ2VgLCBgdnNjb2RlLndpbmRvdy53aXRoUHJvZ3Jlc3NgLlxuPCEtLSAvaWQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHMgLS0-XG48IS0tIG9kbTpmdW5jdGlvbi1kZXRhaWwtaGFzaDpmdW5jdGlvbi1zaWRlRWZmZWN0czo1NTY5OGU1YzczOThhZDQyZDA4NTIxNzk5M2E5YTQ4MDRjNTNiMDBmY2FkNTdjYjE5OGQ5Mjg3MTY2NzY0YTRiIC0tPlxuXG4jIyMgRmFpbHVyZSBiZWhhdmlvclxuXG48IS0tIGlkOmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvciAtLT5cbk5lZWRzIHJldmlldy5cbjwhLS0gL2lkOmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvciAtLT5cbjwhLS0gb2RtOmZ1bmN0aW9uLWRldGFpbC1oYXNoOmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvcjpjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIC0tPlxuXG4jIyMgRW52aXJvbm1lbnRcblxuPCEtLSBpZDpmdW5jdGlvbi1lbnZpcm9ubWVudCAtLT5cbk5lZWRzIHJldmlldy4gT2JzZXJ2ZWQgaW1wb3J0czogYC4uL2NvbmZpZ2AsIGB2c2NvZGVgLCBgbm9kZTpwYXRoYCwgYC4uL2NvbmZpZy9zb3VyY2VFbnRyaWVzYCwgYC4uL2ZpbGVTeW5jL21hcmtkb3duL29ic2lkaWFuTGlua1VwZGF0ZXNgLCBgbm9kZTpmcy9wcm9taXNlc2AsIGAuLi9maWxlU3luYy9tYXJrZG93bi9kb2N1bWVudGF0aW9uSGVhbHRoYC5cbjwhLS0gL2lkOmZ1bmN0aW9uLWVudmlyb25tZW50IC0tPlxuPCEtLSBvZG06ZnVuY3Rpb24tZGV0YWlsLWhhc2g6ZnVuY3Rpb24tZW52aXJvbm1lbnQ6YjE4ZjBmNjlhNjI1ZTJjZDYwZjA4ZjJkYTA5YzkzOWRhNzk5YjU0ZTgxYTAxNDhjYTQyOWUxMDQ1OGI2ZmExNCAtLT5cblxuIyMjIEJ1Z3NcblxuXG4tLS1cbjxicj5cbjxicj5cblxuXG4iXV0 -->
<!-- component-type:generic -->

<!-- odm:generated-baseline:eyJbXCJhdWRpdEN1cnJlbnREb2N1bWVudFwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjVmMDk5ZTQ0N2MxMGY5Njg5NTAxMzI5ZTgyZDA0MTVmNWRkMWJmNzI1OWFjNDViMDAzY2I2ODU2YmVlNTAyNjUiLCJzZWxlY3RlZCI6IjVmMDk5ZTQ0N2MxMGY5Njg5NTAxMzI5ZTgyZDA0MTVmNWRkMWJmNzI1OWFjNDViMDAzY2I2ODU2YmVlNTAyNjUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJhdWRpdEN1cnJlbnREb2N1bWVudFwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiI5N2JhODlkNGQ0ZjM0NGY2YWE1YjBhZjhhYjc2Yjk2OGY3OTRiMDI1Mzc4MDRlMTc4NmEwMDE3NjY3NTJhYjdiIiwic2VsZWN0ZWQiOiI5N2JhODlkNGQ0ZjM0NGY2YWE1YjBhZjhhYjc2Yjk2OGY3OTRiMDI1Mzc4MDRlMTc4NmEwMDE3NjY3NTJhYjdiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYXVkaXRDdXJyZW50RG9jdW1lbnRcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJhdWRpdEN1cnJlbnREb2N1bWVudFwiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYXVkaXRDdXJyZW50RG9jdW1lbnRcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJhdWRpdEN1cnJlbnREb2N1bWVudFwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI4NDc3MTgwYWQ5OTczOTZjY2VkNzM1OWM3MGNlMWI4MzljNzBjNjAyZTI0ZTY4NGRiMDlmZmI0NTNmNWE4YWFkIiwic2VsZWN0ZWQiOiI4NDc3MTgwYWQ5OTczOTZjY2VkNzM1OWM3MGNlMWI4MzljNzBjNjAyZTI0ZTY4NGRiMDlmZmI0NTNmNWE4YWFkIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYXVkaXRDdXJyZW50RG9jdW1lbnRcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJhdWRpdEN1cnJlbnREb2N1bWVudFwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiI2ZmM0Y2Y4NjZkZDE3MzRmMGY0Y2NiMmE3MjY4NTlmZTVmNDc3ZjI5NTg2MTM3NjhkZDM3ZDA1NGU5NTVmYzE1Iiwic2VsZWN0ZWQiOiI2ZmM0Y2Y4NjZkZDE3MzRmMGY0Y2NiMmE3MjY4NTlmZTVmNDc3ZjI5NTg2MTM3NjhkZDM3ZDA1NGU5NTVmYzE1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYXVkaXRDdXJyZW50RG9jdW1lbnRcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJhdWRpdEN1cnJlbnREb2N1bWVudFwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI4MDFkZDNhYjdmMGM2MzM5MWIxMzcyNzFjMWJjYmM5ZmM5OTU0ZTJmYWVmOGUxMTZiNmRlOTkyNWM4ZTY2NWJlIiwic2VsZWN0ZWQiOiI4MDFkZDNhYjdmMGM2MzM5MWIxMzcyNzFjMWJjYmM5ZmM5OTU0ZTJmYWVmOGUxMTZiNmRlOTkyNWM4ZTY2NWJlIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYXVkaXRDdXJyZW50RG9jdW1lbnRcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJhdWRpdEN1cnJlbnREb2N1bWVudFwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiI0OGYyNjEwNWUyNWUxOGEyZDkxYWQxZDQxOTgxN2Y3MTU5Y2Q3YWNkMDk0YTQyYjk3MTMyNzg4YzBkYzI2NjM4Iiwic2VsZWN0ZWQiOiI0OGYyNjEwNWUyNWUxOGEyZDkxYWQxZDQxOTgxN2Y3MTU5Y2Q3YWNkMDk0YTQyYjk3MTMyNzg4YzBkYzI2NjM4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYXVkaXRDdXJyZW50RG9jdW1lbnRcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJhdWRpdEN1cnJlbnREb2N1bWVudFwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMmRmNzMwOGRjMGQwYWRhMWRhNzJmNjM1MWRhNjA4MWRlYWVhYmU2OTM3MzMzMWU0N2IzZTE3NWIzMTFiZWJkMSIsInNlbGVjdGVkIjoiMmRmNzMwOGRjMGQwYWRhMWRhNzJmNjM1MWRhNjA4MWRlYWVhYmU2OTM3MzMzMWU0N2IzZTE3NWIzMTFiZWJkMSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImF1ZGl0Q3VycmVudERvY3VtZW50XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImF1ZGl0Q3VycmVudERvY3VtZW50XCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImF1ZGl0Q3VycmVudERvY3VtZW50XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJhdWRpdEN1cnJlbnREb2N1bWVudFwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiZjA4ODRjODIyOGEyOGE0ZWNjODU1NzcwNzE1NjE3ZjMzZGRkZThhOWM0NzhjY2IzOWQ5Y2RiYjc5ODY4MmEwZSIsInNlbGVjdGVkIjoiZjA4ODRjODIyOGEyOGE0ZWNjODU1NzcwNzE1NjE3ZjMzZGRkZThhOWM0NzhjY2IzOWQ5Y2RiYjc5ODY4MmEwZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImF1ZGl0Q3VycmVudERvY3VtZW50XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsInNlbGVjdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImF1ZGl0RG9jdW1lbnRhdGlvblwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjcxOTgwYzE2Mzc0YWRkYTQ1NWY1YmMyNzQ2OTJmNTMyOTg2MzYxOTg1YjI5MDA2OTJmZjVlODBhYmRjOTllMjkiLCJzZWxlY3RlZCI6IjcxOTgwYzE2Mzc0YWRkYTQ1NWY1YmMyNzQ2OTJmNTMyOTg2MzYxOTg1YjI5MDA2OTJmZjVlODBhYmRjOTllMjkiLCJjb25maXJtZWQiOnRydWV9LCJbXCJhdWRpdERvY3VtZW50YXRpb25cIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiNTE4MmQwYWVhOTU3ODUzZmIzOWQ4NGJlN2I1ODBlMmE5MTExNWQ0YTEwODVmZDA0ODgyZDdhMTc1MjBjNDI0NyIsInNlbGVjdGVkIjoiNTE4MmQwYWVhOTU3ODUzZmIzOWQ4NGJlN2I1ODBlMmE5MTExNWQ0YTEwODVmZDA0ODgyZDdhMTc1MjBjNDI0NyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImF1ZGl0RG9jdW1lbnRhdGlvblwiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImF1ZGl0RG9jdW1lbnRhdGlvblwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiI1M2Q3ODlhMDcyOWYzNGI4MWJkMzZlMDhmNTdjYTMwZjg2YmM0NjIyNzQzMzVhOTIxMjUzZWZlM2IxMmZmZTI3Iiwic2VsZWN0ZWQiOiI1M2Q3ODlhMDcyOWYzNGI4MWJkMzZlMDhmNTdjYTMwZjg2YmM0NjIyNzQzMzVhOTIxMjUzZWZlM2IxMmZmZTI3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYXVkaXREb2N1bWVudGF0aW9uXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYXVkaXREb2N1bWVudGF0aW9uXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6ImFiYWEzNTk1YWM1YmY1NTAwNTZhYTk5NTljNzgxZTJjOWY1YWYxMDUyZWNiZDhlMjNjNmMyZGQyZDJhODliODgiLCJzZWxlY3RlZCI6ImFiYWEzNTk1YWM1YmY1NTAwNTZhYTk5NTljNzgxZTJjOWY1YWYxMDUyZWNiZDhlMjNjNmMyZGQyZDJhODliODgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJhdWRpdERvY3VtZW50YXRpb25cIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJhdWRpdERvY3VtZW50YXRpb25cIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiNjUzODcyZDE5ZDlmY2E1NTE0MTNkMTI2OWE3NTI0YzczZmM3YTRjY2EwY2JjMzhkZjFhMzE3MDM5ZWE5MTJkOCIsInNlbGVjdGVkIjoiNjUzODcyZDE5ZDlmY2E1NTE0MTNkMTI2OWE3NTI0YzczZmM3YTRjY2EwY2JjMzhkZjFhMzE3MDM5ZWE5MTJkOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImF1ZGl0RG9jdW1lbnRhdGlvblwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImF1ZGl0RG9jdW1lbnRhdGlvblwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiNTU2OThlNWM3Mzk4YWQ0MmQwODUyMTc5OTNhOWE0ODA0YzUzYjAwZmNhZDU3Y2IxOThkOTI4NzE2Njc2NGE0YiIsInNlbGVjdGVkIjoiNTU2OThlNWM3Mzk4YWQ0MmQwODUyMTc5OTNhOWE0ODA0YzUzYjAwZmNhZDU3Y2IxOThkOTI4NzE2Njc2NGE0YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImF1ZGl0RG9jdW1lbnRhdGlvblwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJhdWRpdERvY3VtZW50YXRpb25cIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYXVkaXREb2N1bWVudGF0aW9uXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJhdWRpdERvY3VtZW50YXRpb25cIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImIxOGYwZjY5YTYyNWUyY2Q2MGYwOGYyZGEwOWM5MzlkYTc5OWI1NGU4MWEwMTQ4Y2E0MjllMTA0NThiNmZhMTQiLCJzZWxlY3RlZCI6ImIxOGYwZjY5YTYyNWUyY2Q2MGYwOGYyZGEwOWM5MzlkYTc5OWI1NGU4MWEwMTQ4Y2E0MjllMTA0NThiNmZhMTQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJhdWRpdERvY3VtZW50YXRpb25cIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4Iiwic2VsZWN0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENhY2hlLmNsZWFyXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiZTVmMTVjZDBkYWRmZTBmZTViY2I5NGJlZmQyMGRjMjdkZDE4YzIxOTllMjA2OTY4MjY5MGEzNjJmNzg1NjczOSIsInNlbGVjdGVkIjoiZTVmMTVjZDBkYWRmZTBmZTViY2I5NGJlZmQyMGRjMjdkZDE4YzIxOTllMjA2OTY4MjY5MGEzNjJmNzg1NjczOSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDYWNoZS5jbGVhclwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiIyNjg1MzhjZWVhZWQ0MTFjN2EzZGNmYjYwYzQwNzJiYjQ5ZmI0ZmZkNjFkYzMyZjk4N2JmYTcwZDMxMmQ0OTRhIiwic2VsZWN0ZWQiOiIyNjg1MzhjZWVhZWQ0MTFjN2EzZGNmYjYwYzQwNzJiYjQ5ZmI0ZmZkNjFkYzMyZjk4N2JmYTcwZDMxMmQ0OTRhIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENhY2hlLmNsZWFyXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENhY2hlLmNsZWFyXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjM2ODRkNDNlNTRhZTliNDEyZDFhMWFhNWIzODdmMWM1N2VmZjJjMDM2OGY4MmIyZDk2NzI5YWY2ZDJmN2YyMTEiLCJzZWxlY3RlZCI6IjM2ODRkNDNlNTRhZTliNDEyZDFhMWFhNWIzODdmMWM1N2VmZjJjMDM2OGY4MmIyZDk2NzI5YWY2ZDJmN2YyMTEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ2FjaGUuY2xlYXJcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ2FjaGUuY2xlYXJcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDYWNoZS5jbGVhclwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDYWNoZS5jbGVhclwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiI2MzdkOTEzNmE5NzdiN2M5NDFhZjkwOTc3MjZjM2VkZGQ5ZDA0YTdkMTE2M2EzOWZiNTljNjVhYjFiMjZjODU5Iiwic2VsZWN0ZWQiOiI2MzdkOTEzNmE5NzdiN2M5NDFhZjkwOTc3MjZjM2VkZGQ5ZDA0YTdkMTE2M2EzOWZiNTljNjVhYjFiMjZjODU5IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENhY2hlLmNsZWFyXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENhY2hlLmNsZWFyXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJiYjMyNGVmMGQxOWY2MTA4MzNkNjZkMWZkNmIzNzI2ODgwMjZlYTc3MTQ1MGI4OWMxMzk4OThmNjhiYWQzYmRmIiwic2VsZWN0ZWQiOiJiYjMyNGVmMGQxOWY2MTA4MzNkNjZkMWZkNmIzNzI2ODgwMjZlYTc3MTQ1MGI4OWMxMzk4OThmNjhiYWQzYmRmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENhY2hlLmNsZWFyXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDYWNoZS5jbGVhclwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ2FjaGUuY2xlYXJcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDYWNoZS5jbGVhclwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDYWNoZS5jbGVhclwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJzZWxlY3RlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ2FjaGUuaW52YWxpZGF0ZVNvdXJjZVwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjU4MjJlODBjOGQ3M2Q3NWFmZDVlMTVjODEwMTA2OTRiYjJlMjg3NmJlZDg1M2VmYzI0YmNmMjk4YjQ2ZGViY2YiLCJzZWxlY3RlZCI6IjU4MjJlODBjOGQ3M2Q3NWFmZDVlMTVjODEwMTA2OTRiYjJlMjg3NmJlZDg1M2VmYzI0YmNmMjk4YjQ2ZGViY2YiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ2FjaGUuaW52YWxpZGF0ZVNvdXJjZVwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiI1NDdjMWRiODJlMTVmMjY2OGVjYTRhOTc3MDE0M2I4MDg2YmFmMjVmYjJjYzQwNGZhODA2N2JiMzQwMWI2NjEzIiwic2VsZWN0ZWQiOiI1NDdjMWRiODJlMTVmMjY2OGVjYTRhOTc3MDE0M2I4MDg2YmFmMjVmYjJjYzQwNGZhODA2N2JiMzQwMWI2NjEzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENhY2hlLmludmFsaWRhdGVTb3VyY2VcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ2FjaGUuaW52YWxpZGF0ZVNvdXJjZVwiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENhY2hlLmludmFsaWRhdGVTb3VyY2VcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ2FjaGUuaW52YWxpZGF0ZVNvdXJjZVwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiJjZjlkZTY0MDFiZjUyMmQ4OWNjNDliZTFlMDBhOGViMzVlYzQ4ZWQ4Mjk2MzYxMzVmOTQxNjUyZmU0YjJkMTBlIiwic2VsZWN0ZWQiOiJjZjlkZTY0MDFiZjUyMmQ4OWNjNDliZTFlMDBhOGViMzVlYzQ4ZWQ4Mjk2MzYxMzVmOTQxNjUyZmU0YjJkMTBlIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENhY2hlLmludmFsaWRhdGVTb3VyY2VcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ2FjaGUuaW52YWxpZGF0ZVNvdXJjZVwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIzNjg0ZDQzZTU0YWU5YjQxMmQxYTFhYTViMzg3ZjFjNTdlZmYyYzAzNjhmODJiMmQ5NjcyOWFmNmQyZjdmMjExIiwic2VsZWN0ZWQiOiIzNjg0ZDQzZTU0YWU5YjQxMmQxYTFhYTViMzg3ZjFjNTdlZmYyYzAzNjhmODJiMmQ5NjcyOWFmNmQyZjdmMjExIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENhY2hlLmludmFsaWRhdGVTb3VyY2VcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ2FjaGUuaW52YWxpZGF0ZVNvdXJjZVwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENhY2hlLmludmFsaWRhdGVTb3VyY2VcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ2FjaGUuaW52YWxpZGF0ZVNvdXJjZVwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJhYmYyMWRkM2U2YTQ2NWEwOGZjZWE3OGFhODYxNDYyYmVkOTViYzdhOGY1MjQ5OThhMGNlYzdhMjNlMDBlOWEzIiwic2VsZWN0ZWQiOiJhYmYyMWRkM2U2YTQ2NWEwOGZjZWE3OGFhODYxNDYyYmVkOTViYzdhOGY1MjQ5OThhMGNlYzdhMjNlMDBlOWEzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENhY2hlLmludmFsaWRhdGVTb3VyY2VcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ2FjaGUuaW52YWxpZGF0ZVNvdXJjZVwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiOWZlMTZjZGZjZTg4YmFjZjBiNDQ4ZDZlMTU5ZGI5ZmMwYzZlZTI5OGRlYTEwMjFjNThkMDZkZTI2Njg0NDUxZiIsInNlbGVjdGVkIjoiOWZlMTZjZGZjZTg4YmFjZjBiNDQ4ZDZlMTU5ZGI5ZmMwYzZlZTI5OGRlYTEwMjFjNThkMDZkZTI2Njg0NDUxZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDYWNoZS5pbnZhbGlkYXRlU291cmNlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDYWNoZS5pbnZhbGlkYXRlU291cmNlXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDYWNoZS5pbnZhbGlkYXRlU291cmNlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ2FjaGUuaW52YWxpZGF0ZVNvdXJjZVwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiZjkxYjllYTk3MGIyYjE2YzkwYjgwMTg2MTRjOTQzMDNlNzVjZjlkY2E1OTU5MWJhMTgyNjNmOTI5YTljY2Q2ZiIsInNlbGVjdGVkIjoiZjkxYjllYTk3MGIyYjE2YzkwYjgwMTg2MTRjOTQzMDNlNzVjZjlkY2E1OTU5MWJhMTgyNjNmOTI5YTljY2Q2ZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDYWNoZS5pbnZhbGlkYXRlU291cmNlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsInNlbGVjdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDYWNoZS5pbnZhbGlkYXRlTGlua3NcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiI1ZWM1MWRmZjcwY2FiNDM2MTQ5MTBlODQ5MWUzMzVjY2I0M2ZhMDRiMGQxZjc1NzcwNzNjNzU2Njg4ZTI3YzQ2Iiwic2VsZWN0ZWQiOiI1ZWM1MWRmZjcwY2FiNDM2MTQ5MTBlODQ5MWUzMzVjY2I0M2ZhMDRiMGQxZjc1NzcwNzNjNzU2Njg4ZTI3YzQ2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENhY2hlLmludmFsaWRhdGVMaW5rc1wiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiI1NGMyNmIxODZjMmZiNzdkMWQ2ZTZiOTA3MWJlNTcxYzE5ZjI4NzNmZmM3YjJiOTkxYTAyYTJmYTRlNzI1MDA1Iiwic2VsZWN0ZWQiOiI1NGMyNmIxODZjMmZiNzdkMWQ2ZTZiOTA3MWJlNTcxYzE5ZjI4NzNmZmM3YjJiOTkxYTAyYTJmYTRlNzI1MDA1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENhY2hlLmludmFsaWRhdGVMaW5rc1wiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDYWNoZS5pbnZhbGlkYXRlTGlua3NcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDYWNoZS5pbnZhbGlkYXRlTGlua3NcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ2FjaGUuaW52YWxpZGF0ZUxpbmtzXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijg3NGMzYjVmZTU1MjMzYTYyNzIyZmNlMzg0NjUwNjllZWU3Y2ZiMmM3MmM3OTVhY2RlMWUwY2E0MjEwMDc0ZmQiLCJzZWxlY3RlZCI6Ijg3NGMzYjVmZTU1MjMzYTYyNzIyZmNlMzg0NjUwNjllZWU3Y2ZiMmM3MmM3OTVhY2RlMWUwY2E0MjEwMDc0ZmQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ2FjaGUuaW52YWxpZGF0ZUxpbmtzXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENhY2hlLmludmFsaWRhdGVMaW5rc1wiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIzNjg0ZDQzZTU0YWU5YjQxMmQxYTFhYTViMzg3ZjFjNTdlZmYyYzAzNjhmODJiMmQ5NjcyOWFmNmQyZjdmMjExIiwic2VsZWN0ZWQiOiIzNjg0ZDQzZTU0YWU5YjQxMmQxYTFhYTViMzg3ZjFjNTdlZmYyYzAzNjhmODJiMmQ5NjcyOWFmNmQyZjdmMjExIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENhY2hlLmludmFsaWRhdGVMaW5rc1wiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDYWNoZS5pbnZhbGlkYXRlTGlua3NcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDYWNoZS5pbnZhbGlkYXRlTGlua3NcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ2FjaGUuaW52YWxpZGF0ZUxpbmtzXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6ImU2Y2ZkMzQzY2Y4NTA4ZGE2Yjg4NTlhN2U4NTBkYTNkZjllNWYxNDM0MzE2MmFlNzU1ZDM3MzAzZTIzNDNhY2QiLCJzZWxlY3RlZCI6ImU2Y2ZkMzQzY2Y4NTA4ZGE2Yjg4NTlhN2U4NTBkYTNkZjllNWYxNDM0MzE2MmFlNzU1ZDM3MzAzZTIzNDNhY2QiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ2FjaGUuaW52YWxpZGF0ZUxpbmtzXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENhY2hlLmludmFsaWRhdGVMaW5rc1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiYTk1NGJkMmNkNGZkNzFjOGZmZjJjMGQ0ZDVmYjBhYWY3NzMyODg3MDRhM2NiMWNmMmUzMWYwOWQ0YzJlMDY0MyIsInNlbGVjdGVkIjoiYTk1NGJkMmNkNGZkNzFjOGZmZjJjMGQ0ZDVmYjBhYWY3NzMyODg3MDRhM2NiMWNmMmUzMWYwOWQ0YzJlMDY0MyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDYWNoZS5pbnZhbGlkYXRlTGlua3NcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENhY2hlLmludmFsaWRhdGVMaW5rc1wiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ2FjaGUuaW52YWxpZGF0ZUxpbmtzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ2FjaGUuaW52YWxpZGF0ZUxpbmtzXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJmOTFiOWVhOTcwYjJiMTZjOTBiODAxODYxNGM5NDMwM2U3NWNmOWRjYTU5NTkxYmExODI2M2Y5MjlhOWNjZDZmIiwic2VsZWN0ZWQiOiJmOTFiOWVhOTcwYjJiMTZjOTBiODAxODYxNGM5NDMwM2U3NWNmOWRjYTU5NTkxYmExODI2M2Y5MjlhOWNjZDZmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENhY2hlLmludmFsaWRhdGVMaW5rc1wiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJzZWxlY3RlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ2FjaGUuYXVkaXRcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiJmNWU2YjAwNzRlMmJjMmE1NThmYzE1ZjE1OWMzYTFmNGRlMjU0Y2Q0MGI3ZTA4Y2Y1MDQ1NmJkNWYzMDQyODVmIiwic2VsZWN0ZWQiOiJmNWU2YjAwNzRlMmJjMmE1NThmYzE1ZjE1OWMzYTFmNGRlMjU0Y2Q0MGI3ZTA4Y2Y1MDQ1NmJkNWYzMDQyODVmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENhY2hlLmF1ZGl0XCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImU5ZTQ0NWJmNjkyN2U0MTUwN2FlNTlkZTZiZjY4ZjdhYjNhZjA1MWEwN2Y5YTg0ZjQzZDE3YTNjNTVhMmM1ZDYiLCJzZWxlY3RlZCI6ImU5ZTQ0NWJmNjkyN2U0MTUwN2FlNTlkZTZiZjY4ZjdhYjNhZjA1MWEwN2Y5YTg0ZjQzZDE3YTNjNTVhMmM1ZDYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ2FjaGUuYXVkaXRcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ2FjaGUuYXVkaXRcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDYWNoZS5hdWRpdFwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDYWNoZS5hdWRpdFwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI4ZWNjYjQ4OGY2MjI3MWZiOWMxODYzZmRhMzE5OTU0ZjRjYzYyNGRiNTBkOGVlZTVhMTI2NTMzYTMyZWU2ZmIxIiwic2VsZWN0ZWQiOiI4ZWNjYjQ4OGY2MjI3MWZiOWMxODYzZmRhMzE5OTU0ZjRjYzYyNGRiNTBkOGVlZTVhMTI2NTMzYTMyZWU2ZmIxIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENhY2hlLmF1ZGl0XCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENhY2hlLmF1ZGl0XCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjdkYmJjZWFiMjRlNWRiNDdkYWM5YTg5YTQ4MjU1NWI4OWI2YWI1NmEyNjEwZTdkNDNhMThhODk5NTU2NDEzMjUiLCJzZWxlY3RlZCI6IjdkYmJjZWFiMjRlNWRiNDdkYWM5YTg5YTQ4MjU1NWI4OWI2YWI1NmEyNjEwZTdkNDNhMThhODk5NTU2NDEzMjUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ2FjaGUuYXVkaXRcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ2FjaGUuYXVkaXRcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiYzI0MzU3OTczZTFmZjU4OWM4NzFhYzk5NjdjZDdkYWQ5NmQ3YzRjMGVmMzhjYjYxOWU2YjFkYjZiZTkxZjM5NSIsInNlbGVjdGVkIjoiYzI0MzU3OTczZTFmZjU4OWM4NzFhYzk5NjdjZDdkYWQ5NmQ3YzRjMGVmMzhjYjYxOWU2YjFkYjZiZTkxZjM5NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDYWNoZS5hdWRpdFwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDYWNoZS5hdWRpdFwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiI4Yzc1M2Y3ZGUyOGMxOTJhZjhlOGJjMzdlNjRlYmJiNDI3ZTJmZmM1ZDNhYTBlNWQ4M2NmMjBjZDdjNzkwMjVkIiwic2VsZWN0ZWQiOiI4Yzc1M2Y3ZGUyOGMxOTJhZjhlOGJjMzdlNjRlYmJiNDI3ZTJmZmM1ZDNhYTBlNWQ4M2NmMjBjZDdjNzkwMjVkIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENhY2hlLmF1ZGl0XCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENhY2hlLmF1ZGl0XCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIxY2ViMGFlMzZjNmYwZDUxMGRmZmMxMmI2MmRlMzRlMGM3OGUwMmU1NzQ2MTg0ODIwODVkMjcyMjJlMDY0MDRhIiwic2VsZWN0ZWQiOiIxY2ViMGFlMzZjNmYwZDUxMGRmZmMxMmI2MmRlMzRlMGM3OGUwMmU1NzQ2MTg0ODIwODVkMjcyMjJlMDY0MDRhIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENhY2hlLmF1ZGl0XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDYWNoZS5hdWRpdFwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImEwMzVhZjg1OWM0MTI5MmQ4NGM5ODViZWI1YjgyYWRjNDk4M2NiYWVlOTk0MDIwYWJmZjVmMjMwYzA4NTllNDAiLCJzZWxlY3RlZCI6ImEwMzVhZjg1OWM0MTI5MmQ4NGM5ODViZWI1YjgyYWRjNDk4M2NiYWVlOTk0MDIwYWJmZjVmMjMwYzA4NTllNDAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ2FjaGUuYXVkaXRcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDYWNoZS5hdWRpdFwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiOTIzNDFmNGIyNGI0ZTkyMTQzMmRkZmMzYmI1ZDlhOGY4NTk0ODVkNDMzZDc5ZGEwYmI0MWQyNGNlMjMwM2RjOSIsInNlbGVjdGVkIjoiOTIzNDFmNGIyNGI0ZTkyMTQzMmRkZmMzYmI1ZDlhOGY4NTk0ODVkNDMzZDc5ZGEwYmI0MWQyNGNlMjMwM2RjOSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDYWNoZS5hdWRpdFwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjY2NzVmMDlkNDgwYjA4ZGQ3MmZmOTJjZWU3ZTBkMmZmYjMxOGEzODcyZjc2OWY0NTU5ZjUwOTU3MzJmMjQwYjkiLCJzZWxlY3RlZCI6IjY2NzVmMDlkNDgwYjA4ZGQ3MmZmOTJjZWU3ZTBkMmZmYjMxOGEzODcyZjc2OWY0NTU5ZjUwOTU3MzJmMjQwYjkiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ29udHJvbGxlci5pbnZhbGlkYXRlU291cmNlXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiZDk4YTUwZDU1OGE2NjA0YzMxZmEyZTMzYjFhYmZjNzMzZjQ0ZDRlOGMwNWExNGZmMmQ4ZWNkNWM2MzhkZjFhZiIsInNlbGVjdGVkIjoiZDk4YTUwZDU1OGE2NjA0YzMxZmEyZTMzYjFhYmZjNzMzZjQ0ZDRlOGMwNWExNGZmMmQ4ZWNkNWM2MzhkZjFhZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDb250cm9sbGVyLmludmFsaWRhdGVTb3VyY2VcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiMzY1NTJiMWQwZWVlMGU2OWFmZDRlMmM3Y2ZlYmQzYmZjYmFiYWYxYWY1NGJmYTkwYTgwOWQwOTE2MTBmZTM3MiIsInNlbGVjdGVkIjoiMzY1NTJiMWQwZWVlMGU2OWFmZDRlMmM3Y2ZlYmQzYmZjYmFiYWYxYWY1NGJmYTkwYTgwOWQwOTE2MTBmZTM3MiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDb250cm9sbGVyLmludmFsaWRhdGVTb3VyY2VcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ29udHJvbGxlci5pbnZhbGlkYXRlU291cmNlXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ29udHJvbGxlci5pbnZhbGlkYXRlU291cmNlXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENvbnRyb2xsZXIuaW52YWxpZGF0ZVNvdXJjZVwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI4NGFhODJhZGZkNzY3NGZlNTEwMjY0NGFiYWMyZWE1MzFmMjk4YzAyNzY2NzU5MzQxNWM2ODcxOTc5YjgwNzcxIiwic2VsZWN0ZWQiOiI4NGFhODJhZGZkNzY3NGZlNTEwMjY0NGFiYWMyZWE1MzFmMjk4YzAyNzY2NzU5MzQxNWM2ODcxOTc5YjgwNzcxIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENvbnRyb2xsZXIuaW52YWxpZGF0ZVNvdXJjZVwiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDb250cm9sbGVyLmludmFsaWRhdGVTb3VyY2VcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMzY4NGQ0M2U1NGFlOWI0MTJkMWExYWE1YjM4N2YxYzU3ZWZmMmMwMzY4ZjgyYjJkOTY3MjlhZjZkMmY3ZjIxMSIsInNlbGVjdGVkIjoiMzY4NGQ0M2U1NGFlOWI0MTJkMWExYWE1YjM4N2YxYzU3ZWZmMmMwMzY4ZjgyYjJkOTY3MjlhZjZkMmY3ZjIxMSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDb250cm9sbGVyLmludmFsaWRhdGVTb3VyY2VcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ29udHJvbGxlci5pbnZhbGlkYXRlU291cmNlXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6IjQ0NWJlNTRkNDhhMmU2Mjk0MzY5Yzg0YzYxY2QwOTI5MjA5ZDRlMTA4NDUzNjE1OWJkZjcwMDJiZGRmZTA5NGIiLCJzZWxlY3RlZCI6IjQ0NWJlNTRkNDhhMmU2Mjk0MzY5Yzg0YzYxY2QwOTI5MjA5ZDRlMTA4NDUzNjE1OWJkZjcwMDJiZGRmZTA5NGIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ29udHJvbGxlci5pbnZhbGlkYXRlU291cmNlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENvbnRyb2xsZXIuaW52YWxpZGF0ZVNvdXJjZVwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJhYmYyMWRkM2U2YTQ2NWEwOGZjZWE3OGFhODYxNDYyYmVkOTViYzdhOGY1MjQ5OThhMGNlYzdhMjNlMDBlOWEzIiwic2VsZWN0ZWQiOiJhYmYyMWRkM2U2YTQ2NWEwOGZjZWE3OGFhODYxNDYyYmVkOTViYzdhOGY1MjQ5OThhMGNlYzdhMjNlMDBlOWEzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENvbnRyb2xsZXIuaW52YWxpZGF0ZVNvdXJjZVwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDb250cm9sbGVyLmludmFsaWRhdGVTb3VyY2VcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6ImIzMWMzYWU0OWNiZTdmOTZkMDZmMmNmYzg4Y2JmYjM5NmU2ZjJjN2I2MjZjN2ZjMWZiYzU1MmIzYmZlZDFlYzIiLCJzZWxlY3RlZCI6ImIzMWMzYWU0OWNiZTdmOTZkMDZmMmNmYzg4Y2JmYjM5NmU2ZjJjN2I2MjZjN2ZjMWZiYzU1MmIzYmZlZDFlYzIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ29udHJvbGxlci5pbnZhbGlkYXRlU291cmNlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDb250cm9sbGVyLmludmFsaWRhdGVTb3VyY2VcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENvbnRyb2xsZXIuaW52YWxpZGF0ZVNvdXJjZVwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENvbnRyb2xsZXIuaW52YWxpZGF0ZVNvdXJjZVwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiZjkxYjllYTk3MGIyYjE2YzkwYjgwMTg2MTRjOTQzMDNlNzVjZjlkY2E1OTU5MWJhMTgyNjNmOTI5YTljY2Q2ZiIsInNlbGVjdGVkIjoiZjkxYjllYTk3MGIyYjE2YzkwYjgwMTg2MTRjOTQzMDNlNzVjZjlkY2E1OTU5MWJhMTgyNjNmOTI5YTljY2Q2ZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDb250cm9sbGVyLmludmFsaWRhdGVTb3VyY2VcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4Iiwic2VsZWN0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENvbnRyb2xsZXIuaW52YWxpZGF0ZUxpbmtzXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiNDYyMGFkMzM1MWYxNTUyMmRhZDQ0MzJlNjZhOWM3NzA1MjYyNGQzZDQ2ZjNkYmQyNjJjNTE2NzU2MThkM2NhZSIsInNlbGVjdGVkIjoiNDYyMGFkMzM1MWYxNTUyMmRhZDQ0MzJlNjZhOWM3NzA1MjYyNGQzZDQ2ZjNkYmQyNjJjNTE2NzU2MThkM2NhZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDb250cm9sbGVyLmludmFsaWRhdGVMaW5rc1wiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiIxNDg5ZWM5Y2FiZjJmMjFlNzk5ODZmOWQ3Mjg4NTFhOGVmMzBhOGVkZDQxNTgwZjA1ODdmNTEzM2Y1MWMwZjIxIiwic2VsZWN0ZWQiOiIxNDg5ZWM5Y2FiZjJmMjFlNzk5ODZmOWQ3Mjg4NTFhOGVmMzBhOGVkZDQxNTgwZjA1ODdmNTEzM2Y1MWMwZjIxIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENvbnRyb2xsZXIuaW52YWxpZGF0ZUxpbmtzXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENvbnRyb2xsZXIuaW52YWxpZGF0ZUxpbmtzXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ29udHJvbGxlci5pbnZhbGlkYXRlTGlua3NcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ29udHJvbGxlci5pbnZhbGlkYXRlTGlua3NcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiODRhYTgyYWRmZDc2NzRmZTUxMDI2NDRhYmFjMmVhNTMxZjI5OGMwMjc2Njc1OTM0MTVjNjg3MTk3OWI4MDc3MSIsInNlbGVjdGVkIjoiODRhYTgyYWRmZDc2NzRmZTUxMDI2NDRhYmFjMmVhNTMxZjI5OGMwMjc2Njc1OTM0MTVjNjg3MTk3OWI4MDc3MSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDb250cm9sbGVyLmludmFsaWRhdGVMaW5rc1wiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDb250cm9sbGVyLmludmFsaWRhdGVMaW5rc1wiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIzNjg0ZDQzZTU0YWU5YjQxMmQxYTFhYTViMzg3ZjFjNTdlZmYyYzAzNjhmODJiMmQ5NjcyOWFmNmQyZjdmMjExIiwic2VsZWN0ZWQiOiIzNjg0ZDQzZTU0YWU5YjQxMmQxYTFhYTViMzg3ZjFjNTdlZmYyYzAzNjhmODJiMmQ5NjcyOWFmNmQyZjdmMjExIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENvbnRyb2xsZXIuaW52YWxpZGF0ZUxpbmtzXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENvbnRyb2xsZXIuaW52YWxpZGF0ZUxpbmtzXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ29udHJvbGxlci5pbnZhbGlkYXRlTGlua3NcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ29udHJvbGxlci5pbnZhbGlkYXRlTGlua3NcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiZTZjZmQzNDNjZjg1MDhkYTZiODg1OWE3ZTg1MGRhM2RmOWU1ZjE0MzQzMTYyYWU3NTVkMzczMDNlMjM0M2FjZCIsInNlbGVjdGVkIjoiZTZjZmQzNDNjZjg1MDhkYTZiODg1OWE3ZTg1MGRhM2RmOWU1ZjE0MzQzMTYyYWU3NTVkMzczMDNlMjM0M2FjZCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDb250cm9sbGVyLmludmFsaWRhdGVMaW5rc1wiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDb250cm9sbGVyLmludmFsaWRhdGVMaW5rc1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMTBkYzI1YzlmNGY1N2Y5NmQwNTJkZTg2YTE2MjYzYWFkNDdjZTcxZmUyNjU1ZjliNGVjMDQwZDEwOTc3OTBlYSIsInNlbGVjdGVkIjoiMTBkYzI1YzlmNGY1N2Y5NmQwNTJkZTg2YTE2MjYzYWFkNDdjZTcxZmUyNjU1ZjliNGVjMDQwZDEwOTc3OTBlYSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDb250cm9sbGVyLmludmFsaWRhdGVMaW5rc1wiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ29udHJvbGxlci5pbnZhbGlkYXRlTGlua3NcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENvbnRyb2xsZXIuaW52YWxpZGF0ZUxpbmtzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ29udHJvbGxlci5pbnZhbGlkYXRlTGlua3NcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImY5MWI5ZWE5NzBiMmIxNmM5MGI4MDE4NjE0Yzk0MzAzZTc1Y2Y5ZGNhNTk1OTFiYTE4MjYzZjkyOWE5Y2NkNmYiLCJzZWxlY3RlZCI6ImY5MWI5ZWE5NzBiMmIxNmM5MGI4MDE4NjE0Yzk0MzAzZTc1Y2Y5ZGNhNTk1OTFiYTE4MjYzZjkyOWE5Y2NkNmYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ29udHJvbGxlci5pbnZhbGlkYXRlTGlua3NcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4Iiwic2VsZWN0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENvbnRyb2xsZXIuY2xlYXJcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiI4N2EyNjQ4OTdkOGY5NWUzYThhNjJhMjY2MmEzMTFhYjlmYmRhNzA5NTI2YTE2YjEwMmEzMzg5OTMxYTVmOTgzIiwic2VsZWN0ZWQiOiI4N2EyNjQ4OTdkOGY5NWUzYThhNjJhMjY2MmEzMTFhYjlmYmRhNzA5NTI2YTE2YjEwMmEzMzg5OTMxYTVmOTgzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENvbnRyb2xsZXIuY2xlYXJcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiNDBjYzg3YWJlNmQ5MDRiMDAxYjhmOGQ2NGQ1Y2VmM2I0ZWU5YjNjYzY2Yzc4OTFkY2VmMDgxNTY3YTBiZDNiNyIsInNlbGVjdGVkIjoiNDBjYzg3YWJlNmQ5MDRiMDAxYjhmOGQ2NGQ1Y2VmM2I0ZWU5YjNjYzY2Yzc4OTFkY2VmMDgxNTY3YTBiZDNiNyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDb250cm9sbGVyLmNsZWFyXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENvbnRyb2xsZXIuY2xlYXJcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMzY4NGQ0M2U1NGFlOWI0MTJkMWExYWE1YjM4N2YxYzU3ZWZmMmMwMzY4ZjgyYjJkOTY3MjlhZjZkMmY3ZjIxMSIsInNlbGVjdGVkIjoiMzY4NGQ0M2U1NGFlOWI0MTJkMWExYWE1YjM4N2YxYzU3ZWZmMmMwMzY4ZjgyYjJkOTY3MjlhZjZkMmY3ZjIxMSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDb250cm9sbGVyLmNsZWFyXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENvbnRyb2xsZXIuY2xlYXJcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDb250cm9sbGVyLmNsZWFyXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENvbnRyb2xsZXIuY2xlYXJcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiNjM3ZDkxMzZhOTc3YjdjOTQxYWY5MDk3NzI2YzNlZGRkOWQwNGE3ZDExNjNhMzlmYjU5YzY1YWIxYjI2Yzg1OSIsInNlbGVjdGVkIjoiNjM3ZDkxMzZhOTc3YjdjOTQxYWY5MDk3NzI2YzNlZGRkOWQwNGE3ZDExNjNhMzlmYjU5YzY1YWIxYjI2Yzg1OSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDb250cm9sbGVyLmNsZWFyXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENvbnRyb2xsZXIuY2xlYXJcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjRlZDdiMmU0ODdiM2U1NmM4ZDVhZWZmYmY3NjkwZjhiMzk3ZmViYzU5NGU1YmI4YTY4ZTdjMmNjMTAyYTYwYjYiLCJzZWxlY3RlZCI6IjRlZDdiMmU0ODdiM2U1NmM4ZDVhZWZmYmY3NjkwZjhiMzk3ZmViYzU5NGU1YmI4YTY4ZTdjMmNjMTAyYTYwYjYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ29udHJvbGxlci5jbGVhclwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ29udHJvbGxlci5jbGVhclwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ29udHJvbGxlci5jbGVhclwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENvbnRyb2xsZXIuY2xlYXJcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImY5MWI5ZWE5NzBiMmIxNmM5MGI4MDE4NjE0Yzk0MzAzZTc1Y2Y5ZGNhNTk1OTFiYTE4MjYzZjkyOWE5Y2NkNmYiLCJzZWxlY3RlZCI6ImY5MWI5ZWE5NzBiMmIxNmM5MGI4MDE4NjE0Yzk0MzAzZTc1Y2Y5ZGNhNTk1OTFiYTE4MjYzZjkyOWE5Y2NkNmYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ29udHJvbGxlci5jbGVhclwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJzZWxlY3RlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ29udHJvbGxlci5zY2hlZHVsZVwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6ImYwODQwMDA1ZDEyMzEzOWVjOGVhNzEyN2JlYzc2YWM4Yjg2ZTgwZTU5YTMwYzhmZWUzNDRjNjQ5NzNlNDcxY2UiLCJzZWxlY3RlZCI6ImYwODQwMDA1ZDEyMzEzOWVjOGVhNzEyN2JlYzc2YWM4Yjg2ZTgwZTU5YTMwYzhmZWUzNDRjNjQ5NzNlNDcxY2UiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ29udHJvbGxlci5zY2hlZHVsZVwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiIwNjZlMzYzODRiZTZhZTBhNWJkOTUzMGE1NGQ2YWYyY2VlMGIxN2YzOTliYmQ4MmQxOGFjZTNkMDYwMWUxMzZjIiwic2VsZWN0ZWQiOiIwNjZlMzYzODRiZTZhZTBhNWJkOTUzMGE1NGQ2YWYyY2VlMGIxN2YzOTliYmQ4MmQxOGFjZTNkMDYwMWUxMzZjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENvbnRyb2xsZXIuc2NoZWR1bGVcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ29udHJvbGxlci5zY2hlZHVsZVwiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENvbnRyb2xsZXIuc2NoZWR1bGVcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ29udHJvbGxlci5zY2hlZHVsZVwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiJkMzM1OTkyMWU4NTYxZDkzMzFiZTUzZGIwN2I3ZDMyMDk1YjdjNjMzOTA3NzQwZTEzZjBjMzMxY2MxN2JkN2IzIiwic2VsZWN0ZWQiOiJkMzM1OTkyMWU4NTYxZDkzMzFiZTUzZGIwN2I3ZDMyMDk1YjdjNjMzOTA3NzQwZTEzZjBjMzMxY2MxN2JkN2IzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENvbnRyb2xsZXIuc2NoZWR1bGVcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ29udHJvbGxlci5zY2hlZHVsZVwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIzNjg0ZDQzZTU0YWU5YjQxMmQxYTFhYTViMzg3ZjFjNTdlZmYyYzAzNjhmODJiMmQ5NjcyOWFmNmQyZjdmMjExIiwic2VsZWN0ZWQiOiIzNjg0ZDQzZTU0YWU5YjQxMmQxYTFhYTViMzg3ZjFjNTdlZmYyYzAzNjhmODJiMmQ5NjcyOWFmNmQyZjdmMjExIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENvbnRyb2xsZXIuc2NoZWR1bGVcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ29udHJvbGxlci5zY2hlZHVsZVwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENvbnRyb2xsZXIuc2NoZWR1bGVcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ29udHJvbGxlci5zY2hlZHVsZVwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIzYjk3ODE3OWY4NTlmOWQwNzVkOGZlNjBjN2ZhYjE1ZmNmNzgwMDcxMGM0NGJlOGU3ZDAwMWFiYmI1NDJiNGNmIiwic2VsZWN0ZWQiOiIzYjk3ODE3OWY4NTlmOWQwNzVkOGZlNjBjN2ZhYjE1ZmNmNzgwMDcxMGM0NGJlOGU3ZDAwMWFiYmI1NDJiNGNmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENvbnRyb2xsZXIuc2NoZWR1bGVcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ29udHJvbGxlci5zY2hlZHVsZVwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiOWViMzc1MTE0N2IyZjNlMDhjOTkwMDQ2ZjQwZDM1NDM5N2E5MTVhZDcyNzdjMWUwMzZjYzVlMWY3NzkwNTNkMCIsInNlbGVjdGVkIjoiOWViMzc1MTE0N2IyZjNlMDhjOTkwMDQ2ZjQwZDM1NDM5N2E5MTVhZDcyNzdjMWUwMzZjYzVlMWY3NzkwNTNkMCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDb250cm9sbGVyLnNjaGVkdWxlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDb250cm9sbGVyLnNjaGVkdWxlXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDb250cm9sbGVyLnNjaGVkdWxlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ29udHJvbGxlci5zY2hlZHVsZVwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiZjkxYjllYTk3MGIyYjE2YzkwYjgwMTg2MTRjOTQzMDNlNzVjZjlkY2E1OTU5MWJhMTgyNjNmOTI5YTljY2Q2ZiIsInNlbGVjdGVkIjoiZjkxYjllYTk3MGIyYjE2YzkwYjgwMTg2MTRjOTQzMDNlNzVjZjlkY2E1OTU5MWJhMTgyNjNmOTI5YTljY2Q2ZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDb250cm9sbGVyLnNjaGVkdWxlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsInNlbGVjdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDb250cm9sbGVyLmNhbmNlbFRpbWVyXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiZTA1OGEzZjhlYzhhZDJjOTMxN2QxNjNiZTM5M2ZkM2M5ZThkY2M4ZDU5ZmFkZTQ1NTMyZTIyNzhhZGQ2MTI1ZSIsInNlbGVjdGVkIjoiZTA1OGEzZjhlYzhhZDJjOTMxN2QxNjNiZTM5M2ZkM2M5ZThkY2M4ZDU5ZmFkZTQ1NTMyZTIyNzhhZGQ2MTI1ZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDb250cm9sbGVyLmNhbmNlbFRpbWVyXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjE5YzIyMGU3ZmRmN2VhMGMxMWQ4NjY2MmUwNzFmMjQwYjQzY2JmZTk2MjI3ODFjM2E0NTVlYzM4YWFhY2IzZjIiLCJzZWxlY3RlZCI6IjE5YzIyMGU3ZmRmN2VhMGMxMWQ4NjY2MmUwNzFmMjQwYjQzY2JmZTk2MjI3ODFjM2E0NTVlYzM4YWFhY2IzZjIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ29udHJvbGxlci5jYW5jZWxUaW1lclwiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDb250cm9sbGVyLmNhbmNlbFRpbWVyXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjM2ODRkNDNlNTRhZTliNDEyZDFhMWFhNWIzODdmMWM1N2VmZjJjMDM2OGY4MmIyZDk2NzI5YWY2ZDJmN2YyMTEiLCJzZWxlY3RlZCI6IjM2ODRkNDNlNTRhZTliNDEyZDFhMWFhNWIzODdmMWM1N2VmZjJjMDM2OGY4MmIyZDk2NzI5YWY2ZDJmN2YyMTEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ29udHJvbGxlci5jYW5jZWxUaW1lclwiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDb250cm9sbGVyLmNhbmNlbFRpbWVyXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ29udHJvbGxlci5jYW5jZWxUaW1lclwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDb250cm9sbGVyLmNhbmNlbFRpbWVyXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc3ZjViMDA0MWY5NWY2NThmOGEwZjVjOGNiN2MzNTMwMjEzMzM2NGUxMTUzM2EwZmM0N2ZjM2YxMWFmYTJjODYiLCJzZWxlY3RlZCI6Ijc3ZjViMDA0MWY5NWY2NThmOGEwZjVjOGNiN2MzNTMwMjEzMzM2NGUxMTUzM2EwZmM0N2ZjM2YxMWFmYTJjODYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ29udHJvbGxlci5jYW5jZWxUaW1lclwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDb250cm9sbGVyLmNhbmNlbFRpbWVyXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJmNjcwODFlMDNjYzBjYzEyNDIxZGVmMTZmZjQwZWE3MmVmMjU1MWM0NTQ5ZGRiYWJhMzY0MmFkZDFiNDNkMDQyIiwic2VsZWN0ZWQiOiJmNjcwODFlMDNjYzBjYzEyNDIxZGVmMTZmZjQwZWE3MmVmMjU1MWM0NTQ5ZGRiYWJhMzY0MmFkZDFiNDNkMDQyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENvbnRyb2xsZXIuY2FuY2VsVGltZXJcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENvbnRyb2xsZXIuY2FuY2VsVGltZXJcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENvbnRyb2xsZXIuY2FuY2VsVGltZXJcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDb250cm9sbGVyLmNhbmNlbFRpbWVyXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJmOTFiOWVhOTcwYjJiMTZjOTBiODAxODYxNGM5NDMwM2U3NWNmOWRjYTU5NTkxYmExODI2M2Y5MjlhOWNjZDZmIiwic2VsZWN0ZWQiOiJmOTFiOWVhOTcwYjJiMTZjOTBiODAxODYxNGM5NDMwM2U3NWNmOWRjYTU5NTkxYmExODI2M2Y5MjlhOWNjZDZmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENvbnRyb2xsZXIuY2FuY2VsVGltZXJcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4Iiwic2VsZWN0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENvbnRyb2xsZXIuYWJvcnRcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiI4OWQxZTk4ZGVkOTBiMzg2MWJiZTY0YzNmYjkwMmQ4MjE3YTE4ZmZkMTliNWU3MDMwMmNmMjZiZjllYjhjYTUwIiwic2VsZWN0ZWQiOiI4OWQxZTk4ZGVkOTBiMzg2MWJiZTY0YzNmYjkwMmQ4MjE3YTE4ZmZkMTliNWU3MDMwMmNmMjZiZjllYjhjYTUwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENvbnRyb2xsZXIuYWJvcnRcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiNGU1ZTMxZWJlZDJlZTYzMTM0NWY1NTY3NjlhZGQzZWUwNjU2MmZmZDFjMDM0NjEwZGZmYTIxNzZmNTY1YjI1MiIsInNlbGVjdGVkIjoiNGU1ZTMxZWJlZDJlZTYzMTM0NWY1NTY3NjlhZGQzZWUwNjU2MmZmZDFjMDM0NjEwZGZmYTIxNzZmNTY1YjI1MiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDb250cm9sbGVyLmFib3J0XCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENvbnRyb2xsZXIuYWJvcnRcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMzY4NGQ0M2U1NGFlOWI0MTJkMWExYWE1YjM4N2YxYzU3ZWZmMmMwMzY4ZjgyYjJkOTY3MjlhZjZkMmY3ZjIxMSIsInNlbGVjdGVkIjoiMzY4NGQ0M2U1NGFlOWI0MTJkMWExYWE1YjM4N2YxYzU3ZWZmMmMwMzY4ZjgyYjJkOTY3MjlhZjZkMmY3ZjIxMSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDb250cm9sbGVyLmFib3J0XCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENvbnRyb2xsZXIuYWJvcnRcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDb250cm9sbGVyLmFib3J0XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENvbnRyb2xsZXIuYWJvcnRcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMjVkNzVhZGZlODk2ODgyZjRkZDI2MmVjMWM3NGJhNjZiODU1ZWFjNmQ3ZjBkMzdjNWJjY2FjOTU5MGY5ZDAwYSIsInNlbGVjdGVkIjoiMjVkNzVhZGZlODk2ODgyZjRkZDI2MmVjMWM3NGJhNjZiODU1ZWFjNmQ3ZjBkMzdjNWJjY2FjOTU5MGY5ZDAwYSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDb250cm9sbGVyLmFib3J0XCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENvbnRyb2xsZXIuYWJvcnRcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6ImMyZGZiMjQ5NTJiNGI5YTE5YjljMGYxYWIzY2IyNWIzZTNkODYzMWZiMjRhOTlmMWMyZjUyYjc0YTcxYjdjNTgiLCJzZWxlY3RlZCI6ImMyZGZiMjQ5NTJiNGI5YTE5YjljMGYxYWIzY2IyNWIzZTNkODYzMWZiMjRhOTlmMWMyZjUyYjc0YTcxYjdjNTgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ29udHJvbGxlci5hYm9ydFwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ29udHJvbGxlci5hYm9ydFwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ29udHJvbGxlci5hYm9ydFwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENvbnRyb2xsZXIuYWJvcnRcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImY5MWI5ZWE5NzBiMmIxNmM5MGI4MDE4NjE0Yzk0MzAzZTc1Y2Y5ZGNhNTk1OTFiYTE4MjYzZjkyOWE5Y2NkNmYiLCJzZWxlY3RlZCI6ImY5MWI5ZWE5NzBiMmIxNmM5MGI4MDE4NjE0Yzk0MzAzZTc1Y2Y5ZGNhNTk1OTFiYTE4MjYzZjkyOWE5Y2NkNmYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ29udHJvbGxlci5hYm9ydFwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJzZWxlY3RlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ29udHJvbGxlci5kaXNwb3NlXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiZWVkMTllM2U0MzE1NTljNDU1ODkzZWVjYjZiN2M3NTk3ODU4NjgxZTVlZGE2ZWNhZTA2YzVkMzczMTE2MTc3OSIsInNlbGVjdGVkIjoiZWVkMTllM2U0MzE1NTljNDU1ODkzZWVjYjZiN2M3NTk3ODU4NjgxZTVlZGE2ZWNhZTA2YzVkMzczMTE2MTc3OSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDb250cm9sbGVyLmRpc3Bvc2VcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiYzc4ZDNkYjkyNWQ5NjBkMDBkN2MyNDg0YWRkNWI1YmU1OTU4ZGI3M2Y0YTk5ZTg4NmE4NjUyZDJhZGJiZGUzMyIsInNlbGVjdGVkIjoiYzc4ZDNkYjkyNWQ5NjBkMDBkN2MyNDg0YWRkNWI1YmU1OTU4ZGI3M2Y0YTk5ZTg4NmE4NjUyZDJhZGJiZGUzMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDb250cm9sbGVyLmRpc3Bvc2VcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ29udHJvbGxlci5kaXNwb3NlXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjM2ODRkNDNlNTRhZTliNDEyZDFhMWFhNWIzODdmMWM1N2VmZjJjMDM2OGY4MmIyZDk2NzI5YWY2ZDJmN2YyMTEiLCJzZWxlY3RlZCI6IjM2ODRkNDNlNTRhZTliNDEyZDFhMWFhNWIzODdmMWM1N2VmZjJjMDM2OGY4MmIyZDk2NzI5YWY2ZDJmN2YyMTEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ29udHJvbGxlci5kaXNwb3NlXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENvbnRyb2xsZXIuZGlzcG9zZVwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENvbnRyb2xsZXIuZGlzcG9zZVwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDb250cm9sbGVyLmRpc3Bvc2VcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiYTIxNDQ4YjI0ZDUyZGFmMzkzNWVjMTBlN2M4NDkzNzA4ODg3MjVmNTM1ZTI5MDg3MjU4MGM5MmJlYTY1N2NjNyIsInNlbGVjdGVkIjoiYTIxNDQ4YjI0ZDUyZGFmMzkzNWVjMTBlN2M4NDkzNzA4ODg3MjVmNTM1ZTI5MDg3MjU4MGM5MmJlYTY1N2NjNyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDb250cm9sbGVyLmRpc3Bvc2VcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ29udHJvbGxlci5kaXNwb3NlXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJmY2Y1MzUyZjI4NmYwZTVjMGY4ODgyZTBlMTM5ZmQxOWYwZDVkZGEzZTU0N2EwYWQ1NjdhNWVhNjhlYjkzYWMxIiwic2VsZWN0ZWQiOiJmY2Y1MzUyZjI4NmYwZTVjMGY4ODgyZTBlMTM5ZmQxOWYwZDVkZGEzZTU0N2EwYWQ1NjdhNWVhNjhlYjkzYWMxIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENvbnRyb2xsZXIuZGlzcG9zZVwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ29udHJvbGxlci5kaXNwb3NlXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDb250cm9sbGVyLmRpc3Bvc2VcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDb250cm9sbGVyLmRpc3Bvc2VcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImY5MWI5ZWE5NzBiMmIxNmM5MGI4MDE4NjE0Yzk0MzAzZTc1Y2Y5ZGNhNTk1OTFiYTE4MjYzZjkyOWE5Y2NkNmYiLCJzZWxlY3RlZCI6ImY5MWI5ZWE5NzBiMmIxNmM5MGI4MDE4NjE0Yzk0MzAzZTc1Y2Y5ZGNhNTk1OTFiYTE4MjYzZjkyOWE5Y2NkNmYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ29udHJvbGxlci5kaXNwb3NlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsInNlbGVjdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDb250cm9sbGVyLm5lZWRzUmVjb25jaWxpYXRpb25cIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiJmZWE4MzhmNjBiOGYyZTI3OTY0MDdlOTQ0YTE0MDk0MGRhOTYxYzlmMjZlNDM2YzgyM2JmNTE4NjY2NjljMjc3Iiwic2VsZWN0ZWQiOiJmZWE4MzhmNjBiOGYyZTI3OTY0MDdlOTQ0YTE0MDk0MGRhOTYxYzlmMjZlNDM2YzgyM2JmNTE4NjY2NjljMjc3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENvbnRyb2xsZXIubmVlZHNSZWNvbmNpbGlhdGlvblwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiI1ZDdmZjY0MjI5M2Y0MTIxYWFjODViMTUyMGIyZGZlMzA0N2Q4YjQxYjZjZmY2ZDZiODI5NzlkMWNkN2I0OTA5Iiwic2VsZWN0ZWQiOiI1ZDdmZjY0MjI5M2Y0MTIxYWFjODViMTUyMGIyZGZlMzA0N2Q4YjQxYjZjZmY2ZDZiODI5NzlkMWNkN2I0OTA5IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENvbnRyb2xsZXIubmVlZHNSZWNvbmNpbGlhdGlvblwiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDb250cm9sbGVyLm5lZWRzUmVjb25jaWxpYXRpb25cIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDb250cm9sbGVyLm5lZWRzUmVjb25jaWxpYXRpb25cIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ29udHJvbGxlci5uZWVkc1JlY29uY2lsaWF0aW9uXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6IjU4YzgyNGQzNGQwNzg5MDU2ZDQ4YmNkNjFlYzFhNjNhZGY1MjNkYzg4M2Y1NGY0MWQzYmRiNWVkYjYwNjYyZDgiLCJzZWxlY3RlZCI6IjU4YzgyNGQzNGQwNzg5MDU2ZDQ4YmNkNjFlYzFhNjNhZGY1MjNkYzg4M2Y1NGY0MWQzYmRiNWVkYjYwNjYyZDgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ29udHJvbGxlci5uZWVkc1JlY29uY2lsaWF0aW9uXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENvbnRyb2xsZXIubmVlZHNSZWNvbmNpbGlhdGlvblwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiI4MWFiMWVhMTczYzBmYjNmYTg2MWI1YmEyMTdjNzk2YzIyNzMzNDM2MDBiZDRhYWNhMmI4ODI1MzNkYjdhMzY4Iiwic2VsZWN0ZWQiOiI4MWFiMWVhMTczYzBmYjNmYTg2MWI1YmEyMTdjNzk2YzIyNzMzNDM2MDBiZDRhYWNhMmI4ODI1MzNkYjdhMzY4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENvbnRyb2xsZXIubmVlZHNSZWNvbmNpbGlhdGlvblwiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDb250cm9sbGVyLm5lZWRzUmVjb25jaWxpYXRpb25cIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiYjNjYTE1NThmNTRmYzFjMTEyMjQ4MTM2MGYwMDMyMzEzNjAwNWVhNjVjYmZkYzgwOGQ1NDk0OWNjNmZiNTU0ZiIsInNlbGVjdGVkIjoiYjNjYTE1NThmNTRmYzFjMTEyMjQ4MTM2MGYwMDMyMzEzNjAwNWVhNjVjYmZkYzgwOGQ1NDk0OWNjNmZiNTU0ZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDb250cm9sbGVyLm5lZWRzUmVjb25jaWxpYXRpb25cIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ29udHJvbGxlci5uZWVkc1JlY29uY2lsaWF0aW9uXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6ImUyMWU3YTcxZmU1ZGRhZTdhOGY3ODNjNTFiNWRhN2Y5YzdkNmViZjk4NDk2MmJlMjAwMjc5ZTRjYmEyMjEyZTQiLCJzZWxlY3RlZCI6ImUyMWU3YTcxZmU1ZGRhZTdhOGY3ODNjNTFiNWRhN2Y5YzdkNmViZjk4NDk2MmJlMjAwMjc5ZTRjYmEyMjEyZTQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ29udHJvbGxlci5uZWVkc1JlY29uY2lsaWF0aW9uXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENvbnRyb2xsZXIubmVlZHNSZWNvbmNpbGlhdGlvblwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiNDY3ZjYzOGFmMDE4OGVkMDIxNGE0ODIzYWUzY2E5NmJkN2NkN2Q3ZmJlMmYwNzQ0ZTY1YTVmMWRkZDQ1M2NlYiIsInNlbGVjdGVkIjoiNDY3ZjYzOGFmMDE4OGVkMDIxNGE0ODIzYWUzY2E5NmJkN2NkN2Q3ZmJlMmYwNzQ0ZTY1YTVmMWRkZDQ1M2NlYiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDb250cm9sbGVyLm5lZWRzUmVjb25jaWxpYXRpb25cIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENvbnRyb2xsZXIubmVlZHNSZWNvbmNpbGlhdGlvblwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ29udHJvbGxlci5uZWVkc1JlY29uY2lsaWF0aW9uXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ29udHJvbGxlci5uZWVkc1JlY29uY2lsaWF0aW9uXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJmOTFiOWVhOTcwYjJiMTZjOTBiODAxODYxNGM5NDMwM2U3NWNmOWRjYTU5NTkxYmExODI2M2Y5MjlhOWNjZDZmIiwic2VsZWN0ZWQiOiJmOTFiOWVhOTcwYjJiMTZjOTBiODAxODYxNGM5NDMwM2U3NWNmOWRjYTU5NTkxYmExODI2M2Y5MjlhOWNjZDZmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENvbnRyb2xsZXIubmVlZHNSZWNvbmNpbGlhdGlvblwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJzZWxlY3RlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ2FjaGUubmVlZHNSZWNvbmNpbGlhdGlvblwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6ImJjNmY4MTQ0ZDQ2MGFjYzIyMDJiZmYyNTE1YjYxZmQyMGMwNTdlOWIwYzAwNWQxMjZhN2IwOWYzZDIxNmQ2YTYiLCJzZWxlY3RlZCI6ImJjNmY4MTQ0ZDQ2MGFjYzIyMDJiZmYyNTE1YjYxZmQyMGMwNTdlOWIwYzAwNWQxMjZhN2IwOWYzZDIxNmQ2YTYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ2FjaGUubmVlZHNSZWNvbmNpbGlhdGlvblwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJjYTRiZjhmNzlmZjhjOTk5MmE4NWNiZjliYTg1MzcxZWU2MDRlZGU3MmU0YTBhYzk0YmVmMDAyMDk5YTUyYzg4Iiwic2VsZWN0ZWQiOiJjYTRiZjhmNzlmZjhjOTk5MmE4NWNiZjliYTg1MzcxZWU2MDRlZGU3MmU0YTBhYzk0YmVmMDAyMDk5YTUyYzg4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENhY2hlLm5lZWRzUmVjb25jaWxpYXRpb25cIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ2FjaGUubmVlZHNSZWNvbmNpbGlhdGlvblwiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENhY2hlLm5lZWRzUmVjb25jaWxpYXRpb25cIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ2FjaGUubmVlZHNSZWNvbmNpbGlhdGlvblwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI1OGM4MjRkMzRkMDc4OTA1NmQ0OGJjZDYxZWMxYTYzYWRmNTIzZGM4ODNmNTRmNDFkM2JkYjVlZGI2MDY2MmQ4Iiwic2VsZWN0ZWQiOiI1OGM4MjRkMzRkMDc4OTA1NmQ0OGJjZDYxZWMxYTYzYWRmNTIzZGM4ODNmNTRmNDFkM2JkYjVlZGI2MDY2MmQ4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENhY2hlLm5lZWRzUmVjb25jaWxpYXRpb25cIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ2FjaGUubmVlZHNSZWNvbmNpbGlhdGlvblwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiI4MWFiMWVhMTczYzBmYjNmYTg2MWI1YmEyMTdjNzk2YzIyNzMzNDM2MDBiZDRhYWNhMmI4ODI1MzNkYjdhMzY4Iiwic2VsZWN0ZWQiOiI4MWFiMWVhMTczYzBmYjNmYTg2MWI1YmEyMTdjNzk2YzIyNzMzNDM2MDBiZDRhYWNhMmI4ODI1MzNkYjdhMzY4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENhY2hlLm5lZWRzUmVjb25jaWxpYXRpb25cIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ2FjaGUubmVlZHNSZWNvbmNpbGlhdGlvblwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI1YTMxYWZkODFmMjI1YzcyNjA3MzQ5NzFlNzZjNzhkMjgxZDMxMGEzZDViZjRjNjhjZjJmMTJiMWQ5YzZiYzJlIiwic2VsZWN0ZWQiOiI1YTMxYWZkODFmMjI1YzcyNjA3MzQ5NzFlNzZjNzhkMjgxZDMxMGEzZDViZjRjNjhjZjJmMTJiMWQ5YzZiYzJlIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENhY2hlLm5lZWRzUmVjb25jaWxpYXRpb25cIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ2FjaGUubmVlZHNSZWNvbmNpbGlhdGlvblwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJlMjFlN2E3MWZlNWRkYWU3YThmNzgzYzUxYjVkYTdmOWM3ZDZlYmY5ODQ5NjJiZTIwMDI3OWU0Y2JhMjIxMmU0Iiwic2VsZWN0ZWQiOiJlMjFlN2E3MWZlNWRkYWU3YThmNzgzYzUxYjVkYTdmOWM3ZDZlYmY5ODQ5NjJiZTIwMDI3OWU0Y2JhMjIxMmU0IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENhY2hlLm5lZWRzUmVjb25jaWxpYXRpb25cIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ2FjaGUubmVlZHNSZWNvbmNpbGlhdGlvblwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDYWNoZS5uZWVkc1JlY29uY2lsaWF0aW9uXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDYWNoZS5uZWVkc1JlY29uY2lsaWF0aW9uXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDYWNoZS5uZWVkc1JlY29uY2lsaWF0aW9uXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ2FjaGUubmVlZHNSZWNvbmNpbGlhdGlvblwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiZjkxYjllYTk3MGIyYjE2YzkwYjgwMTg2MTRjOTQzMDNlNzVjZjlkY2E1OTU5MWJhMTgyNjNmOTI5YTljY2Q2ZiIsInNlbGVjdGVkIjoiZjkxYjllYTk3MGIyYjE2YzkwYjgwMTg2MTRjOTQzMDNlNzVjZjlkY2E1OTU5MWJhMTgyNjNmOTI5YTljY2Q2ZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDYWNoZS5uZWVkc1JlY29uY2lsaWF0aW9uXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsInNlbGVjdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImF1ZGl0RG9jXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjUwYmI5ZDFmOTMwMzM2M2JiYWQ4MzZiMzI4ZGE2MjZhNDBlNzExYjgzODA2MjdjMDI0NTY0YjNjZjVmOGE3ZSIsInNlbGVjdGVkIjoiMjUwYmI5ZDFmOTMwMzM2M2JiYWQ4MzZiMzI4ZGE2MjZhNDBlNzExYjgzODA2MjdjMDI0NTY0YjNjZjVmOGE3ZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImF1ZGl0RG9jXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjUxODJkMGFlYTk1Nzg1M2ZiMzlkODRiZTdiNTgwZTJhOTExMTVkNGExMDg1ZmQwNDg4MmQ3YTE3NTIwYzQyNDciLCJzZWxlY3RlZCI6IjUxODJkMGFlYTk1Nzg1M2ZiMzlkODRiZTdiNTgwZTJhOTExMTVkNGExMDg1ZmQwNDg4MmQ3YTE3NTIwYzQyNDciLCJjb25maXJtZWQiOnRydWV9LCJbXCJhdWRpdERvY1wiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImF1ZGl0RG9jXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjUzZDc4OWEwNzI5ZjM0YjgxYmQzNmUwOGY1N2NhMzBmODZiYzQ2MjI3NDMzNWE5MjEyNTNlZmUzYjEyZmZlMjciLCJzZWxlY3RlZCI6IjUzZDc4OWEwNzI5ZjM0YjgxYmQzNmUwOGY1N2NhMzBmODZiYzQ2MjI3NDMzNWE5MjEyNTNlZmUzYjEyZmZlMjciLCJjb25maXJtZWQiOnRydWV9LCJbXCJhdWRpdERvY1wiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImF1ZGl0RG9jXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6ImFiYWEzNTk1YWM1YmY1NTAwNTZhYTk5NTljNzgxZTJjOWY1YWYxMDUyZWNiZDhlMjNjNmMyZGQyZDJhODliODgiLCJzZWxlY3RlZCI6ImFiYWEzNTk1YWM1YmY1NTAwNTZhYTk5NTljNzgxZTJjOWY1YWYxMDUyZWNiZDhlMjNjNmMyZGQyZDJhODliODgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJhdWRpdERvY1wiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImF1ZGl0RG9jXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6ImExMWFiYTE2NGE1NjQ0NGEyNmQ3M2VkNmM5MmIyZDU5MTg4MTg1YWU0MWQwNTc5YjFkZGZlNTY4NjUzYWY4MjgiLCJzZWxlY3RlZCI6ImExMWFiYTE2NGE1NjQ0NGEyNmQ3M2VkNmM5MmIyZDU5MTg4MTg1YWU0MWQwNTc5YjFkZGZlNTY4NjUzYWY4MjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJhdWRpdERvY1wiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImF1ZGl0RG9jXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiI1NTY5OGU1YzczOThhZDQyZDA4NTIxNzk5M2E5YTQ4MDRjNTNiMDBmY2FkNTdjYjE5OGQ5Mjg3MTY2NzY0YTRiIiwic2VsZWN0ZWQiOiI1NTY5OGU1YzczOThhZDQyZDA4NTIxNzk5M2E5YTQ4MDRjNTNiMDBmY2FkNTdjYjE5OGQ5Mjg3MTY2NzY0YTRiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYXVkaXREb2NcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYXVkaXREb2NcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYXVkaXREb2NcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImF1ZGl0RG9jXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJiMThmMGY2OWE2MjVlMmNkNjBmMDhmMmRhMDljOTM5ZGE3OTliNTRlODFhMDE0OGNhNDI5ZTEwNDU4YjZmYTE0Iiwic2VsZWN0ZWQiOiJiMThmMGY2OWE2MjVlMmNkNjBmMDhmMmRhMDljOTM5ZGE3OTliNTRlODFhMDE0OGNhNDI5ZTEwNDU4YjZmYTE0IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYXVkaXREb2NcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4Iiwic2VsZWN0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4IiwiY29uZmlybWVkIjp0cnVlfX0 -->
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
