---
fileName: "[bugDashboard.ts](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/views/bugDashboard.ts)"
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
# BugDashboardController.needsReconciliation
---
<!-- id:functionDescription -->
Determines whether the bug dashboard needs to be reconciled based on the current time and the specified interval.
<!-- /id:functionDescription -->
<!-- odm:description-hash:741d980a136dcfb85f923b432def96c212684cb4c0b0697b9268c4eff7ccba72 -->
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
<td style="vertical-align: middle;">The interval in milliseconds to check against.</td>
<!-- /id:propsTable.intervalMs.desciption -->
</tr>
<!-- /id:propsTable.intervalMs -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: boolean
<!-- /id:returns -->
<!-- id:function-returnDetails -->
A boolean indicating whether the bug dashboard needs to be reconciled.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:456a805563621e3b7e32497db45ea5fb3c9038c2799d56d7b95f2b9425146ec1 -->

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
Needs review. Observed imports: none.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:4a3177f3196cc8eb875de3ff7cd14d9d8b962644078913026a4755173ded243e -->



---
<br>
<br>


# BugDashboardController.schedule
---
<!-- id:functionDescription -->
Schedules a bug dashboard refresh with the specified options.
<!-- /id:functionDescription -->
<!-- odm:description-hash:00528a4236fbc39b1d97f0a0dc43c8a719751b2c8e527a2e63c7d00abb386c2b -->
## Properties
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
<td style="vertical-align: middle;"></td>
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
<td style="vertical-align: middle;"></td>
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
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.label.desciption -->
</tr>
<!-- /id:propsTable.label -->
<!-- id:propsTable.revision -->
<tr>
<!-- id:propsTable.revision.name -->
<td style="vertical-align: middle;"><code>revision</code></td>
<!-- /id:propsTable.revision.name -->
<!-- id:propsTable.revision.type -->
<td style="vertical-align: middle; text-align: center;"><code>number</code></td>
<!-- /id:propsTable.revision.type -->
<!-- id:propsTable.revision.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.revision.req -->
<!-- id:propsTable.revision.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.revision.default -->
<!-- id:propsTable.revision.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.revision.desciption -->
</tr>
<!-- /id:propsTable.revision -->
<!-- id:propsTable.force -->
<tr>
<!-- id:propsTable.force.name -->
<td style="vertical-align: middle;"><code>force</code></td>
<!-- /id:propsTable.force.name -->
<!-- id:propsTable.force.type -->
<td style="vertical-align: middle; text-align: center;"><code>boolean</code></td>
<!-- /id:propsTable.force.type -->
<!-- id:propsTable.force.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.force.req -->
<!-- id:propsTable.force.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.force.default -->
<!-- id:propsTable.force.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.force.desciption -->
</tr>
<!-- /id:propsTable.force -->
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
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.hasActiveFileEvents.desciption -->
</tr>
<!-- /id:propsTable.hasActiveFileEvents -->
<!-- id:propsTable.onReport -->
<tr>
<!-- id:propsTable.onReport.name -->
<td style="vertical-align: middle;"><code>onReport</code></td>
<!-- /id:propsTable.onReport.name -->
<!-- id:propsTable.onReport.type -->
<td style="vertical-align: middle; text-align: center;"><code>(report: BugDashboardReport) => void</code></td>
<!-- /id:propsTable.onReport.type -->
<!-- id:propsTable.onReport.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.onReport.req -->
<!-- id:propsTable.onReport.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.onReport.default -->
<!-- id:propsTable.onReport.desciption -->
<td style="vertical-align: middle;"></td>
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
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.onError.desciption -->
</tr>
<!-- /id:propsTable.onError -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: void
<!-- /id:returns -->
<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
// Replace `instance` with an existing class instance.
instance.schedule(options);
```
<!-- /id:example -->
<!-- odm:example-hash:602e1acee8067a379f3908c5e1573c8df6c17f146595e6b0cec5bdb2227d0edb -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `this.cancelTimer`, `options.hasActiveFileEvents`, `this.startTimer`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:94d76ba97a11a5135a8f1bdbf5beea3af73f0f62c11b91fa20d113fae47a1a76 -->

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


# BugDashboardController.invalidate
---
<!-- id:functionDescription -->
Invalidates the cache for the specified target, marking the dashboard as pending.
<!-- /id:functionDescription -->
<!-- odm:description-hash:b17004b44322e02c9c072966283ca57a2b6f2cd67e8fae20a32337dfa82a5f5c -->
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
<td style="vertical-align: middle; text-align: center;"><code>string | undefined</code></td>
<!-- /id:propsTable.target.type -->
<!-- id:propsTable.target.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.target.req -->
<!-- id:propsTable.target.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.target.default -->
<!-- id:propsTable.target.desciption -->
<td style="vertical-align: middle;">The target to invalidate in the cache.</td>
<!-- /id:propsTable.target.desciption -->
</tr>
<!-- /id:propsTable.target -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: void
<!-- /id:returns -->
<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
// Replace `instance` with an existing class instance.
instance.invalidate(target);
```
<!-- /id:example -->
<!-- odm:example-hash:31dfae040981de8e88c8bff1e216b5c15129ffb147c508b777abed4b7fab3b7e -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `this.cache.invalidate`, `this.cancelTimer`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:cb5767098515a506cf2e6672b33f4e66444608c327b27eefa015c0de6f46af24 -->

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


# BugDashboardController.cancelTimer
---
<!-- id:functionDescription -->
Cancels any scheduled bug dashboard refresh timer.
<!-- /id:functionDescription -->
<!-- odm:description-hash:66ef43a88d1fb43f19c4998e4d125db50b406631d149771da1fcdc54c1560eac -->

<!-- id:returns -->
### Returns: void
<!-- /id:returns -->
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
Needs review. Observed imports: none.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:4a3177f3196cc8eb875de3ff7cd14d9d8b962644078913026a4755173ded243e -->



---
<br>
<br>


# BugDashboardController.dispose
---
<!-- id:functionDescription -->
Disposes of the bug dashboard controller, cancelling timers and resetting state.
<!-- /id:functionDescription -->
<!-- odm:description-hash:3e4038c9abf09838a7a0ecef09f1240847300270c9b091d28e2ba681dd5cf0e3 -->

<!-- id:returns -->
### Returns: void
<!-- /id:returns -->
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
Needs review. Observed calls: `this.cancelTimer`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:bdfd141eeffab7812b2ec05ef01550cfc13dd542e4e8086f415b576717ab30c2 -->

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


# BugDashboardCache.needsReconciliation
---
<!-- id:functionDescription -->
Determines whether the bug dashboard needs to be reconciled based on the current time and the specified interval.
<!-- /id:functionDescription -->
<!-- odm:description-hash:741d980a136dcfb85f923b432def96c212684cb4c0b0697b9268c4eff7ccba72 -->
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
<td style="vertical-align: middle;">The interval in milliseconds to check against.</td>
<!-- /id:propsTable.intervalMs.desciption -->
</tr>
<!-- /id:propsTable.intervalMs -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: boolean
<!-- /id:returns -->
<!-- id:function-returnDetails -->
A boolean indicating whether the bug dashboard needs to be reconciled.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:456a805563621e3b7e32497db45ea5fb3c9038c2799d56d7b95f2b9425146ec1 -->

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
Needs review. Observed imports: none.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:4a3177f3196cc8eb875de3ff7cd14d9d8b962644078913026a4755173ded243e -->



---
<br>
<br>


# BugDashboardCache.invalidate
---
<!-- id:functionDescription -->
Invalidates the cache for the specified target, marking the dashboard as pending.
<!-- /id:functionDescription -->
<!-- odm:description-hash:b17004b44322e02c9c072966283ca57a2b6f2cd67e8fae20a32337dfa82a5f5c -->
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
<td style="vertical-align: middle; text-align: center;"><code>string | undefined</code></td>
<!-- /id:propsTable.target.type -->
<!-- id:propsTable.target.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.target.req -->
<!-- id:propsTable.target.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.target.default -->
<!-- id:propsTable.target.desciption -->
<td style="vertical-align: middle;">The target to invalidate in the cache.</td>
<!-- /id:propsTable.target.desciption -->
</tr>
<!-- /id:propsTable.target -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: void
<!-- /id:returns -->
<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
// Replace `instance` with an existing class instance.
instance.invalidate(target);
```
<!-- /id:example -->
<!-- odm:example-hash:31dfae040981de8e88c8bff1e216b5c15129ffb147c508b777abed4b7fab3b7e -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `this.sourceInventory.invalidate`, `this.sourceVersions.clear`, `this.files.clear`, `this.documentationSources.clear`, `this.sourceVersions.has`, `this.documentationSources.get`, `this.sourceVersions.delete`, `this.deleteFile`, `this.sourceVersions.keys`, `isInsideRoot`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:153910255b816d5227abf4f878f97829a07722c1015c19036993e89f728a1e08 -->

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
<!-- id:propsTable.docRoot -->
<tr>
<!-- id:propsTable.docRoot.name -->
<td style="vertical-align: middle;"><code>docRoot</code></td>
<!-- /id:propsTable.docRoot.name -->
<!-- id:propsTable.docRoot.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.docRoot.type -->
<!-- id:propsTable.docRoot.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.docRoot.req -->
<!-- id:propsTable.docRoot.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.docRoot.default -->
<!-- id:propsTable.docRoot.desciption -->
<td style="vertical-align: middle;">The root directory of the documentation.</td>
<!-- /id:propsTable.docRoot.desciption -->
</tr>
<!-- /id:propsTable.docRoot -->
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
// Replace `instance` with an existing class instance.
const result = await instance.refresh(root, sourceRoots, docRoot, label, force);
// result: BugDashboardReport
```
<!-- /id:example -->
<!-- odm:example-hash:92e56459592dfcfa4fa72a98bb8281a81923f2a98e36cc90ebefde00cf94f35e -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `label.trim`, `this.local.set`, `this.readLocalBugs`, `this.invalidate`, `console.error`, `getErrorMessage`, `this.remotes.get`, `Date.now`, `this.getCacheRefreshMs`, `this.remotes.delete`, `runGit`, `parseGitHubRemoteRepo`, `this.remotes.set`, `report.repository.toLowerCase`, `this.repositories.get`, `this.storage?.get`, `Number.isFinite`, `Array.isArray`, `saved.issues.every`, `this.repositories.set`, `this.failures.get`, `this.failures.delete`, `fetchOpenRepoBugs`, `recordOpenGitHubBugIssues`, `cached.issues.map`, `this.storage?.update`, `this.failures.has`, `this.failures.set`, `mergeBugs`, `this.local.get`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:3039295464fa4e569f95fda80a1bc19138142d38ac3ee2b978f5230144aa8fb8 -->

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

<!-- odm:generated-baseline:eyJbXCJCdWdEYXNoYm9hcmRDb250cm9sbGVyLm5lZWRzUmVjb25jaWxpYXRpb25cIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiI3MmExMmM3ZGUyZDViNzkzYjc4YjkzNTA5Nzk3ODBlOThjNTkyYTM1Mjk4YmZkOWJiMWEzOWQ1YTg4YzIxZTBhIiwic2VsZWN0ZWQiOiI3MmExMmM3ZGUyZDViNzkzYjc4YjkzNTA5Nzk3ODBlOThjNTkyYTM1Mjk4YmZkOWJiMWEzOWQ1YTg4YzIxZTBhIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiQnVnRGFzaGJvYXJkQ29udHJvbGxlci5uZWVkc1JlY29uY2lsaWF0aW9uXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6Ijc0MWQ5ODBhMTM2ZGNmYjg1ZjkyM2I0MzJkZWY5NmMyMTI2ODRjYjRjMGIwNjk3YjkyNjhjNGVmZjdjY2JhNzIiLCJzZWxlY3RlZCI6Ijc0MWQ5ODBhMTM2ZGNmYjg1ZjkyM2I0MzJkZWY5NmMyMTI2ODRjYjRjMGIwNjk3YjkyNjhjNGVmZjdjY2JhNzIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJCdWdEYXNoYm9hcmRDb250cm9sbGVyLm5lZWRzUmVjb25jaWxpYXRpb25cIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJCdWdEYXNoYm9hcmRDb250cm9sbGVyLm5lZWRzUmVjb25jaWxpYXRpb25cIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkJ1Z0Rhc2hib2FyZENvbnRyb2xsZXIubmVlZHNSZWNvbmNpbGlhdGlvblwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkJ1Z0Rhc2hib2FyZENvbnRyb2xsZXIubmVlZHNSZWNvbmNpbGlhdGlvblwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiIyNmQzN2EzNTEwMTgxMzA2YzVmNWZmNDBjZjQ2Y2NlMDVmMTI2MDcwNmE5MGNkNTc5OGFiZTUxZTBmNDViYjUxIiwic2VsZWN0ZWQiOiIyNmQzN2EzNTEwMTgxMzA2YzVmNWZmNDBjZjQ2Y2NlMDVmMTI2MDcwNmE5MGNkNTc5OGFiZTUxZTBmNDViYjUxIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiQnVnRGFzaGJvYXJkQ29udHJvbGxlci5uZWVkc1JlY29uY2lsaWF0aW9uXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiQnVnRGFzaGJvYXJkQ29udHJvbGxlci5uZWVkc1JlY29uY2lsaWF0aW9uXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjgxYWIxZWExNzNjMGZiM2ZhODYxYjViYTIxN2M3OTZjMjI3MzM0MzYwMGJkNGFhY2EyYjg4MjUzM2RiN2EzNjgiLCJzZWxlY3RlZCI6IjgxYWIxZWExNzNjMGZiM2ZhODYxYjViYTIxN2M3OTZjMjI3MzM0MzYwMGJkNGFhY2EyYjg4MjUzM2RiN2EzNjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJCdWdEYXNoYm9hcmRDb250cm9sbGVyLm5lZWRzUmVjb25jaWxpYXRpb25cIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJCdWdEYXNoYm9hcmRDb250cm9sbGVyLm5lZWRzUmVjb25jaWxpYXRpb25cIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNDU2YTgwNTU2MzYyMWUzYjdlMzI0OTdkYjQ1ZWE1ZmIzYzkwMzhjMjc5OWQ1NmQ3Yjk1ZjJiOTQyNTE0NmVjMSIsInNlbGVjdGVkIjoiNDU2YTgwNTU2MzYyMWUzYjdlMzI0OTdkYjQ1ZWE1ZmIzYzkwMzhjMjc5OWQ1NmQ3Yjk1ZjJiOTQyNTE0NmVjMSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkJ1Z0Rhc2hib2FyZENvbnRyb2xsZXIubmVlZHNSZWNvbmNpbGlhdGlvblwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkJ1Z0Rhc2hib2FyZENvbnRyb2xsZXIubmVlZHNSZWNvbmNpbGlhdGlvblwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJlMjFlN2E3MWZlNWRkYWU3YThmNzgzYzUxYjVkYTdmOWM3ZDZlYmY5ODQ5NjJiZTIwMDI3OWU0Y2JhMjIxMmU0Iiwic2VsZWN0ZWQiOiJlMjFlN2E3MWZlNWRkYWU3YThmNzgzYzUxYjVkYTdmOWM3ZDZlYmY5ODQ5NjJiZTIwMDI3OWU0Y2JhMjIxMmU0IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiQnVnRGFzaGJvYXJkQ29udHJvbGxlci5uZWVkc1JlY29uY2lsaWF0aW9uXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiQnVnRGFzaGJvYXJkQ29udHJvbGxlci5uZWVkc1JlY29uY2lsaWF0aW9uXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiI0NjdmNjM4YWYwMTg4ZWQwMjE0YTQ4MjNhZTNjYTk2YmQ3Y2Q3ZDdmYmUyZjA3NDRlNjVhNWYxZGRkNDUzY2ViIiwic2VsZWN0ZWQiOiI0NjdmNjM4YWYwMTg4ZWQwMjE0YTQ4MjNhZTNjYTk2YmQ3Y2Q3ZDdmYmUyZjA3NDRlNjVhNWYxZGRkNDUzY2ViIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiQnVnRGFzaGJvYXJkQ29udHJvbGxlci5uZWVkc1JlY29uY2lsaWF0aW9uXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkJ1Z0Rhc2hib2FyZENvbnRyb2xsZXIubmVlZHNSZWNvbmNpbGlhdGlvblwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJCdWdEYXNoYm9hcmRDb250cm9sbGVyLm5lZWRzUmVjb25jaWxpYXRpb25cIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkJ1Z0Rhc2hib2FyZENvbnRyb2xsZXIubmVlZHNSZWNvbmNpbGlhdGlvblwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNGEzMTc3ZjMxOTZjYzhlYjg3NWRlM2ZmN2NkMTRkOWQ4Yjk2MjY0NDA3ODkxMzAyNmE0NzU1MTczZGVkMjQzZSIsInNlbGVjdGVkIjoiNGEzMTc3ZjMxOTZjYzhlYjg3NWRlM2ZmN2NkMTRkOWQ4Yjk2MjY0NDA3ODkxMzAyNmE0NzU1MTczZGVkMjQzZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkJ1Z0Rhc2hib2FyZENvbnRyb2xsZXIubmVlZHNSZWNvbmNpbGlhdGlvblwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJzZWxlY3RlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJCdWdEYXNoYm9hcmRDb250cm9sbGVyLnNjaGVkdWxlXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjVkOTkxZjA0OWJhNDM3OTUwODRkYmJjYTlmMTQwMjVhNTA3Yzg1YTI5NDk2MzM0N2ZhNjNiMDhkZDc2ZmM5NCIsInNlbGVjdGVkIjoiMjVkOTkxZjA0OWJhNDM3OTUwODRkYmJjYTlmMTQwMjVhNTA3Yzg1YTI5NDk2MzM0N2ZhNjNiMDhkZDc2ZmM5NCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkJ1Z0Rhc2hib2FyZENvbnRyb2xsZXIuc2NoZWR1bGVcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiMDA1MjhhNDIzNmZiYzM5YjFkOTdmMGEwZGM0M2M4YTcxOTc1MWIyYzhlNTI3YTJlNjNjN2QwMGFiYjM4NmMyYiIsInNlbGVjdGVkIjoiMDA1MjhhNDIzNmZiYzM5YjFkOTdmMGEwZGM0M2M4YTcxOTc1MWIyYzhlNTI3YTJlNjNjN2QwMGFiYjM4NmMyYiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkJ1Z0Rhc2hib2FyZENvbnRyb2xsZXIuc2NoZWR1bGVcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJCdWdEYXNoYm9hcmRDb250cm9sbGVyLnNjaGVkdWxlXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJCdWdEYXNoYm9hcmRDb250cm9sbGVyLnNjaGVkdWxlXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiQnVnRGFzaGJvYXJkQ29udHJvbGxlci5zY2hlZHVsZVwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI5YWNiNTZmNGNjYmViNzJjZTdkODY2NGM4YTVkM2FkYzAyNTY1NWMwOTQ2ZjFmNjU4Mzk2MDFkZDM4NjliMzVhIiwic2VsZWN0ZWQiOiI5YWNiNTZmNGNjYmViNzJjZTdkODY2NGM4YTVkM2FkYzAyNTY1NWMwOTQ2ZjFmNjU4Mzk2MDFkZDM4NjliMzVhIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiQnVnRGFzaGJvYXJkQ29udHJvbGxlci5zY2hlZHVsZVwiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkJ1Z0Rhc2hib2FyZENvbnRyb2xsZXIuc2NoZWR1bGVcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMzY4NGQ0M2U1NGFlOWI0MTJkMWExYWE1YjM4N2YxYzU3ZWZmMmMwMzY4ZjgyYjJkOTY3MjlhZjZkMmY3ZjIxMSIsInNlbGVjdGVkIjoiMzY4NGQ0M2U1NGFlOWI0MTJkMWExYWE1YjM4N2YxYzU3ZWZmMmMwMzY4ZjgyYjJkOTY3MjlhZjZkMmY3ZjIxMSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkJ1Z0Rhc2hib2FyZENvbnRyb2xsZXIuc2NoZWR1bGVcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJCdWdEYXNoYm9hcmRDb250cm9sbGVyLnNjaGVkdWxlXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjYwMmUxYWNlZTgwNjdhMzc5ZjM5MDhjNWUxNTczYzhkZjZjMTdmMTQ2NTk1ZTZiMGNlYzViZGIyMjI3ZDBlZGIiLCJzZWxlY3RlZCI6IjYwMmUxYWNlZTgwNjdhMzc5ZjM5MDhjNWUxNTczYzhkZjZjMTdmMTQ2NTk1ZTZiMGNlYzViZGIyMjI3ZDBlZGIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJCdWdEYXNoYm9hcmRDb250cm9sbGVyLnNjaGVkdWxlXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiQnVnRGFzaGJvYXJkQ29udHJvbGxlci5zY2hlZHVsZVwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiOTRkNzZiYTk3YTExYTUxMzVhOGYxYmRiZjViZWVhM2FmNzNmMGY2MmMxMWI5MWZhMjBkMTEzZmFlNDdhMWE3NiIsInNlbGVjdGVkIjoiOTRkNzZiYTk3YTExYTUxMzVhOGYxYmRiZjViZWVhM2FmNzNmMGY2MmMxMWI5MWZhMjBkMTEzZmFlNDdhMWE3NiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkJ1Z0Rhc2hib2FyZENvbnRyb2xsZXIuc2NoZWR1bGVcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiQnVnRGFzaGJvYXJkQ29udHJvbGxlci5zY2hlZHVsZVwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJCdWdEYXNoYm9hcmRDb250cm9sbGVyLnNjaGVkdWxlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJCdWdEYXNoYm9hcmRDb250cm9sbGVyLnNjaGVkdWxlXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI0YTMxNzdmMzE5NmNjOGViODc1ZGUzZmY3Y2QxNGQ5ZDhiOTYyNjQ0MDc4OTEzMDI2YTQ3NTUxNzNkZWQyNDNlIiwic2VsZWN0ZWQiOiI0YTMxNzdmMzE5NmNjOGViODc1ZGUzZmY3Y2QxNGQ5ZDhiOTYyNjQ0MDc4OTEzMDI2YTQ3NTUxNzNkZWQyNDNlIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiQnVnRGFzaGJvYXJkQ29udHJvbGxlci5zY2hlZHVsZVwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJzZWxlY3RlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJCdWdEYXNoYm9hcmRDb250cm9sbGVyLmludmFsaWRhdGVcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiIwNzIwOTFiZDRmNzhmYmY2ZDgzMGY1ZWU1YzY5ZjU4MDAwZTI0ZWJlZWVkNjg4ZGFlYjMzODM1YzY4YzZmMTliIiwic2VsZWN0ZWQiOiIwNzIwOTFiZDRmNzhmYmY2ZDgzMGY1ZWU1YzY5ZjU4MDAwZTI0ZWJlZWVkNjg4ZGFlYjMzODM1YzY4YzZmMTliIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiQnVnRGFzaGJvYXJkQ29udHJvbGxlci5pbnZhbGlkYXRlXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImIxNzAwNGI0NDMyMmUwMmM5YzA3Mjk2NjI4M2NhNTdhMmI2ZjJjZDY3ZThmYWUyMGEzMjMzN2RmYTgyYTVmNWMiLCJzZWxlY3RlZCI6ImIxNzAwNGI0NDMyMmUwMmM5YzA3Mjk2NjI4M2NhNTdhMmI2ZjJjZDY3ZThmYWUyMGEzMjMzN2RmYTgyYTVmNWMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJCdWdEYXNoYm9hcmRDb250cm9sbGVyLmludmFsaWRhdGVcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJCdWdEYXNoYm9hcmRDb250cm9sbGVyLmludmFsaWRhdGVcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkJ1Z0Rhc2hib2FyZENvbnRyb2xsZXIuaW52YWxpZGF0ZVwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkJ1Z0Rhc2hib2FyZENvbnRyb2xsZXIuaW52YWxpZGF0ZVwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiJlYjRjMzQyM2M0NTljZTJjMDViZDFhNDg4ZjNiNzQ3ODVjZDE2NWExMTAwNGI2MGZiODBjMDBjMzMxYTVmNDUyIiwic2VsZWN0ZWQiOiJlYjRjMzQyM2M0NTljZTJjMDViZDFhNDg4ZjNiNzQ3ODVjZDE2NWExMTAwNGI2MGZiODBjMDBjMzMxYTVmNDUyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiQnVnRGFzaGJvYXJkQ29udHJvbGxlci5pbnZhbGlkYXRlXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiQnVnRGFzaGJvYXJkQ29udHJvbGxlci5pbnZhbGlkYXRlXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjM2ODRkNDNlNTRhZTliNDEyZDFhMWFhNWIzODdmMWM1N2VmZjJjMDM2OGY4MmIyZDk2NzI5YWY2ZDJmN2YyMTEiLCJzZWxlY3RlZCI6IjM2ODRkNDNlNTRhZTliNDEyZDFhMWFhNWIzODdmMWM1N2VmZjJjMDM2OGY4MmIyZDk2NzI5YWY2ZDJmN2YyMTEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJCdWdEYXNoYm9hcmRDb250cm9sbGVyLmludmFsaWRhdGVcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJCdWdEYXNoYm9hcmRDb250cm9sbGVyLmludmFsaWRhdGVcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMzFkZmFlMDQwOTgxZGU4ZTg4YzhiZmYxZTIxNmI1YzE1MTI5ZmZiMTQ3YzUwOGI3NzdhYmVkNGI3ZmFiM2I3ZSIsInNlbGVjdGVkIjoiMzFkZmFlMDQwOTgxZGU4ZTg4YzhiZmYxZTIxNmI1YzE1MTI5ZmZiMTQ3YzUwOGI3NzdhYmVkNGI3ZmFiM2I3ZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkJ1Z0Rhc2hib2FyZENvbnRyb2xsZXIuaW52YWxpZGF0ZVwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkJ1Z0Rhc2hib2FyZENvbnRyb2xsZXIuaW52YWxpZGF0ZVwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiY2I1NzY3MDk4NTE1YTUwNmNmMmU2NjcyYjMzZjRlNjY0NDQ2MDhjMzI3YjI3ZWVmYTAxNWMwZGU2ZjQ2YWYyNCIsInNlbGVjdGVkIjoiY2I1NzY3MDk4NTE1YTUwNmNmMmU2NjcyYjMzZjRlNjY0NDQ2MDhjMzI3YjI3ZWVmYTAxNWMwZGU2ZjQ2YWYyNCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkJ1Z0Rhc2hib2FyZENvbnRyb2xsZXIuaW52YWxpZGF0ZVwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJCdWdEYXNoYm9hcmRDb250cm9sbGVyLmludmFsaWRhdGVcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiQnVnRGFzaGJvYXJkQ29udHJvbGxlci5pbnZhbGlkYXRlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJCdWdEYXNoYm9hcmRDb250cm9sbGVyLmludmFsaWRhdGVcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjRhMzE3N2YzMTk2Y2M4ZWI4NzVkZTNmZjdjZDE0ZDlkOGI5NjI2NDQwNzg5MTMwMjZhNDc1NTE3M2RlZDI0M2UiLCJzZWxlY3RlZCI6IjRhMzE3N2YzMTk2Y2M4ZWI4NzVkZTNmZjdjZDE0ZDlkOGI5NjI2NDQwNzg5MTMwMjZhNDc1NTE3M2RlZDI0M2UiLCJjb25maXJtZWQiOnRydWV9LCJbXCJCdWdEYXNoYm9hcmRDb250cm9sbGVyLmludmFsaWRhdGVcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI2OTM2ZWQxNzhhNTc5NWI5NmE5OWFiYjJkNWFjMDM3Mjk3NjMwNTViMzAzOWE2NDZlOGU1M2JiYjNkOTlmMzIzIiwic2VsZWN0ZWQiOiI2OTM2ZWQxNzhhNTc5NWI5NmE5OWFiYjJkNWFjMDM3Mjk3NjMwNTViMzAzOWE2NDZlOGU1M2JiYjNkOTlmMzIzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiQnVnRGFzaGJvYXJkQ29udHJvbGxlci5jYW5jZWxUaW1lclwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6ImYxMjBhODVlNTRhZTI3OTMzZWQzMGJhNTAyODg3NjRkYjViYjI5N2U3ZjU3NTJhMmIyNzkxOGU2ZTk2MDYwODAiLCJzZWxlY3RlZCI6ImYxMjBhODVlNTRhZTI3OTMzZWQzMGJhNTAyODg3NjRkYjViYjI5N2U3ZjU3NTJhMmIyNzkxOGU2ZTk2MDYwODAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJCdWdEYXNoYm9hcmRDb250cm9sbGVyLmNhbmNlbFRpbWVyXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjY2ZWY0M2E4OGQxZmI0M2YxOWM0OTk4ZTRkMTI1ZGI1MGI0MDY2MzFkMTQ5NzcxZGExZmNkYzU0YzE1NjBlYWMiLCJzZWxlY3RlZCI6IjY2ZWY0M2E4OGQxZmI0M2YxOWM0OTk4ZTRkMTI1ZGI1MGI0MDY2MzFkMTQ5NzcxZGExZmNkYzU0YzE1NjBlYWMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJCdWdEYXNoYm9hcmRDb250cm9sbGVyLmNhbmNlbFRpbWVyXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiQnVnRGFzaGJvYXJkQ29udHJvbGxlci5jYW5jZWxUaW1lclwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIzNjg0ZDQzZTU0YWU5YjQxMmQxYTFhYTViMzg3ZjFjNTdlZmYyYzAzNjhmODJiMmQ5NjcyOWFmNmQyZjdmMjExIiwic2VsZWN0ZWQiOiIzNjg0ZDQzZTU0YWU5YjQxMmQxYTFhYTViMzg3ZjFjNTdlZmYyYzAzNjhmODJiMmQ5NjcyOWFmNmQyZjdmMjExIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiQnVnRGFzaGJvYXJkQ29udHJvbGxlci5jYW5jZWxUaW1lclwiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkJ1Z0Rhc2hib2FyZENvbnRyb2xsZXIuY2FuY2VsVGltZXJcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzdmNWIwMDQxZjk1ZjY1OGY4YTBmNWM4Y2I3YzM1MzAyMTMzMzY0ZTExNTMzYTBmYzQ3ZmMzZjExYWZhMmM4NiIsInNlbGVjdGVkIjoiNzdmNWIwMDQxZjk1ZjY1OGY4YTBmNWM4Y2I3YzM1MzAyMTMzMzY0ZTExNTMzYTBmYzQ3ZmMzZjExYWZhMmM4NiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkJ1Z0Rhc2hib2FyZENvbnRyb2xsZXIuY2FuY2VsVGltZXJcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJCdWdEYXNoYm9hcmRDb250cm9sbGVyLmNhbmNlbFRpbWVyXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJmNjcwODFlMDNjYzBjYzEyNDIxZGVmMTZmZjQwZWE3MmVmMjU1MWM0NTQ5ZGRiYWJhMzY0MmFkZDFiNDNkMDQyIiwic2VsZWN0ZWQiOiJmNjcwODFlMDNjYzBjYzEyNDIxZGVmMTZmZjQwZWE3MmVmMjU1MWM0NTQ5ZGRiYWJhMzY0MmFkZDFiNDNkMDQyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiQnVnRGFzaGJvYXJkQ29udHJvbGxlci5jYW5jZWxUaW1lclwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJCdWdEYXNoYm9hcmRDb250cm9sbGVyLmNhbmNlbFRpbWVyXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkJ1Z0Rhc2hib2FyZENvbnRyb2xsZXIuY2FuY2VsVGltZXJcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkJ1Z0Rhc2hib2FyZENvbnRyb2xsZXIuY2FuY2VsVGltZXJcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjRhMzE3N2YzMTk2Y2M4ZWI4NzVkZTNmZjdjZDE0ZDlkOGI5NjI2NDQwNzg5MTMwMjZhNDc1NTE3M2RlZDI0M2UiLCJzZWxlY3RlZCI6IjRhMzE3N2YzMTk2Y2M4ZWI4NzVkZTNmZjdjZDE0ZDlkOGI5NjI2NDQwNzg5MTMwMjZhNDc1NTE3M2RlZDI0M2UiLCJjb25maXJtZWQiOnRydWV9LCJbXCJCdWdEYXNoYm9hcmRDb250cm9sbGVyLmNhbmNlbFRpbWVyXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNjkzNmVkMTc4YTU3OTViOTZhOTlhYmIyZDVhYzAzNzI5NzYzMDU1YjMwMzlhNjQ2ZThlNTNiYmIzZDk5ZjMyMyIsInNlbGVjdGVkIjoiNjkzNmVkMTc4YTU3OTViOTZhOTlhYmIyZDVhYzAzNzI5NzYzMDU1YjMwMzlhNjQ2ZThlNTNiYmIzZDk5ZjMyMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkJ1Z0Rhc2hib2FyZENvbnRyb2xsZXIuZGlzcG9zZVwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjQ5MzQ0YjgxNjIwODNkNGMxYmMxOTEwNzA3YzA4NzM3NWZjZmYwZjBkZTU1M2NiZjk3MDM1YWNlMmU1Njc2MDkiLCJzZWxlY3RlZCI6IjQ5MzQ0YjgxNjIwODNkNGMxYmMxOTEwNzA3YzA4NzM3NWZjZmYwZjBkZTU1M2NiZjk3MDM1YWNlMmU1Njc2MDkiLCJjb25maXJtZWQiOnRydWV9LCJbXCJCdWdEYXNoYm9hcmRDb250cm9sbGVyLmRpc3Bvc2VcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiM2U0MDM4YzlhYmYwOTgzOGE3YTBlY2VmMDlmMTI0MDg0NzMwMDI3MGM5YjA5MWQyOGUyYmE2ODFkZDVjZjBlMyIsInNlbGVjdGVkIjoiM2U0MDM4YzlhYmYwOTgzOGE3YTBlY2VmMDlmMTI0MDg0NzMwMDI3MGM5YjA5MWQyOGUyYmE2ODFkZDVjZjBlMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkJ1Z0Rhc2hib2FyZENvbnRyb2xsZXIuZGlzcG9zZVwiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkJ1Z0Rhc2hib2FyZENvbnRyb2xsZXIuZGlzcG9zZVwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIzNjg0ZDQzZTU0YWU5YjQxMmQxYTFhYTViMzg3ZjFjNTdlZmYyYzAzNjhmODJiMmQ5NjcyOWFmNmQyZjdmMjExIiwic2VsZWN0ZWQiOiIzNjg0ZDQzZTU0YWU5YjQxMmQxYTFhYTViMzg3ZjFjNTdlZmYyYzAzNjhmODJiMmQ5NjcyOWFmNmQyZjdmMjExIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiQnVnRGFzaGJvYXJkQ29udHJvbGxlci5kaXNwb3NlXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiQnVnRGFzaGJvYXJkQ29udHJvbGxlci5kaXNwb3NlXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6ImEyMTQ0OGIyNGQ1MmRhZjM5MzVlYzEwZTdjODQ5MzcwODg4NzI1ZjUzNWUyOTA4NzI1ODBjOTJiZWE2NTdjYzciLCJzZWxlY3RlZCI6ImEyMTQ0OGIyNGQ1MmRhZjM5MzVlYzEwZTdjODQ5MzcwODg4NzI1ZjUzNWUyOTA4NzI1ODBjOTJiZWE2NTdjYzciLCJjb25maXJtZWQiOnRydWV9LCJbXCJCdWdEYXNoYm9hcmRDb250cm9sbGVyLmRpc3Bvc2VcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJCdWdEYXNoYm9hcmRDb250cm9sbGVyLmRpc3Bvc2VcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6ImJkZmQxNDFlZWZmYWI3ODEyYjJlYzA1ZWYwMTU1MGNmYzEzZGQ1NDJlNGU4MDg2ZjQxNWI1NzY3MTdhYjMwYzIiLCJzZWxlY3RlZCI6ImJkZmQxNDFlZWZmYWI3ODEyYjJlYzA1ZWYwMTU1MGNmYzEzZGQ1NDJlNGU4MDg2ZjQxNWI1NzY3MTdhYjMwYzIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJCdWdEYXNoYm9hcmRDb250cm9sbGVyLmRpc3Bvc2VcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiQnVnRGFzaGJvYXJkQ29udHJvbGxlci5kaXNwb3NlXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkJ1Z0Rhc2hib2FyZENvbnRyb2xsZXIuZGlzcG9zZVwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiQnVnRGFzaGJvYXJkQ29udHJvbGxlci5kaXNwb3NlXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI0YTMxNzdmMzE5NmNjOGViODc1ZGUzZmY3Y2QxNGQ5ZDhiOTYyNjQ0MDc4OTEzMDI2YTQ3NTUxNzNkZWQyNDNlIiwic2VsZWN0ZWQiOiI0YTMxNzdmMzE5NmNjOGViODc1ZGUzZmY3Y2QxNGQ5ZDhiOTYyNjQ0MDc4OTEzMDI2YTQ3NTUxNzNkZWQyNDNlIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiQnVnRGFzaGJvYXJkQ29udHJvbGxlci5kaXNwb3NlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNjkzNmVkMTc4YTU3OTViOTZhOTlhYmIyZDVhYzAzNzI5NzYzMDU1YjMwMzlhNjQ2ZThlNTNiYmIzZDk5ZjMyMyIsInNlbGVjdGVkIjoiNjkzNmVkMTc4YTU3OTViOTZhOTlhYmIyZDVhYzAzNzI5NzYzMDU1YjMwMzlhNjQ2ZThlNTNiYmIzZDk5ZjMyMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkJ1Z0Rhc2hib2FyZENhY2hlLm5lZWRzUmVjb25jaWxpYXRpb25cIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiI3ZWUxMzUxNWQxZTAyYzM5ZjdhYTc3YzVjZTk0MzljMmNkYjQ0YjMxMWY1YWU3ODJlYTBjYjYzNGUxMWRjMWE5Iiwic2VsZWN0ZWQiOiI3ZWUxMzUxNWQxZTAyYzM5ZjdhYTc3YzVjZTk0MzljMmNkYjQ0YjMxMWY1YWU3ODJlYTBjYjYzNGUxMWRjMWE5IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiQnVnRGFzaGJvYXJkQ2FjaGUubmVlZHNSZWNvbmNpbGlhdGlvblwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiI3NDFkOTgwYTEzNmRjZmI4NWY5MjNiNDMyZGVmOTZjMjEyNjg0Y2I0YzBiMDY5N2I5MjY4YzRlZmY3Y2NiYTcyIiwic2VsZWN0ZWQiOiI3NDFkOTgwYTEzNmRjZmI4NWY5MjNiNDMyZGVmOTZjMjEyNjg0Y2I0YzBiMDY5N2I5MjY4YzRlZmY3Y2NiYTcyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiQnVnRGFzaGJvYXJkQ2FjaGUubmVlZHNSZWNvbmNpbGlhdGlvblwiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkJ1Z0Rhc2hib2FyZENhY2hlLm5lZWRzUmVjb25jaWxpYXRpb25cIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkJ1Z0Rhc2hib2FyZENhY2hlLm5lZWRzUmVjb25jaWxpYXRpb25cIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJCdWdEYXNoYm9hcmRDYWNoZS5uZWVkc1JlY29uY2lsaWF0aW9uXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6IjI2ZDM3YTM1MTAxODEzMDZjNWY1ZmY0MGNmNDZjY2UwNWYxMjYwNzA2YTkwY2Q1Nzk4YWJlNTFlMGY0NWJiNTEiLCJzZWxlY3RlZCI6IjI2ZDM3YTM1MTAxODEzMDZjNWY1ZmY0MGNmNDZjY2UwNWYxMjYwNzA2YTkwY2Q1Nzk4YWJlNTFlMGY0NWJiNTEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJCdWdEYXNoYm9hcmRDYWNoZS5uZWVkc1JlY29uY2lsaWF0aW9uXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiQnVnRGFzaGJvYXJkQ2FjaGUubmVlZHNSZWNvbmNpbGlhdGlvblwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiI4MWFiMWVhMTczYzBmYjNmYTg2MWI1YmEyMTdjNzk2YzIyNzMzNDM2MDBiZDRhYWNhMmI4ODI1MzNkYjdhMzY4Iiwic2VsZWN0ZWQiOiI4MWFiMWVhMTczYzBmYjNmYTg2MWI1YmEyMTdjNzk2YzIyNzMzNDM2MDBiZDRhYWNhMmI4ODI1MzNkYjdhMzY4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiQnVnRGFzaGJvYXJkQ2FjaGUubmVlZHNSZWNvbmNpbGlhdGlvblwiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkJ1Z0Rhc2hib2FyZENhY2hlLm5lZWRzUmVjb25jaWxpYXRpb25cIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNDU2YTgwNTU2MzYyMWUzYjdlMzI0OTdkYjQ1ZWE1ZmIzYzkwMzhjMjc5OWQ1NmQ3Yjk1ZjJiOTQyNTE0NmVjMSIsInNlbGVjdGVkIjoiNDU2YTgwNTU2MzYyMWUzYjdlMzI0OTdkYjQ1ZWE1ZmIzYzkwMzhjMjc5OWQ1NmQ3Yjk1ZjJiOTQyNTE0NmVjMSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkJ1Z0Rhc2hib2FyZENhY2hlLm5lZWRzUmVjb25jaWxpYXRpb25cIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJCdWdEYXNoYm9hcmRDYWNoZS5uZWVkc1JlY29uY2lsaWF0aW9uXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6ImUyMWU3YTcxZmU1ZGRhZTdhOGY3ODNjNTFiNWRhN2Y5YzdkNmViZjk4NDk2MmJlMjAwMjc5ZTRjYmEyMjEyZTQiLCJzZWxlY3RlZCI6ImUyMWU3YTcxZmU1ZGRhZTdhOGY3ODNjNTFiNWRhN2Y5YzdkNmViZjk4NDk2MmJlMjAwMjc5ZTRjYmEyMjEyZTQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJCdWdEYXNoYm9hcmRDYWNoZS5uZWVkc1JlY29uY2lsaWF0aW9uXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiQnVnRGFzaGJvYXJkQ2FjaGUubmVlZHNSZWNvbmNpbGlhdGlvblwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkJ1Z0Rhc2hib2FyZENhY2hlLm5lZWRzUmVjb25jaWxpYXRpb25cIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiQnVnRGFzaGJvYXJkQ2FjaGUubmVlZHNSZWNvbmNpbGlhdGlvblwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJCdWdEYXNoYm9hcmRDYWNoZS5uZWVkc1JlY29uY2lsaWF0aW9uXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJCdWdEYXNoYm9hcmRDYWNoZS5uZWVkc1JlY29uY2lsaWF0aW9uXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI0YTMxNzdmMzE5NmNjOGViODc1ZGUzZmY3Y2QxNGQ5ZDhiOTYyNjQ0MDc4OTEzMDI2YTQ3NTUxNzNkZWQyNDNlIiwic2VsZWN0ZWQiOiI0YTMxNzdmMzE5NmNjOGViODc1ZGUzZmY3Y2QxNGQ5ZDhiOTYyNjQ0MDc4OTEzMDI2YTQ3NTUxNzNkZWQyNDNlIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiQnVnRGFzaGJvYXJkQ2FjaGUubmVlZHNSZWNvbmNpbGlhdGlvblwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJzZWxlY3RlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJCdWdEYXNoYm9hcmRDYWNoZS5pbnZhbGlkYXRlXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiYjQzMTc2ODQ1ZDRkNmQ2N2U4OGZhMzU1YWMxNTlkZTAzYzdkZjhmNDViMGU3MDcyZDRmMDNkOTYyMzZmZjBmMCIsInNlbGVjdGVkIjoiYjQzMTc2ODQ1ZDRkNmQ2N2U4OGZhMzU1YWMxNTlkZTAzYzdkZjhmNDViMGU3MDcyZDRmMDNkOTYyMzZmZjBmMCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkJ1Z0Rhc2hib2FyZENhY2hlLmludmFsaWRhdGVcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiYjE3MDA0YjQ0MzIyZTAyYzljMDcyOTY2MjgzY2E1N2EyYjZmMmNkNjdlOGZhZTIwYTMyMzM3ZGZhODJhNWY1YyIsInNlbGVjdGVkIjoiYjE3MDA0YjQ0MzIyZTAyYzljMDcyOTY2MjgzY2E1N2EyYjZmMmNkNjdlOGZhZTIwYTMyMzM3ZGZhODJhNWY1YyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkJ1Z0Rhc2hib2FyZENhY2hlLmludmFsaWRhdGVcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJCdWdEYXNoYm9hcmRDYWNoZS5pbnZhbGlkYXRlXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJCdWdEYXNoYm9hcmRDYWNoZS5pbnZhbGlkYXRlXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiQnVnRGFzaGJvYXJkQ2FjaGUuaW52YWxpZGF0ZVwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiJlYjRjMzQyM2M0NTljZTJjMDViZDFhNDg4ZjNiNzQ3ODVjZDE2NWExMTAwNGI2MGZiODBjMDBjMzMxYTVmNDUyIiwic2VsZWN0ZWQiOiJlYjRjMzQyM2M0NTljZTJjMDViZDFhNDg4ZjNiNzQ3ODVjZDE2NWExMTAwNGI2MGZiODBjMDBjMzMxYTVmNDUyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiQnVnRGFzaGJvYXJkQ2FjaGUuaW52YWxpZGF0ZVwiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkJ1Z0Rhc2hib2FyZENhY2hlLmludmFsaWRhdGVcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMzY4NGQ0M2U1NGFlOWI0MTJkMWExYWE1YjM4N2YxYzU3ZWZmMmMwMzY4ZjgyYjJkOTY3MjlhZjZkMmY3ZjIxMSIsInNlbGVjdGVkIjoiMzY4NGQ0M2U1NGFlOWI0MTJkMWExYWE1YjM4N2YxYzU3ZWZmMmMwMzY4ZjgyYjJkOTY3MjlhZjZkMmY3ZjIxMSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkJ1Z0Rhc2hib2FyZENhY2hlLmludmFsaWRhdGVcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJCdWdEYXNoYm9hcmRDYWNoZS5pbnZhbGlkYXRlXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjMxZGZhZTA0MDk4MWRlOGU4OGM4YmZmMWUyMTZiNWMxNTEyOWZmYjE0N2M1MDhiNzc3YWJlZDRiN2ZhYjNiN2UiLCJzZWxlY3RlZCI6IjMxZGZhZTA0MDk4MWRlOGU4OGM4YmZmMWUyMTZiNWMxNTEyOWZmYjE0N2M1MDhiNzc3YWJlZDRiN2ZhYjNiN2UiLCJjb25maXJtZWQiOnRydWV9LCJbXCJCdWdEYXNoYm9hcmRDYWNoZS5pbnZhbGlkYXRlXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiQnVnRGFzaGJvYXJkQ2FjaGUuaW52YWxpZGF0ZVwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMTUzOTEwMjU1YjgxNmQ1MjI3YWJmNGY4NzhmOTc4MjlhMDc3MjJjMTAxNWMxOTAzNjk5M2U4OWY3MjhhMWUwOCIsInNlbGVjdGVkIjoiMTUzOTEwMjU1YjgxNmQ1MjI3YWJmNGY4NzhmOTc4MjlhMDc3MjJjMTAxNWMxOTAzNjk5M2U4OWY3MjhhMWUwOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkJ1Z0Rhc2hib2FyZENhY2hlLmludmFsaWRhdGVcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiQnVnRGFzaGJvYXJkQ2FjaGUuaW52YWxpZGF0ZVwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJCdWdEYXNoYm9hcmRDYWNoZS5pbnZhbGlkYXRlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJCdWdEYXNoYm9hcmRDYWNoZS5pbnZhbGlkYXRlXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJmOTFiOWVhOTcwYjJiMTZjOTBiODAxODYxNGM5NDMwM2U3NWNmOWRjYTU5NTkxYmExODI2M2Y5MjlhOWNjZDZmIiwic2VsZWN0ZWQiOiJmOTFiOWVhOTcwYjJiMTZjOTBiODAxODYxNGM5NDMwM2U3NWNmOWRjYTU5NTkxYmExODI2M2Y5MjlhOWNjZDZmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiQnVnRGFzaGJvYXJkQ2FjaGUuaW52YWxpZGF0ZVwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJzZWxlY3RlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJCdWdEYXNoYm9hcmRDYWNoZS5yZWZyZXNoXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiMTg5MTI4YzIwYjdmZTNmZDg3NTdiYWNhMzQ3NDJjNDliOGIwNWFiOWVjODkwMDZkNDkxY2EwYjAxNmM0Nzk3ZiIsInNlbGVjdGVkIjoiMTg5MTI4YzIwYjdmZTNmZDg3NTdiYWNhMzQ3NDJjNDliOGIwNWFiOWVjODkwMDZkNDkxY2EwYjAxNmM0Nzk3ZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkJ1Z0Rhc2hib2FyZENhY2hlLnJlZnJlc2hcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiMTE2ZjcyMzYxMjUyM2E5ZmI5M2YzNDcxYjM0NTNiMjYyMGMwNzZhNGFlZjdlNDA1NzNlZDQ2NGRhYjg4ZGNhMSIsInNlbGVjdGVkIjoiMTE2ZjcyMzYxMjUyM2E5ZmI5M2YzNDcxYjM0NTNiMjYyMGMwNzZhNGFlZjdlNDA1NzNlZDQ2NGRhYjg4ZGNhMSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkJ1Z0Rhc2hib2FyZENhY2hlLnJlZnJlc2hcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJCdWdEYXNoYm9hcmRDYWNoZS5yZWZyZXNoXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJCdWdEYXNoYm9hcmRDYWNoZS5yZWZyZXNoXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiQnVnRGFzaGJvYXJkQ2FjaGUucmVmcmVzaFwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI5NzBiODAzNzA3NzZlMjljNDU3NTdlZGViZWI0YmMyZWZmOWU3YTk0MjJiOTViZjhiZGY3YWE5NzA1N2RjOWI5Iiwic2VsZWN0ZWQiOiI5NzBiODAzNzA3NzZlMjljNDU3NTdlZGViZWI0YmMyZWZmOWU3YTk0MjJiOTViZjhiZGY3YWE5NzA1N2RjOWI5IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiQnVnRGFzaGJvYXJkQ2FjaGUucmVmcmVzaFwiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkJ1Z0Rhc2hib2FyZENhY2hlLnJlZnJlc2hcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiYWE2NzBhMmM4MDhlYTVjNmZjYTE2MjJlMDFiYjk4MmY2MWUyYmQzODM0MTM2ZTM4ZTRjMGZiYzFjZWM4NzEzOSIsInNlbGVjdGVkIjoiYWE2NzBhMmM4MDhlYTVjNmZjYTE2MjJlMDFiYjk4MmY2MWUyYmQzODM0MTM2ZTM4ZTRjMGZiYzFjZWM4NzEzOSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkJ1Z0Rhc2hib2FyZENhY2hlLnJlZnJlc2hcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJCdWdEYXNoYm9hcmRDYWNoZS5yZWZyZXNoXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6IjdiZTFlNTgxZjY4NGY3OTA2ZTI2ZDIwMzY3ODFjYTc2ZTczNzZhMWE0MWRjNjNkNjJkZjI1N2NhZGJmMTFkMDgiLCJzZWxlY3RlZCI6IjdiZTFlNTgxZjY4NGY3OTA2ZTI2ZDIwMzY3ODFjYTc2ZTczNzZhMWE0MWRjNjNkNjJkZjI1N2NhZGJmMTFkMDgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJCdWdEYXNoYm9hcmRDYWNoZS5yZWZyZXNoXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiQnVnRGFzaGJvYXJkQ2FjaGUucmVmcmVzaFwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiI5MmU1NjQ1OTU5MmRmY2ZhNGZhNzJhOThiYjgyODFhODE5MjNmMmE5OGUzNmNjOTBlYmVmZGUwMGNmOTRmMzVlIiwic2VsZWN0ZWQiOiI5MmU1NjQ1OTU5MmRmY2ZhNGZhNzJhOThiYjgyODFhODE5MjNmMmE5OGUzNmNjOTBlYmVmZGUwMGNmOTRmMzVlIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiQnVnRGFzaGJvYXJkQ2FjaGUucmVmcmVzaFwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkJ1Z0Rhc2hib2FyZENhY2hlLnJlZnJlc2hcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjMwMzkyOTU0NjRmYTRlNTY5Zjk1ZmRhODBhMWJjMTkxMzgxNDJkMzhhYzNlZTJiOTc4ZjUyMzAxNDRhYThmYjgiLCJzZWxlY3RlZCI6IjMwMzkyOTU0NjRmYTRlNTY5Zjk1ZmRhODBhMWJjMTkxMzgxNDJkMzhhYzNlZTJiOTc4ZjUyMzAxNDRhYThmYjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJCdWdEYXNoYm9hcmRDYWNoZS5yZWZyZXNoXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkJ1Z0Rhc2hib2FyZENhY2hlLnJlZnJlc2hcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMmYxMmU0YzE1ZmZkYjkwY2VlMGZiN2FkMWI0MWEwYjQyZjVkYTVjZDg1MjExZGQ3NWMwZWFmNDc2MTI4MDEzIiwic2VsZWN0ZWQiOiIwMmYxMmU0YzE1ZmZkYjkwY2VlMGZiN2FkMWI0MWEwYjQyZjVkYTVjZDg1MjExZGQ3NWMwZWFmNDc2MTI4MDEzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiQnVnRGFzaGJvYXJkQ2FjaGUucmVmcmVzaFwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiQnVnRGFzaGJvYXJkQ2FjaGUucmVmcmVzaFwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiY2RjZjhkNjhkNjcwMjE5NmNkMzBiNzJhNGY2NmVlMWMxNTBiY2IzMGNkNzVhMjY4OWJkZTg3YjJhMjQxOTM5NSIsInNlbGVjdGVkIjoiY2RjZjhkNjhkNjcwMjE5NmNkMzBiNzJhNGY2NmVlMWMxNTBiY2IzMGNkNzVhMjY4OWJkZTg3YjJhMjQxOTM5NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkJ1Z0Rhc2hib2FyZENhY2hlLnJlZnJlc2hcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJjNDhiMjM1YzljYzU2MzBmZTNlNjdlNTAyMDMwY2IxOGMyMmY3NGE0ZTM5ODdkZDAzYzA0ZjIxNThmNzVkMzUwIiwic2VsZWN0ZWQiOiJjNDhiMjM1YzljYzU2MzBmZTNlNjdlNTAyMDMwY2IxOGMyMmY3NGE0ZTM5ODdkZDAzYzA0ZjIxNThmNzVkMzUwIiwiY29uZmlybWVkIjp0cnVlfX0 -->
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
