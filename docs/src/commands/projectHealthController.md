---
fileName: "[projectHealthController.ts](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/commands/projectHealthController.ts)"
componentType: generic
Status: alpha
Platforms: Both
lastReviewed: 2026-12-13
reviewedBy: ""
Author:
  - deadman
whereUsed:
  - "[documentationPanel](src/views/documentationPanel.md)"
  - "[documentHealthCache](src/views/documentHealthCache.md)"
---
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

<!-- component-type:generic -->

<!-- odm:generated-baseline:eyJbXCJQcm9qZWN0SGVhbHRoQ29udHJvbGxlci5uZWVkc1JlY29uY2lsaWF0aW9uXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiZmVhODM4ZjYwYjhmMmUyNzk2NDA3ZTk0NGExNDA5NDBkYTk2MWM5ZjI2ZTQzNmM4MjNiZjUxODY2NjY5YzI3NyIsInNlbGVjdGVkIjoiZmVhODM4ZjYwYjhmMmUyNzk2NDA3ZTk0NGExNDA5NDBkYTk2MWM5ZjI2ZTQzNmM4MjNiZjUxODY2NjY5YzI3NyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDb250cm9sbGVyLm5lZWRzUmVjb25jaWxpYXRpb25cIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiNWQ3ZmY2NDIyOTNmNDEyMWFhYzg1YjE1MjBiMmRmZTMwNDdkOGI0MWI2Y2ZmNmQ2YjgyOTc5ZDFjZDdiNDkwOSIsInNlbGVjdGVkIjoiNWQ3ZmY2NDIyOTNmNDEyMWFhYzg1YjE1MjBiMmRmZTMwNDdkOGI0MWI2Y2ZmNmQ2YjgyOTc5ZDFjZDdiNDkwOSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDb250cm9sbGVyLm5lZWRzUmVjb25jaWxpYXRpb25cIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ29udHJvbGxlci5uZWVkc1JlY29uY2lsaWF0aW9uXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ29udHJvbGxlci5uZWVkc1JlY29uY2lsaWF0aW9uXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENvbnRyb2xsZXIubmVlZHNSZWNvbmNpbGlhdGlvblwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI1OGM4MjRkMzRkMDc4OTA1NmQ0OGJjZDYxZWMxYTYzYWRmNTIzZGM4ODNmNTRmNDFkM2JkYjVlZGI2MDY2MmQ4Iiwic2VsZWN0ZWQiOiI1OGM4MjRkMzRkMDc4OTA1NmQ0OGJjZDYxZWMxYTYzYWRmNTIzZGM4ODNmNTRmNDFkM2JkYjVlZGI2MDY2MmQ4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENvbnRyb2xsZXIubmVlZHNSZWNvbmNpbGlhdGlvblwiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDb250cm9sbGVyLm5lZWRzUmVjb25jaWxpYXRpb25cIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiODFhYjFlYTE3M2MwZmIzZmE4NjFiNWJhMjE3Yzc5NmMyMjczMzQzNjAwYmQ0YWFjYTJiODgyNTMzZGI3YTM2OCIsInNlbGVjdGVkIjoiODFhYjFlYTE3M2MwZmIzZmE4NjFiNWJhMjE3Yzc5NmMyMjczMzQzNjAwYmQ0YWFjYTJiODgyNTMzZGI3YTM2OCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDb250cm9sbGVyLm5lZWRzUmVjb25jaWxpYXRpb25cIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ29udHJvbGxlci5uZWVkc1JlY29uY2lsaWF0aW9uXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6ImIzY2ExNTU4ZjU0ZmMxYzExMjI0ODEzNjBmMDAzMjMxMzYwMDVlYTY1Y2JmZGM4MDhkNTQ5NDljYzZmYjU1NGYiLCJzZWxlY3RlZCI6ImIzY2ExNTU4ZjU0ZmMxYzExMjI0ODEzNjBmMDAzMjMxMzYwMDVlYTY1Y2JmZGM4MDhkNTQ5NDljYzZmYjU1NGYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ29udHJvbGxlci5uZWVkc1JlY29uY2lsaWF0aW9uXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENvbnRyb2xsZXIubmVlZHNSZWNvbmNpbGlhdGlvblwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJlMjFlN2E3MWZlNWRkYWU3YThmNzgzYzUxYjVkYTdmOWM3ZDZlYmY5ODQ5NjJiZTIwMDI3OWU0Y2JhMjIxMmU0Iiwic2VsZWN0ZWQiOiJlMjFlN2E3MWZlNWRkYWU3YThmNzgzYzUxYjVkYTdmOWM3ZDZlYmY5ODQ5NjJiZTIwMDI3OWU0Y2JhMjIxMmU0IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENvbnRyb2xsZXIubmVlZHNSZWNvbmNpbGlhdGlvblwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDb250cm9sbGVyLm5lZWRzUmVjb25jaWxpYXRpb25cIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjQ2N2Y2MzhhZjAxODhlZDAyMTRhNDgyM2FlM2NhOTZiZDdjZDdkN2ZiZTJmMDc0NGU2NWE1ZjFkZGQ0NTNjZWIiLCJzZWxlY3RlZCI6IjQ2N2Y2MzhhZjAxODhlZDAyMTRhNDgyM2FlM2NhOTZiZDdjZDdkN2ZiZTJmMDc0NGU2NWE1ZjFkZGQ0NTNjZWIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ29udHJvbGxlci5uZWVkc1JlY29uY2lsaWF0aW9uXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDb250cm9sbGVyLm5lZWRzUmVjb25jaWxpYXRpb25cIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENvbnRyb2xsZXIubmVlZHNSZWNvbmNpbGlhdGlvblwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENvbnRyb2xsZXIubmVlZHNSZWNvbmNpbGlhdGlvblwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiZjkxYjllYTk3MGIyYjE2YzkwYjgwMTg2MTRjOTQzMDNlNzVjZjlkY2E1OTU5MWJhMTgyNjNmOTI5YTljY2Q2ZiIsInNlbGVjdGVkIjoiZjkxYjllYTk3MGIyYjE2YzkwYjgwMTg2MTRjOTQzMDNlNzVjZjlkY2E1OTU5MWJhMTgyNjNmOTI5YTljY2Q2ZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDb250cm9sbGVyLm5lZWRzUmVjb25jaWxpYXRpb25cIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4Iiwic2VsZWN0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENvbnRyb2xsZXIuaW52YWxpZGF0ZVNvdXJjZVwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6ImQ5OGE1MGQ1NThhNjYwNGMzMWZhMmUzM2IxYWJmYzczM2Y0NGQ0ZThjMDVhMTRmZjJkOGVjZDVjNjM4ZGYxYWYiLCJzZWxlY3RlZCI6ImQ5OGE1MGQ1NThhNjYwNGMzMWZhMmUzM2IxYWJmYzczM2Y0NGQ0ZThjMDVhMTRmZjJkOGVjZDVjNjM4ZGYxYWYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ29udHJvbGxlci5pbnZhbGlkYXRlU291cmNlXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjM2NTUyYjFkMGVlZTBlNjlhZmQ0ZTJjN2NmZWJkM2JmY2JhYmFmMWFmNTRiZmE5MGE4MDlkMDkxNjEwZmUzNzIiLCJzZWxlY3RlZCI6IjM2NTUyYjFkMGVlZTBlNjlhZmQ0ZTJjN2NmZWJkM2JmY2JhYmFmMWFmNTRiZmE5MGE4MDlkMDkxNjEwZmUzNzIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ29udHJvbGxlci5pbnZhbGlkYXRlU291cmNlXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENvbnRyb2xsZXIuaW52YWxpZGF0ZVNvdXJjZVwiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENvbnRyb2xsZXIuaW52YWxpZGF0ZVNvdXJjZVwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDb250cm9sbGVyLmludmFsaWRhdGVTb3VyY2VcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiODRhYTgyYWRmZDc2NzRmZTUxMDI2NDRhYmFjMmVhNTMxZjI5OGMwMjc2Njc1OTM0MTVjNjg3MTk3OWI4MDc3MSIsInNlbGVjdGVkIjoiODRhYTgyYWRmZDc2NzRmZTUxMDI2NDRhYmFjMmVhNTMxZjI5OGMwMjc2Njc1OTM0MTVjNjg3MTk3OWI4MDc3MSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDb250cm9sbGVyLmludmFsaWRhdGVTb3VyY2VcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ29udHJvbGxlci5pbnZhbGlkYXRlU291cmNlXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjM2ODRkNDNlNTRhZTliNDEyZDFhMWFhNWIzODdmMWM1N2VmZjJjMDM2OGY4MmIyZDk2NzI5YWY2ZDJmN2YyMTEiLCJzZWxlY3RlZCI6IjM2ODRkNDNlNTRhZTliNDEyZDFhMWFhNWIzODdmMWM1N2VmZjJjMDM2OGY4MmIyZDk2NzI5YWY2ZDJmN2YyMTEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ29udHJvbGxlci5pbnZhbGlkYXRlU291cmNlXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENvbnRyb2xsZXIuaW52YWxpZGF0ZVNvdXJjZVwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI0NDViZTU0ZDQ4YTJlNjI5NDM2OWM4NGM2MWNkMDkyOTIwOWQ0ZTEwODQ1MzYxNTliZGY3MDAyYmRkZmUwOTRiIiwic2VsZWN0ZWQiOiI0NDViZTU0ZDQ4YTJlNjI5NDM2OWM4NGM2MWNkMDkyOTIwOWQ0ZTEwODQ1MzYxNTliZGY3MDAyYmRkZmUwOTRiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENvbnRyb2xsZXIuaW52YWxpZGF0ZVNvdXJjZVwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDb250cm9sbGVyLmludmFsaWRhdGVTb3VyY2VcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiYWJmMjFkZDNlNmE0NjVhMDhmY2VhNzhhYTg2MTQ2MmJlZDk1YmM3YThmNTI0OTk4YTBjZWM3YTIzZTAwZTlhMyIsInNlbGVjdGVkIjoiYWJmMjFkZDNlNmE0NjVhMDhmY2VhNzhhYTg2MTQ2MmJlZDk1YmM3YThmNTI0OTk4YTBjZWM3YTIzZTAwZTlhMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDb250cm9sbGVyLmludmFsaWRhdGVTb3VyY2VcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ29udHJvbGxlci5pbnZhbGlkYXRlU291cmNlXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJiMzFjM2FlNDljYmU3Zjk2ZDA2ZjJjZmM4OGNiZmIzOTZlNmYyYzdiNjI2YzdmYzFmYmM1NTJiM2JmZWQxZWMyIiwic2VsZWN0ZWQiOiJiMzFjM2FlNDljYmU3Zjk2ZDA2ZjJjZmM4OGNiZmIzOTZlNmYyYzdiNjI2YzdmYzFmYmM1NTJiM2JmZWQxZWMyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENvbnRyb2xsZXIuaW52YWxpZGF0ZVNvdXJjZVwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ29udHJvbGxlci5pbnZhbGlkYXRlU291cmNlXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDb250cm9sbGVyLmludmFsaWRhdGVTb3VyY2VcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDb250cm9sbGVyLmludmFsaWRhdGVTb3VyY2VcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImY5MWI5ZWE5NzBiMmIxNmM5MGI4MDE4NjE0Yzk0MzAzZTc1Y2Y5ZGNhNTk1OTFiYTE4MjYzZjkyOWE5Y2NkNmYiLCJzZWxlY3RlZCI6ImY5MWI5ZWE5NzBiMmIxNmM5MGI4MDE4NjE0Yzk0MzAzZTc1Y2Y5ZGNhNTk1OTFiYTE4MjYzZjkyOWE5Y2NkNmYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ29udHJvbGxlci5pbnZhbGlkYXRlU291cmNlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsInNlbGVjdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDb250cm9sbGVyLmludmFsaWRhdGVMaW5rc1wiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjQ2MjBhZDMzNTFmMTU1MjJkYWQ0NDMyZTY2YTljNzcwNTI2MjRkM2Q0NmYzZGJkMjYyYzUxNjc1NjE4ZDNjYWUiLCJzZWxlY3RlZCI6IjQ2MjBhZDMzNTFmMTU1MjJkYWQ0NDMyZTY2YTljNzcwNTI2MjRkM2Q0NmYzZGJkMjYyYzUxNjc1NjE4ZDNjYWUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ29udHJvbGxlci5pbnZhbGlkYXRlTGlua3NcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiMTQ4OWVjOWNhYmYyZjIxZTc5OTg2ZjlkNzI4ODUxYThlZjMwYThlZGQ0MTU4MGYwNTg3ZjUxMzNmNTFjMGYyMSIsInNlbGVjdGVkIjoiMTQ4OWVjOWNhYmYyZjIxZTc5OTg2ZjlkNzI4ODUxYThlZjMwYThlZGQ0MTU4MGYwNTg3ZjUxMzNmNTFjMGYyMSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDb250cm9sbGVyLmludmFsaWRhdGVMaW5rc1wiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDb250cm9sbGVyLmludmFsaWRhdGVMaW5rc1wiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENvbnRyb2xsZXIuaW52YWxpZGF0ZUxpbmtzXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENvbnRyb2xsZXIuaW52YWxpZGF0ZUxpbmtzXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijg0YWE4MmFkZmQ3Njc0ZmU1MTAyNjQ0YWJhYzJlYTUzMWYyOThjMDI3NjY3NTkzNDE1YzY4NzE5NzliODA3NzEiLCJzZWxlY3RlZCI6Ijg0YWE4MmFkZmQ3Njc0ZmU1MTAyNjQ0YWJhYzJlYTUzMWYyOThjMDI3NjY3NTkzNDE1YzY4NzE5NzliODA3NzEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ29udHJvbGxlci5pbnZhbGlkYXRlTGlua3NcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ29udHJvbGxlci5pbnZhbGlkYXRlTGlua3NcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMzY4NGQ0M2U1NGFlOWI0MTJkMWExYWE1YjM4N2YxYzU3ZWZmMmMwMzY4ZjgyYjJkOTY3MjlhZjZkMmY3ZjIxMSIsInNlbGVjdGVkIjoiMzY4NGQ0M2U1NGFlOWI0MTJkMWExYWE1YjM4N2YxYzU3ZWZmMmMwMzY4ZjgyYjJkOTY3MjlhZjZkMmY3ZjIxMSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDb250cm9sbGVyLmludmFsaWRhdGVMaW5rc1wiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDb250cm9sbGVyLmludmFsaWRhdGVMaW5rc1wiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENvbnRyb2xsZXIuaW52YWxpZGF0ZUxpbmtzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENvbnRyb2xsZXIuaW52YWxpZGF0ZUxpbmtzXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6ImU2Y2ZkMzQzY2Y4NTA4ZGE2Yjg4NTlhN2U4NTBkYTNkZjllNWYxNDM0MzE2MmFlNzU1ZDM3MzAzZTIzNDNhY2QiLCJzZWxlY3RlZCI6ImU2Y2ZkMzQzY2Y4NTA4ZGE2Yjg4NTlhN2U4NTBkYTNkZjllNWYxNDM0MzE2MmFlNzU1ZDM3MzAzZTIzNDNhY2QiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ29udHJvbGxlci5pbnZhbGlkYXRlTGlua3NcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ29udHJvbGxlci5pbnZhbGlkYXRlTGlua3NcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjEwZGMyNWM5ZjRmNTdmOTZkMDUyZGU4NmExNjI2M2FhZDQ3Y2U3MWZlMjY1NWY5YjRlYzA0MGQxMDk3NzkwZWEiLCJzZWxlY3RlZCI6IjEwZGMyNWM5ZjRmNTdmOTZkMDUyZGU4NmExNjI2M2FhZDQ3Y2U3MWZlMjY1NWY5YjRlYzA0MGQxMDk3NzkwZWEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ29udHJvbGxlci5pbnZhbGlkYXRlTGlua3NcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENvbnRyb2xsZXIuaW52YWxpZGF0ZUxpbmtzXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDb250cm9sbGVyLmludmFsaWRhdGVMaW5rc1wiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENvbnRyb2xsZXIuaW52YWxpZGF0ZUxpbmtzXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJmOTFiOWVhOTcwYjJiMTZjOTBiODAxODYxNGM5NDMwM2U3NWNmOWRjYTU5NTkxYmExODI2M2Y5MjlhOWNjZDZmIiwic2VsZWN0ZWQiOiJmOTFiOWVhOTcwYjJiMTZjOTBiODAxODYxNGM5NDMwM2U3NWNmOWRjYTU5NTkxYmExODI2M2Y5MjlhOWNjZDZmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENvbnRyb2xsZXIuaW52YWxpZGF0ZUxpbmtzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsInNlbGVjdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDb250cm9sbGVyLmNsZWFyXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiODdhMjY0ODk3ZDhmOTVlM2E4YTYyYTI2NjJhMzExYWI5ZmJkYTcwOTUyNmExNmIxMDJhMzM4OTkzMWE1Zjk4MyIsInNlbGVjdGVkIjoiODdhMjY0ODk3ZDhmOTVlM2E4YTYyYTI2NjJhMzExYWI5ZmJkYTcwOTUyNmExNmIxMDJhMzM4OTkzMWE1Zjk4MyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDb250cm9sbGVyLmNsZWFyXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjQwY2M4N2FiZTZkOTA0YjAwMWI4ZjhkNjRkNWNlZjNiNGVlOWIzY2M2NmM3ODkxZGNlZjA4MTU2N2EwYmQzYjciLCJzZWxlY3RlZCI6IjQwY2M4N2FiZTZkOTA0YjAwMWI4ZjhkNjRkNWNlZjNiNGVlOWIzY2M2NmM3ODkxZGNlZjA4MTU2N2EwYmQzYjciLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ29udHJvbGxlci5jbGVhclwiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDb250cm9sbGVyLmNsZWFyXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjM2ODRkNDNlNTRhZTliNDEyZDFhMWFhNWIzODdmMWM1N2VmZjJjMDM2OGY4MmIyZDk2NzI5YWY2ZDJmN2YyMTEiLCJzZWxlY3RlZCI6IjM2ODRkNDNlNTRhZTliNDEyZDFhMWFhNWIzODdmMWM1N2VmZjJjMDM2OGY4MmIyZDk2NzI5YWY2ZDJmN2YyMTEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ29udHJvbGxlci5jbGVhclwiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDb250cm9sbGVyLmNsZWFyXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ29udHJvbGxlci5jbGVhclwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDb250cm9sbGVyLmNsZWFyXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjYzN2Q5MTM2YTk3N2I3Yzk0MWFmOTA5NzcyNmMzZWRkZDlkMDRhN2QxMTYzYTM5ZmI1OWM2NWFiMWIyNmM4NTkiLCJzZWxlY3RlZCI6IjYzN2Q5MTM2YTk3N2I3Yzk0MWFmOTA5NzcyNmMzZWRkZDlkMDRhN2QxMTYzYTM5ZmI1OWM2NWFiMWIyNmM4NTkiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ29udHJvbGxlci5jbGVhclwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDb250cm9sbGVyLmNsZWFyXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiI0ZWQ3YjJlNDg3YjNlNTZjOGQ1YWVmZmJmNzY5MGY4YjM5N2ZlYmM1OTRlNWJiOGE2OGU3YzJjYzEwMmE2MGI2Iiwic2VsZWN0ZWQiOiI0ZWQ3YjJlNDg3YjNlNTZjOGQ1YWVmZmJmNzY5MGY4YjM5N2ZlYmM1OTRlNWJiOGE2OGU3YzJjYzEwMmE2MGI2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENvbnRyb2xsZXIuY2xlYXJcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENvbnRyb2xsZXIuY2xlYXJcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENvbnRyb2xsZXIuY2xlYXJcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDb250cm9sbGVyLmNsZWFyXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJmOTFiOWVhOTcwYjJiMTZjOTBiODAxODYxNGM5NDMwM2U3NWNmOWRjYTU5NTkxYmExODI2M2Y5MjlhOWNjZDZmIiwic2VsZWN0ZWQiOiJmOTFiOWVhOTcwYjJiMTZjOTBiODAxODYxNGM5NDMwM2U3NWNmOWRjYTU5NTkxYmExODI2M2Y5MjlhOWNjZDZmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENvbnRyb2xsZXIuY2xlYXJcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4Iiwic2VsZWN0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENvbnRyb2xsZXIuc2NoZWR1bGVcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiJmMDg0MDAwNWQxMjMxMzllYzhlYTcxMjdiZWM3NmFjOGI4NmU4MGU1OWEzMGM4ZmVlMzQ0YzY0OTczZTQ3MWNlIiwic2VsZWN0ZWQiOiJmMDg0MDAwNWQxMjMxMzllYzhlYTcxMjdiZWM3NmFjOGI4NmU4MGU1OWEzMGM4ZmVlMzQ0YzY0OTczZTQ3MWNlIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENvbnRyb2xsZXIuc2NoZWR1bGVcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiMDY2ZTM2Mzg0YmU2YWUwYTViZDk1MzBhNTRkNmFmMmNlZTBiMTdmMzk5YmJkODJkMThhY2UzZDA2MDFlMTM2YyIsInNlbGVjdGVkIjoiMDY2ZTM2Mzg0YmU2YWUwYTViZDk1MzBhNTRkNmFmMmNlZTBiMTdmMzk5YmJkODJkMThhY2UzZDA2MDFlMTM2YyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDb250cm9sbGVyLnNjaGVkdWxlXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENvbnRyb2xsZXIuc2NoZWR1bGVcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDb250cm9sbGVyLnNjaGVkdWxlXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENvbnRyb2xsZXIuc2NoZWR1bGVcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiZDMzNTk5MjFlODU2MWQ5MzMxYmU1M2RiMDdiN2QzMjA5NWI3YzYzMzkwNzc0MGUxM2YwYzMzMWNjMTdiZDdiMyIsInNlbGVjdGVkIjoiZDMzNTk5MjFlODU2MWQ5MzMxYmU1M2RiMDdiN2QzMjA5NWI3YzYzMzkwNzc0MGUxM2YwYzMzMWNjMTdiZDdiMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDb250cm9sbGVyLnNjaGVkdWxlXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENvbnRyb2xsZXIuc2NoZWR1bGVcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMzY4NGQ0M2U1NGFlOWI0MTJkMWExYWE1YjM4N2YxYzU3ZWZmMmMwMzY4ZjgyYjJkOTY3MjlhZjZkMmY3ZjIxMSIsInNlbGVjdGVkIjoiMzY4NGQ0M2U1NGFlOWI0MTJkMWExYWE1YjM4N2YxYzU3ZWZmMmMwMzY4ZjgyYjJkOTY3MjlhZjZkMmY3ZjIxMSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDb250cm9sbGVyLnNjaGVkdWxlXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENvbnRyb2xsZXIuc2NoZWR1bGVcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDb250cm9sbGVyLnNjaGVkdWxlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENvbnRyb2xsZXIuc2NoZWR1bGVcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiM2I5NzgxNzlmODU5ZjlkMDc1ZDhmZTYwYzdmYWIxNWZjZjc4MDA3MTBjNDRiZThlN2QwMDFhYmJiNTQyYjRjZiIsInNlbGVjdGVkIjoiM2I5NzgxNzlmODU5ZjlkMDc1ZDhmZTYwYzdmYWIxNWZjZjc4MDA3MTBjNDRiZThlN2QwMDFhYmJiNTQyYjRjZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDb250cm9sbGVyLnNjaGVkdWxlXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENvbnRyb2xsZXIuc2NoZWR1bGVcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjllYjM3NTExNDdiMmYzZTA4Yzk5MDA0NmY0MGQzNTQzOTdhOTE1YWQ3Mjc3YzFlMDM2Y2M1ZTFmNzc5MDUzZDAiLCJzZWxlY3RlZCI6IjllYjM3NTExNDdiMmYzZTA4Yzk5MDA0NmY0MGQzNTQzOTdhOTE1YWQ3Mjc3YzFlMDM2Y2M1ZTFmNzc5MDUzZDAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ29udHJvbGxlci5zY2hlZHVsZVwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ29udHJvbGxlci5zY2hlZHVsZVwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ29udHJvbGxlci5zY2hlZHVsZVwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENvbnRyb2xsZXIuc2NoZWR1bGVcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImY5MWI5ZWE5NzBiMmIxNmM5MGI4MDE4NjE0Yzk0MzAzZTc1Y2Y5ZGNhNTk1OTFiYTE4MjYzZjkyOWE5Y2NkNmYiLCJzZWxlY3RlZCI6ImY5MWI5ZWE5NzBiMmIxNmM5MGI4MDE4NjE0Yzk0MzAzZTc1Y2Y5ZGNhNTk1OTFiYTE4MjYzZjkyOWE5Y2NkNmYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ29udHJvbGxlci5zY2hlZHVsZVwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJzZWxlY3RlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ29udHJvbGxlci5jYW5jZWxUaW1lclwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6ImUwNThhM2Y4ZWM4YWQyYzkzMTdkMTYzYmUzOTNmZDNjOWU4ZGNjOGQ1OWZhZGU0NTUzMmUyMjc4YWRkNjEyNWUiLCJzZWxlY3RlZCI6ImUwNThhM2Y4ZWM4YWQyYzkzMTdkMTYzYmUzOTNmZDNjOWU4ZGNjOGQ1OWZhZGU0NTUzMmUyMjc4YWRkNjEyNWUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ29udHJvbGxlci5jYW5jZWxUaW1lclwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiIxOWMyMjBlN2ZkZjdlYTBjMTFkODY2NjJlMDcxZjI0MGI0M2NiZmU5NjIyNzgxYzNhNDU1ZWMzOGFhYWNiM2YyIiwic2VsZWN0ZWQiOiIxOWMyMjBlN2ZkZjdlYTBjMTFkODY2NjJlMDcxZjI0MGI0M2NiZmU5NjIyNzgxYzNhNDU1ZWMzOGFhYWNiM2YyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENvbnRyb2xsZXIuY2FuY2VsVGltZXJcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ29udHJvbGxlci5jYW5jZWxUaW1lclwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIzNjg0ZDQzZTU0YWU5YjQxMmQxYTFhYTViMzg3ZjFjNTdlZmYyYzAzNjhmODJiMmQ5NjcyOWFmNmQyZjdmMjExIiwic2VsZWN0ZWQiOiIzNjg0ZDQzZTU0YWU5YjQxMmQxYTFhYTViMzg3ZjFjNTdlZmYyYzAzNjhmODJiMmQ5NjcyOWFmNmQyZjdmMjExIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENvbnRyb2xsZXIuY2FuY2VsVGltZXJcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ29udHJvbGxlci5jYW5jZWxUaW1lclwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENvbnRyb2xsZXIuY2FuY2VsVGltZXJcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ29udHJvbGxlci5jYW5jZWxUaW1lclwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3N2Y1YjAwNDFmOTVmNjU4ZjhhMGY1YzhjYjdjMzUzMDIxMzMzNjRlMTE1MzNhMGZjNDdmYzNmMTFhZmEyYzg2Iiwic2VsZWN0ZWQiOiI3N2Y1YjAwNDFmOTVmNjU4ZjhhMGY1YzhjYjdjMzUzMDIxMzMzNjRlMTE1MzNhMGZjNDdmYzNmMTFhZmEyYzg2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENvbnRyb2xsZXIuY2FuY2VsVGltZXJcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ29udHJvbGxlci5jYW5jZWxUaW1lclwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiZjY3MDgxZTAzY2MwY2MxMjQyMWRlZjE2ZmY0MGVhNzJlZjI1NTFjNDU0OWRkYmFiYTM2NDJhZGQxYjQzZDA0MiIsInNlbGVjdGVkIjoiZjY3MDgxZTAzY2MwY2MxMjQyMWRlZjE2ZmY0MGVhNzJlZjI1NTFjNDU0OWRkYmFiYTM2NDJhZGQxYjQzZDA0MiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDb250cm9sbGVyLmNhbmNlbFRpbWVyXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDb250cm9sbGVyLmNhbmNlbFRpbWVyXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDb250cm9sbGVyLmNhbmNlbFRpbWVyXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ29udHJvbGxlci5jYW5jZWxUaW1lclwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiZjkxYjllYTk3MGIyYjE2YzkwYjgwMTg2MTRjOTQzMDNlNzVjZjlkY2E1OTU5MWJhMTgyNjNmOTI5YTljY2Q2ZiIsInNlbGVjdGVkIjoiZjkxYjllYTk3MGIyYjE2YzkwYjgwMTg2MTRjOTQzMDNlNzVjZjlkY2E1OTU5MWJhMTgyNjNmOTI5YTljY2Q2ZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDb250cm9sbGVyLmNhbmNlbFRpbWVyXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsInNlbGVjdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDb250cm9sbGVyLmFib3J0XCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiODlkMWU5OGRlZDkwYjM4NjFiYmU2NGMzZmI5MDJkODIxN2ExOGZmZDE5YjVlNzAzMDJjZjI2YmY5ZWI4Y2E1MCIsInNlbGVjdGVkIjoiODlkMWU5OGRlZDkwYjM4NjFiYmU2NGMzZmI5MDJkODIxN2ExOGZmZDE5YjVlNzAzMDJjZjI2YmY5ZWI4Y2E1MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDb250cm9sbGVyLmFib3J0XCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjRlNWUzMWViZWQyZWU2MzEzNDVmNTU2NzY5YWRkM2VlMDY1NjJmZmQxYzAzNDYxMGRmZmEyMTc2ZjU2NWIyNTIiLCJzZWxlY3RlZCI6IjRlNWUzMWViZWQyZWU2MzEzNDVmNTU2NzY5YWRkM2VlMDY1NjJmZmQxYzAzNDYxMGRmZmEyMTc2ZjU2NWIyNTIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ29udHJvbGxlci5hYm9ydFwiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDb250cm9sbGVyLmFib3J0XCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjM2ODRkNDNlNTRhZTliNDEyZDFhMWFhNWIzODdmMWM1N2VmZjJjMDM2OGY4MmIyZDk2NzI5YWY2ZDJmN2YyMTEiLCJzZWxlY3RlZCI6IjM2ODRkNDNlNTRhZTliNDEyZDFhMWFhNWIzODdmMWM1N2VmZjJjMDM2OGY4MmIyZDk2NzI5YWY2ZDJmN2YyMTEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ29udHJvbGxlci5hYm9ydFwiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDb250cm9sbGVyLmFib3J0XCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ29udHJvbGxlci5hYm9ydFwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDb250cm9sbGVyLmFib3J0XCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjI1ZDc1YWRmZTg5Njg4MmY0ZGQyNjJlYzFjNzRiYTY2Yjg1NWVhYzZkN2YwZDM3YzViY2NhYzk1OTBmOWQwMGEiLCJzZWxlY3RlZCI6IjI1ZDc1YWRmZTg5Njg4MmY0ZGQyNjJlYzFjNzRiYTY2Yjg1NWVhYzZkN2YwZDM3YzViY2NhYzk1OTBmOWQwMGEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ29udHJvbGxlci5hYm9ydFwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDb250cm9sbGVyLmFib3J0XCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJjMmRmYjI0OTUyYjRiOWExOWI5YzBmMWFiM2NiMjViM2UzZDg2MzFmYjI0YTk5ZjFjMmY1MmI3NGE3MWI3YzU4Iiwic2VsZWN0ZWQiOiJjMmRmYjI0OTUyYjRiOWExOWI5YzBmMWFiM2NiMjViM2UzZDg2MzFmYjI0YTk5ZjFjMmY1MmI3NGE3MWI3YzU4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENvbnRyb2xsZXIuYWJvcnRcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENvbnRyb2xsZXIuYWJvcnRcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENvbnRyb2xsZXIuYWJvcnRcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDb250cm9sbGVyLmFib3J0XCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJmOTFiOWVhOTcwYjJiMTZjOTBiODAxODYxNGM5NDMwM2U3NWNmOWRjYTU5NTkxYmExODI2M2Y5MjlhOWNjZDZmIiwic2VsZWN0ZWQiOiJmOTFiOWVhOTcwYjJiMTZjOTBiODAxODYxNGM5NDMwM2U3NWNmOWRjYTU5NTkxYmExODI2M2Y5MjlhOWNjZDZmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENvbnRyb2xsZXIuYWJvcnRcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4Iiwic2VsZWN0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENvbnRyb2xsZXIuZGlzcG9zZVwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6ImVlZDE5ZTNlNDMxNTU5YzQ1NTg5M2VlY2I2YjdjNzU5Nzg1ODY4MWU1ZWRhNmVjYWUwNmM1ZDM3MzExNjE3NzkiLCJzZWxlY3RlZCI6ImVlZDE5ZTNlNDMxNTU5YzQ1NTg5M2VlY2I2YjdjNzU5Nzg1ODY4MWU1ZWRhNmVjYWUwNmM1ZDM3MzExNjE3NzkiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ29udHJvbGxlci5kaXNwb3NlXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImM3OGQzZGI5MjVkOTYwZDAwZDdjMjQ4NGFkZDViNWJlNTk1OGRiNzNmNGE5OWU4ODZhODY1MmQyYWRiYmRlMzMiLCJzZWxlY3RlZCI6ImM3OGQzZGI5MjVkOTYwZDAwZDdjMjQ4NGFkZDViNWJlNTk1OGRiNzNmNGE5OWU4ODZhODY1MmQyYWRiYmRlMzMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ29udHJvbGxlci5kaXNwb3NlXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENvbnRyb2xsZXIuZGlzcG9zZVwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIzNjg0ZDQzZTU0YWU5YjQxMmQxYTFhYTViMzg3ZjFjNTdlZmYyYzAzNjhmODJiMmQ5NjcyOWFmNmQyZjdmMjExIiwic2VsZWN0ZWQiOiIzNjg0ZDQzZTU0YWU5YjQxMmQxYTFhYTViMzg3ZjFjNTdlZmYyYzAzNjhmODJiMmQ5NjcyOWFmNmQyZjdmMjExIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENvbnRyb2xsZXIuZGlzcG9zZVwiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDb250cm9sbGVyLmRpc3Bvc2VcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDb250cm9sbGVyLmRpc3Bvc2VcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ29udHJvbGxlci5kaXNwb3NlXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6ImEyMTQ0OGIyNGQ1MmRhZjM5MzVlYzEwZTdjODQ5MzcwODg4NzI1ZjUzNWUyOTA4NzI1ODBjOTJiZWE2NTdjYzciLCJzZWxlY3RlZCI6ImEyMTQ0OGIyNGQ1MmRhZjM5MzVlYzEwZTdjODQ5MzcwODg4NzI1ZjUzNWUyOTA4NzI1ODBjOTJiZWE2NTdjYzciLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ29udHJvbGxlci5kaXNwb3NlXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENvbnRyb2xsZXIuZGlzcG9zZVwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiZmNmNTM1MmYyODZmMGU1YzBmODg4MmUwZTEzOWZkMTlmMGQ1ZGRhM2U1NDdhMGFkNTY3YTVlYTY4ZWI5M2FjMSIsInNlbGVjdGVkIjoiZmNmNTM1MmYyODZmMGU1YzBmODg4MmUwZTEzOWZkMTlmMGQ1ZGRhM2U1NDdhMGFkNTY3YTVlYTY4ZWI5M2FjMSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDb250cm9sbGVyLmRpc3Bvc2VcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENvbnRyb2xsZXIuZGlzcG9zZVwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ29udHJvbGxlci5kaXNwb3NlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ29udHJvbGxlci5kaXNwb3NlXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJmOTFiOWVhOTcwYjJiMTZjOTBiODAxODYxNGM5NDMwM2U3NWNmOWRjYTU5NTkxYmExODI2M2Y5MjlhOWNjZDZmIiwic2VsZWN0ZWQiOiJmOTFiOWVhOTcwYjJiMTZjOTBiODAxODYxNGM5NDMwM2U3NWNmOWRjYTU5NTkxYmExODI2M2Y5MjlhOWNjZDZmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENvbnRyb2xsZXIuZGlzcG9zZVwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjY2NzVmMDlkNDgwYjA4ZGQ3MmZmOTJjZWU3ZTBkMmZmYjMxOGEzODcyZjc2OWY0NTU5ZjUwOTU3MzJmMjQwYjkiLCJzZWxlY3RlZCI6IjY2NzVmMDlkNDgwYjA4ZGQ3MmZmOTJjZWU3ZTBkMmZmYjMxOGEzODcyZjc2OWY0NTU5ZjUwOTU3MzJmMjQwYjkiLCJjb25maXJtZWQiOnRydWV9fQ -->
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
