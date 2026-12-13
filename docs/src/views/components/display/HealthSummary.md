---
fileName: "[HealthSummary.tsx](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/views/components/display/HealthSummary.tsx)"
componentType: reactComponent
Status: alpha
Platforms: Both
lastReviewed: 2026-12-08
reviewedBy: ""
Author:
  - deadman
whereUsed:
  - "[documentationPanelApp](src/views/documentationPanelApp.md)"
  - "[DocHealthPanel](src/views/components/DocHealthPanel.md)"
  - "[PanelTabs](src/views/components/layout/PanelTabs.md)"
---
# summarizeDocHealthIssues
---
<!-- id:functionDescription -->
Summarizes the health issues of a documentation file, providing the count and severity of findings.
<!-- /id:functionDescription -->
<!-- odm:description-hash:8d6b18aca6f06c177c66e926601e2a49af03ed8feb2748c00ce8ffc2c82a390c -->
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
<!-- id:propsTable.doc -->
<tr>
<!-- id:propsTable.doc.name -->
<td style="vertical-align: middle;"><code>doc</code></td>
<!-- /id:propsTable.doc.name -->
<!-- id:propsTable.doc.type -->
<td style="vertical-align: middle; text-align: center;"><code>DocumentationHealthReport | undefined</code></td>
<!-- /id:propsTable.doc.type -->
<!-- id:propsTable.doc.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.doc.req -->
<!-- id:propsTable.doc.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.doc.default -->
<!-- id:propsTable.doc.desciption -->
<td style="vertical-align: middle;">The documentation health report for the file.</td>
<!-- /id:propsTable.doc.desciption -->
</tr>
<!-- /id:propsTable.doc -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: { count: number; severity?: HealthSeverity; }
<!-- /id:returns -->
<!-- id:function-returnDetails -->
An object containing the count of findings and the highest severity among them.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:8264e06121062bad6cac7482acb443ef378e93d7017e0cd7143de5500845a04a -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
const result = summarizeDocHealthIssues(doc);
// result: { count: number; severity?: HealthSeverity; }
```
<!-- /id:example -->
<!-- odm:example-hash:e7a59593313e5c08eb81d8bf2f57631ef2307e35e4d9f9eeb8828dc8f915ca7a -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `fileSeverity`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:50cfe35dd499ac6036418ef4b3907ccedefb0a42d44964dbd9a69a66a79515a6 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `../../../fileSync/markdown/documentationHealth`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:5b8f6fcb14b3045ed5497ae6f477b368aa494dcb2f7a20b0e42b676e6ab9c391 -->



---
<br>
<br>


# HealthSummary
---
<!-- id:functionDescription -->
Displays document health checks and navigable findings.
<!-- /id:functionDescription -->
<!-- odm:description-hash:6bd5efbf543e0d2269099f31b24ba6cc29252e0f7ba3d6f174caf6374268024c -->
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
<!-- id:propsTable.report -->
<tr>
<!-- id:propsTable.report.name -->
<td style="vertical-align: middle;"><code>report</code></td>
<!-- /id:propsTable.report.name -->
<!-- id:propsTable.report.type -->
<td style="vertical-align: middle; text-align: center;"><code>DocumentationHealthReport</code></td>
<!-- /id:propsTable.report.type -->
<!-- id:propsTable.report.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.report.req -->
<!-- id:propsTable.report.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.report.default -->
<!-- id:propsTable.report.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.report.desciption -->
</tr>
<!-- /id:propsTable.report -->
<!-- id:propsTable.error -->
<tr>
<!-- id:propsTable.error.name -->
<td style="vertical-align: middle;"><code>error</code></td>
<!-- /id:propsTable.error.name -->
<!-- id:propsTable.error.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.error.type -->
<!-- id:propsTable.error.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.error.req -->
<!-- id:propsTable.error.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.error.default -->
<!-- id:propsTable.error.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.error.desciption -->
</tr>
<!-- /id:propsTable.error -->
<!-- id:propsTable.compact -->
<tr>
<!-- id:propsTable.compact.name -->
<td style="vertical-align: middle;"><code>compact</code></td>
<!-- /id:propsTable.compact.name -->
<!-- id:propsTable.compact.type -->
<td style="vertical-align: middle; text-align: center;"><code>boolean</code></td>
<!-- /id:propsTable.compact.type -->
<!-- id:propsTable.compact.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.compact.req -->
<!-- id:propsTable.compact.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.compact.default -->
<!-- id:propsTable.compact.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.compact.desciption -->
</tr>
<!-- /id:propsTable.compact -->
<!-- id:propsTable.readOnly -->
<tr>
<!-- id:propsTable.readOnly.name -->
<td style="vertical-align: middle;"><code>readOnly</code></td>
<!-- /id:propsTable.readOnly.name -->
<!-- id:propsTable.readOnly.type -->
<td style="vertical-align: middle; text-align: center;"><code>boolean</code></td>
<!-- /id:propsTable.readOnly.type -->
<!-- id:propsTable.readOnly.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.readOnly.req -->
<!-- id:propsTable.readOnly.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.readOnly.default -->
<!-- id:propsTable.readOnly.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.readOnly.desciption -->
</tr>
<!-- /id:propsTable.readOnly -->
<!-- id:propsTable.onOpenFinding -->
<tr>
<!-- id:propsTable.onOpenFinding.name -->
<td style="vertical-align: middle;"><code>onOpenFinding</code></td>
<!-- /id:propsTable.onOpenFinding.name -->
<!-- id:propsTable.onOpenFinding.type -->
<td style="vertical-align: middle; text-align: center;"><code>(index: number) => void</code></td>
<!-- /id:propsTable.onOpenFinding.type -->
<!-- id:propsTable.onOpenFinding.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.onOpenFinding.req -->
<!-- id:propsTable.onOpenFinding.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.onOpenFinding.default -->
<!-- id:propsTable.onOpenFinding.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.onOpenFinding.desciption -->
</tr>
<!-- /id:propsTable.onOpenFinding -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: JSX.Element
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The document health summary.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:20766824ab334ef0a6bc5e6bd79566d4db5958e687570767ce15bd262b6a820e -->

<!-- id:example -->
### Usage example

```tsx
// Replace argument placeholders with values from your application.
<HealthSummary report={report} error={error} compact={compact} readOnly={readOnly} onOpenFinding={onOpenFinding} />;
```

Returned component structure (schematic; props, HTML elements, and conditions omitted):

```text
<HealthSummaryShell />
```
<!-- /id:example -->
<!-- odm:example-hash:3c32ff53e3c4a450c11d8023e70a9b78ab1ebbdcda4ef764a854f585e85049e6 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `report.checks.map`, `report.findings.map`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:931c8c7e1d417b43fa5ac3bb81b0398391f284f4d9e0c79ce4ccc9231dc1a137 -->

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


# ProjectHealthSummary
---
<!-- id:functionDescription -->
Displays project health and an expandable list of affected files.
<!-- /id:functionDescription -->
<!-- odm:description-hash:540aea181fbb7c76571cff3224ccf0241400db2a5a923150f45c16d42a0d15de -->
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
<!-- id:propsTable.report -->
<tr>
<!-- id:propsTable.report.name -->
<td style="vertical-align: middle;"><code>report</code></td>
<!-- /id:propsTable.report.name -->
<!-- id:propsTable.report.type -->
<td style="vertical-align: middle; text-align: center;"><code>ProjectHealthReport</code></td>
<!-- /id:propsTable.report.type -->
<!-- id:propsTable.report.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.report.req -->
<!-- id:propsTable.report.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.report.default -->
<!-- id:propsTable.report.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.report.desciption -->
</tr>
<!-- /id:propsTable.report -->
<!-- id:propsTable.error -->
<tr>
<!-- id:propsTable.error.name -->
<td style="vertical-align: middle;"><code>error</code></td>
<!-- /id:propsTable.error.name -->
<!-- id:propsTable.error.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.error.type -->
<!-- id:propsTable.error.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.error.req -->
<!-- id:propsTable.error.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.error.default -->
<!-- id:propsTable.error.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.error.desciption -->
</tr>
<!-- /id:propsTable.error -->
<!-- id:propsTable.loading -->
<tr>
<!-- id:propsTable.loading.name -->
<td style="vertical-align: middle;"><code>loading</code></td>
<!-- /id:propsTable.loading.name -->
<!-- id:propsTable.loading.type -->
<td style="vertical-align: middle; text-align: center;"><code>boolean</code></td>
<!-- /id:propsTable.loading.type -->
<!-- id:propsTable.loading.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.loading.req -->
<!-- id:propsTable.loading.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.loading.default -->
<!-- id:propsTable.loading.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.loading.desciption -->
</tr>
<!-- /id:propsTable.loading -->
<!-- id:propsTable.compact -->
<tr>
<!-- id:propsTable.compact.name -->
<td style="vertical-align: middle;"><code>compact</code></td>
<!-- /id:propsTable.compact.name -->
<!-- id:propsTable.compact.type -->
<td style="vertical-align: middle; text-align: center;"><code>boolean</code></td>
<!-- /id:propsTable.compact.type -->
<!-- id:propsTable.compact.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.compact.req -->
<!-- id:propsTable.compact.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.compact.default -->
<!-- id:propsTable.compact.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.compact.desciption -->
</tr>
<!-- /id:propsTable.compact -->
<!-- id:propsTable.onOpenFile -->
<tr>
<!-- id:propsTable.onOpenFile.name -->
<td style="vertical-align: middle;"><code>onOpenFile</code></td>
<!-- /id:propsTable.onOpenFile.name -->
<!-- id:propsTable.onOpenFile.type -->
<td style="vertical-align: middle; text-align: center;"><code>(index: number) => void</code></td>
<!-- /id:propsTable.onOpenFile.type -->
<!-- id:propsTable.onOpenFile.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.onOpenFile.req -->
<!-- id:propsTable.onOpenFile.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.onOpenFile.default -->
<!-- id:propsTable.onOpenFile.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.onOpenFile.desciption -->
</tr>
<!-- /id:propsTable.onOpenFile -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: JSX.Element
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The project health summary.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:870e2da32d1cfc1455e4b286d0415d1f074849cf1a499d7ebb20411ae010f03c -->

<!-- id:example -->
### Usage example

```tsx
// Replace argument placeholders with values from your application.
<ProjectHealthSummary report={report} error={error} loading={loading} compact={compact} onOpenFile={onOpenFile} />;
```

Returned component structure (schematic; props, HTML elements, and conditions omitted):

```text
<HealthSummaryShell>
  <HealthAffectedFiles />
</HealthSummaryShell>
```
<!-- /id:example -->
<!-- odm:example-hash:ed6c1441ed3c4d390e1984c198e9678113e811e55578bf4e6082903e25cfd5e0 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `useId`, `useState`, `useRef`, `useEffect`, `createPortal`, `Math.min`, `hoveredFile.findings.map`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:75d0e4ef27f87106666fd1c5759e579eb72fb3119aeff35e2aa3553a92951b0c -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `react`, `react-dom`. Observed runtime references: `document`, `window`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:30c024436edbfa09c3f0883016259573ab0fc710340f222ccc9149add50a6d09 -->



---
<br>
<br>

<!-- odm:excluded-functions:W1sic3VtbWFyaXplSGVhbHRoSXNzdWVzIiwiIyBzdW1tYXJpemVIZWFsdGhJc3N1ZXNcbi0tLVxuPCEtLSBpZDpmdW5jdGlvbkRlc2NyaXB0aW9uIC0tPlxuXG48IS0tIC9pZDpmdW5jdGlvbkRlc2NyaXB0aW9uIC0tPlxuPCEtLSBvZG06ZGVzY3JpcHRpb24taGFzaDplM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IC0tPlxuIyMgQXJndW1lbnRzXG4tLS1cbjwhLS0gaWQ6ZXh0ZW5kcyAtLT5cblxuPCEtLSAvaWQ6ZXh0ZW5kcyAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZSAtLT5cbjx0YWJsZT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFkZXIgLS0-XG48dHI-XG48IS0tIGlkOnByb3BzVGFibGUuaGVhZGVyLm5hbWUgLS0-XG48dGggc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPk5hbWU8L3RoPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIubmFtZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFkZXIudHlwZSAtLT5cbjx0aCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj5UeXBlPC90aD5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhZGVyLnR5cGUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuaGVhZGVyLnJlcXVpcmVkIC0tPlxuPHRoIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPlJlcXVpcmVkPC90aD5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhZGVyLnJlcXVpcmVkIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWRlci5kZWZhdWx0IC0tPlxuPHRoIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPkRlZmF1bHQ8L3RoPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIuZGVmYXVsdCAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFkZXIuZGVzY3JpcHRpb24gLS0-XG48dGggc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPkRlc2NyaXB0aW9uPC90aD5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhZGVyLmRlc2NyaXB0aW9uIC0tPlxuPC90cj5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhZGVyIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLnByb2plY3QgLS0-XG48dHI-XG48IS0tIGlkOnByb3BzVGFibGUucHJvamVjdC5uYW1lIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTtcIj48Y29kZT5wcm9qZWN0PC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLnByb2plY3QubmFtZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5wcm9qZWN0LnR5cGUgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-UHJvamVjdEhlYWx0aFJlcG9ydCB8IHVuZGVmaW5lZDwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5wcm9qZWN0LnR5cGUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUucHJvamVjdC5yZXEgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-ZmFsc2U8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUucHJvamVjdC5yZXEgLS0-XG48IS0tIGlkOnByb3BzVGFibGUucHJvamVjdC5kZWZhdWx0IC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPi08L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUucHJvamVjdC5kZWZhdWx0IC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLnByb2plY3QuZGVzY2lwdGlvbiAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUucHJvamVjdC5kZXNjaXB0aW9uIC0tPlxuPC90cj5cbjwhLS0gL2lkOnByb3BzVGFibGUucHJvamVjdCAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5kb2N1bWVudCAtLT5cbjx0cj5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5kb2N1bWVudC5uYW1lIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTtcIj48Y29kZT5kb2N1bWVudDwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5kb2N1bWVudC5uYW1lIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmRvY3VtZW50LnR5cGUgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-RG9jdW1lbnRhdGlvbkhlYWx0aFJlcG9ydCB8IHVuZGVmaW5lZDwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5kb2N1bWVudC50eXBlIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmRvY3VtZW50LnJlcSAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj48Y29kZT5mYWxzZTwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5kb2N1bWVudC5yZXEgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuZG9jdW1lbnQuZGVmYXVsdCAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj48Y29kZT4tPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmRvY3VtZW50LmRlZmF1bHQgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuZG9jdW1lbnQuZGVzY2lwdGlvbiAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUuZG9jdW1lbnQuZGVzY2lwdGlvbiAtLT5cbjwvdHI-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmRvY3VtZW50IC0tPlxuPC90YWJsZT5cbjwhLS0gL2lkOnByb3BzVGFibGUgLS0-XG5cbjwhLS0gaWQ6cmV0dXJucyAtLT5cbiMjIyBSZXR1cm5zOiB7IGNvdW50OiBudW1iZXI7IHNldmVyaXR5PzogSGVhbHRoU2V2ZXJpdHk7IH1cbjwhLS0gL2lkOnJldHVybnMgLS0-XG48IS0tIGlkOmZ1bmN0aW9uLXJldHVybkRldGFpbHMgLS0-XG5OZWVkcyByZXZpZXcuXG48IS0tIC9pZDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzIC0tPlxuPCEtLSBvZG06ZnVuY3Rpb24tZGV0YWlsLWhhc2g6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsczpjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIC0tPlxuXG48IS0tIGlkOmV4YW1wbGUgLS0-XG4jIyMgVXNhZ2UgZXhhbXBsZVxuXG5gYGB0c1xuLy8gUmVwbGFjZSBhcmd1bWVudCBwbGFjZWhvbGRlcnMgd2l0aCB2YWx1ZXMgZnJvbSB5b3VyIGFwcGxpY2F0aW9uLlxuLy8gcHJvamVjdDogUHJvamVjdEhlYWx0aFJlcG9ydCB8IHVuZGVmaW5lZCAob3B0aW9uYWwpXG4vLyBkb2N1bWVudDogRG9jdW1lbnRhdGlvbkhlYWx0aFJlcG9ydCB8IHVuZGVmaW5lZCAob3B0aW9uYWwpXG5jb25zdCByZXN1bHQgPSBzdW1tYXJpemVIZWFsdGhJc3N1ZXMocHJvamVjdCwgZG9jdW1lbnQpO1xuLy8gcmVzdWx0OiB7IGNvdW50OiBudW1iZXI7IHNldmVyaXR5PzogSGVhbHRoU2V2ZXJpdHk7IH1cbmBgYFxuPCEtLSAvaWQ6ZXhhbXBsZSAtLT5cbjwhLS0gb2RtOmV4YW1wbGUtaGFzaDo4ZmI3NGY5ZWM1NGU5NjJlMjFlZTY0OTlkMDg3MmRiYjFiYmI0ZTJlNjM2MTM5YWYzODQ4MjhjOGVhZWJmOGM4IC0tPlxuXG4jIyMgU2lkZSBlZmZlY3RzXG5cbjwhLS0gaWQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHMgLS0-XG5OZWVkcyByZXZpZXcuIE9ic2VydmVkIGNhbGxzOiBgcHJvamVjdD8uZmlsZXMuZmxhdE1hcGAsIGBrZXlgLCBgdW5tYXRjaGVkLnNldGAsIGB1bm1hdGNoZWQuZ2V0YCwgYGZpbmRpbmdzLnB1c2hgLCBgZmlsZVNldmVyaXR5YC5cbjwhLS0gL2lkOmZ1bmN0aW9uLXNpZGVFZmZlY3RzIC0tPlxuPCEtLSBvZG06ZnVuY3Rpb24tZGV0YWlsLWhhc2g6ZnVuY3Rpb24tc2lkZUVmZmVjdHM6YTY0MmIzOWU4NTZlNjIyMzBhZWUwOTEyZGU5MTYzMjFjMzVjZDQ1Nzk0NTcyNmY2NzE1ZmY5NzRhODBkMGY2ZiAtLT5cblxuIyMjIEZhaWx1cmUgYmVoYXZpb3JcblxuPCEtLSBpZDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3IgLS0-XG5OZWVkcyByZXZpZXcuXG48IS0tIC9pZDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3IgLS0-XG48IS0tIG9kbTpmdW5jdGlvbi1kZXRhaWwtaGFzaDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3I6YzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiAtLT5cblxuIyMjIEVudmlyb25tZW50XG5cbjwhLS0gaWQ6ZnVuY3Rpb24tZW52aXJvbm1lbnQgLS0-XG5OZWVkcyByZXZpZXcuXG48IS0tIC9pZDpmdW5jdGlvbi1lbnZpcm9ubWVudCAtLT5cbjwhLS0gb2RtOmZ1bmN0aW9uLWRldGFpbC1oYXNoOmZ1bmN0aW9uLWVudmlyb25tZW50OmMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIgLS0-XG5cbiMjIyBCdWdzXG5cblxuLS0tXG48YnI-XG48YnI-XG5cblxuIl0sWyJzdW1tYXJpemVEb2N1bWVudEhlYWx0aElzc3VlcyIsIiMgc3VtbWFyaXplRG9jdW1lbnRIZWFsdGhJc3N1ZXNcbi0tLVxuPCEtLSBpZDpmdW5jdGlvbkRlc2NyaXB0aW9uIC0tPlxuU3VtbWFyaXplcyB0aGUgaGVhbHRoIGlzc3VlcyBvZiBhIGRvY3VtZW50YXRpb24gZmlsZSwgcHJvdmlkaW5nIHRoZSBjb3VudCBhbmQgc2V2ZXJpdHkgb2YgZmluZGluZ3MuXG48IS0tIC9pZDpmdW5jdGlvbkRlc2NyaXB0aW9uIC0tPlxuPCEtLSBvZG06ZGVzY3JpcHRpb24taGFzaDo4ZDZiMThhY2E2ZjA2YzE3N2M2NmU5MjY2MDFlMmE0OWFmMDNlZDhmZWIyNzQ4YzAwY2U4ZmZjMmM4MmEzOTBjIC0tPlxuIyMgQXJndW1lbnRzXG4tLS1cbjwhLS0gaWQ6ZXh0ZW5kcyAtLT5cblxuPCEtLSAvaWQ6ZXh0ZW5kcyAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZSAtLT5cbjx0YWJsZT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFkZXIgLS0-XG48dHI-XG48IS0tIGlkOnByb3BzVGFibGUuaGVhZGVyLm5hbWUgLS0-XG48dGggc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPk5hbWU8L3RoPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIubmFtZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFkZXIudHlwZSAtLT5cbjx0aCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj5UeXBlPC90aD5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhZGVyLnR5cGUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuaGVhZGVyLnJlcXVpcmVkIC0tPlxuPHRoIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPlJlcXVpcmVkPC90aD5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhZGVyLnJlcXVpcmVkIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWRlci5kZWZhdWx0IC0tPlxuPHRoIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPkRlZmF1bHQ8L3RoPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIuZGVmYXVsdCAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFkZXIuZGVzY3JpcHRpb24gLS0-XG48dGggc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPkRlc2NyaXB0aW9uPC90aD5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhZGVyLmRlc2NyaXB0aW9uIC0tPlxuPC90cj5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhZGVyIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmRvY3VtZW50IC0tPlxuPHRyPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmRvY3VtZW50Lm5hbWUgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPjxjb2RlPmRvY3VtZW50PC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmRvY3VtZW50Lm5hbWUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuZG9jdW1lbnQudHlwZSAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj48Y29kZT5Eb2N1bWVudGF0aW9uSGVhbHRoUmVwb3J0IHwgdW5kZWZpbmVkPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmRvY3VtZW50LnR5cGUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuZG9jdW1lbnQucmVxIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPmZhbHNlPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmRvY3VtZW50LnJlcSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5kb2N1bWVudC5kZWZhdWx0IC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPi08L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUuZG9jdW1lbnQuZGVmYXVsdCAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5kb2N1bWVudC5kZXNjaXB0aW9uIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTtcIj5UaGUgZG9jdW1lbnRhdGlvbiBoZWFsdGggcmVwb3J0IGZvciB0aGUgZmlsZS48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5kb2N1bWVudC5kZXNjaXB0aW9uIC0tPlxuPC90cj5cbjwhLS0gL2lkOnByb3BzVGFibGUuZG9jdW1lbnQgLS0-XG48L3RhYmxlPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZSAtLT5cblxuPCEtLSBpZDpyZXR1cm5zIC0tPlxuIyMjIFJldHVybnM6IHsgY291bnQ6IG51bWJlcjsgc2V2ZXJpdHk_OiBIZWFsdGhTZXZlcml0eTsgfVxuPCEtLSAvaWQ6cmV0dXJucyAtLT5cbjwhLS0gaWQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlscyAtLT5cbkFuIG9iamVjdCBjb250YWluaW5nIHRoZSBjb3VudCBvZiBmaW5kaW5ncyBhbmQgdGhlIGhpZ2hlc3Qgc2V2ZXJpdHkgYW1vbmcgdGhlbS5cbjwhLS0gL2lkOmZ1bmN0aW9uLXJldHVybkRldGFpbHMgLS0-XG48IS0tIG9kbTpmdW5jdGlvbi1kZXRhaWwtaGFzaDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzOjgyNjRlMDYxMjEwNjJiYWQ2Y2FjNzQ4MmFjYjQ0M2VmMzc4ZTkzZDcwMTdlMGNkNzE0M2RlNTUwMDg0NWEwNGEgLS0-XG5cbjwhLS0gaWQ6ZXhhbXBsZSAtLT5cbiMjIyBVc2FnZSBleGFtcGxlXG5cbmBgYHRzXG4vLyBSZXBsYWNlIGFyZ3VtZW50IHBsYWNlaG9sZGVycyB3aXRoIHZhbHVlcyBmcm9tIHlvdXIgYXBwbGljYXRpb24uXG5jb25zdCByZXN1bHQgPSBzdW1tYXJpemVEb2N1bWVudEhlYWx0aElzc3Vlcyhkb2N1bWVudCk7XG4vLyByZXN1bHQ6IHsgY291bnQ6IG51bWJlcjsgc2V2ZXJpdHk_OiBIZWFsdGhTZXZlcml0eTsgfVxuYGBgXG48IS0tIC9pZDpleGFtcGxlIC0tPlxuPCEtLSBvZG06ZXhhbXBsZS1oYXNoOjkyOTUwMGU4OTg5NDc3ZDhmNTg5ZmNhNDA0M2E5YWI2ZmNiNWU4M2YwZDc5MmE0MTY2YzA4YjJiYjVkMWEyYzggLS0-XG5cbiMjIyBTaWRlIGVmZmVjdHNcblxuPCEtLSBpZDpmdW5jdGlvbi1zaWRlRWZmZWN0cyAtLT5cbk5lZWRzIHJldmlldy4gT2JzZXJ2ZWQgY2FsbHM6IGBmaWxlU2V2ZXJpdHlgLlxuPCEtLSAvaWQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHMgLS0-XG48IS0tIG9kbTpmdW5jdGlvbi1kZXRhaWwtaGFzaDpmdW5jdGlvbi1zaWRlRWZmZWN0czo1MGNmZTM1ZGQ0OTlhYzYwMzY0MThlZjRiMzkwN2NjZWRlZmIwYTQyZDQ0OTY0ZGJkOWE2OWE2NmE3OTUxNWE2IC0tPlxuXG4jIyMgRmFpbHVyZSBiZWhhdmlvclxuXG48IS0tIGlkOmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvciAtLT5cbk5lZWRzIHJldmlldy5cbjwhLS0gL2lkOmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvciAtLT5cbjwhLS0gb2RtOmZ1bmN0aW9uLWRldGFpbC1oYXNoOmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvcjpjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIC0tPlxuXG4jIyMgRW52aXJvbm1lbnRcblxuPCEtLSBpZDpmdW5jdGlvbi1lbnZpcm9ubWVudCAtLT5cbk5lZWRzIHJldmlldy4gT2JzZXJ2ZWQgaW1wb3J0czogYC4uLy4uLy4uL2ZpbGVTeW5jL21hcmtkb3duL2RvY3VtZW50YXRpb25IZWFsdGhgLlxuPCEtLSAvaWQ6ZnVuY3Rpb24tZW52aXJvbm1lbnQgLS0-XG48IS0tIG9kbTpmdW5jdGlvbi1kZXRhaWwtaGFzaDpmdW5jdGlvbi1lbnZpcm9ubWVudDo1YjhmNmZjYjE0YjMwNDVlZDU0OTdhZTZmNDc3YjM2OGFhNDk0ZGNiMmY3YTIwYjBlNDJiNjc2ZTZhYjljMzkxIC0tPlxuXG4jIyMgQnVnc1xuXG5cbi0tLVxuPGJyPlxuPGJyPlxuXG5cbiJdXQ -->
<!-- component-type:reactComponent -->

<!-- odm:generated-baseline:eyJbXCJIZWFsdGhTdW1tYXJ5XCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiNzY5MzI2MzY3ZjA5ZmI2MTQ1OGIxZmEyZjA3ZWI1ZDYzMTM5NjY5ZjA1Nzc3MzQ0OTU2MmYyMmFkYTc5ZWY1NCIsInNlbGVjdGVkIjoiNzY5MzI2MzY3ZjA5ZmI2MTQ1OGIxZmEyZjA3ZWI1ZDYzMTM5NjY5ZjA1Nzc3MzQ0OTU2MmYyMmFkYTc5ZWY1NCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkhlYWx0aFN1bW1hcnlcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiNmJkNWVmYmY1NDNlMGQyMjY5MDk5ZjMxYjI0YmE2Y2MyOTI1MmUwZjdiYTNkNmYxNzRjYWY2Mzc0MjY4MDI0YyIsInNlbGVjdGVkIjoiNmJkNWVmYmY1NDNlMGQyMjY5MDk5ZjMxYjI0YmE2Y2MyOTI1MmUwZjdiYTNkNmYxNzRjYWY2Mzc0MjY4MDI0YyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkhlYWx0aFN1bW1hcnlcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJIZWFsdGhTdW1tYXJ5XCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJIZWFsdGhTdW1tYXJ5XCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiSGVhbHRoU3VtbWFyeVwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiIyY2Y0MGQ4OGQ1YTFiNzQ1ZjRkZGJjMzJhZDRjM2JjM2ZiZTQzODM2ZDZiM2U4NDJhYmU2MzI4OGQwZjQxN2I2Iiwic2VsZWN0ZWQiOiIyY2Y0MGQ4OGQ1YTFiNzQ1ZjRkZGJjMzJhZDRjM2JjM2ZiZTQzODM2ZDZiM2U4NDJhYmU2MzI4OGQwZjQxN2I2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiSGVhbHRoU3VtbWFyeVwiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkhlYWx0aFN1bW1hcnlcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMGI5NTYyNWRmZWZmNzMwMjQyZjRmMjE5MzNkNTBkZGI2YWJjMjljN2Q4OWM5ZTg3OTM3YWEwZmJmYTY2OTMxMyIsInNlbGVjdGVkIjoiMGI5NTYyNWRmZWZmNzMwMjQyZjRmMjE5MzNkNTBkZGI2YWJjMjljN2Q4OWM5ZTg3OTM3YWEwZmJmYTY2OTMxMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkhlYWx0aFN1bW1hcnlcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJIZWFsdGhTdW1tYXJ5XCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6IjIwNzY2ODI0YWIzMzRlZjBhNmJjNWU2YmQ3OTU2NmQ0ZGI1OTU4ZTY4NzU3MDc2N2NlMTViZDI2MmI2YTgyMGUiLCJzZWxlY3RlZCI6IjIwNzY2ODI0YWIzMzRlZjBhNmJjNWU2YmQ3OTU2NmQ0ZGI1OTU4ZTY4NzU3MDc2N2NlMTViZDI2MmI2YTgyMGUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJIZWFsdGhTdW1tYXJ5XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiSGVhbHRoU3VtbWFyeVwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIzYzMyZmY1M2UzYzRhNDUwYzExZDgwMjNlNzBhOWI3OGFiMWViYmRjZGE0ZWY3NjRhODU0ZjU4NWU4NTA0OWU2Iiwic2VsZWN0ZWQiOiIzYzMyZmY1M2UzYzRhNDUwYzExZDgwMjNlNzBhOWI3OGFiMWViYmRjZGE0ZWY3NjRhODU0ZjU4NWU4NTA0OWU2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiSGVhbHRoU3VtbWFyeVwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkhlYWx0aFN1bW1hcnlcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjkzMWM4YzdlMWQ0MTdiNDNmYTVhYzNiYjgxYjAzOTgzOTFmMjg0ZjRkOWUwYzc5Y2U0Y2NjOTIzMWRjMWExMzciLCJzZWxlY3RlZCI6IjkzMWM4YzdlMWQ0MTdiNDNmYTVhYzNiYjgxYjAzOTgzOTFmMjg0ZjRkOWUwYzc5Y2U0Y2NjOTIzMWRjMWExMzciLCJjb25maXJtZWQiOnRydWV9LCJbXCJIZWFsdGhTdW1tYXJ5XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkhlYWx0aFN1bW1hcnlcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiSGVhbHRoU3VtbWFyeVwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiSGVhbHRoU3VtbWFyeVwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkhlYWx0aFN1bW1hcnlcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4Iiwic2VsZWN0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aFN1bW1hcnlcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiJhNDhlOGMzNzk4ZTcwYzRlMDVhZmNhYTMwMWY1MTEwZjM5OGI0ZGMzOWQwMWY5NWI5Y2NkZjkxZjkxOTA3NTM2Iiwic2VsZWN0ZWQiOiJhNDhlOGMzNzk4ZTcwYzRlMDVhZmNhYTMwMWY1MTEwZjM5OGI0ZGMzOWQwMWY5NWI5Y2NkZjkxZjkxOTA3NTM2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aFN1bW1hcnlcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiNTQwYWVhMTgxZmJiN2M3NjU3MWNmZjMyMjRjY2YwMjQxNDAwZGIyYTVhOTIzMTUwZjQ1YzE2ZDQyYTBkMTVkZSIsInNlbGVjdGVkIjoiNTQwYWVhMTgxZmJiN2M3NjU3MWNmZjMyMjRjY2YwMjQxNDAwZGIyYTVhOTIzMTUwZjQ1YzE2ZDQyYTBkMTVkZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhTdW1tYXJ5XCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aFN1bW1hcnlcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhTdW1tYXJ5XCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aFN1bW1hcnlcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiY2YwOThmY2Q1N2Y4MjY4Y2Q5ODgxNzY5NjMxNTc0NGIyZWVhYzdmODJlOThjM2NjOTkwYTVkMWI5MTVjZjJkNiIsInNlbGVjdGVkIjoiY2YwOThmY2Q1N2Y4MjY4Y2Q5ODgxNzY5NjMxNTc0NGIyZWVhYzdmODJlOThjM2NjOTkwYTVkMWI5MTVjZjJkNiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhTdW1tYXJ5XCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aFN1bW1hcnlcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMGI5NTYyNWRmZWZmNzMwMjQyZjRmMjE5MzNkNTBkZGI2YWJjMjljN2Q4OWM5ZTg3OTM3YWEwZmJmYTY2OTMxMyIsInNlbGVjdGVkIjoiMGI5NTYyNWRmZWZmNzMwMjQyZjRmMjE5MzNkNTBkZGI2YWJjMjljN2Q4OWM5ZTg3OTM3YWEwZmJmYTY2OTMxMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhTdW1tYXJ5XCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aFN1bW1hcnlcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiODcwZTJkYTMyZDFjZmMxNDU1ZTRiMjg2ZDA0MTVkMWYwNzQ4NDljZjFhNDk5ZDdlYmIyMDQxMWFlMDEwZjAzYyIsInNlbGVjdGVkIjoiODcwZTJkYTMyZDFjZmMxNDU1ZTRiMjg2ZDA0MTVkMWYwNzQ4NDljZjFhNDk5ZDdlYmIyMDQxMWFlMDEwZjAzYyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhTdW1tYXJ5XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aFN1bW1hcnlcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiZWQ2YzE0NDFlZDNjNGQzOTBlMTk4NGMxOThlOTY3ODExM2U4MTFlNTU1NzhiZjRlNjA4MjkwM2UyNWNmZDVlMCIsInNlbGVjdGVkIjoiZWQ2YzE0NDFlZDNjNGQzOTBlMTk4NGMxOThlOTY3ODExM2U4MTFlNTU1NzhiZjRlNjA4MjkwM2UyNWNmZDVlMCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhTdW1tYXJ5XCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aFN1bW1hcnlcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1ZDBlNGVmMjdmODcxMDY2NjZmZDFjNTc1OWU1NzllYjcyZmIzMTE5YWVmZjM1ZTJhYTM1NTNhOTI5NTFiMGMiLCJzZWxlY3RlZCI6Ijc1ZDBlNGVmMjdmODcxMDY2NjZmZDFjNTc1OWU1NzllYjcyZmIzMTE5YWVmZjM1ZTJhYTM1NTNhOTI5NTFiMGMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoU3VtbWFyeVwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoU3VtbWFyeVwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoU3VtbWFyeVwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aFN1bW1hcnlcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjMwYzAyNDQzNmVkYmZhMDljM2YwODgzMDE2MjU5NTczYWIwZmM3MTAzNDBmMjIyY2NjOTE0OWFkZDUwYTZkMDkiLCJzZWxlY3RlZCI6IjMwYzAyNDQzNmVkYmZhMDljM2YwODgzMDE2MjU5NTczYWIwZmM3MTAzNDBmMjIyY2NjOTE0OWFkZDUwYTZkMDkiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoU3VtbWFyeVwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjY2NzVmMDlkNDgwYjA4ZGQ3MmZmOTJjZWU3ZTBkMmZmYjMxOGEzODcyZjc2OWY0NTU5ZjUwOTU3MzJmMjQwYjkiLCJzZWxlY3RlZCI6IjY2NzVmMDlkNDgwYjA4ZGQ3MmZmOTJjZWU3ZTBkMmZmYjMxOGEzODcyZjc2OWY0NTU5ZjUwOTU3MzJmMjQwYjkiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzdW1tYXJpemVIZWFsdGhJc3N1ZXNcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiJkZWNiMjA0NmRmNzMwZjc5NTY4ODA4ZWI2NTYxNDMwN2MzZTU4NGIxYThjZTE5N2Y0NDljOTUxMzAwYmMyNTllIiwic2VsZWN0ZWQiOiJkZWNiMjA0NmRmNzMwZjc5NTY4ODA4ZWI2NTYxNDMwN2MzZTU4NGIxYThjZTE5N2Y0NDljOTUxMzAwYmMyNTllIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3VtbWFyaXplSGVhbHRoSXNzdWVzXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzdW1tYXJpemVIZWFsdGhJc3N1ZXNcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzdW1tYXJpemVIZWFsdGhJc3N1ZXNcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN1bW1hcml6ZUhlYWx0aElzc3Vlc1wiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN1bW1hcml6ZUhlYWx0aElzc3Vlc1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI4MDk1MjUwZDc2N2FlZTYxMzc4ZmFmYzc3ZmViNGI3Zjk0OWUyNDljZDdiYzI2OWUzMzIwNWVhMWFkMjI4YjI2Iiwic2VsZWN0ZWQiOiI4MDk1MjUwZDc2N2FlZTYxMzc4ZmFmYzc3ZmViNGI3Zjk0OWUyNDljZDdiYzI2OWUzMzIwNWVhMWFkMjI4YjI2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3VtbWFyaXplSGVhbHRoSXNzdWVzXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3VtbWFyaXplSGVhbHRoSXNzdWVzXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjYzOTE2Y2E0OWZmYWRhOWMxYjQ2ZmRmZTgzMjM5ZjY5ZDdmZDM4Y2VkZGNiNjczY2Q1OWVhYjJmNDVkODEyYzMiLCJzZWxlY3RlZCI6IjYzOTE2Y2E0OWZmYWRhOWMxYjQ2ZmRmZTgzMjM5ZjY5ZDdmZDM4Y2VkZGNiNjczY2Q1OWVhYjJmNDVkODEyYzMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzdW1tYXJpemVIZWFsdGhJc3N1ZXNcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzdW1tYXJpemVIZWFsdGhJc3N1ZXNcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN1bW1hcml6ZUhlYWx0aElzc3Vlc1wiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN1bW1hcml6ZUhlYWx0aElzc3Vlc1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiI4ZmI3NGY5ZWM1NGU5NjJlMjFlZTY0OTlkMDg3MmRiYjFiYmI0ZTJlNjM2MTM5YWYzODQ4MjhjOGVhZWJmOGM4Iiwic2VsZWN0ZWQiOiI4ZmI3NGY5ZWM1NGU5NjJlMjFlZTY0OTlkMDg3MmRiYjFiYmI0ZTJlNjM2MTM5YWYzODQ4MjhjOGVhZWJmOGM4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3VtbWFyaXplSGVhbHRoSXNzdWVzXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3VtbWFyaXplSGVhbHRoSXNzdWVzXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJhNjQyYjM5ZTg1NmU2MjIzMGFlZTA5MTJkZTkxNjMyMWMzNWNkNDU3OTQ1NzI2ZjY3MTVmZjk3NGE4MGQwZjZmIiwic2VsZWN0ZWQiOiJhNjQyYjM5ZTg1NmU2MjIzMGFlZTA5MTJkZTkxNjMyMWMzNWNkNDU3OTQ1NzI2ZjY3MTVmZjk3NGE4MGQwZjZmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3VtbWFyaXplSGVhbHRoSXNzdWVzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN1bW1hcml6ZUhlYWx0aElzc3Vlc1wiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzdW1tYXJpemVIZWFsdGhJc3N1ZXNcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN1bW1hcml6ZUhlYWx0aElzc3Vlc1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN1bW1hcml6ZUhlYWx0aElzc3Vlc1wiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJzZWxlY3RlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzdW1tYXJpemVEb2N1bWVudEhlYWx0aElzc3Vlc1wiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6ImI2ZmE3Njk1ZTBmOGY1MTcwZmI3MzlhZWE2ZDg1ZGQwNTdlNzVmMjQ2NTg5ZmFiNGQ1Y2ViOWYwMDBkZDUwY2MiLCJzZWxlY3RlZCI6ImI2ZmE3Njk1ZTBmOGY1MTcwZmI3MzlhZWE2ZDg1ZGQwNTdlNzVmMjQ2NTg5ZmFiNGQ1Y2ViOWYwMDBkZDUwY2MiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzdW1tYXJpemVEb2N1bWVudEhlYWx0aElzc3Vlc1wiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiI4ZDZiMThhY2E2ZjA2YzE3N2M2NmU5MjY2MDFlMmE0OWFmMDNlZDhmZWIyNzQ4YzAwY2U4ZmZjMmM4MmEzOTBjIiwic2VsZWN0ZWQiOiI4ZDZiMThhY2E2ZjA2YzE3N2M2NmU5MjY2MDFlMmE0OWFmMDNlZDhmZWIyNzQ4YzAwY2U4ZmZjMmM4MmEzOTBjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3VtbWFyaXplRG9jdW1lbnRIZWFsdGhJc3N1ZXNcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzdW1tYXJpemVEb2N1bWVudEhlYWx0aElzc3Vlc1wiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3VtbWFyaXplRG9jdW1lbnRIZWFsdGhJc3N1ZXNcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzdW1tYXJpemVEb2N1bWVudEhlYWx0aElzc3Vlc1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI0YjliMDNjOGNkYzRhMWNjZDljYzZhOWVhYWZjYjc5MThlMjU2ZWM2ZjFkOWVhOGUzYTA5ZmFiMzZiZDExYTJjIiwic2VsZWN0ZWQiOiI0YjliMDNjOGNkYzRhMWNjZDljYzZhOWVhYWZjYjc5MThlMjU2ZWM2ZjFkOWVhOGUzYTA5ZmFiMzZiZDExYTJjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3VtbWFyaXplRG9jdW1lbnRIZWFsdGhJc3N1ZXNcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzdW1tYXJpemVEb2N1bWVudEhlYWx0aElzc3Vlc1wiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiI2MzkxNmNhNDlmZmFkYTljMWI0NmZkZmU4MzIzOWY2OWQ3ZmQzOGNlZGRjYjY3M2NkNTllYWIyZjQ1ZDgxMmMzIiwic2VsZWN0ZWQiOiI2MzkxNmNhNDlmZmFkYTljMWI0NmZkZmU4MzIzOWY2OWQ3ZmQzOGNlZGRjYjY3M2NkNTllYWIyZjQ1ZDgxMmMzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3VtbWFyaXplRG9jdW1lbnRIZWFsdGhJc3N1ZXNcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzdW1tYXJpemVEb2N1bWVudEhlYWx0aElzc3Vlc1wiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI4MjY0ZTA2MTIxMDYyYmFkNmNhYzc0ODJhY2I0NDNlZjM3OGU5M2Q3MDE3ZTBjZDcxNDNkZTU1MDA4NDVhMDRhIiwic2VsZWN0ZWQiOiI4MjY0ZTA2MTIxMDYyYmFkNmNhYzc0ODJhY2I0NDNlZjM3OGU5M2Q3MDE3ZTBjZDcxNDNkZTU1MDA4NDVhMDRhIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3VtbWFyaXplRG9jdW1lbnRIZWFsdGhJc3N1ZXNcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzdW1tYXJpemVEb2N1bWVudEhlYWx0aElzc3Vlc1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiI5Mjk1MDBlODk4OTQ3N2Q4ZjU4OWZjYTQwNDNhOWFiNmZjYjVlODNmMGQ3OTJhNDE2NmMwOGIyYmI1ZDFhMmM4Iiwic2VsZWN0ZWQiOiI5Mjk1MDBlODk4OTQ3N2Q4ZjU4OWZjYTQwNDNhOWFiNmZjYjVlODNmMGQ3OTJhNDE2NmMwOGIyYmI1ZDFhMmM4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3VtbWFyaXplRG9jdW1lbnRIZWFsdGhJc3N1ZXNcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzdW1tYXJpemVEb2N1bWVudEhlYWx0aElzc3Vlc1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiNTBjZmUzNWRkNDk5YWM2MDM2NDE4ZWY0YjM5MDdjY2VkZWZiMGE0MmQ0NDk2NGRiZDlhNjlhNjZhNzk1MTVhNiIsInNlbGVjdGVkIjoiNTBjZmUzNWRkNDk5YWM2MDM2NDE4ZWY0YjM5MDdjY2VkZWZiMGE0MmQ0NDk2NGRiZDlhNjlhNjZhNzk1MTVhNiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN1bW1hcml6ZURvY3VtZW50SGVhbHRoSXNzdWVzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN1bW1hcml6ZURvY3VtZW50SGVhbHRoSXNzdWVzXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN1bW1hcml6ZURvY3VtZW50SGVhbHRoSXNzdWVzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzdW1tYXJpemVEb2N1bWVudEhlYWx0aElzc3Vlc1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNWI4ZjZmY2IxNGIzMDQ1ZWQ1NDk3YWU2ZjQ3N2IzNjhhYTQ5NGRjYjJmN2EyMGIwZTQyYjY3NmU2YWI5YzM5MSIsInNlbGVjdGVkIjoiNWI4ZjZmY2IxNGIzMDQ1ZWQ1NDk3YWU2ZjQ3N2IzNjhhYTQ5NGRjYjJmN2EyMGIwZTQyYjY3NmU2YWI5YzM5MSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN1bW1hcml6ZURvY3VtZW50SGVhbHRoSXNzdWVzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsInNlbGVjdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN1bW1hcml6ZURvY0hlYWx0aElzc3Vlc1wiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6ImY1ZTZkZjZhODM0OTRmNTUyNjgzZDhiYjJhMDRlYTgwZTc2MzY2NzlhYTg0ZDg4ZjEzYWVlZjk0ZWQyZjZlZDEiLCJzZWxlY3RlZCI6ImY1ZTZkZjZhODM0OTRmNTUyNjgzZDhiYjJhMDRlYTgwZTc2MzY2NzlhYTg0ZDg4ZjEzYWVlZjk0ZWQyZjZlZDEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzdW1tYXJpemVEb2NIZWFsdGhJc3N1ZXNcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiOGQ2YjE4YWNhNmYwNmMxNzdjNjZlOTI2NjAxZTJhNDlhZjAzZWQ4ZmViMjc0OGMwMGNlOGZmYzJjODJhMzkwYyIsInNlbGVjdGVkIjoiOGQ2YjE4YWNhNmYwNmMxNzdjNjZlOTI2NjAxZTJhNDlhZjAzZWQ4ZmViMjc0OGMwMGNlOGZmYzJjODJhMzkwYyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN1bW1hcml6ZURvY0hlYWx0aElzc3Vlc1wiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN1bW1hcml6ZURvY0hlYWx0aElzc3Vlc1wiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3VtbWFyaXplRG9jSGVhbHRoSXNzdWVzXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3VtbWFyaXplRG9jSGVhbHRoSXNzdWVzXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6ImNjNzgzNjdlY2Q0NDM5OTliY2FlYzc2OGJlZmRjNTJkNDM3NTdkNjM1YTJkNjI0M2UwYTgxNGIyNGU1MjQzZGMiLCJzZWxlY3RlZCI6ImNjNzgzNjdlY2Q0NDM5OTliY2FlYzc2OGJlZmRjNTJkNDM3NTdkNjM1YTJkNjI0M2UwYTgxNGIyNGU1MjQzZGMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzdW1tYXJpemVEb2NIZWFsdGhJc3N1ZXNcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzdW1tYXJpemVEb2NIZWFsdGhJc3N1ZXNcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiNjM5MTZjYTQ5ZmZhZGE5YzFiNDZmZGZlODMyMzlmNjlkN2ZkMzhjZWRkY2I2NzNjZDU5ZWFiMmY0NWQ4MTJjMyIsInNlbGVjdGVkIjoiNjM5MTZjYTQ5ZmZhZGE5YzFiNDZmZGZlODMyMzlmNjlkN2ZkMzhjZWRkY2I2NzNjZDU5ZWFiMmY0NWQ4MTJjMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN1bW1hcml6ZURvY0hlYWx0aElzc3Vlc1wiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN1bW1hcml6ZURvY0hlYWx0aElzc3Vlc1wiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI4MjY0ZTA2MTIxMDYyYmFkNmNhYzc0ODJhY2I0NDNlZjM3OGU5M2Q3MDE3ZTBjZDcxNDNkZTU1MDA4NDVhMDRhIiwic2VsZWN0ZWQiOiI4MjY0ZTA2MTIxMDYyYmFkNmNhYzc0ODJhY2I0NDNlZjM3OGU5M2Q3MDE3ZTBjZDcxNDNkZTU1MDA4NDVhMDRhIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3VtbWFyaXplRG9jSGVhbHRoSXNzdWVzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3VtbWFyaXplRG9jSGVhbHRoSXNzdWVzXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6ImU3YTU5NTkzMzEzZTVjMDhlYjgxZDhiZjJmNTc2MzFlZjIzMDdlMzVlNGQ5ZjllZWI4ODI4ZGM4ZjkxNWNhN2EiLCJzZWxlY3RlZCI6ImU3YTU5NTkzMzEzZTVjMDhlYjgxZDhiZjJmNTc2MzFlZjIzMDdlMzVlNGQ5ZjllZWI4ODI4ZGM4ZjkxNWNhN2EiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzdW1tYXJpemVEb2NIZWFsdGhJc3N1ZXNcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzdW1tYXJpemVEb2NIZWFsdGhJc3N1ZXNcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjUwY2ZlMzVkZDQ5OWFjNjAzNjQxOGVmNGIzOTA3Y2NlZGVmYjBhNDJkNDQ5NjRkYmQ5YTY5YTY2YTc5NTE1YTYiLCJzZWxlY3RlZCI6IjUwY2ZlMzVkZDQ5OWFjNjAzNjQxOGVmNGIzOTA3Y2NlZGVmYjBhNDJkNDQ5NjRkYmQ5YTY5YTY2YTc5NTE1YTYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzdW1tYXJpemVEb2NIZWFsdGhJc3N1ZXNcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3VtbWFyaXplRG9jSGVhbHRoSXNzdWVzXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN1bW1hcml6ZURvY0hlYWx0aElzc3Vlc1wiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3VtbWFyaXplRG9jSGVhbHRoSXNzdWVzXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI1YjhmNmZjYjE0YjMwNDVlZDU0OTdhZTZmNDc3YjM2OGFhNDk0ZGNiMmY3YTIwYjBlNDJiNjc2ZTZhYjljMzkxIiwic2VsZWN0ZWQiOiI1YjhmNmZjYjE0YjMwNDVlZDU0OTdhZTZmNDc3YjM2OGFhNDk0ZGNiMmY3YTIwYjBlNDJiNjc2ZTZhYjljMzkxIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3VtbWFyaXplRG9jSGVhbHRoSXNzdWVzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsInNlbGVjdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsImNvbmZpcm1lZCI6dHJ1ZX19 -->
<!-- odm:template-baseline:eyJ2ZXJzaW9uIjoxLCJjb21wb25lbnRUeXBlIjoicmVhY3RDb21wb25lbnQiLCJzZWN0aW9ucyI6W3sicGF0aCI6W10sImhhc2giOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiYW1iaWd1b3VzIjpmYWxzZX0seyJwYXRoIjpbeyJsZXZlbCI6MiwidGl0bGUiOiJDb21wb25lbnQgY29udHJhY3QiLCJvY2N1cnJlbmNlIjoxfV0sImhhc2giOiJkMmEwMGMyMTQ2ZmMyNjlhMThhMTlhMGNhYTc1ZDQxNDRhYmRmNjgzZTExNjAxNDVhYzNkYzA5ZjBhNzM2ZjQyIiwiYW1iaWd1b3VzIjpmYWxzZX0seyJwYXRoIjpbeyJsZXZlbCI6MSwidGl0bGUiOiJUbyBEbyIsIm9jY3VycmVuY2UiOjF9XSwiaGFzaCI6Ijk1MDA0ZTdkNmQ0MDc0OTMwM2MzYjUxYmVkZmFkNDNkYjM3MzY1Yzg1NmJlZDAxNmUyMmI2ZDlhNWFmODRhMTciLCJhbWJpZ3VvdXMiOmZhbHNlfSx7InBhdGgiOlt7ImxldmVsIjoxLCJ0aXRsZSI6IlRvIERvIiwib2NjdXJyZW5jZSI6MX0seyJsZXZlbCI6MiwidGl0bGUiOiIxLiBBUEkgYW5kIHJlbmRlcmluZyIsIm9jY3VycmVuY2UiOjF9XSwiaGFzaCI6ImE5NWY4Yjg4ZmI0NjNmMmEwY2VhMWQwMjNiNWIyNDY2OTIzYzA1ZTMzNDAyZjU1NmU1NTQ1N2MzMWEyZGFiNTIiLCJhbWJpZ3VvdXMiOmZhbHNlLCJ0b2RvVGFza3MiOlsiLSBbIF0gUHJvcHMgYW5kIHN1cHBvcnRlZCBjaGlsZHJlbiBhcmUgdHlwZWQgd2l0aG91dCBsZWFraW5nIGludmFsaWQgYXR0cmlidXRlcyBpbnRvIHRoZSBET00uIiwiLSBbIF0gTmF0aXZlIEhUTUwgc2VtYW50aWNzIGFyZSB1c2VkIGJlZm9yZSBhZGRpbmcgY3VzdG9tIEFSSUEgcm9sZXMuIiwiLSBbIF0gQ29udHJvbGxlZCB2YWx1ZXMgYW5kIGluaXRpYWwvZGVmYXVsdCB2YWx1ZXMgYXJlIG5vdCBtaXhlZCB1bmludGVudGlvbmFsbHkuIiwiLSBbIF0gUmVuZGVyIHJlbWFpbnMgcHVyZTsgZWZmZWN0cyBjbGVhbiB1cCBsaXN0ZW5lcnMsIHRpbWVycywgYW5kIGFzeW5jIHdvcmsuIiwiLSBbIF0gQnJvd3Nlci1vbmx5IEFQSXMgYXJlIG5vdCBhY2Nlc3NlZCBkdXJpbmcgc2VydmVyIHJlbmRlci4iLCItIFsgXSBJRHMgYW5kIGluaXRpYWwgY29udGVudCByZW1haW4gY29uc2lzdGVudCBhY3Jvc3Mgc2VydmVyIHJlbmRlciBhbmQgaHlkcmF0aW9uLiIsIi0gWyBdIFJhdyBIVE1MIGlzIGF2b2lkZWQgb3Igc2FuaXRpemVkIHRocm91Z2ggYSB0cnVzdGVkLCBkb2N1bWVudGVkIGJvdW5kYXJ5LiJdfSx7InBhdGgiOlt7ImxldmVsIjoxLCJ0aXRsZSI6IlRvIERvIiwib2NjdXJyZW5jZSI6MX0seyJsZXZlbCI6MiwidGl0bGUiOiIyLiBBY2Nlc3NpYmlsaXR5IGFuZCBwcmVzZW50YXRpb24iLCJvY2N1cnJlbmNlIjoxfV0sImhhc2giOiIwY2ZiYThiNTBjZjZlNTI5YjM3NzY1OGNkNzY5ZTI4ODdkNjJkOGExMjdhNjA2NTkwNjQ4NzYwNWZjNTRhOWFkIiwiYW1iaWd1b3VzIjpmYWxzZSwidG9kb1Rhc2tzIjpbIi0gWyBdIEludGVyYWN0aXZlIGVsZW1lbnRzIGhhdmUgbmFtZXMsIGtleWJvYXJkIHN1cHBvcnQsIHZpc2libGUgZm9jdXMsIGFuZCBhcHByb3ByaWF0ZSBzdGF0ZS4iLCItIFsgXSBMaW5rcyBuYXZpZ2F0ZSBhbmQgYnV0dG9ucyBwZXJmb3JtIGFjdGlvbnM7IGZvcm0gYnV0dG9uIHR5cGVzIGFyZSBpbnRlbnRpb25hbC4iLCItIFsgXSBMb2FkaW5nLCBlbXB0eSwgZXJyb3IsIGFuZCBkaXNhYmxlZCBzdGF0ZXMgYXJlIGNoZWNrZWQgb25seSBpZiBpbXBsZW1lbnRlZC4iLCItIFsgXSBab29tLCBuYXJyb3cgdmlld3BvcnRzLCBsb25nIGNvbnRlbnQsIHRoZW1lcywgYW5kIHJlZHVjZWQgbW90aW9uIHJlbWFpbiB1c2FibGUuIiwiLSBbIF0gRXZlbnQvcmVmIGZvcndhcmRpbmcgcHJlc2VydmVzIGNvbnN1bWVyIGJlaGF2aW9yIGFuZCBkb2N1bWVudGVkIGNvbXBvc2l0aW9uLiIsIi0gWyBdIE1lbW9pemF0aW9uIGFuZCBleHBlbnNpdmUgcmVuZGVyaW5nIG9wdGltaXphdGlvbnMgYXJlIGJhc2VkIG9uIGV2aWRlbmNlLiJdfSx7InBhdGgiOlt7ImxldmVsIjoxLCJ0aXRsZSI6IlRvIERvIiwib2NjdXJyZW5jZSI6MX0seyJsZXZlbCI6MiwidGl0bGUiOiIzLiBWZXJpZmljYXRpb24iLCJvY2N1cnJlbmNlIjoxfV0sImhhc2giOiIyOWEzZmI4OGE2OTQxZGUyZGYwNGE5NWIyOThmYTE2MmM1YTZmNjVlOTljYWJkZjgzYWVhZTllZWE2ODM0NTgxIiwiYW1iaWd1b3VzIjpmYWxzZSwidG9kb1Rhc2tzIjpbIi0gWyBdIFJlYWN0IFRlc3RpbmcgTGlicmFyeSB0ZXN0cyBleGVyY2lzZSByZW5kZXJlZCByb2xlcywgY29udGVudCwgYW5kIHVzZXItdmlzaWJsZSBvdXRjb21lcy4iLCItIFsgXSBCcm93c2VyIGNoZWNrcyBjb3ZlciBsYXlvdXQsIGZvY3VzLCBrZXlib2FyZCBpbnB1dCwgYW5kIGh5ZHJhdGlvbiB3aGVyZSByZWxldmFudC4iLCItIFsgXSBFeGFtcGxlcyBzaG93IHN1cHBvcnRlZCB2YXJpYW50cyBhbmQgc3RhdGUgb3duZXJzaGlwLiJdfSx7InBhdGgiOlt7ImxldmVsIjoxLCJ0aXRsZSI6IlRvIERvIiwib2NjdXJyZW5jZSI6MX0seyJsZXZlbCI6MiwidGl0bGUiOiJSZW5kZXJpbmcgYW5kIGludGVyYWN0aW9uIiwib2NjdXJyZW5jZSI6MX1dLCJoYXNoIjoiOWUzNDAyOGZiYWI5NmZiMzcyZjRiYzMwZDExNDE5NWQxOWEyZDMzM2FmNTcwZTM2ZTA3MmY2ZmRhZTg2ODJlOCIsImFtYmlndW91cyI6ZmFsc2UsInRvZG9UYXNrcyI6WyItIFsgXSBSZW5kZXJpbmcgcmVtYWlucyBwdXJlIGFuZCBlZmZlY3RzIGNsZWFuIHVwIHRoZWlyIHdvcmsgd2hlcmUgYXBwbGljYWJsZS4iLCItIFsgXSBIb29rcyBmb2xsb3cgdGhlIFJ1bGVzIG9mIEhvb2tzIHdoZXJlIHVzZWQuIiwiLSBbIF0gQnJvd3Nlci1vbmx5IEFQSXMgYXJlIGFjY2Vzc2VkIG9ubHkgaW4gYSBjb21wYXRpYmxlIHJ1bnRpbWUuIiwiLSBbIF0gSW50ZXJhY3RpdmUgY29udGVudCBoYXMgYXBwcm9wcmlhdGUgc2VtYW50aWNzLCBhY2Nlc3NpYmxlIG5hbWVzLCBhbmQga2V5Ym9hcmQgYmVoYXZpb3IuIiwiLSBbIF0gVGVzdHMgY292ZXIgdXNlci12aXNpYmxlIGJlaGF2aW9yIGFuZCBsaWZlY3ljbGUgY2hhbmdlcyB3aGVyZSByZWxldmFudC4iXX0seyJwYXRoIjpbeyJsZXZlbCI6MSwidGl0bGUiOiJUbyBEbyIsIm9jY3VycmVuY2UiOjF9LHsibGV2ZWwiOjIsInRpdGxlIjoiUmV2aWV3IGFuZCBjb21wbGV0aW9uIiwib2NjdXJyZW5jZSI6MX1dLCJoYXNoIjoiZjNkODA4MWUxZDQ4OWI2ZGU1ZTM4N2Y3NzljZDUwMTFhMzE0OWNjNTFjYTIzYzBmYmZhYWZmNjBhMjkyMzIwZCIsImFtYmlndW91cyI6ZmFsc2UsInRvZG9UYXNrcyI6WyItIFsgXSBTb2x2ZXMgYSBjbGVhcmx5IGRlZmluZWQgdXNlciBvciBwcm9kdWN0IG5lZWQuIiwiLSBbIF0gSGFzIGEgZm9jdXNlZCByZXNwb25zaWJpbGl0eTsgdW5yZWxhdGVkIGJlaGF2aW9yIGxpdmVzIGVsc2V3aGVyZS4iLCItIFsgXSBBUEkgaXMgdW5kZXJzdGFuZGFibGUgYW5kIGFwcHJvcHJpYXRlbHkgc21hbGwuIiwiLSBbIF0gTmFtZXMgZGVzY3JpYmUgaW50ZW50LCBhbmQgcmVxdWlyZWQsIG9wdGlvbmFsLCBhbmQgbXV0dWFsbHkgZXhjbHVzaXZlIGlucHV0cyBhcmUgY2xlYXIuIiwiLSBbIF0gVGhlIHB1YmxpYyBBUEkgYXZvaWRzIGV4cG9zaW5nIGludGVybmFsIGltcGxlbWVudGF0aW9uIGRldGFpbHMuIiwiLSBbIF0gRGVmYXVsdHMgYXJlIGludGVudGlvbmFsIGFuZCBkb2N1bWVudGVkLiIsIi0gWyBdIFB1YmxpYyB0eXBlcyBhcmUgZXhwb3J0ZWQgd2hlcmUgY29uc3VtZXJzIG5lZWQgdGhlbS4iLCItIFsgXSBUeXBlcyByZWplY3QgaW52YWxpZCBjb21iaW5hdGlvbnMgd2hlcmUgcHJhY3RpY2FsLiIsIi0gWyBdIE5vIHVubmVjZXNzYXJ5IGBhbnlgOyBleHRlcm5hbCBkYXRhIGlzIHZhbGlkYXRlZCBhdCB0aGUgYm91bmRhcnkuIiwiLSBbIF0gQXZvaWRzIHVubmVjZXNzYXJ5IGRlcGVuZGVuY2llcyBhbmQgYWJzdHJhY3Rpb25zLiIsIi0gWyBdIE5vIGF2b2lkYWJsZSBkdXBsaWNhdGlvbiBvciBvdmVyZW5naW5lZXJpbmcuIiwiLSBbIF0gRG9lcyBub3Qgc2lsZW50bHkgc3dhbGxvdyBlcnJvcnMgdGhhdCBuZWVkIHRvIGJlIGhhbmRsZWQuIiwiLSBbIF0gSW52YWxpZCwgbWlzc2luZywgZGVsYXllZCwgb3IgdW5hdmFpbGFibGUgaW5wdXRzIGFuZCByZWNvdmVyYWJsZSBmYWlsdXJlcyBoYXZlIGRlZmluZWQgb3V0Y29tZXMsIGluY2x1ZGluZyB1bmF2YWlsYWJsZSBwZXJtaXNzaW9ucyBvciBuZXR3b3JrIGFjY2VzcyB3aGVyZSByZWxldmFudC4iLCItIFsgXSBSZXBlYXRlZCBhY3Rpb25zIGFuZCBjb25jdXJyZW50IHdvcmsgYXJlIGhhbmRsZWQgc2FmZWx5IHdoZXJlIGFwcGxpY2FibGUuIiwiLSBbIF0gTG9ncyB1c2VmdWwgZGlhZ25vc3RpYyBpbmZvcm1hdGlvbiB3aXRob3V0IGxlYWtpbmcgc2Vuc2l0aXZlIGRhdGEuIiwiLSBbIF0gQ2xlYW5zIHVwIHN1YnNjcmlwdGlvbnMsIHRpbWVycywgbGlzdGVuZXJzLCBhbmQgYXN5bmMgd29yay4iLCItIFsgXSBTdGFsZSBhc3luY2hyb25vdXMgcmVzdWx0cyBjYW5ub3QgdXBkYXRlIGludmFsaWQgb3IgdW5tb3VudGVkIHN0YXRlLiIsIi0gWyBdIEFueSBvcHRpbWl6YXRpb24gaXMgYmFzZWQgb24gZXZpZGVuY2UsIG5vdCBhc3N1bXB0aW9uLiIsIi0gWyBdIFBlcmZvcm1hbmNlIGlzIGFjY2VwdGFibGUgZm9yIHRoZSBpbnRlbmRlZCB1c2UuIiwiLSBbIF0gVGVzdHMgY292ZXIgaW1wb3J0YW50IGJlaGF2aW9yLCBpbmNsdWRpbmcgcmVwZWF0ZWQgYWN0aW9ucyB3aGVyZSByZWxldmFudCwgbm90IGp1c3QgaW1wbGVtZW50YXRpb24uIiwiLSBbIF0gTW9ja3MgZXh0ZXJuYWwgZGVwZW5kZW5jaWVzIGF0IGEgY2xlYXIgYm91bmRhcnkuIiwiLSBbIF0gVXNlcyB1c2VyLWZhY2luZyBxdWVyaWVzIHdoZXJlIHBvc3NpYmxlLiIsIi0gWyBdIEF2b2lkcyB0ZXN0aW5nIGludGVybmFsIHN0YXRlIG9yIGltcGxlbWVudGF0aW9uIGRldGFpbHMuIiwiLSBbIF0gTmFtaW5nIGFuZCBmaWxlIG9yZ2FuaXphdGlvbiBmb2xsb3cgcHJvamVjdCBjb252ZW50aW9ucy4iLCItIFsgXSBObyBkZWFkIGNvZGUsIGRlYnVnIGxvZ2dpbmcsIG9yIHVucmVsYXRlZCBjaGFuZ2VzLiIsIi0gWyBdIEltcGxlbWVudGF0aW9uIGlzIGNvbXBsZXRlIGFuZCByZXZpZXdlZC4iLCItIFsgXSBUeXBlIGNoZWNraW5nLCBsaW50aW5nLCBhbmQgcmVsZXZhbnQgdGVzdHMgcGFzcy4iLCItIFsgXSBEb2N1bWVudGF0aW9uIGlzIGN1cnJlbnQuIiwiLSBbIF0gUmVxdWlyZW1lbnRzLCByZWxldmFudCBzdGF0ZXMsIGNhbGxiYWNrcywgYW5kIGVkZ2UgY2FzZXMgYXJlIGRvY3VtZW50ZWQgd2l0aCBleGFtcGxlcyB3aGVyZSB1c2VmdWwuIiwiLSBbIF0gRG9jdW1lbnRzIHJlcXVpcmVkIHNldHVwLCBkZXBlbmRlbmNpZXMsIGFuZCBwbGF0Zm9ybSBsaW1pdGF0aW9ucy4iLCItIFsgXSBJbmNsdWRlcyBtaWdyYXRpb24gbm90ZXMgaWYgdGhlIEFQSSBjaGFuZ2VzLiIsIi0gWyBdIENoYW5nZXMgYXJlIGNvbXBhdGlibGUgd2l0aCB0aGUgcHJvamVjdOKAmXMgcmVsZWFzZSBwcm9jZXNzLiJdfV19 -->

<!-- DOC-BODY -->
## Component contract

---

- **Purpose and markup:** [Semantic HTML, children, and composition rules]
- **Props and events:** [Controlled state, defaults, refs, and event forwarding]
- **Runtime:** [Client-only behavior, server rendering, or both]
- **Interaction:** [Keyboard, pointer, focus, and disabled behavior if interactive]

# To Do

---

## 1. API and rendering

---

- [ ] Props and supported children are typed without leaking invalid attributes into the DOM.
- [ ] Native HTML semantics are used before adding custom ARIA roles.
- [ ] Controlled values and initial/default values are not mixed unintentionally.
- [ ] Render remains pure; effects clean up listeners, timers, and async work.
- [ ] Browser-only APIs are not accessed during server render.
- [ ] IDs and initial content remain consistent across server render and hydration.
- [ ] Raw HTML is avoided or sanitized through a trusted, documented boundary.

## 2. Accessibility and presentation

---

- [ ] Interactive elements have names, keyboard support, visible focus, and appropriate state.
- [ ] Links navigate and buttons perform actions; form button types are intentional.
- [ ] Loading, empty, error, and disabled states are checked only if implemented.
- [ ] Zoom, narrow viewports, long content, themes, and reduced motion remain usable.
- [ ] Event/ref forwarding preserves consumer behavior and documented composition.
- [ ] Memoization and expensive rendering optimizations are based on evidence.

## 3. Verification

---

- [ ] React Testing Library tests exercise rendered roles, content, and user-visible outcomes.
- [ ] Browser checks cover layout, focus, keyboard input, and hydration where relevant.
- [ ] Examples show supported variants and state ownership.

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
