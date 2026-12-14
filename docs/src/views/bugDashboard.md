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
<!-- id:function-returnDetails -->
Needs review.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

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
<!-- id:function-returnDetails -->
Needs review.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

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
<!-- id:function-returnDetails -->
Needs review.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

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

<!-- odm:excluded-functions:W1sicGFyc2VHaXRIdWJSZW1vdGVSZXBvc2l0b3J5IiwiIyBwYXJzZUdpdEh1YlJlbW90ZVJlcG9zaXRvcnlcbi0tLVxuPCEtLSBpZDpmdW5jdGlvbkRlc2NyaXB0aW9uIC0tPlxuUGFyc2VzIHRoZSBHaXRIdWIgcmVtb3RlIHJlcG9zaXRvcnkgaW5mb3JtYXRpb24gZnJvbSB0aGUgZ2l2ZW4gcmVtb3RlcyBzdHJpbmcuXG48IS0tIC9pZDpmdW5jdGlvbkRlc2NyaXB0aW9uIC0tPlxuPCEtLSBvZG06ZGVzY3JpcHRpb24taGFzaDo1NzU5N2U3YWMzMjJkMTY2OGIwYzcyY2Q2MzdlMDA5N2ZjZjE3YmNmY2IwOGJiMjA0ODA3NzA3Y2MxZmQ0Nzk2IC0tPlxuIyMgQXJndW1lbnRzXG4tLS1cbjwhLS0gaWQ6ZXh0ZW5kcyAtLT5cblxuPCEtLSAvaWQ6ZXh0ZW5kcyAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZSAtLT5cbjx0YWJsZT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFkZXIgLS0-XG48dHI-XG48IS0tIGlkOnByb3BzVGFibGUuaGVhZGVyLm5hbWUgLS0-XG48dGggc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPk5hbWU8L3RoPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIubmFtZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFkZXIudHlwZSAtLT5cbjx0aCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj5UeXBlPC90aD5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhZGVyLnR5cGUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuaGVhZGVyLnJlcXVpcmVkIC0tPlxuPHRoIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPlJlcXVpcmVkPC90aD5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhZGVyLnJlcXVpcmVkIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWRlci5kZWZhdWx0IC0tPlxuPHRoIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPkRlZmF1bHQ8L3RoPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIuZGVmYXVsdCAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFkZXIuZGVzY3JpcHRpb24gLS0-XG48dGggc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPkRlc2NyaXB0aW9uPC90aD5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhZGVyLmRlc2NyaXB0aW9uIC0tPlxuPC90cj5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhZGVyIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLnJlbW90ZXMgLS0-XG48dHI-XG48IS0tIGlkOnByb3BzVGFibGUucmVtb3Rlcy5uYW1lIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTtcIj48Y29kZT5yZW1vdGVzPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLnJlbW90ZXMubmFtZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5yZW1vdGVzLnR5cGUgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-c3RyaW5nPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLnJlbW90ZXMudHlwZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5yZW1vdGVzLnJlcSAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj48Y29kZT50cnVlPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLnJlbW90ZXMucmVxIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLnJlbW90ZXMuZGVmYXVsdCAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj48Y29kZT4tPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLnJlbW90ZXMuZGVmYXVsdCAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5yZW1vdGVzLmRlc2NpcHRpb24gLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPlRoZSBzdHJpbmcgY29udGFpbmluZyBHaXQgcmVtb3RlIGNvbmZpZ3VyYXRpb25zLjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLnJlbW90ZXMuZGVzY2lwdGlvbiAtLT5cbjwvdHI-XG48IS0tIC9pZDpwcm9wc1RhYmxlLnJlbW90ZXMgLS0-XG48L3RhYmxlPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZSAtLT5cblxuPCEtLSBpZDpyZXR1cm5zIC0tPlxuIyMjIFJldHVybnM6IHN0cmluZ1xuPCEtLSAvaWQ6cmV0dXJucyAtLT5cbjwhLS0gaWQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlscyAtLT5cblRoZSBHaXRIdWIgcmVwb3NpdG9yeSBpbiB0aGUgZm9ybWF0IGBvd25lci9yZXBvc2l0b3J5YC5cbjwhLS0gL2lkOmZ1bmN0aW9uLXJldHVybkRldGFpbHMgLS0-XG48IS0tIG9kbTpmdW5jdGlvbi1kZXRhaWwtaGFzaDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzOjZiMDBmOTBlODdmM2QzMzgzNDc0NzU3ZTU4ZmQwZGFiOGEzYjNkMGJlZGM5NjFmNzU0M2UzMjBhOWVjNTA4MDYgLS0-XG5cbjwhLS0gaWQ6ZXhhbXBsZSAtLT5cbiMjIyBVc2FnZSBleGFtcGxlXG5cbmBgYHRzXG4vLyBSZXBsYWNlIGFyZ3VtZW50IHBsYWNlaG9sZGVycyB3aXRoIHZhbHVlcyBmcm9tIHlvdXIgYXBwbGljYXRpb24uXG5jb25zdCByZXN1bHQgPSBwYXJzZUdpdEh1YlJlbW90ZVJlcG9zaXRvcnkocmVtb3Rlcyk7XG4vLyByZXN1bHQ6IHN0cmluZ1xuYGBgXG48IS0tIC9pZDpleGFtcGxlIC0tPlxuPCEtLSBvZG06ZXhhbXBsZS1oYXNoOjFiZTM3NTk4ZjM5YmVjY2NmZmUyYzZkOWY5MDA1MmU4YmQyZGFkNThiOGZkNjFlNzc4MGFhNGY4ODBkYTRmNjQgLS0-XG5cbiMjIyBTaWRlIGVmZmVjdHNcblxuPCEtLSBpZDpmdW5jdGlvbi1zaWRlRWZmZWN0cyAtLT5cbk5lZWRzIHJldmlldy4gT2JzZXJ2ZWQgY2FsbHM6IGByZW1vdGVzLmluZGV4T2ZgLCBgcmVtb3Rlcy5zbGljZWAsIGAvXnJlbW90ZVxcLiguKylcXC51cmxcXHMrKC4rKSQvLmV4ZWNgLCBgbGluZS50cmltYCwgYC9eKD86aHR0cHM6XFwvXFwvZ2l0aHViXFwuY29tXFwvfGdpdEBnaXRodWJcXC5jb206fHNzaDpcXC9cXC9naXRAZ2l0aHViXFwuY29tXFwvKShbQS1aYS16MC05LV0rKVxcLyhbQS1aYS16MC05Xy4tXSs_KSg_OlxcLmdpdCk_XFwvPyQvaS5leGVjYCwgYFtcIi5cIiwgXCIuLlwiXS5pbmNsdWRlc2AsIGByZXBvc2l0b3J5LnRvTG93ZXJDYXNlYCwgYGNhbmRpZGF0ZXMuc2V0YCwgYG9yaWdpbnMuc2V0YCwgYChvcmlnaW5zLnNpemUgPyBvcmlnaW5zIDogY2FuZGlkYXRlcykudmFsdWVzYC5cbjwhLS0gL2lkOmZ1bmN0aW9uLXNpZGVFZmZlY3RzIC0tPlxuPCEtLSBvZG06ZnVuY3Rpb24tZGV0YWlsLWhhc2g6ZnVuY3Rpb24tc2lkZUVmZmVjdHM6MjY2ZmQxYjgyNDAzOTY5M2NmOTQ2OTJkM2Y2NDQ4ZTIyZTg5N2Q4MmYyNGRjYjlkN2M0ZTAzOWM3MjNlZDYzMiAtLT5cblxuIyMjIEZhaWx1cmUgYmVoYXZpb3JcblxuPCEtLSBpZDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3IgLS0-XG5OZWVkcyByZXZpZXcuXG48IS0tIC9pZDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3IgLS0-XG48IS0tIG9kbTpmdW5jdGlvbi1kZXRhaWwtaGFzaDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3I6YzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiAtLT5cblxuIyMjIEVudmlyb25tZW50XG5cbjwhLS0gaWQ6ZnVuY3Rpb24tZW52aXJvbm1lbnQgLS0-XG5OZWVkcyByZXZpZXcuIE9ic2VydmVkIGltcG9ydHM6IG5vbmUuXG48IS0tIC9pZDpmdW5jdGlvbi1lbnZpcm9ubWVudCAtLT5cbjwhLS0gb2RtOmZ1bmN0aW9uLWRldGFpbC1oYXNoOmZ1bmN0aW9uLWVudmlyb25tZW50OjRhMzE3N2YzMTk2Y2M4ZWI4NzVkZTNmZjdjZDE0ZDlkOGI5NjI2NDQwNzg5MTMwMjZhNDc1NTE3M2RlZDI0M2UgLS0-XG5cbiMjIyBCdWdzXG5cblxuLS0tXG48YnI-XG48YnI-XG5cblxuIl0sWyJmZXRjaE9wZW5SZXBvc2l0b3J5QnVncyIsIiMgZmV0Y2hPcGVuUmVwb3NpdG9yeUJ1Z3Ncbi0tLVxuPCEtLSBpZDpmdW5jdGlvbkRlc2NyaXB0aW9uIC0tPlxuRmV0Y2hlcyB0aGUgb3BlbiBpc3N1ZXMgbGFiZWxlZCB3aXRoIHRoZSBzcGVjaWZpZWQgbGFiZWwgZnJvbSB0aGUgZ2l2ZW4gR2l0SHViIHJlcG9zaXRvcnkuXG48IS0tIC9pZDpmdW5jdGlvbkRlc2NyaXB0aW9uIC0tPlxuPCEtLSBvZG06ZGVzY3JpcHRpb24taGFzaDphMDE1MGIxYzg3ZGMxOGQ3ZjdmMWY2MGRjNzdlMTI4MDMyNDgxMDcyNDI5NDc1NjBmMmRiYzlmMTFjNjM5N2U1IC0tPlxuIyMgQXJndW1lbnRzXG4tLS1cbjwhLS0gaWQ6ZXh0ZW5kcyAtLT5cblxuPCEtLSAvaWQ6ZXh0ZW5kcyAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZSAtLT5cbjx0YWJsZT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFkZXIgLS0-XG48dHI-XG48IS0tIGlkOnByb3BzVGFibGUuaGVhZGVyLm5hbWUgLS0-XG48dGggc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPk5hbWU8L3RoPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIubmFtZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFkZXIudHlwZSAtLT5cbjx0aCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj5UeXBlPC90aD5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhZGVyLnR5cGUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuaGVhZGVyLnJlcXVpcmVkIC0tPlxuPHRoIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPlJlcXVpcmVkPC90aD5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhZGVyLnJlcXVpcmVkIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWRlci5kZWZhdWx0IC0tPlxuPHRoIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPkRlZmF1bHQ8L3RoPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIuZGVmYXVsdCAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFkZXIuZGVzY3JpcHRpb24gLS0-XG48dGggc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPkRlc2NyaXB0aW9uPC90aD5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhZGVyLmRlc2NyaXB0aW9uIC0tPlxuPC90cj5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhZGVyIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLnJlcG9zaXRvcnkgLS0-XG48dHI-XG48IS0tIGlkOnByb3BzVGFibGUucmVwb3NpdG9yeS5uYW1lIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTtcIj48Y29kZT5yZXBvc2l0b3J5PC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLnJlcG9zaXRvcnkubmFtZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5yZXBvc2l0b3J5LnR5cGUgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-c3RyaW5nPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLnJlcG9zaXRvcnkudHlwZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5yZXBvc2l0b3J5LnJlcSAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj48Y29kZT50cnVlPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLnJlcG9zaXRvcnkucmVxIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLnJlcG9zaXRvcnkuZGVmYXVsdCAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj48Y29kZT4tPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLnJlcG9zaXRvcnkuZGVmYXVsdCAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5yZXBvc2l0b3J5LmRlc2NpcHRpb24gLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPlRoZSBHaXRIdWIgcmVwb3NpdG9yeSBpbiB0aGUgZm9ybWF0IGBvd25lci9yZXBvc2l0b3J5YC48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5yZXBvc2l0b3J5LmRlc2NpcHRpb24gLS0-XG48L3RyPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5yZXBvc2l0b3J5IC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmxhYmVsIC0tPlxuPHRyPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmxhYmVsLm5hbWUgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPjxjb2RlPmxhYmVsPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmxhYmVsLm5hbWUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUubGFiZWwudHlwZSAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj48Y29kZT5zdHJpbmc8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUubGFiZWwudHlwZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5sYWJlbC5yZXEgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-dHJ1ZTwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5sYWJlbC5yZXEgLS0-XG48IS0tIGlkOnByb3BzVGFibGUubGFiZWwuZGVmYXVsdCAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj48Y29kZT4tPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmxhYmVsLmRlZmF1bHQgLS0-XG48IS0tIGlkOnByb3BzVGFibGUubGFiZWwuZGVzY2lwdGlvbiAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-VGhlIGxhYmVsIHRvIGZpbHRlciBvcGVuIGlzc3VlcyBieS48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5sYWJlbC5kZXNjaXB0aW9uIC0tPlxuPC90cj5cbjwhLS0gL2lkOnByb3BzVGFibGUubGFiZWwgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuYXV0aGVudGljYXRlIC0tPlxuPHRyPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmF1dGhlbnRpY2F0ZS5uYW1lIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTtcIj48Y29kZT5hdXRoZW50aWNhdGU8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUuYXV0aGVudGljYXRlLm5hbWUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuYXV0aGVudGljYXRlLnR5cGUgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-Ym9vbGVhbjwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5hdXRoZW50aWNhdGUudHlwZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5hdXRoZW50aWNhdGUucmVxIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPnRydWU8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUuYXV0aGVudGljYXRlLnJlcSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5hdXRoZW50aWNhdGUuZGVmYXVsdCAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj48Y29kZT4tPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmF1dGhlbnRpY2F0ZS5kZWZhdWx0IC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmF1dGhlbnRpY2F0ZS5kZXNjaXB0aW9uIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTtcIj5XaGV0aGVyIHRvIGF1dGhlbnRpY2F0ZSB0aGUgcmVxdWVzdCB1c2luZyBHaXRIdWIgY3JlZGVudGlhbHMuPC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUuYXV0aGVudGljYXRlLmRlc2NpcHRpb24gLS0-XG48L3RyPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5hdXRoZW50aWNhdGUgLS0-XG48L3RhYmxlPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZSAtLT5cblxuPCEtLSBpZDpyZXR1cm5zIC0tPlxuIyMjIFJldHVybnM6IFByb21pc2UmbHQ7UmVwb3NpdG9yeUJ1Z1tdJmd0O1xuPCEtLSAvaWQ6cmV0dXJucyAtLT5cbjwhLS0gaWQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlscyAtLT5cbkEgcHJvbWlzZSB0aGF0IHJlc29sdmVzIHRvIGFuIGFycmF5IG9mIHJlcG9zaXRvcnkgYnVncy5cbjwhLS0gL2lkOmZ1bmN0aW9uLXJldHVybkRldGFpbHMgLS0-XG48IS0tIG9kbTpmdW5jdGlvbi1kZXRhaWwtaGFzaDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzOmJkYjc4YTBmYjAwNDBmMDU3YTZjYTNjNTE2NzdjNTVjNjhjYWMxMzM1Y2JjNTA1MmM3YmNhMDVmOTdiZWQ0OWEgLS0-XG5cbjwhLS0gaWQ6ZXhhbXBsZSAtLT5cbiMjIyBVc2FnZSBleGFtcGxlXG5cbmBgYHRzXG4vLyBSdW4gaW5zaWRlIGFuIGFzeW5jIGZ1bmN0aW9uLlxuLy8gUmVwbGFjZSBhcmd1bWVudCBwbGFjZWhvbGRlcnMgd2l0aCB2YWx1ZXMgZnJvbSB5b3VyIGFwcGxpY2F0aW9uLlxuY29uc3QgcmVzdWx0ID0gYXdhaXQgZmV0Y2hPcGVuUmVwb3NpdG9yeUJ1Z3MocmVwb3NpdG9yeSwgbGFiZWwsIGF1dGhlbnRpY2F0ZSk7XG4vLyByZXN1bHQ6IFJlcG9zaXRvcnlCdWdbXVxuYGBgXG48IS0tIC9pZDpleGFtcGxlIC0tPlxuPCEtLSBvZG06ZXhhbXBsZS1oYXNoOmNjOWE3YmIxNWFmZmEzNTZlNDU2M2RhNWU0NGUxNDVkYTQ0YTE2MDBjMjJmYjk5NTIzYTExZmE1ZTcwNjQwMmQgLS0-XG5cbiMjIyBTaWRlIGVmZmVjdHNcblxuPCEtLSBpZDpmdW5jdGlvbi1zaWRlRWZmZWN0cyAtLT5cbk5lZWRzIHJldmlldy4gT2JzZXJ2ZWQgY2FsbHM6IGBnZXRHaXRIdWJCdWdBdXRoZW50aWNhdGlvbmAsIGBTdHJpbmdgLCBgZmV0Y2hHaXRIdWJCdWdSZXNwb25zZWAsIGByZXNwb25zZS5qc29uYCwgYEFycmF5LmlzQXJyYXlgLCBgaXNSZXBvc2l0b3J5QnVnYCwgYG5ldyBVUkwoYnVnLmlzc3VlVXJsKS5wYXRobmFtZS50b0xvd2VyQ2FzZWAsIGBgIGAvJHtyZXBvc2l0b3J5fS9pc3N1ZXMvJHtidWcuaXNzdWVOdW1iZXJ9YC50b0xvd2VyQ2FzZSBgYCwgYGlzc3Vlcy5zZXRgLCBgYnVnLmlzc3VlVXJsLnRvTG93ZXJDYXNlYCwgYC88KFtePl0rKT47XFxzKnJlbD1cIm5leHRcIi8uZXhlY2AsIGByZXNwb25zZS5oZWFkZXJzLmdldGAsIGBuZXh0UGFnZS5wYXRobmFtZS50b0xvd2VyQ2FzZWAsIGBgIGAvcmVwb3MvJHtyZXBvc2l0b3J5fS9pc3N1ZXNgLnRvTG93ZXJDYXNlIGBgLCBgTnVtYmVyYCwgYG5leHRQYWdlLnNlYXJjaFBhcmFtcy5nZXRgLCBgaXNzdWVzLnZhbHVlc2AuXG48IS0tIC9pZDpmdW5jdGlvbi1zaWRlRWZmZWN0cyAtLT5cbjwhLS0gb2RtOmZ1bmN0aW9uLWRldGFpbC1oYXNoOmZ1bmN0aW9uLXNpZGVFZmZlY3RzOjY1NGI5YTFiY2Q4NDcxNWYyZTI1MDliYWU1OTE0ZTkzM2Y3ZjE0NmU1ODliZmFjZDA3MDkxYzc1NTRhMmQyYzMgLS0-XG5cbiMjIyBGYWlsdXJlIGJlaGF2aW9yXG5cbjwhLS0gaWQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yIC0tPlxuTmVlZHMgcmV2aWV3LiBPYnNlcnZlZCB0aHJvdyBtZXNzYWdlczogYEdpdEh1YiByZXR1cm5lZCBhbiBpbnZhbGlkIHJlcG9zaXRvcnkgaXNzdWUgbGlzdC5gLCBgR2l0SHViIHJldHVybmVkIGFuIGludmFsaWQgcmVwb3NpdG9yeSBpc3N1ZS5gLCBgR2l0SHViIHJldHVybmVkIGludmFsaWQgaXNzdWUgcGFnaW5hdGlvbi5gLlxuPCEtLSAvaWQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yIC0tPlxuPCEtLSBvZG06ZnVuY3Rpb24tZGV0YWlsLWhhc2g6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yOmY5YWJhZjdjNjE0ZWZmY2RhMGNjMjU1NzY4YzcwZDFhNjM1ZDNlM2YxNTY2YzZhMTY1OWQ3ZDEzZWFlYjRmN2QgLS0-XG5cbiMjIyBFbnZpcm9ubWVudFxuXG48IS0tIGlkOmZ1bmN0aW9uLWVudmlyb25tZW50IC0tPlxuTmVlZHMgcmV2aWV3LiBPYnNlcnZlZCBpbXBvcnRzOiBgLi4vZmlsZVN5bmMvbWFya2Rvd24vZ2l0aHViQnVnSXNzdWVzYC5cbjwhLS0gL2lkOmZ1bmN0aW9uLWVudmlyb25tZW50IC0tPlxuPCEtLSBvZG06ZnVuY3Rpb24tZGV0YWlsLWhhc2g6ZnVuY3Rpb24tZW52aXJvbm1lbnQ6NzVmZGY1NTI3ZDI4MmU1YzFhOTgzNzBlNzJhZTE1MGQ3M2ZmYzJmODkzMzA1YjBiYTA3ZWI3NzEyYTM4ZGI4OCAtLT5cblxuIyMjIEJ1Z3NcblxuXG4tLS1cbjxicj5cbjxicj5cblxuXG4iXV0 -->
<!-- component-type:generic -->

<!-- odm:generated-baseline:eyJbXCJwYXJzZUdpdEh1YlJlbW90ZVJlcG9zaXRvcnlcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiI4NTFlMTYxMmUxNTQyNmZiMDgyZTA1ZDkwMWViMWZmNjg4NzhlNTBjMDZlZjljM2ZjZTI5YWY1ZGViNTg0ZTkzIiwic2VsZWN0ZWQiOiI4NTFlMTYxMmUxNTQyNmZiMDgyZTA1ZDkwMWViMWZmNjg4NzhlNTBjMDZlZjljM2ZjZTI5YWY1ZGViNTg0ZTkzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicGFyc2VHaXRIdWJSZW1vdGVSZXBvc2l0b3J5XCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjU3NTk3ZTdhYzMyMmQxNjY4YjBjNzJjZDYzN2UwMDk3ZmNmMTdiY2ZjYjA4YmIyMDQ4MDc3MDdjYzFmZDQ3OTYiLCJzZWxlY3RlZCI6IjU3NTk3ZTdhYzMyMmQxNjY4YjBjNzJjZDYzN2UwMDk3ZmNmMTdiY2ZjYjA4YmIyMDQ4MDc3MDdjYzFmZDQ3OTYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwYXJzZUdpdEh1YlJlbW90ZVJlcG9zaXRvcnlcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwYXJzZUdpdEh1YlJlbW90ZVJlcG9zaXRvcnlcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInBhcnNlR2l0SHViUmVtb3RlUmVwb3NpdG9yeVwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInBhcnNlR2l0SHViUmVtb3RlUmVwb3NpdG9yeVwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI1MDMyNjRkYzVjNWRiY2FjY2UxMTc3NGMxM2M1ZTU5ZmQzZTYyNjAwZTE4YjNiZjY0YTczY2E1YTRiMTBlNWExIiwic2VsZWN0ZWQiOiI1MDMyNjRkYzVjNWRiY2FjY2UxMTc3NGMxM2M1ZTU5ZmQzZTYyNjAwZTE4YjNiZjY0YTczY2E1YTRiMTBlNWExIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicGFyc2VHaXRIdWJSZW1vdGVSZXBvc2l0b3J5XCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicGFyc2VHaXRIdWJSZW1vdGVSZXBvc2l0b3J5XCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjU2ZjUzNjNkYzhiZTQyYWI5NDE4Y2FlMDcxNDQyZWI2N2MxMDQ5OTQxYzI0ZmMzM2MzNGFmYmIyMzVjOWFmMDMiLCJzZWxlY3RlZCI6IjU2ZjUzNjNkYzhiZTQyYWI5NDE4Y2FlMDcxNDQyZWI2N2MxMDQ5OTQxYzI0ZmMzM2MzNGFmYmIyMzVjOWFmMDMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwYXJzZUdpdEh1YlJlbW90ZVJlcG9zaXRvcnlcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwYXJzZUdpdEh1YlJlbW90ZVJlcG9zaXRvcnlcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNmIwMGY5MGU4N2YzZDMzODM0NzQ3NTdlNThmZDBkYWI4YTNiM2QwYmVkYzk2MWY3NTQzZTMyMGE5ZWM1MDgwNiIsInNlbGVjdGVkIjoiNmIwMGY5MGU4N2YzZDMzODM0NzQ3NTdlNThmZDBkYWI4YTNiM2QwYmVkYzk2MWY3NTQzZTMyMGE5ZWM1MDgwNiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInBhcnNlR2l0SHViUmVtb3RlUmVwb3NpdG9yeVwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInBhcnNlR2l0SHViUmVtb3RlUmVwb3NpdG9yeVwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIxYmUzNzU5OGYzOWJlY2NjZmZlMmM2ZDlmOTAwNTJlOGJkMmRhZDU4YjhmZDYxZTc3ODBhYTRmODgwZGE0ZjY0Iiwic2VsZWN0ZWQiOiIxYmUzNzU5OGYzOWJlY2NjZmZlMmM2ZDlmOTAwNTJlOGJkMmRhZDU4YjhmZDYxZTc3ODBhYTRmODgwZGE0ZjY0IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicGFyc2VHaXRIdWJSZW1vdGVSZXBvc2l0b3J5XCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicGFyc2VHaXRIdWJSZW1vdGVSZXBvc2l0b3J5XCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIyNjZmZDFiODI0MDM5NjkzY2Y5NDY5MmQzZjY0NDhlMjJlODk3ZDgyZjI0ZGNiOWQ3YzRlMDM5YzcyM2VkNjMyIiwic2VsZWN0ZWQiOiIyNjZmZDFiODI0MDM5NjkzY2Y5NDY5MmQzZjY0NDhlMjJlODk3ZDgyZjI0ZGNiOWQ3YzRlMDM5YzcyM2VkNjMyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicGFyc2VHaXRIdWJSZW1vdGVSZXBvc2l0b3J5XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInBhcnNlR2l0SHViUmVtb3RlUmVwb3NpdG9yeVwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwYXJzZUdpdEh1YlJlbW90ZVJlcG9zaXRvcnlcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInBhcnNlR2l0SHViUmVtb3RlUmVwb3NpdG9yeVwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNGEzMTc3ZjMxOTZjYzhlYjg3NWRlM2ZmN2NkMTRkOWQ4Yjk2MjY0NDA3ODkxMzAyNmE0NzU1MTczZGVkMjQzZSIsInNlbGVjdGVkIjoiNGEzMTc3ZjMxOTZjYzhlYjg3NWRlM2ZmN2NkMTRkOWQ4Yjk2MjY0NDA3ODkxMzAyNmE0NzU1MTczZGVkMjQzZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInBhcnNlR2l0SHViUmVtb3RlUmVwb3NpdG9yeVwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJzZWxlY3RlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJmZXRjaE9wZW5SZXBvc2l0b3J5QnVnc1wiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjBhOTdiMjJlOTFjMjMyMjM2ZTE0Y2YwZjJlNjcyNWQ0YWVjOTUxYTFkYmFjOWMzYWQ3MDg0MWU4MzhhMTdkYWUiLCJzZWxlY3RlZCI6IjBhOTdiMjJlOTFjMjMyMjM2ZTE0Y2YwZjJlNjcyNWQ0YWVjOTUxYTFkYmFjOWMzYWQ3MDg0MWU4MzhhMTdkYWUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJmZXRjaE9wZW5SZXBvc2l0b3J5QnVnc1wiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJhMDE1MGIxYzg3ZGMxOGQ3ZjdmMWY2MGRjNzdlMTI4MDMyNDgxMDcyNDI5NDc1NjBmMmRiYzlmMTFjNjM5N2U1Iiwic2VsZWN0ZWQiOiJhMDE1MGIxYzg3ZGMxOGQ3ZjdmMWY2MGRjNzdlMTI4MDMyNDgxMDcyNDI5NDc1NjBmMmRiYzlmMTFjNjM5N2U1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZmV0Y2hPcGVuUmVwb3NpdG9yeUJ1Z3NcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJmZXRjaE9wZW5SZXBvc2l0b3J5QnVnc1wiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZmV0Y2hPcGVuUmVwb3NpdG9yeUJ1Z3NcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJmZXRjaE9wZW5SZXBvc2l0b3J5QnVnc1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiJlYzI5ZDI2N2Q3MWNlNTgwOTI3MDg3MmQxMTJjOGViMTk5NGQ1N2IyODMwNDU0NmIwMjRjZTc2Yjk4YmJiMWU5Iiwic2VsZWN0ZWQiOiJlYzI5ZDI2N2Q3MWNlNTgwOTI3MDg3MmQxMTJjOGViMTk5NGQ1N2IyODMwNDU0NmIwMjRjZTc2Yjk4YmJiMWU5IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZmV0Y2hPcGVuUmVwb3NpdG9yeUJ1Z3NcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJmZXRjaE9wZW5SZXBvc2l0b3J5QnVnc1wiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiJlYTk0YjBhOGJhZDZjMWY1MGYxZDRiZDVjZTRlYTFkYzk3YWRmZTU3YjdmNjJmOTZkZjU2ODg3NDBmNzZiZmQ0Iiwic2VsZWN0ZWQiOiJlYTk0YjBhOGJhZDZjMWY1MGYxZDRiZDVjZTRlYTFkYzk3YWRmZTU3YjdmNjJmOTZkZjU2ODg3NDBmNzZiZmQ0IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZmV0Y2hPcGVuUmVwb3NpdG9yeUJ1Z3NcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJmZXRjaE9wZW5SZXBvc2l0b3J5QnVnc1wiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiJiZGI3OGEwZmIwMDQwZjA1N2E2Y2EzYzUxNjc3YzU1YzY4Y2FjMTMzNWNiYzUwNTJjN2JjYTA1Zjk3YmVkNDlhIiwic2VsZWN0ZWQiOiJiZGI3OGEwZmIwMDQwZjA1N2E2Y2EzYzUxNjc3YzU1YzY4Y2FjMTMzNWNiYzUwNTJjN2JjYTA1Zjk3YmVkNDlhIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZmV0Y2hPcGVuUmVwb3NpdG9yeUJ1Z3NcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJmZXRjaE9wZW5SZXBvc2l0b3J5QnVnc1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJjYzlhN2JiMTVhZmZhMzU2ZTQ1NjNkYTVlNDRlMTQ1ZGE0NGExNjAwYzIyZmI5OTUyM2ExMWZhNWU3MDY0MDJkIiwic2VsZWN0ZWQiOiJjYzlhN2JiMTVhZmZhMzU2ZTQ1NjNkYTVlNDRlMTQ1ZGE0NGExNjAwYzIyZmI5OTUyM2ExMWZhNWU3MDY0MDJkIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZmV0Y2hPcGVuUmVwb3NpdG9yeUJ1Z3NcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJmZXRjaE9wZW5SZXBvc2l0b3J5QnVnc1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiNjU0YjlhMWJjZDg0NzE1ZjJlMjUwOWJhZTU5MTRlOTMzZjdmMTQ2ZTU4OWJmYWNkMDcwOTFjNzU1NGEyZDJjMyIsInNlbGVjdGVkIjoiNjU0YjlhMWJjZDg0NzE1ZjJlMjUwOWJhZTU5MTRlOTMzZjdmMTQ2ZTU4OWJmYWNkMDcwOTFjNzU1NGEyZDJjMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImZldGNoT3BlblJlcG9zaXRvcnlCdWdzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImZldGNoT3BlblJlcG9zaXRvcnlCdWdzXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiZjlhYmFmN2M2MTRlZmZjZGEwY2MyNTU3NjhjNzBkMWE2MzVkM2UzZjE1NjZjNmExNjU5ZDdkMTNlYWViNGY3ZCIsInNlbGVjdGVkIjoiZjlhYmFmN2M2MTRlZmZjZGEwY2MyNTU3NjhjNzBkMWE2MzVkM2UzZjE1NjZjNmExNjU5ZDdkMTNlYWViNGY3ZCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImZldGNoT3BlblJlcG9zaXRvcnlCdWdzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJmZXRjaE9wZW5SZXBvc2l0b3J5QnVnc1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNzVmZGY1NTI3ZDI4MmU1YzFhOTgzNzBlNzJhZTE1MGQ3M2ZmYzJmODkzMzA1YjBiYTA3ZWI3NzEyYTM4ZGI4OCIsInNlbGVjdGVkIjoiNzVmZGY1NTI3ZDI4MmU1YzFhOTgzNzBlNzJhZTE1MGQ3M2ZmYzJmODkzMzA1YjBiYTA3ZWI3NzEyYTM4ZGI4OCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImZldGNoT3BlblJlcG9zaXRvcnlCdWdzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsInNlbGVjdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkJ1Z0Rhc2hib2FyZENhY2hlLnJlZnJlc2hcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiIxODkxMjhjMjBiN2ZlM2ZkODc1N2JhY2EzNDc0MmM0OWI4YjA1YWI5ZWM4OTAwNmQ0OTFjYTBiMDE2YzQ3OTdmIiwic2VsZWN0ZWQiOiIxODkxMjhjMjBiN2ZlM2ZkODc1N2JhY2EzNDc0MmM0OWI4YjA1YWI5ZWM4OTAwNmQ0OTFjYTBiMDE2YzQ3OTdmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiQnVnRGFzaGJvYXJkQ2FjaGUucmVmcmVzaFwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiIxMTZmNzIzNjEyNTIzYTlmYjkzZjM0NzFiMzQ1M2IyNjIwYzA3NmE0YWVmN2U0MDU3M2VkNDY0ZGFiODhkY2ExIiwic2VsZWN0ZWQiOiIxMTZmNzIzNjEyNTIzYTlmYjkzZjM0NzFiMzQ1M2IyNjIwYzA3NmE0YWVmN2U0MDU3M2VkNDY0ZGFiODhkY2ExIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiQnVnRGFzaGJvYXJkQ2FjaGUucmVmcmVzaFwiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkJ1Z0Rhc2hib2FyZENhY2hlLnJlZnJlc2hcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkJ1Z0Rhc2hib2FyZENhY2hlLnJlZnJlc2hcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJCdWdEYXNoYm9hcmRDYWNoZS5yZWZyZXNoXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijk3MGI4MDM3MDc3NmUyOWM0NTc1N2VkZWJlYjRiYzJlZmY5ZTdhOTQyMmI5NWJmOGJkZjdhYTk3MDU3ZGM5YjkiLCJzZWxlY3RlZCI6Ijk3MGI4MDM3MDc3NmUyOWM0NTc1N2VkZWJlYjRiYzJlZmY5ZTdhOTQyMmI5NWJmOGJkZjdhYTk3MDU3ZGM5YjkiLCJjb25maXJtZWQiOnRydWV9LCJbXCJCdWdEYXNoYm9hcmRDYWNoZS5yZWZyZXNoXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiQnVnRGFzaGJvYXJkQ2FjaGUucmVmcmVzaFwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiJhYTY3MGEyYzgwOGVhNWM2ZmNhMTYyMmUwMWJiOTgyZjYxZTJiZDM4MzQxMzZlMzhlNGMwZmJjMWNlYzg3MTM5Iiwic2VsZWN0ZWQiOiJhYTY3MGEyYzgwOGVhNWM2ZmNhMTYyMmUwMWJiOTgyZjYxZTJiZDM4MzQxMzZlMzhlNGMwZmJjMWNlYzg3MTM5IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiQnVnRGFzaGJvYXJkQ2FjaGUucmVmcmVzaFwiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkJ1Z0Rhc2hib2FyZENhY2hlLnJlZnJlc2hcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiN2JlMWU1ODFmNjg0Zjc5MDZlMjZkMjAzNjc4MWNhNzZlNzM3NmExYTQxZGM2M2Q2MmRmMjU3Y2FkYmYxMWQwOCIsInNlbGVjdGVkIjoiN2JlMWU1ODFmNjg0Zjc5MDZlMjZkMjAzNjc4MWNhNzZlNzM3NmExYTQxZGM2M2Q2MmRmMjU3Y2FkYmYxMWQwOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkJ1Z0Rhc2hib2FyZENhY2hlLnJlZnJlc2hcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJCdWdEYXNoYm9hcmRDYWNoZS5yZWZyZXNoXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjkyZTU2NDU5NTkyZGZjZmE0ZmE3MmE5OGJiODI4MWE4MTkyM2YyYTk4ZTM2Y2M5MGViZWZkZTAwY2Y5NGYzNWUiLCJzZWxlY3RlZCI6IjkyZTU2NDU5NTkyZGZjZmE0ZmE3MmE5OGJiODI4MWE4MTkyM2YyYTk4ZTM2Y2M5MGViZWZkZTAwY2Y5NGYzNWUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJCdWdEYXNoYm9hcmRDYWNoZS5yZWZyZXNoXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiQnVnRGFzaGJvYXJkQ2FjaGUucmVmcmVzaFwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMzAzOTI5NTQ2NGZhNGU1NjlmOTVmZGE4MGExYmMxOTEzODE0MmQzOGFjM2VlMmI5NzhmNTIzMDE0NGFhOGZiOCIsInNlbGVjdGVkIjoiMzAzOTI5NTQ2NGZhNGU1NjlmOTVmZGE4MGExYmMxOTEzODE0MmQzOGFjM2VlMmI5NzhmNTIzMDE0NGFhOGZiOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkJ1Z0Rhc2hib2FyZENhY2hlLnJlZnJlc2hcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiQnVnRGFzaGJvYXJkQ2FjaGUucmVmcmVzaFwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAyZjEyZTRjMTVmZmRiOTBjZWUwZmI3YWQxYjQxYTBiNDJmNWRhNWNkODUyMTFkZDc1YzBlYWY0NzYxMjgwMTMiLCJzZWxlY3RlZCI6IjAyZjEyZTRjMTVmZmRiOTBjZWUwZmI3YWQxYjQxYTBiNDJmNWRhNWNkODUyMTFkZDc1YzBlYWY0NzYxMjgwMTMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJCdWdEYXNoYm9hcmRDYWNoZS5yZWZyZXNoXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJCdWdEYXNoYm9hcmRDYWNoZS5yZWZyZXNoXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJjZGNmOGQ2OGQ2NzAyMTk2Y2QzMGI3MmE0ZjY2ZWUxYzE1MGJjYjMwY2Q3NWEyNjg5YmRlODdiMmEyNDE5Mzk1Iiwic2VsZWN0ZWQiOiJjZGNmOGQ2OGQ2NzAyMTk2Y2QzMGI3MmE0ZjY2ZWUxYzE1MGJjYjMwY2Q3NWEyNjg5YmRlODdiMmEyNDE5Mzk1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiQnVnRGFzaGJvYXJkQ2FjaGUucmVmcmVzaFwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjY2NzVmMDlkNDgwYjA4ZGQ3MmZmOTJjZWU3ZTBkMmZmYjMxOGEzODcyZjc2OWY0NTU5ZjUwOTU3MzJmMjQwYjkiLCJzZWxlY3RlZCI6IjY2NzVmMDlkNDgwYjA4ZGQ3MmZmOTJjZWU3ZTBkMmZmYjMxOGEzODcyZjc2OWY0NTU5ZjUwOTU3MzJmMjQwYjkiLCJjb25maXJtZWQiOnRydWV9LCJbXCJCdWdEYXNoYm9hcmRDb250cm9sbGVyLnNjaGVkdWxlXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjVkOTkxZjA0OWJhNDM3OTUwODRkYmJjYTlmMTQwMjVhNTA3Yzg1YTI5NDk2MzM0N2ZhNjNiMDhkZDc2ZmM5NCIsInNlbGVjdGVkIjoiMjVkOTkxZjA0OWJhNDM3OTUwODRkYmJjYTlmMTQwMjVhNTA3Yzg1YTI5NDk2MzM0N2ZhNjNiMDhkZDc2ZmM5NCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkJ1Z0Rhc2hib2FyZENvbnRyb2xsZXIuc2NoZWR1bGVcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiMDA1MjhhNDIzNmZiYzM5YjFkOTdmMGEwZGM0M2M4YTcxOTc1MWIyYzhlNTI3YTJlNjNjN2QwMGFiYjM4NmMyYiIsInNlbGVjdGVkIjoiMDA1MjhhNDIzNmZiYzM5YjFkOTdmMGEwZGM0M2M4YTcxOTc1MWIyYzhlNTI3YTJlNjNjN2QwMGFiYjM4NmMyYiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkJ1Z0Rhc2hib2FyZENvbnRyb2xsZXIuc2NoZWR1bGVcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJCdWdEYXNoYm9hcmRDb250cm9sbGVyLnNjaGVkdWxlXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJCdWdEYXNoYm9hcmRDb250cm9sbGVyLnNjaGVkdWxlXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiQnVnRGFzaGJvYXJkQ29udHJvbGxlci5zY2hlZHVsZVwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI5YWNiNTZmNGNjYmViNzJjZTdkODY2NGM4YTVkM2FkYzAyNTY1NWMwOTQ2ZjFmNjU4Mzk2MDFkZDM4NjliMzVhIiwic2VsZWN0ZWQiOiI5YWNiNTZmNGNjYmViNzJjZTdkODY2NGM4YTVkM2FkYzAyNTY1NWMwOTQ2ZjFmNjU4Mzk2MDFkZDM4NjliMzVhIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiQnVnRGFzaGJvYXJkQ29udHJvbGxlci5zY2hlZHVsZVwiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkJ1Z0Rhc2hib2FyZENvbnRyb2xsZXIuc2NoZWR1bGVcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMzY4NGQ0M2U1NGFlOWI0MTJkMWExYWE1YjM4N2YxYzU3ZWZmMmMwMzY4ZjgyYjJkOTY3MjlhZjZkMmY3ZjIxMSIsInNlbGVjdGVkIjoiMzY4NGQ0M2U1NGFlOWI0MTJkMWExYWE1YjM4N2YxYzU3ZWZmMmMwMzY4ZjgyYjJkOTY3MjlhZjZkMmY3ZjIxMSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkJ1Z0Rhc2hib2FyZENvbnRyb2xsZXIuc2NoZWR1bGVcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJCdWdEYXNoYm9hcmRDb250cm9sbGVyLnNjaGVkdWxlXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJCdWdEYXNoYm9hcmRDb250cm9sbGVyLnNjaGVkdWxlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiQnVnRGFzaGJvYXJkQ29udHJvbGxlci5zY2hlZHVsZVwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiI2MDJlMWFjZWU4MDY3YTM3OWYzOTA4YzVlMTU3M2M4ZGY2YzE3ZjE0NjU5NWU2YjBjZWM1YmRiMjIyN2QwZWRiIiwic2VsZWN0ZWQiOiI2MDJlMWFjZWU4MDY3YTM3OWYzOTA4YzVlMTU3M2M4ZGY2YzE3ZjE0NjU5NWU2YjBjZWM1YmRiMjIyN2QwZWRiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiQnVnRGFzaGJvYXJkQ29udHJvbGxlci5zY2hlZHVsZVwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkJ1Z0Rhc2hib2FyZENvbnRyb2xsZXIuc2NoZWR1bGVcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6Ijk0ZDc2YmE5N2ExMWE1MTM1YThmMWJkYmY1YmVlYTNhZjczZjBmNjJjMTFiOTFmYTIwZDExM2ZhZTQ3YTFhNzYiLCJzZWxlY3RlZCI6Ijk0ZDc2YmE5N2ExMWE1MTM1YThmMWJkYmY1YmVlYTNhZjczZjBmNjJjMTFiOTFmYTIwZDExM2ZhZTQ3YTFhNzYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJCdWdEYXNoYm9hcmRDb250cm9sbGVyLnNjaGVkdWxlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkJ1Z0Rhc2hib2FyZENvbnRyb2xsZXIuc2NoZWR1bGVcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiQnVnRGFzaGJvYXJkQ29udHJvbGxlci5zY2hlZHVsZVwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiQnVnRGFzaGJvYXJkQ29udHJvbGxlci5zY2hlZHVsZVwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNGEzMTc3ZjMxOTZjYzhlYjg3NWRlM2ZmN2NkMTRkOWQ4Yjk2MjY0NDA3ODkxMzAyNmE0NzU1MTczZGVkMjQzZSIsInNlbGVjdGVkIjoiNGEzMTc3ZjMxOTZjYzhlYjg3NWRlM2ZmN2NkMTRkOWQ4Yjk2MjY0NDA3ODkxMzAyNmE0NzU1MTczZGVkMjQzZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkJ1Z0Rhc2hib2FyZENvbnRyb2xsZXIuc2NoZWR1bGVcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4Iiwic2VsZWN0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiQnVnRGFzaGJvYXJkQ29udHJvbGxlci5pbnZhbGlkYXRlXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiMDcyMDkxYmQ0Zjc4ZmJmNmQ4MzBmNWVlNWM2OWY1ODAwMGUyNGViZWVlZDY4OGRhZWIzMzgzNWM2OGM2ZjE5YiIsInNlbGVjdGVkIjoiMDcyMDkxYmQ0Zjc4ZmJmNmQ4MzBmNWVlNWM2OWY1ODAwMGUyNGViZWVlZDY4OGRhZWIzMzgzNWM2OGM2ZjE5YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkJ1Z0Rhc2hib2FyZENvbnRyb2xsZXIuaW52YWxpZGF0ZVwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJiMTcwMDRiNDQzMjJlMDJjOWMwNzI5NjYyODNjYTU3YTJiNmYyY2Q2N2U4ZmFlMjBhMzIzMzdkZmE4MmE1ZjVjIiwic2VsZWN0ZWQiOiJiMTcwMDRiNDQzMjJlMDJjOWMwNzI5NjYyODNjYTU3YTJiNmYyY2Q2N2U4ZmFlMjBhMzIzMzdkZmE4MmE1ZjVjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiQnVnRGFzaGJvYXJkQ29udHJvbGxlci5pbnZhbGlkYXRlXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiQnVnRGFzaGJvYXJkQ29udHJvbGxlci5pbnZhbGlkYXRlXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjM2ODRkNDNlNTRhZTliNDEyZDFhMWFhNWIzODdmMWM1N2VmZjJjMDM2OGY4MmIyZDk2NzI5YWY2ZDJmN2YyMTEiLCJzZWxlY3RlZCI6IjM2ODRkNDNlNTRhZTliNDEyZDFhMWFhNWIzODdmMWM1N2VmZjJjMDM2OGY4MmIyZDk2NzI5YWY2ZDJmN2YyMTEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJCdWdEYXNoYm9hcmRDb250cm9sbGVyLmludmFsaWRhdGVcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJCdWdEYXNoYm9hcmRDb250cm9sbGVyLmludmFsaWRhdGVcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkJ1Z0Rhc2hib2FyZENvbnRyb2xsZXIuaW52YWxpZGF0ZVwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkJ1Z0Rhc2hib2FyZENvbnRyb2xsZXIuaW52YWxpZGF0ZVwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIzMWRmYWUwNDA5ODFkZThlODhjOGJmZjFlMjE2YjVjMTUxMjlmZmIxNDdjNTA4Yjc3N2FiZWQ0YjdmYWIzYjdlIiwic2VsZWN0ZWQiOiIzMWRmYWUwNDA5ODFkZThlODhjOGJmZjFlMjE2YjVjMTUxMjlmZmIxNDdjNTA4Yjc3N2FiZWQ0YjdmYWIzYjdlIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiQnVnRGFzaGJvYXJkQ29udHJvbGxlci5pbnZhbGlkYXRlXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiQnVnRGFzaGJvYXJkQ29udHJvbGxlci5pbnZhbGlkYXRlXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJjYjU3NjcwOTg1MTVhNTA2Y2YyZTY2NzJiMzNmNGU2NjQ0NDYwOGMzMjdiMjdlZWZhMDE1YzBkZTZmNDZhZjI0Iiwic2VsZWN0ZWQiOiJjYjU3NjcwOTg1MTVhNTA2Y2YyZTY2NzJiMzNmNGU2NjQ0NDYwOGMzMjdiMjdlZWZhMDE1YzBkZTZmNDZhZjI0IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiQnVnRGFzaGJvYXJkQ29udHJvbGxlci5pbnZhbGlkYXRlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkJ1Z0Rhc2hib2FyZENvbnRyb2xsZXIuaW52YWxpZGF0ZVwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJCdWdEYXNoYm9hcmRDb250cm9sbGVyLmludmFsaWRhdGVcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkJ1Z0Rhc2hib2FyZENvbnRyb2xsZXIuaW52YWxpZGF0ZVwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNGEzMTc3ZjMxOTZjYzhlYjg3NWRlM2ZmN2NkMTRkOWQ4Yjk2MjY0NDA3ODkxMzAyNmE0NzU1MTczZGVkMjQzZSIsInNlbGVjdGVkIjoiNGEzMTc3ZjMxOTZjYzhlYjg3NWRlM2ZmN2NkMTRkOWQ4Yjk2MjY0NDA3ODkxMzAyNmE0NzU1MTczZGVkMjQzZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkJ1Z0Rhc2hib2FyZENvbnRyb2xsZXIuaW52YWxpZGF0ZVwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJzZWxlY3RlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJCdWdEYXNoYm9hcmRDb250cm9sbGVyLmNhbmNlbFRpbWVyXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiZjEyMGE4NWU1NGFlMjc5MzNlZDMwYmE1MDI4ODc2NGRiNWJiMjk3ZTdmNTc1MmEyYjI3OTE4ZTZlOTYwNjA4MCIsInNlbGVjdGVkIjoiZjEyMGE4NWU1NGFlMjc5MzNlZDMwYmE1MDI4ODc2NGRiNWJiMjk3ZTdmNTc1MmEyYjI3OTE4ZTZlOTYwNjA4MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkJ1Z0Rhc2hib2FyZENvbnRyb2xsZXIuY2FuY2VsVGltZXJcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiNjZlZjQzYTg4ZDFmYjQzZjE5YzQ5OThlNGQxMjVkYjUwYjQwNjYzMWQxNDk3NzFkYTFmY2RjNTRjMTU2MGVhYyIsInNlbGVjdGVkIjoiNjZlZjQzYTg4ZDFmYjQzZjE5YzQ5OThlNGQxMjVkYjUwYjQwNjYzMWQxNDk3NzFkYTFmY2RjNTRjMTU2MGVhYyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkJ1Z0Rhc2hib2FyZENvbnRyb2xsZXIuY2FuY2VsVGltZXJcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJCdWdEYXNoYm9hcmRDb250cm9sbGVyLmNhbmNlbFRpbWVyXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjM2ODRkNDNlNTRhZTliNDEyZDFhMWFhNWIzODdmMWM1N2VmZjJjMDM2OGY4MmIyZDk2NzI5YWY2ZDJmN2YyMTEiLCJzZWxlY3RlZCI6IjM2ODRkNDNlNTRhZTliNDEyZDFhMWFhNWIzODdmMWM1N2VmZjJjMDM2OGY4MmIyZDk2NzI5YWY2ZDJmN2YyMTEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJCdWdEYXNoYm9hcmRDb250cm9sbGVyLmNhbmNlbFRpbWVyXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiQnVnRGFzaGJvYXJkQ29udHJvbGxlci5jYW5jZWxUaW1lclwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiQnVnRGFzaGJvYXJkQ29udHJvbGxlci5jYW5jZWxUaW1lclwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkJ1Z0Rhc2hib2FyZENvbnRyb2xsZXIuY2FuY2VsVGltZXJcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzdmNWIwMDQxZjk1ZjY1OGY4YTBmNWM4Y2I3YzM1MzAyMTMzMzY0ZTExNTMzYTBmYzQ3ZmMzZjExYWZhMmM4NiIsInNlbGVjdGVkIjoiNzdmNWIwMDQxZjk1ZjY1OGY4YTBmNWM4Y2I3YzM1MzAyMTMzMzY0ZTExNTMzYTBmYzQ3ZmMzZjExYWZhMmM4NiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkJ1Z0Rhc2hib2FyZENvbnRyb2xsZXIuY2FuY2VsVGltZXJcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJCdWdEYXNoYm9hcmRDb250cm9sbGVyLmNhbmNlbFRpbWVyXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJmNjcwODFlMDNjYzBjYzEyNDIxZGVmMTZmZjQwZWE3MmVmMjU1MWM0NTQ5ZGRiYWJhMzY0MmFkZDFiNDNkMDQyIiwic2VsZWN0ZWQiOiJmNjcwODFlMDNjYzBjYzEyNDIxZGVmMTZmZjQwZWE3MmVmMjU1MWM0NTQ5ZGRiYWJhMzY0MmFkZDFiNDNkMDQyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiQnVnRGFzaGJvYXJkQ29udHJvbGxlci5jYW5jZWxUaW1lclwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJCdWdEYXNoYm9hcmRDb250cm9sbGVyLmNhbmNlbFRpbWVyXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkJ1Z0Rhc2hib2FyZENvbnRyb2xsZXIuY2FuY2VsVGltZXJcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkJ1Z0Rhc2hib2FyZENvbnRyb2xsZXIuY2FuY2VsVGltZXJcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjRhMzE3N2YzMTk2Y2M4ZWI4NzVkZTNmZjdjZDE0ZDlkOGI5NjI2NDQwNzg5MTMwMjZhNDc1NTE3M2RlZDI0M2UiLCJzZWxlY3RlZCI6IjRhMzE3N2YzMTk2Y2M4ZWI4NzVkZTNmZjdjZDE0ZDlkOGI5NjI2NDQwNzg5MTMwMjZhNDc1NTE3M2RlZDI0M2UiLCJjb25maXJtZWQiOnRydWV9LCJbXCJCdWdEYXNoYm9hcmRDb250cm9sbGVyLmNhbmNlbFRpbWVyXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsInNlbGVjdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkJ1Z0Rhc2hib2FyZENvbnRyb2xsZXIuZGlzcG9zZVwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjQ5MzQ0YjgxNjIwODNkNGMxYmMxOTEwNzA3YzA4NzM3NWZjZmYwZjBkZTU1M2NiZjk3MDM1YWNlMmU1Njc2MDkiLCJzZWxlY3RlZCI6IjQ5MzQ0YjgxNjIwODNkNGMxYmMxOTEwNzA3YzA4NzM3NWZjZmYwZjBkZTU1M2NiZjk3MDM1YWNlMmU1Njc2MDkiLCJjb25maXJtZWQiOnRydWV9LCJbXCJCdWdEYXNoYm9hcmRDb250cm9sbGVyLmRpc3Bvc2VcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiM2U0MDM4YzlhYmYwOTgzOGE3YTBlY2VmMDlmMTI0MDg0NzMwMDI3MGM5YjA5MWQyOGUyYmE2ODFkZDVjZjBlMyIsInNlbGVjdGVkIjoiM2U0MDM4YzlhYmYwOTgzOGE3YTBlY2VmMDlmMTI0MDg0NzMwMDI3MGM5YjA5MWQyOGUyYmE2ODFkZDVjZjBlMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkJ1Z0Rhc2hib2FyZENvbnRyb2xsZXIuZGlzcG9zZVwiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkJ1Z0Rhc2hib2FyZENvbnRyb2xsZXIuZGlzcG9zZVwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIzNjg0ZDQzZTU0YWU5YjQxMmQxYTFhYTViMzg3ZjFjNTdlZmYyYzAzNjhmODJiMmQ5NjcyOWFmNmQyZjdmMjExIiwic2VsZWN0ZWQiOiIzNjg0ZDQzZTU0YWU5YjQxMmQxYTFhYTViMzg3ZjFjNTdlZmYyYzAzNjhmODJiMmQ5NjcyOWFmNmQyZjdmMjExIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiQnVnRGFzaGJvYXJkQ29udHJvbGxlci5kaXNwb3NlXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiQnVnRGFzaGJvYXJkQ29udHJvbGxlci5kaXNwb3NlXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJCdWdEYXNoYm9hcmRDb250cm9sbGVyLmRpc3Bvc2VcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJCdWdEYXNoYm9hcmRDb250cm9sbGVyLmRpc3Bvc2VcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiYTIxNDQ4YjI0ZDUyZGFmMzkzNWVjMTBlN2M4NDkzNzA4ODg3MjVmNTM1ZTI5MDg3MjU4MGM5MmJlYTY1N2NjNyIsInNlbGVjdGVkIjoiYTIxNDQ4YjI0ZDUyZGFmMzkzNWVjMTBlN2M4NDkzNzA4ODg3MjVmNTM1ZTI5MDg3MjU4MGM5MmJlYTY1N2NjNyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkJ1Z0Rhc2hib2FyZENvbnRyb2xsZXIuZGlzcG9zZVwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkJ1Z0Rhc2hib2FyZENvbnRyb2xsZXIuZGlzcG9zZVwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiYmRmZDE0MWVlZmZhYjc4MTJiMmVjMDVlZjAxNTUwY2ZjMTNkZDU0MmU0ZTgwODZmNDE1YjU3NjcxN2FiMzBjMiIsInNlbGVjdGVkIjoiYmRmZDE0MWVlZmZhYjc4MTJiMmVjMDVlZjAxNTUwY2ZjMTNkZDU0MmU0ZTgwODZmNDE1YjU3NjcxN2FiMzBjMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkJ1Z0Rhc2hib2FyZENvbnRyb2xsZXIuZGlzcG9zZVwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJCdWdEYXNoYm9hcmRDb250cm9sbGVyLmRpc3Bvc2VcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiQnVnRGFzaGJvYXJkQ29udHJvbGxlci5kaXNwb3NlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJCdWdEYXNoYm9hcmRDb250cm9sbGVyLmRpc3Bvc2VcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjRhMzE3N2YzMTk2Y2M4ZWI4NzVkZTNmZjdjZDE0ZDlkOGI5NjI2NDQwNzg5MTMwMjZhNDc1NTE3M2RlZDI0M2UiLCJzZWxlY3RlZCI6IjRhMzE3N2YzMTk2Y2M4ZWI4NzVkZTNmZjdjZDE0ZDlkOGI5NjI2NDQwNzg5MTMwMjZhNDc1NTE3M2RlZDI0M2UiLCJjb25maXJtZWQiOnRydWV9LCJbXCJCdWdEYXNoYm9hcmRDb250cm9sbGVyLmRpc3Bvc2VcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4Iiwic2VsZWN0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiQnVnRGFzaGJvYXJkQ29udHJvbGxlci5pbnZhbGlkYXRlXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJCdWdEYXNoYm9hcmRDb250cm9sbGVyLmludmFsaWRhdGVcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJCdWdEYXNoYm9hcmRDb250cm9sbGVyLmludmFsaWRhdGVcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiZWI0YzM0MjNjNDU5Y2UyYzA1YmQxYTQ4OGYzYjc0Nzg1Y2QxNjVhMTEwMDRiNjBmYjgwYzAwYzMzMWE1ZjQ1MiIsInNlbGVjdGVkIjoiZWI0YzM0MjNjNDU5Y2UyYzA1YmQxYTQ4OGYzYjc0Nzg1Y2QxNjVhMTEwMDRiNjBmYjgwYzAwYzMzMWE1ZjQ1MiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkJ1Z0Rhc2hib2FyZENvbnRyb2xsZXIuaW52YWxpZGF0ZVwiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkJ1Z0Rhc2hib2FyZENhY2hlLmludmFsaWRhdGVcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiJiNDMxNzY4NDVkNGQ2ZDY3ZTg4ZmEzNTVhYzE1OWRlMDNjN2RmOGY0NWIwZTcwNzJkNGYwM2Q5NjIzNmZmMGYwIiwic2VsZWN0ZWQiOiJiNDMxNzY4NDVkNGQ2ZDY3ZTg4ZmEzNTVhYzE1OWRlMDNjN2RmOGY0NWIwZTcwNzJkNGYwM2Q5NjIzNmZmMGYwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiQnVnRGFzaGJvYXJkQ2FjaGUuaW52YWxpZGF0ZVwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJiMTcwMDRiNDQzMjJlMDJjOWMwNzI5NjYyODNjYTU3YTJiNmYyY2Q2N2U4ZmFlMjBhMzIzMzdkZmE4MmE1ZjVjIiwic2VsZWN0ZWQiOiJiMTcwMDRiNDQzMjJlMDJjOWMwNzI5NjYyODNjYTU3YTJiNmYyY2Q2N2U4ZmFlMjBhMzIzMzdkZmE4MmE1ZjVjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiQnVnRGFzaGJvYXJkQ2FjaGUuaW52YWxpZGF0ZVwiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkJ1Z0Rhc2hib2FyZENhY2hlLmludmFsaWRhdGVcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkJ1Z0Rhc2hib2FyZENhY2hlLmludmFsaWRhdGVcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJCdWdEYXNoYm9hcmRDYWNoZS5pbnZhbGlkYXRlXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6ImViNGMzNDIzYzQ1OWNlMmMwNWJkMWE0ODhmM2I3NDc4NWNkMTY1YTExMDA0YjYwZmI4MGMwMGMzMzFhNWY0NTIiLCJzZWxlY3RlZCI6ImViNGMzNDIzYzQ1OWNlMmMwNWJkMWE0ODhmM2I3NDc4NWNkMTY1YTExMDA0YjYwZmI4MGMwMGMzMzFhNWY0NTIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJCdWdEYXNoYm9hcmRDYWNoZS5pbnZhbGlkYXRlXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiQnVnRGFzaGJvYXJkQ2FjaGUuaW52YWxpZGF0ZVwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIzNjg0ZDQzZTU0YWU5YjQxMmQxYTFhYTViMzg3ZjFjNTdlZmYyYzAzNjhmODJiMmQ5NjcyOWFmNmQyZjdmMjExIiwic2VsZWN0ZWQiOiIzNjg0ZDQzZTU0YWU5YjQxMmQxYTFhYTViMzg3ZjFjNTdlZmYyYzAzNjhmODJiMmQ5NjcyOWFmNmQyZjdmMjExIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiQnVnRGFzaGJvYXJkQ2FjaGUuaW52YWxpZGF0ZVwiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkJ1Z0Rhc2hib2FyZENhY2hlLmludmFsaWRhdGVcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkJ1Z0Rhc2hib2FyZENhY2hlLmludmFsaWRhdGVcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJCdWdEYXNoYm9hcmRDYWNoZS5pbnZhbGlkYXRlXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjMxZGZhZTA0MDk4MWRlOGU4OGM4YmZmMWUyMTZiNWMxNTEyOWZmYjE0N2M1MDhiNzc3YWJlZDRiN2ZhYjNiN2UiLCJzZWxlY3RlZCI6IjMxZGZhZTA0MDk4MWRlOGU4OGM4YmZmMWUyMTZiNWMxNTEyOWZmYjE0N2M1MDhiNzc3YWJlZDRiN2ZhYjNiN2UiLCJjb25maXJtZWQiOnRydWV9LCJbXCJCdWdEYXNoYm9hcmRDYWNoZS5pbnZhbGlkYXRlXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiQnVnRGFzaGJvYXJkQ2FjaGUuaW52YWxpZGF0ZVwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMTUzOTEwMjU1YjgxNmQ1MjI3YWJmNGY4NzhmOTc4MjlhMDc3MjJjMTAxNWMxOTAzNjk5M2U4OWY3MjhhMWUwOCIsInNlbGVjdGVkIjoiMTUzOTEwMjU1YjgxNmQ1MjI3YWJmNGY4NzhmOTc4MjlhMDc3MjJjMTAxNWMxOTAzNjk5M2U4OWY3MjhhMWUwOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkJ1Z0Rhc2hib2FyZENhY2hlLmludmFsaWRhdGVcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiQnVnRGFzaGJvYXJkQ2FjaGUuaW52YWxpZGF0ZVwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJCdWdEYXNoYm9hcmRDYWNoZS5pbnZhbGlkYXRlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJCdWdEYXNoYm9hcmRDYWNoZS5pbnZhbGlkYXRlXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJmOTFiOWVhOTcwYjJiMTZjOTBiODAxODYxNGM5NDMwM2U3NWNmOWRjYTU5NTkxYmExODI2M2Y5MjlhOWNjZDZmIiwic2VsZWN0ZWQiOiJmOTFiOWVhOTcwYjJiMTZjOTBiODAxODYxNGM5NDMwM2U3NWNmOWRjYTU5NTkxYmExODI2M2Y5MjlhOWNjZDZmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiQnVnRGFzaGJvYXJkQ2FjaGUuaW52YWxpZGF0ZVwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJzZWxlY3RlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJCdWdEYXNoYm9hcmRDb250cm9sbGVyLm5lZWRzUmVjb25jaWxpYXRpb25cIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiI3MmExMmM3ZGUyZDViNzkzYjc4YjkzNTA5Nzk3ODBlOThjNTkyYTM1Mjk4YmZkOWJiMWEzOWQ1YTg4YzIxZTBhIiwic2VsZWN0ZWQiOiI3MmExMmM3ZGUyZDViNzkzYjc4YjkzNTA5Nzk3ODBlOThjNTkyYTM1Mjk4YmZkOWJiMWEzOWQ1YTg4YzIxZTBhIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiQnVnRGFzaGJvYXJkQ29udHJvbGxlci5uZWVkc1JlY29uY2lsaWF0aW9uXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6Ijc0MWQ5ODBhMTM2ZGNmYjg1ZjkyM2I0MzJkZWY5NmMyMTI2ODRjYjRjMGIwNjk3YjkyNjhjNGVmZjdjY2JhNzIiLCJzZWxlY3RlZCI6Ijc0MWQ5ODBhMTM2ZGNmYjg1ZjkyM2I0MzJkZWY5NmMyMTI2ODRjYjRjMGIwNjk3YjkyNjhjNGVmZjdjY2JhNzIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJCdWdEYXNoYm9hcmRDb250cm9sbGVyLm5lZWRzUmVjb25jaWxpYXRpb25cIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJCdWdEYXNoYm9hcmRDb250cm9sbGVyLm5lZWRzUmVjb25jaWxpYXRpb25cIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkJ1Z0Rhc2hib2FyZENvbnRyb2xsZXIubmVlZHNSZWNvbmNpbGlhdGlvblwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkJ1Z0Rhc2hib2FyZENvbnRyb2xsZXIubmVlZHNSZWNvbmNpbGlhdGlvblwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiIyNmQzN2EzNTEwMTgxMzA2YzVmNWZmNDBjZjQ2Y2NlMDVmMTI2MDcwNmE5MGNkNTc5OGFiZTUxZTBmNDViYjUxIiwic2VsZWN0ZWQiOiIyNmQzN2EzNTEwMTgxMzA2YzVmNWZmNDBjZjQ2Y2NlMDVmMTI2MDcwNmE5MGNkNTc5OGFiZTUxZTBmNDViYjUxIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiQnVnRGFzaGJvYXJkQ29udHJvbGxlci5uZWVkc1JlY29uY2lsaWF0aW9uXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiQnVnRGFzaGJvYXJkQ29udHJvbGxlci5uZWVkc1JlY29uY2lsaWF0aW9uXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjgxYWIxZWExNzNjMGZiM2ZhODYxYjViYTIxN2M3OTZjMjI3MzM0MzYwMGJkNGFhY2EyYjg4MjUzM2RiN2EzNjgiLCJzZWxlY3RlZCI6IjgxYWIxZWExNzNjMGZiM2ZhODYxYjViYTIxN2M3OTZjMjI3MzM0MzYwMGJkNGFhY2EyYjg4MjUzM2RiN2EzNjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJCdWdEYXNoYm9hcmRDb250cm9sbGVyLm5lZWRzUmVjb25jaWxpYXRpb25cIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJCdWdEYXNoYm9hcmRDb250cm9sbGVyLm5lZWRzUmVjb25jaWxpYXRpb25cIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNDU2YTgwNTU2MzYyMWUzYjdlMzI0OTdkYjQ1ZWE1ZmIzYzkwMzhjMjc5OWQ1NmQ3Yjk1ZjJiOTQyNTE0NmVjMSIsInNlbGVjdGVkIjoiNDU2YTgwNTU2MzYyMWUzYjdlMzI0OTdkYjQ1ZWE1ZmIzYzkwMzhjMjc5OWQ1NmQ3Yjk1ZjJiOTQyNTE0NmVjMSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkJ1Z0Rhc2hib2FyZENvbnRyb2xsZXIubmVlZHNSZWNvbmNpbGlhdGlvblwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkJ1Z0Rhc2hib2FyZENvbnRyb2xsZXIubmVlZHNSZWNvbmNpbGlhdGlvblwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJlMjFlN2E3MWZlNWRkYWU3YThmNzgzYzUxYjVkYTdmOWM3ZDZlYmY5ODQ5NjJiZTIwMDI3OWU0Y2JhMjIxMmU0Iiwic2VsZWN0ZWQiOiJlMjFlN2E3MWZlNWRkYWU3YThmNzgzYzUxYjVkYTdmOWM3ZDZlYmY5ODQ5NjJiZTIwMDI3OWU0Y2JhMjIxMmU0IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiQnVnRGFzaGJvYXJkQ29udHJvbGxlci5uZWVkc1JlY29uY2lsaWF0aW9uXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiQnVnRGFzaGJvYXJkQ29udHJvbGxlci5uZWVkc1JlY29uY2lsaWF0aW9uXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiI0NjdmNjM4YWYwMTg4ZWQwMjE0YTQ4MjNhZTNjYTk2YmQ3Y2Q3ZDdmYmUyZjA3NDRlNjVhNWYxZGRkNDUzY2ViIiwic2VsZWN0ZWQiOiI0NjdmNjM4YWYwMTg4ZWQwMjE0YTQ4MjNhZTNjYTk2YmQ3Y2Q3ZDdmYmUyZjA3NDRlNjVhNWYxZGRkNDUzY2ViIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiQnVnRGFzaGJvYXJkQ29udHJvbGxlci5uZWVkc1JlY29uY2lsaWF0aW9uXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkJ1Z0Rhc2hib2FyZENvbnRyb2xsZXIubmVlZHNSZWNvbmNpbGlhdGlvblwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJCdWdEYXNoYm9hcmRDb250cm9sbGVyLm5lZWRzUmVjb25jaWxpYXRpb25cIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkJ1Z0Rhc2hib2FyZENvbnRyb2xsZXIubmVlZHNSZWNvbmNpbGlhdGlvblwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNGEzMTc3ZjMxOTZjYzhlYjg3NWRlM2ZmN2NkMTRkOWQ4Yjk2MjY0NDA3ODkxMzAyNmE0NzU1MTczZGVkMjQzZSIsInNlbGVjdGVkIjoiNGEzMTc3ZjMxOTZjYzhlYjg3NWRlM2ZmN2NkMTRkOWQ4Yjk2MjY0NDA3ODkxMzAyNmE0NzU1MTczZGVkMjQzZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkJ1Z0Rhc2hib2FyZENvbnRyb2xsZXIubmVlZHNSZWNvbmNpbGlhdGlvblwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJzZWxlY3RlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJCdWdEYXNoYm9hcmRDYWNoZS5uZWVkc1JlY29uY2lsaWF0aW9uXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiN2VlMTM1MTVkMWUwMmMzOWY3YWE3N2M1Y2U5NDM5YzJjZGI0NGIzMTFmNWFlNzgyZWEwY2I2MzRlMTFkYzFhOSIsInNlbGVjdGVkIjoiN2VlMTM1MTVkMWUwMmMzOWY3YWE3N2M1Y2U5NDM5YzJjZGI0NGIzMTFmNWFlNzgyZWEwY2I2MzRlMTFkYzFhOSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkJ1Z0Rhc2hib2FyZENhY2hlLm5lZWRzUmVjb25jaWxpYXRpb25cIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiNzQxZDk4MGExMzZkY2ZiODVmOTIzYjQzMmRlZjk2YzIxMjY4NGNiNGMwYjA2OTdiOTI2OGM0ZWZmN2NjYmE3MiIsInNlbGVjdGVkIjoiNzQxZDk4MGExMzZkY2ZiODVmOTIzYjQzMmRlZjk2YzIxMjY4NGNiNGMwYjA2OTdiOTI2OGM0ZWZmN2NjYmE3MiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkJ1Z0Rhc2hib2FyZENhY2hlLm5lZWRzUmVjb25jaWxpYXRpb25cIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJCdWdEYXNoYm9hcmRDYWNoZS5uZWVkc1JlY29uY2lsaWF0aW9uXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJCdWdEYXNoYm9hcmRDYWNoZS5uZWVkc1JlY29uY2lsaWF0aW9uXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiQnVnRGFzaGJvYXJkQ2FjaGUubmVlZHNSZWNvbmNpbGlhdGlvblwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiIyNmQzN2EzNTEwMTgxMzA2YzVmNWZmNDBjZjQ2Y2NlMDVmMTI2MDcwNmE5MGNkNTc5OGFiZTUxZTBmNDViYjUxIiwic2VsZWN0ZWQiOiIyNmQzN2EzNTEwMTgxMzA2YzVmNWZmNDBjZjQ2Y2NlMDVmMTI2MDcwNmE5MGNkNTc5OGFiZTUxZTBmNDViYjUxIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiQnVnRGFzaGJvYXJkQ2FjaGUubmVlZHNSZWNvbmNpbGlhdGlvblwiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkJ1Z0Rhc2hib2FyZENhY2hlLm5lZWRzUmVjb25jaWxpYXRpb25cIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiODFhYjFlYTE3M2MwZmIzZmE4NjFiNWJhMjE3Yzc5NmMyMjczMzQzNjAwYmQ0YWFjYTJiODgyNTMzZGI3YTM2OCIsInNlbGVjdGVkIjoiODFhYjFlYTE3M2MwZmIzZmE4NjFiNWJhMjE3Yzc5NmMyMjczMzQzNjAwYmQ0YWFjYTJiODgyNTMzZGI3YTM2OCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkJ1Z0Rhc2hib2FyZENhY2hlLm5lZWRzUmVjb25jaWxpYXRpb25cIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJCdWdEYXNoYm9hcmRDYWNoZS5uZWVkc1JlY29uY2lsaWF0aW9uXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6IjQ1NmE4MDU1NjM2MjFlM2I3ZTMyNDk3ZGI0NWVhNWZiM2M5MDM4YzI3OTlkNTZkN2I5NWYyYjk0MjUxNDZlYzEiLCJzZWxlY3RlZCI6IjQ1NmE4MDU1NjM2MjFlM2I3ZTMyNDk3ZGI0NWVhNWZiM2M5MDM4YzI3OTlkNTZkN2I5NWYyYjk0MjUxNDZlYzEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJCdWdEYXNoYm9hcmRDYWNoZS5uZWVkc1JlY29uY2lsaWF0aW9uXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiQnVnRGFzaGJvYXJkQ2FjaGUubmVlZHNSZWNvbmNpbGlhdGlvblwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJlMjFlN2E3MWZlNWRkYWU3YThmNzgzYzUxYjVkYTdmOWM3ZDZlYmY5ODQ5NjJiZTIwMDI3OWU0Y2JhMjIxMmU0Iiwic2VsZWN0ZWQiOiJlMjFlN2E3MWZlNWRkYWU3YThmNzgzYzUxYjVkYTdmOWM3ZDZlYmY5ODQ5NjJiZTIwMDI3OWU0Y2JhMjIxMmU0IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiQnVnRGFzaGJvYXJkQ2FjaGUubmVlZHNSZWNvbmNpbGlhdGlvblwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkJ1Z0Rhc2hib2FyZENhY2hlLm5lZWRzUmVjb25jaWxpYXRpb25cIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJCdWdEYXNoYm9hcmRDYWNoZS5uZWVkc1JlY29uY2lsaWF0aW9uXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkJ1Z0Rhc2hib2FyZENhY2hlLm5lZWRzUmVjb25jaWxpYXRpb25cIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiQnVnRGFzaGJvYXJkQ2FjaGUubmVlZHNSZWNvbmNpbGlhdGlvblwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiQnVnRGFzaGJvYXJkQ2FjaGUubmVlZHNSZWNvbmNpbGlhdGlvblwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNGEzMTc3ZjMxOTZjYzhlYjg3NWRlM2ZmN2NkMTRkOWQ4Yjk2MjY0NDA3ODkxMzAyNmE0NzU1MTczZGVkMjQzZSIsInNlbGVjdGVkIjoiNGEzMTc3ZjMxOTZjYzhlYjg3NWRlM2ZmN2NkMTRkOWQ4Yjk2MjY0NDA3ODkxMzAyNmE0NzU1MTczZGVkMjQzZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkJ1Z0Rhc2hib2FyZENhY2hlLm5lZWRzUmVjb25jaWxpYXRpb25cIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4Iiwic2VsZWN0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4IiwiY29uZmlybWVkIjp0cnVlfX0 -->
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
