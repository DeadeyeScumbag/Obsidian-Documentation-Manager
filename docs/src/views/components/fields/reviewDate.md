---
fileName: "[reviewDate.ts](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/views/components/fields/reviewDate.ts)"
componentType: generic
Status: alpha
Platforms: Both
lastReviewed: 2026-12-14
reviewedBy: ""
Author:
  - deadman
whereUsed:
  - "[PropertyEditor](src/views/components/fields/PropertyEditor.md)"
  - "[ReviewCalendar](src/views/components/fields/ReviewCalendar.md)"
---
# utcDate
---
<!-- id:functionDescription -->
Constructs a UTC date from calendar components.
<!-- /id:functionDescription -->
<!-- odm:description-hash:4c6642ab59d090a17a08c4a4cee758097cf78a26d687fe932cf4dea1c5ca379e -->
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
<!-- id:propsTable.year -->
<tr>
<!-- id:propsTable.year.name -->
<td style="vertical-align: middle;"><code>year</code></td>
<!-- /id:propsTable.year.name -->
<!-- id:propsTable.year.type -->
<td style="vertical-align: middle; text-align: center;"><code>number</code></td>
<!-- /id:propsTable.year.type -->
<!-- id:propsTable.year.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.year.req -->
<!-- id:propsTable.year.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.year.default -->
<!-- id:propsTable.year.desciption -->
<td style="vertical-align: middle;">The full year.</td>
<!-- /id:propsTable.year.desciption -->
</tr>
<!-- /id:propsTable.year -->
<!-- id:propsTable.month -->
<tr>
<!-- id:propsTable.month.name -->
<td style="vertical-align: middle;"><code>month</code></td>
<!-- /id:propsTable.month.name -->
<!-- id:propsTable.month.type -->
<td style="vertical-align: middle; text-align: center;"><code>number</code></td>
<!-- /id:propsTable.month.type -->
<!-- id:propsTable.month.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.month.req -->
<!-- id:propsTable.month.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.month.default -->
<!-- id:propsTable.month.desciption -->
<td style="vertical-align: middle;">The zero-based month.</td>
<!-- /id:propsTable.month.desciption -->
</tr>
<!-- /id:propsTable.month -->
<!-- id:propsTable.day -->
<tr>
<!-- id:propsTable.day.name -->
<td style="vertical-align: middle;"><code>day</code></td>
<!-- /id:propsTable.day.name -->
<!-- id:propsTable.day.type -->
<td style="vertical-align: middle; text-align: center;"><code>number</code></td>
<!-- /id:propsTable.day.type -->
<!-- id:propsTable.day.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.day.req -->
<!-- id:propsTable.day.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.day.default -->
<!-- id:propsTable.day.desciption -->
<td style="vertical-align: middle;">The day of the month.</td>
<!-- /id:propsTable.day.desciption -->
</tr>
<!-- /id:propsTable.day -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Date
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The UTC date.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:6ccf7181a36a0668a88c1b0178b9e18d08cef580614ba73d5e929c7cf49319d9 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
const result = utcDate(year, month, day);
// result: Date
```
<!-- /id:example -->
<!-- odm:example-hash:755b4e15d0fb8979a5c688534a41e240510ed811030761fc1e118418eb98006e -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `date.setUTCHours`, `date.setUTCFullYear`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:7de90e020daa96bef2f545fc8caab8b732e330a2368ead5930f55d241294e302 -->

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


# parseReviewDate
---
<!-- id:functionDescription -->
Parses a valid review date in year-month-day format.
<!-- /id:functionDescription -->
<!-- odm:description-hash:f514ed7c00ea0474e65d1422e2ffb8f76b42e470169796f144974918a9538ce2 -->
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
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.value.type -->
<!-- id:propsTable.value.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.value.req -->
<!-- id:propsTable.value.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.value.default -->
<!-- id:propsTable.value.desciption -->
<td style="vertical-align: middle;">The date string.</td>
<!-- /id:propsTable.value.desciption -->
</tr>
<!-- /id:propsTable.value -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Date | undefined
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The UTC date, or undefined if the value is invalid.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:193a2227a2ca52fe855047d520185c68c3cb432fb4cf2e7edac0b91ee3441024 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
const result = parseReviewDate(value);
// result: Date | undefined
```
<!-- /id:example -->
<!-- odm:example-hash:91610b8d69e7070fb74b8b160b9e02dc8f4d6ec6c7424dd642b11cf6a3b9c621 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `/^(\d{4})-(\d{2})-(\d{2})$/.exec`, `Number`, `utcDate`, `date.getUTCFullYear`, `date.getUTCMonth`, `date.getUTCDate`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:92c95ad9eb69f01b83cc299cc44b8de00ad1aeaa0611b1affd3f63b48002b08d -->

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


# advanceReviewDateInput
---
<!-- id:functionDescription -->
Inserts date separators and advances selection while editing a review date.
<!-- /id:functionDescription -->
<!-- odm:description-hash:d740db7711c1a3f06bb4578abfae86a74c68e8a9209b8548b11ac98499643651 -->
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
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.value.type -->
<!-- id:propsTable.value.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.value.req -->
<!-- id:propsTable.value.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.value.default -->
<!-- id:propsTable.value.desciption -->
<td style="vertical-align: middle;">The current input value.</td>
<!-- /id:propsTable.value.desciption -->
</tr>
<!-- /id:propsTable.value -->
<!-- id:propsTable.cursor -->
<tr>
<!-- id:propsTable.cursor.name -->
<td style="vertical-align: middle;"><code>cursor</code></td>
<!-- /id:propsTable.cursor.name -->
<!-- id:propsTable.cursor.type -->
<td style="vertical-align: middle; text-align: center;"><code>number</code></td>
<!-- /id:propsTable.cursor.type -->
<!-- id:propsTable.cursor.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.cursor.req -->
<!-- id:propsTable.cursor.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.cursor.default -->
<!-- id:propsTable.cursor.desciption -->
<td style="vertical-align: middle;">The current cursor position.</td>
<!-- /id:propsTable.cursor.desciption -->
</tr>
<!-- /id:propsTable.cursor -->
<!-- id:propsTable.inputType -->
<tr>
<!-- id:propsTable.inputType.name -->
<td style="vertical-align: middle;"><code>inputType</code></td>
<!-- /id:propsTable.inputType.name -->
<!-- id:propsTable.inputType.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.inputType.type -->
<!-- id:propsTable.inputType.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.inputType.req -->
<!-- id:propsTable.inputType.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.inputType.default -->
<!-- id:propsTable.inputType.desciption -->
<td style="vertical-align: middle;">The input event type.</td>
<!-- /id:propsTable.inputType.desciption -->
</tr>
<!-- /id:propsTable.inputType -->
<!-- id:propsTable.data -->
<tr>
<!-- id:propsTable.data.name -->
<td style="vertical-align: middle;"><code>data</code></td>
<!-- /id:propsTable.data.name -->
<!-- id:propsTable.data.type -->
<td style="vertical-align: middle; text-align: center;"><code>string | null</code></td>
<!-- /id:propsTable.data.type -->
<!-- id:propsTable.data.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.data.req -->
<!-- id:propsTable.data.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.data.default -->
<!-- id:propsTable.data.desciption -->
<td style="vertical-align: middle;">The inserted text, if available.</td>
<!-- /id:propsTable.data.desciption -->
</tr>
<!-- /id:propsTable.data -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: { value: string; cursor: number; selectionEnd: number; }
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The updated value and selection positions.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:5043a60c4eadd0e89767b5638f76593eb3f013eef43a4d65cd9c50b636553d82 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
const result = advanceReviewDateInput(value, cursor, inputType, data);
// result: { value: string; cursor: number; selectionEnd: number; }
```
<!-- /id:example -->
<!-- odm:example-hash:99fc1b4250facb4f8f92238e42398c04ff9d461584845e4d7c86a365c160d449 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `value.slice`, `/^\d$/.test`, `/^\d{4}/.test`, `/^\d{4}-\d{2}/.test`, `/^\d{2}(?:-|$)/.test`, `formatted.slice`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:76befb11fd827d766a5376cecb6d14cb48b1a1a254bf5e5ca5693feee11f0f74 -->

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


# formatDate
---
<!-- id:functionDescription -->
Formats the UTC calendar date as year-month-day.
<!-- /id:functionDescription -->
<!-- odm:description-hash:411709ee1b17ebd011213526ef21c20531b1346b20ff7f559d411489df9b1b20 -->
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
<!-- id:propsTable.date -->
<tr>
<!-- id:propsTable.date.name -->
<td style="vertical-align: middle;"><code>date</code></td>
<!-- /id:propsTable.date.name -->
<!-- id:propsTable.date.type -->
<td style="vertical-align: middle; text-align: center;"><code>Date</code></td>
<!-- /id:propsTable.date.type -->
<!-- id:propsTable.date.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.date.req -->
<!-- id:propsTable.date.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.date.default -->
<!-- id:propsTable.date.desciption -->
<td style="vertical-align: middle;">The date to format.</td>
<!-- /id:propsTable.date.desciption -->
</tr>
<!-- /id:propsTable.date -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: string
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The formatted date string.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:d43ea47bc1a2861e3a11f8fee65a639c64bbe89589d3412d364762c66649a8bd -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
const result = formatDate(date);
// result: string
```
<!-- /id:example -->
<!-- odm:example-hash:4ee43e6bed920ef0b99a14a690ece64405bd9cf57c6eabdc6f4e955f5cbc2963 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `[
    String(date.getUTCFullYear()).padStart(4, "0"),
    String(date.getUTCMonth() + 1).padStart(2, "0"),
    String(date.getUTCDate()).padStart(2, "0"),
  ].join`, `String(date.getUTCFullYear()).padStart`, `String`, `date.getUTCFullYear`, `String(date.getUTCMonth() + 1).padStart`, `date.getUTCMonth`, `String(date.getUTCDate()).padStart`, `date.getUTCDate`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:401d59605bcdcdc549e28f0f935e98fe4ebab94a3c69de11ea3e96a4a51fa102 -->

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


# formatLocalReviewDate
---
<!-- id:functionDescription -->
Formats a date's local calendar components as a review date.
<!-- /id:functionDescription -->
<!-- odm:description-hash:a3ccfcd4f9599e80e3df635e7992b897e45be30a0abd4467b76cd9d70ea14ee9 -->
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
<!-- id:propsTable.date -->
<tr>
<!-- id:propsTable.date.name -->
<td style="vertical-align: middle;"><code>date</code></td>
<!-- /id:propsTable.date.name -->
<!-- id:propsTable.date.type -->
<td style="vertical-align: middle; text-align: center;"><code>Date</code></td>
<!-- /id:propsTable.date.type -->
<!-- id:propsTable.date.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.date.req -->
<!-- id:propsTable.date.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.date.default -->
<!-- id:propsTable.date.desciption -->
<td style="vertical-align: middle;">The local date to format.</td>
<!-- /id:propsTable.date.desciption -->
</tr>
<!-- /id:propsTable.date -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: string
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The formatted date string.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:d43ea47bc1a2861e3a11f8fee65a639c64bbe89589d3412d364762c66649a8bd -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
const result = formatLocalReviewDate(date);
// result: string
```
<!-- /id:example -->
<!-- odm:example-hash:e673db033cca961f42d47c686f7cf189e115012e9e09e1fecb85f57067872444 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `formatDate`, `utcDate`, `date.getFullYear`, `date.getMonth`, `date.getDate`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:c0f392a17b3d8ec615775f04f7fb86d9b50a4c047f07a9fa2c7cc2984e900922 -->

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


# startOfMonth
---
<!-- id:functionDescription -->
Gets the start of the date's UTC month.
<!-- /id:functionDescription -->
<!-- odm:description-hash:5ec588d491e93dacb3177fed85c459b18493ca1aac54c20935f1a3ff5d154864 -->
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
<!-- id:propsTable.date -->
<tr>
<!-- id:propsTable.date.name -->
<td style="vertical-align: middle;"><code>date</code></td>
<!-- /id:propsTable.date.name -->
<!-- id:propsTable.date.type -->
<td style="vertical-align: middle; text-align: center;"><code>Date</code></td>
<!-- /id:propsTable.date.type -->
<!-- id:propsTable.date.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.date.req -->
<!-- id:propsTable.date.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.date.default -->
<!-- id:propsTable.date.desciption -->
<td style="vertical-align: middle;">The date whose month to use.</td>
<!-- /id:propsTable.date.desciption -->
</tr>
<!-- /id:propsTable.date -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Date
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The first day of that month in UTC.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:c0e758bdd74e163438a7491d9eb4c7a816d7ce40225c48a9df9e8bd389adc29c -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
const result = startOfMonth(date);
// result: Date
```
<!-- /id:example -->
<!-- odm:example-hash:f14a2c9f9f64560910f07b5115b124b4ad8f4520e69aff5b5aaf94c937e3f495 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `utcDate`, `date.getUTCFullYear`, `date.getUTCMonth`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:3259db36e6df0a615dd02e3f897918b292a287aeadc03e1fce78b57a672205d6 -->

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

<!-- component-type:generic -->

<!-- odm:generated-baseline:eyJbXCJ1dGNEYXRlXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiZTViMjZjOGJhOTljZmVmYTU2NWM3NDI4OTk2ZTY1Mjc3MDcyOTZlZDY5MTUwNTcyODA5N2RmMjliNjA1NzUxOCIsInNlbGVjdGVkIjoiZTViMjZjOGJhOTljZmVmYTU2NWM3NDI4OTk2ZTY1Mjc3MDcyOTZlZDY5MTUwNTcyODA5N2RmMjliNjA1NzUxOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInV0Y0RhdGVcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiNGM2NjQyYWI1OWQwOTBhMTdhMDhjNGE0Y2VlNzU4MDk3Y2Y3OGEyNmQ2ODdmZTkzMmNmNGRlYTFjNWNhMzc5ZSIsInNlbGVjdGVkIjoiNGM2NjQyYWI1OWQwOTBhMTdhMDhjNGE0Y2VlNzU4MDk3Y2Y3OGEyNmQ2ODdmZTkzMmNmNGRlYTFjNWNhMzc5ZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInV0Y0RhdGVcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ1dGNEYXRlXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ1dGNEYXRlXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1widXRjRGF0ZVwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiIzMjg3MzUyNzMzNjc0M2MzZGZiNmRlZjg0MWQyOGFmYTlmMmYwZjY5YzIwZjQzNDQ0NzY5YjRiMTU4YWJlZTcxIiwic2VsZWN0ZWQiOiIzMjg3MzUyNzMzNjc0M2MzZGZiNmRlZjg0MWQyOGFmYTlmMmYwZjY5YzIwZjQzNDQ0NzY5YjRiMTU4YWJlZTcxIiwiY29uZmlybWVkIjp0cnVlfSwiW1widXRjRGF0ZVwiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInV0Y0RhdGVcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiYjMzZTdlMjA2OThiZmIyYjU4NjE2NjMzZDAzYTRmMDE5ZDg2NzY2ZjQwMDM4OTVkNWQ0MmRkMzczYjcwMjVmNyIsInNlbGVjdGVkIjoiYjMzZTdlMjA2OThiZmIyYjU4NjE2NjMzZDAzYTRmMDE5ZDg2NzY2ZjQwMDM4OTVkNWQ0MmRkMzczYjcwMjVmNyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInV0Y0RhdGVcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ1dGNEYXRlXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6IjZjY2Y3MTgxYTM2YTA2NjhhODhjMWIwMTc4YjllMThkMDhjZWY1ODA2MTRiYTczZDVlOTI5YzdjZjQ5MzE5ZDkiLCJzZWxlY3RlZCI6IjZjY2Y3MTgxYTM2YTA2NjhhODhjMWIwMTc4YjllMThkMDhjZWY1ODA2MTRiYTczZDVlOTI5YzdjZjQ5MzE5ZDkiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ1dGNEYXRlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1widXRjRGF0ZVwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NTViNGUxNWQwZmI4OTc5YTVjNjg4NTM0YTQxZTI0MDUxMGVkODExMDMwNzYxZmMxZTExODQxOGViOTgwMDZlIiwic2VsZWN0ZWQiOiI3NTViNGUxNWQwZmI4OTc5YTVjNjg4NTM0YTQxZTI0MDUxMGVkODExMDMwNzYxZmMxZTExODQxOGViOTgwMDZlIiwiY29uZmlybWVkIjp0cnVlfSwiW1widXRjRGF0ZVwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInV0Y0RhdGVcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjdkZTkwZTAyMGRhYTk2YmVmMmY1NDVmYzhjYWFiOGI3MzJlMzMwYTIzNjhlYWQ1OTMwZjU1ZDI0MTI5NGUzMDIiLCJzZWxlY3RlZCI6IjdkZTkwZTAyMGRhYTk2YmVmMmY1NDVmYzhjYWFiOGI3MzJlMzMwYTIzNjhlYWQ1OTMwZjU1ZDI0MTI5NGUzMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ1dGNEYXRlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInV0Y0RhdGVcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1widXRjRGF0ZVwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1widXRjRGF0ZVwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNTQ1ZWE1Mzg0NjEwMDNlZmRjOGM4MWMyNDQ1MzFiMDAzZjZmMjZjZmNjZjZjMDA3M2IzMjM5ZmRlZGY0OTQ0NiIsInNlbGVjdGVkIjoiNTQ1ZWE1Mzg0NjEwMDNlZmRjOGM4MWMyNDQ1MzFiMDAzZjZmMjZjZmNjZjZjMDA3M2IzMjM5ZmRlZGY0OTQ0NiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInV0Y0RhdGVcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI2OTM2ZWQxNzhhNTc5NWI5NmE5OWFiYjJkNWFjMDM3Mjk3NjMwNTViMzAzOWE2NDZlOGU1M2JiYjNkOTlmMzIzIiwic2VsZWN0ZWQiOiI2OTM2ZWQxNzhhNTc5NWI5NmE5OWFiYjJkNWFjMDM3Mjk3NjMwNTViMzAzOWE2NDZlOGU1M2JiYjNkOTlmMzIzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicGFyc2VSZXZpZXdEYXRlXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiMDVjYzMzMDRlYmY1YjU0YTE1ZTZkZDhiM2VhODZhZWQ5NGI0ZjJlNGU2ZjM2YjNlNGZiZmZhYmU4Y2EwZGNmOCIsInNlbGVjdGVkIjoiMDVjYzMzMDRlYmY1YjU0YTE1ZTZkZDhiM2VhODZhZWQ5NGI0ZjJlNGU2ZjM2YjNlNGZiZmZhYmU4Y2EwZGNmOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInBhcnNlUmV2aWV3RGF0ZVwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJmNTE0ZWQ3YzAwZWEwNDc0ZTY1ZDE0MjJlMmZmYjhmNzZiNDJlNDcwMTY5Nzk2ZjE0NDk3NDkxOGE5NTM4Y2UyIiwic2VsZWN0ZWQiOiJmNTE0ZWQ3YzAwZWEwNDc0ZTY1ZDE0MjJlMmZmYjhmNzZiNDJlNDcwMTY5Nzk2ZjE0NDk3NDkxOGE5NTM4Y2UyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicGFyc2VSZXZpZXdEYXRlXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicGFyc2VSZXZpZXdEYXRlXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwYXJzZVJldmlld0RhdGVcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwYXJzZVJldmlld0RhdGVcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNmIzZDdlZTczYmY3YzBiNTllNDU3ZTQyYjA4ZDVmOWJmOGJhMGEwZDgxMjVmMTJlZGZkYmUxZDM5NzNlMjc0OSIsInNlbGVjdGVkIjoiNmIzZDdlZTczYmY3YzBiNTllNDU3ZTQyYjA4ZDVmOWJmOGJhMGEwZDgxMjVmMTJlZGZkYmUxZDM5NzNlMjc0OSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInBhcnNlUmV2aWV3RGF0ZVwiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInBhcnNlUmV2aWV3RGF0ZVwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiJjYzhlZDA2NDVkZDMwNTMyNzJhNzg4MGE1MTJlNzQ5OTIwZWJmMmJhZjBhYzRmNjdhYmFjMmUyZDhiOTFhMDI3Iiwic2VsZWN0ZWQiOiJjYzhlZDA2NDVkZDMwNTMyNzJhNzg4MGE1MTJlNzQ5OTIwZWJmMmJhZjBhYzRmNjdhYmFjMmUyZDhiOTFhMDI3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicGFyc2VSZXZpZXdEYXRlXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicGFyc2VSZXZpZXdEYXRlXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6IjE5M2EyMjI3YTJjYTUyZmU4NTUwNDdkNTIwMTg1YzY4YzNjYjQzMmZiNGNmMmU3ZWRhYzBiOTFlZTM0NDEwMjQiLCJzZWxlY3RlZCI6IjE5M2EyMjI3YTJjYTUyZmU4NTUwNDdkNTIwMTg1YzY4YzNjYjQzMmZiNGNmMmU3ZWRhYzBiOTFlZTM0NDEwMjQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwYXJzZVJldmlld0RhdGVcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwYXJzZVJldmlld0RhdGVcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiOTE2MTBiOGQ2OWU3MDcwZmI3NGI4YjE2MGI5ZTAyZGM4ZjRkNmVjNmM3NDI0ZGQ2NDJiMTFjZjZhM2I5YzYyMSIsInNlbGVjdGVkIjoiOTE2MTBiOGQ2OWU3MDcwZmI3NGI4YjE2MGI5ZTAyZGM4ZjRkNmVjNmM3NDI0ZGQ2NDJiMTFjZjZhM2I5YzYyMSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInBhcnNlUmV2aWV3RGF0ZVwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInBhcnNlUmV2aWV3RGF0ZVwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiOTJjOTVhZDllYjY5ZjAxYjgzY2MyOTljYzQ0YjhkZTAwYWQxYWVhYTA2MTFiMWFmZmQzZjYzYjQ4MDAyYjA4ZCIsInNlbGVjdGVkIjoiOTJjOTVhZDllYjY5ZjAxYjgzY2MyOTljYzQ0YjhkZTAwYWQxYWVhYTA2MTFiMWFmZmQzZjYzYjQ4MDAyYjA4ZCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInBhcnNlUmV2aWV3RGF0ZVwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwYXJzZVJldmlld0RhdGVcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicGFyc2VSZXZpZXdEYXRlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwYXJzZVJldmlld0RhdGVcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjU0NWVhNTM4NDYxMDAzZWZkYzhjODFjMjQ0NTMxYjAwM2Y2ZjI2Y2ZjY2Y2YzAwNzNiMzIzOWZkZWRmNDk0NDYiLCJzZWxlY3RlZCI6IjU0NWVhNTM4NDYxMDAzZWZkYzhjODFjMjQ0NTMxYjAwM2Y2ZjI2Y2ZjY2Y2YzAwNzNiMzIzOWZkZWRmNDk0NDYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwYXJzZVJldmlld0RhdGVcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI2OTM2ZWQxNzhhNTc5NWI5NmE5OWFiYjJkNWFjMDM3Mjk3NjMwNTViMzAzOWE2NDZlOGU1M2JiYjNkOTlmMzIzIiwic2VsZWN0ZWQiOiI2OTM2ZWQxNzhhNTc5NWI5NmE5OWFiYjJkNWFjMDM3Mjk3NjMwNTViMzAzOWE2NDZlOGU1M2JiYjNkOTlmMzIzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYWR2YW5jZVJldmlld0RhdGVJbnB1dFwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjY3YjEzNmJlNGRjNzg4Y2MzYjk2YzlkMzY0Y2Q0NDFiOTdjMTljOTdkMGY4ODk1M2YwZTViZTQwNWFiOGExOWIiLCJzZWxlY3RlZCI6IjY3YjEzNmJlNGRjNzg4Y2MzYjk2YzlkMzY0Y2Q0NDFiOTdjMTljOTdkMGY4ODk1M2YwZTViZTQwNWFiOGExOWIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJhZHZhbmNlUmV2aWV3RGF0ZUlucHV0XCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImQ3NDBkYjc3MTFjMWEzZjA2YmI0NTc4YWJmYWU4NmE3NGM2OGU4YTkyMDliODU0OGIxMWFjOTg0OTk2NDM2NTEiLCJzZWxlY3RlZCI6ImQ3NDBkYjc3MTFjMWEzZjA2YmI0NTc4YWJmYWU4NmE3NGM2OGU4YTkyMDliODU0OGIxMWFjOTg0OTk2NDM2NTEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJhZHZhbmNlUmV2aWV3RGF0ZUlucHV0XCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYWR2YW5jZVJldmlld0RhdGVJbnB1dFwiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYWR2YW5jZVJldmlld0RhdGVJbnB1dFwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImFkdmFuY2VSZXZpZXdEYXRlSW5wdXRcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiZmM0ZGVmMTFkNDI1NTA0MDNiZTJlMzQ1NjdjNDg4ZDM1NjM4YTEyZjE4YTBkNTE0ZDA5MDEyMmJjYjMyYjgzOCIsInNlbGVjdGVkIjoiZmM0ZGVmMTFkNDI1NTA0MDNiZTJlMzQ1NjdjNDg4ZDM1NjM4YTEyZjE4YTBkNTE0ZDA5MDEyMmJjYjMyYjgzOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImFkdmFuY2VSZXZpZXdEYXRlSW5wdXRcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJhZHZhbmNlUmV2aWV3RGF0ZUlucHV0XCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6ImVjMTExZDdhMjUzODYxYjZhNmNhNDNlMDlmOTBmY2Q5MjRjMDFlZWRhMGUwZTE3MGUzODQ0NmQ5ZGRiNzNmZjUiLCJzZWxlY3RlZCI6ImVjMTExZDdhMjUzODYxYjZhNmNhNDNlMDlmOTBmY2Q5MjRjMDFlZWRhMGUwZTE3MGUzODQ0NmQ5ZGRiNzNmZjUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJhZHZhbmNlUmV2aWV3RGF0ZUlucHV0XCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYWR2YW5jZVJldmlld0RhdGVJbnB1dFwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI1MDQzYTYwYzRlYWRkMGU4OTc2N2I1NjM4Zjc2NTkzZWIzZjAxM2VlZjQzYTRkNjVjZDljNTBiNjM2NTUzZDgyIiwic2VsZWN0ZWQiOiI1MDQzYTYwYzRlYWRkMGU4OTc2N2I1NjM4Zjc2NTkzZWIzZjAxM2VlZjQzYTRkNjVjZDljNTBiNjM2NTUzZDgyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYWR2YW5jZVJldmlld0RhdGVJbnB1dFwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImFkdmFuY2VSZXZpZXdEYXRlSW5wdXRcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiOTlmYzFiNDI1MGZhY2I0ZjhmOTIyMzhlNDIzOThjMDRmZjlkNDYxNTg0ODQ1ZTRkN2M4NmEzNjVjMTYwZDQ0OSIsInNlbGVjdGVkIjoiOTlmYzFiNDI1MGZhY2I0ZjhmOTIyMzhlNDIzOThjMDRmZjlkNDYxNTg0ODQ1ZTRkN2M4NmEzNjVjMTYwZDQ0OSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImFkdmFuY2VSZXZpZXdEYXRlSW5wdXRcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJhZHZhbmNlUmV2aWV3RGF0ZUlucHV0XCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiI3NmJlZmIxMWZkODI3ZDc2NmE1Mzc2Y2VjYjZkMTRjYjQ4YjFhMWEyNTRiZjVlNWNhNTY5M2ZlZWUxMWYwZjc0Iiwic2VsZWN0ZWQiOiI3NmJlZmIxMWZkODI3ZDc2NmE1Mzc2Y2VjYjZkMTRjYjQ4YjFhMWEyNTRiZjVlNWNhNTY5M2ZlZWUxMWYwZjc0IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYWR2YW5jZVJldmlld0RhdGVJbnB1dFwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJhZHZhbmNlUmV2aWV3RGF0ZUlucHV0XCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImFkdmFuY2VSZXZpZXdEYXRlSW5wdXRcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImFkdmFuY2VSZXZpZXdEYXRlSW5wdXRcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjU0NWVhNTM4NDYxMDAzZWZkYzhjODFjMjQ0NTMxYjAwM2Y2ZjI2Y2ZjY2Y2YzAwNzNiMzIzOWZkZWRmNDk0NDYiLCJzZWxlY3RlZCI6IjU0NWVhNTM4NDYxMDAzZWZkYzhjODFjMjQ0NTMxYjAwM2Y2ZjI2Y2ZjY2Y2YzAwNzNiMzIzOWZkZWRmNDk0NDYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJhZHZhbmNlUmV2aWV3RGF0ZUlucHV0XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNjkzNmVkMTc4YTU3OTViOTZhOTlhYmIyZDVhYzAzNzI5NzYzMDU1YjMwMzlhNjQ2ZThlNTNiYmIzZDk5ZjMyMyIsInNlbGVjdGVkIjoiNjkzNmVkMTc4YTU3OTViOTZhOTlhYmIyZDVhYzAzNzI5NzYzMDU1YjMwMzlhNjQ2ZThlNTNiYmIzZDk5ZjMyMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImZvcm1hdERhdGVcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiIyZGMzYjczYmVjMjlkNDQxNzBiMmNhYjJjMmEwY2U1NDlkMjY2NmQ0ZDE0OGM5NDEwMTExYmJjZjFkYzRjODE4Iiwic2VsZWN0ZWQiOiIyZGMzYjczYmVjMjlkNDQxNzBiMmNhYjJjMmEwY2U1NDlkMjY2NmQ0ZDE0OGM5NDEwMTExYmJjZjFkYzRjODE4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZm9ybWF0RGF0ZVwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiI0MTE3MDllZTFiMTdlYmQwMTEyMTM1MjZlZjIxYzIwNTMxYjEzNDZiMjBmZjdmNTU5ZDQxMTQ4OWRmOWIxYjIwIiwic2VsZWN0ZWQiOiI0MTE3MDllZTFiMTdlYmQwMTEyMTM1MjZlZjIxYzIwNTMxYjEzNDZiMjBmZjdmNTU5ZDQxMTQ4OWRmOWIxYjIwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZm9ybWF0RGF0ZVwiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImZvcm1hdERhdGVcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImZvcm1hdERhdGVcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJmb3JtYXREYXRlXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6IjZmYmZmY2E5NDkzODI5YmQ0YjNhNDc2ZTZlMGJmMzg3MzBhZTQzMzRmZTlkYjA3MmQ1YzY2YTE5ZWNkZTMxZTciLCJzZWxlY3RlZCI6IjZmYmZmY2E5NDkzODI5YmQ0YjNhNDc2ZTZlMGJmMzg3MzBhZTQzMzRmZTlkYjA3MmQ1YzY2YTE5ZWNkZTMxZTciLCJjb25maXJtZWQiOnRydWV9LCJbXCJmb3JtYXREYXRlXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZm9ybWF0RGF0ZVwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiI1NmY1MzYzZGM4YmU0MmFiOTQxOGNhZTA3MTQ0MmViNjdjMTA0OTk0MWMyNGZjMzNjMzRhZmJiMjM1YzlhZjAzIiwic2VsZWN0ZWQiOiI1NmY1MzYzZGM4YmU0MmFiOTQxOGNhZTA3MTQ0MmViNjdjMTA0OTk0MWMyNGZjMzNjMzRhZmJiMjM1YzlhZjAzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZm9ybWF0RGF0ZVwiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImZvcm1hdERhdGVcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiZDQzZWE0N2JjMWEyODYxZTNhMTFmOGZlZTY1YTYzOWM2NGJiZTg5NTg5ZDM0MTJkMzY0NzYyYzY2NjQ5YThiZCIsInNlbGVjdGVkIjoiZDQzZWE0N2JjMWEyODYxZTNhMTFmOGZlZTY1YTYzOWM2NGJiZTg5NTg5ZDM0MTJkMzY0NzYyYzY2NjQ5YThiZCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImZvcm1hdERhdGVcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJmb3JtYXREYXRlXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjRlZTQzZTZiZWQ5MjBlZjBiOTlhMTRhNjkwZWNlNjQ0MDViZDljZjU3YzZlYWJkYzZmNGU5NTVmNWNiYzI5NjMiLCJzZWxlY3RlZCI6IjRlZTQzZTZiZWQ5MjBlZjBiOTlhMTRhNjkwZWNlNjQ0MDViZDljZjU3YzZlYWJkYzZmNGU5NTVmNWNiYzI5NjMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJmb3JtYXREYXRlXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZm9ybWF0RGF0ZVwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiNDAxZDU5NjA1YmNkY2RjNTQ5ZTI4ZjBmOTM1ZTk4ZmU0ZWJhYjk0YTNjNjlkZTExZWEzZTk2YTRhNTFmYTEwMiIsInNlbGVjdGVkIjoiNDAxZDU5NjA1YmNkY2RjNTQ5ZTI4ZjBmOTM1ZTk4ZmU0ZWJhYjk0YTNjNjlkZTExZWEzZTk2YTRhNTFmYTEwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImZvcm1hdERhdGVcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZm9ybWF0RGF0ZVwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJmb3JtYXREYXRlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJmb3JtYXREYXRlXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI1NDVlYTUzODQ2MTAwM2VmZGM4YzgxYzI0NDUzMWIwMDNmNmYyNmNmY2NmNmMwMDczYjMyMzlmZGVkZjQ5NDQ2Iiwic2VsZWN0ZWQiOiI1NDVlYTUzODQ2MTAwM2VmZGM4YzgxYzI0NDUzMWIwMDNmNmYyNmNmY2NmNmMwMDczYjMyMzlmZGVkZjQ5NDQ2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZm9ybWF0RGF0ZVwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJzZWxlY3RlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJmb3JtYXRMb2NhbFJldmlld0RhdGVcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiIxNzhjMWE4ZGM5MTc2YTA4ZjM2MTljNDczOTA1OGVmMzk0MTAyZWQ3ZDhmYzA3NmU0NjBlYzAzNzI2MDdjZDM1Iiwic2VsZWN0ZWQiOiIxNzhjMWE4ZGM5MTc2YTA4ZjM2MTljNDczOTA1OGVmMzk0MTAyZWQ3ZDhmYzA3NmU0NjBlYzAzNzI2MDdjZDM1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZm9ybWF0TG9jYWxSZXZpZXdEYXRlXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImEzY2NmY2Q0Zjk1OTllODBlM2RmNjM1ZTc5OTJiODk3ZTQ1YmUzMGEwYWJkNDQ2N2I3NmNkOWQ3MGVhMTRlZTkiLCJzZWxlY3RlZCI6ImEzY2NmY2Q0Zjk1OTllODBlM2RmNjM1ZTc5OTJiODk3ZTQ1YmUzMGEwYWJkNDQ2N2I3NmNkOWQ3MGVhMTRlZTkiLCJjb25maXJtZWQiOnRydWV9LCJbXCJmb3JtYXRMb2NhbFJldmlld0RhdGVcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJmb3JtYXRMb2NhbFJldmlld0RhdGVcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImZvcm1hdExvY2FsUmV2aWV3RGF0ZVwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImZvcm1hdExvY2FsUmV2aWV3RGF0ZVwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiJlYTI2MWI4YmEzZDQzYTYzNmU2NWRiZGY3M2M4YmJkNGIzZTcxYTU3NDhiYThhNzVjN2E0NDg5Njg1ODRlYTM0Iiwic2VsZWN0ZWQiOiJlYTI2MWI4YmEzZDQzYTYzNmU2NWRiZGY3M2M4YmJkNGIzZTcxYTU3NDhiYThhNzVjN2E0NDg5Njg1ODRlYTM0IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZm9ybWF0TG9jYWxSZXZpZXdEYXRlXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZm9ybWF0TG9jYWxSZXZpZXdEYXRlXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjU2ZjUzNjNkYzhiZTQyYWI5NDE4Y2FlMDcxNDQyZWI2N2MxMDQ5OTQxYzI0ZmMzM2MzNGFmYmIyMzVjOWFmMDMiLCJzZWxlY3RlZCI6IjU2ZjUzNjNkYzhiZTQyYWI5NDE4Y2FlMDcxNDQyZWI2N2MxMDQ5OTQxYzI0ZmMzM2MzNGFmYmIyMzVjOWFmMDMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJmb3JtYXRMb2NhbFJldmlld0RhdGVcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJmb3JtYXRMb2NhbFJldmlld0RhdGVcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiZDQzZWE0N2JjMWEyODYxZTNhMTFmOGZlZTY1YTYzOWM2NGJiZTg5NTg5ZDM0MTJkMzY0NzYyYzY2NjQ5YThiZCIsInNlbGVjdGVkIjoiZDQzZWE0N2JjMWEyODYxZTNhMTFmOGZlZTY1YTYzOWM2NGJiZTg5NTg5ZDM0MTJkMzY0NzYyYzY2NjQ5YThiZCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImZvcm1hdExvY2FsUmV2aWV3RGF0ZVwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImZvcm1hdExvY2FsUmV2aWV3RGF0ZVwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJlNjczZGIwMzNjY2E5NjFmNDJkNDdjNjg2ZjdjZjE4OWUxMTUwMTJlOWUwOWUxZmVjYjg1ZjU3MDY3ODcyNDQ0Iiwic2VsZWN0ZWQiOiJlNjczZGIwMzNjY2E5NjFmNDJkNDdjNjg2ZjdjZjE4OWUxMTUwMTJlOWUwOWUxZmVjYjg1ZjU3MDY3ODcyNDQ0IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZm9ybWF0TG9jYWxSZXZpZXdEYXRlXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZm9ybWF0TG9jYWxSZXZpZXdEYXRlXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJjMGYzOTJhMTdiM2Q4ZWM2MTU3NzVmMDRmN2ZiODZkOWI1MGE0YzA0N2YwN2E5ZmEyYzdjYzI5ODRlOTAwOTIyIiwic2VsZWN0ZWQiOiJjMGYzOTJhMTdiM2Q4ZWM2MTU3NzVmMDRmN2ZiODZkOWI1MGE0YzA0N2YwN2E5ZmEyYzdjYzI5ODRlOTAwOTIyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZm9ybWF0TG9jYWxSZXZpZXdEYXRlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImZvcm1hdExvY2FsUmV2aWV3RGF0ZVwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJmb3JtYXRMb2NhbFJldmlld0RhdGVcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImZvcm1hdExvY2FsUmV2aWV3RGF0ZVwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNTQ1ZWE1Mzg0NjEwMDNlZmRjOGM4MWMyNDQ1MzFiMDAzZjZmMjZjZmNjZjZjMDA3M2IzMjM5ZmRlZGY0OTQ0NiIsInNlbGVjdGVkIjoiNTQ1ZWE1Mzg0NjEwMDNlZmRjOGM4MWMyNDQ1MzFiMDAzZjZmMjZjZmNjZjZjMDA3M2IzMjM5ZmRlZGY0OTQ0NiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImZvcm1hdExvY2FsUmV2aWV3RGF0ZVwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJzZWxlY3RlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzdGFydE9mTW9udGhcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiI3NmM1N2QxN2Q5MWEyMDkxYTQ4Y2E0YjUxMjAwYTYyZTdkMWUyZGY3NTNmOTg0YzUyNjVlMzY2MDMwZTczNzAyIiwic2VsZWN0ZWQiOiI3NmM1N2QxN2Q5MWEyMDkxYTQ4Y2E0YjUxMjAwYTYyZTdkMWUyZGY3NTNmOTg0YzUyNjVlMzY2MDMwZTczNzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3RhcnRPZk1vbnRoXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjVlYzU4OGQ0OTFlOTNkYWNiMzE3N2ZlZDg1YzQ1OWIxODQ5M2NhMWFhYzU0YzIwOTM1ZjFhM2ZmNWQxNTQ4NjQiLCJzZWxlY3RlZCI6IjVlYzU4OGQ0OTFlOTNkYWNiMzE3N2ZlZDg1YzQ1OWIxODQ5M2NhMWFhYzU0YzIwOTM1ZjFhM2ZmNWQxNTQ4NjQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzdGFydE9mTW9udGhcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzdGFydE9mTW9udGhcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN0YXJ0T2ZNb250aFwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN0YXJ0T2ZNb250aFwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiJlZTA3ZWU2ZjVhN2M1YzQ4M2I1NWNlNjNmOWIxMWQxMGI3MGQ5MDMwNDM4YzIyMDM4OGI1M2YwMjZhNjMxNjgzIiwic2VsZWN0ZWQiOiJlZTA3ZWU2ZjVhN2M1YzQ4M2I1NWNlNjNmOWIxMWQxMGI3MGQ5MDMwNDM4YzIyMDM4OGI1M2YwMjZhNjMxNjgzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3RhcnRPZk1vbnRoXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3RhcnRPZk1vbnRoXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6ImIzM2U3ZTIwNjk4YmZiMmI1ODYxNjYzM2QwM2E0ZjAxOWQ4Njc2NmY0MDAzODk1ZDVkNDJkZDM3M2I3MDI1ZjciLCJzZWxlY3RlZCI6ImIzM2U3ZTIwNjk4YmZiMmI1ODYxNjYzM2QwM2E0ZjAxOWQ4Njc2NmY0MDAzODk1ZDVkNDJkZDM3M2I3MDI1ZjciLCJjb25maXJtZWQiOnRydWV9LCJbXCJzdGFydE9mTW9udGhcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzdGFydE9mTW9udGhcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiYzBlNzU4YmRkNzRlMTYzNDM4YTc0OTFkOWViNGM3YTgxNmQ3Y2U0MDIyNWM0OGE5ZGY5ZThiZDM4OWFkYzI5YyIsInNlbGVjdGVkIjoiYzBlNzU4YmRkNzRlMTYzNDM4YTc0OTFkOWViNGM3YTgxNmQ3Y2U0MDIyNWM0OGE5ZGY5ZThiZDM4OWFkYzI5YyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN0YXJ0T2ZNb250aFwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN0YXJ0T2ZNb250aFwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJmMTRhMmM5ZjlmNjQ1NjA5MTBmMDdiNTExNWIxMjRiNGFkOGY0NTIwZTY5YWZmNWI1YWFmOTRjOTM3ZTNmNDk1Iiwic2VsZWN0ZWQiOiJmMTRhMmM5ZjlmNjQ1NjA5MTBmMDdiNTExNWIxMjRiNGFkOGY0NTIwZTY5YWZmNWI1YWFmOTRjOTM3ZTNmNDk1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3RhcnRPZk1vbnRoXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3RhcnRPZk1vbnRoXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIzMjU5ZGIzNmU2ZGYwYTYxNWRkMDJlM2Y4OTc5MThiMjkyYTI4N2FlYWRjMDNlMWZjZTc4YjU3YTY3MjIwNWQ2Iiwic2VsZWN0ZWQiOiIzMjU5ZGIzNmU2ZGYwYTYxNWRkMDJlM2Y4OTc5MThiMjkyYTI4N2FlYWRjMDNlMWZjZTc4YjU3YTY3MjIwNWQ2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3RhcnRPZk1vbnRoXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN0YXJ0T2ZNb250aFwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzdGFydE9mTW9udGhcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN0YXJ0T2ZNb250aFwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNTQ1ZWE1Mzg0NjEwMDNlZmRjOGM4MWMyNDQ1MzFiMDAzZjZmMjZjZmNjZjZjMDA3M2IzMjM5ZmRlZGY0OTQ0NiIsInNlbGVjdGVkIjoiNTQ1ZWE1Mzg0NjEwMDNlZmRjOGM4MWMyNDQ1MzFiMDAzZjZmMjZjZmNjZjZjMDA3M2IzMjM5ZmRlZGY0OTQ0NiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN0YXJ0T2ZNb250aFwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImM0OGIyMzVjOWNjNTYzMGZlM2U2N2U1MDIwMzBjYjE4YzIyZjc0YTRlMzk4N2RkMDNjMDRmMjE1OGY3NWQzNTAiLCJzZWxlY3RlZCI6ImM0OGIyMzVjOWNjNTYzMGZlM2U2N2U1MDIwMzBjYjE4YzIyZjc0YTRlMzk4N2RkMDNjMDRmMjE1OGY3NWQzNTAiLCJjb25maXJtZWQiOnRydWV9fQ -->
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
