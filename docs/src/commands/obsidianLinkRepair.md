---
fileName: "[obsidianLinkRepair.ts](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/commands/obsidianLinkRepair.ts)"
componentType: generic
Status: alpha
Platforms: Both
lastReviewed: 2026-12-08
reviewedBy: ""
Author:
  - deadman
whereUsed: []
---
# repairExistingObsidianLinks
---
<!-- id:functionDescription -->
Repairs existing Obsidian links in the project's markdown files.
This will attempt to resolve broken links by checking against known notes and their aliases.
<!-- /id:functionDescription -->
<!-- odm:description-hash:0e2994bbcd5d949cb0e28986f95d7a52fcfb9269900bdaa2e12c24f18d8fa2bf -->

<!-- id:returns -->
### Returns: Promise&lt;LinkRepairResult | undefined&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
A promise that resolves with the result of the link repair operation, including the number of files processed, links repaired, and unresolved links.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:51553bdafeba964fef840a2d347423d97b1601493511b0122707e12b2d8f5932 -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
const result = await repairExistingObsidianLinks();
// result: LinkRepairResult | undefined
```
<!-- /id:example -->
<!-- odm:example-hash:beae19dfca95d322e09bf4b81da8ac78c7ae54e344ebbcd0b080315fa490e9b9 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `markdownFiles`, `fs.readFile`, `path.dirname`, `roots.get`, `findVaultRoot`, `roots.set`, `notes.push`, `obsidianTargets`, `obsidianAliases`, `note.path
      .replace(/\.md$/i, "")
      .split(path.sep)
      .filter`, `note.path
      .replace(/\.md$/i, "")
      .split`, `note.path
      .replace`, `addDestination`, `parts.slice(index).join`, `parts.slice`, `notes.map`, `vscode.workspace.textDocuments.find`, `open.getText`, `headingRanges`, `obsidianLinks`, `link.destination
          .replace(/\.md$/i, "")
          .replace(/^\/+/, "")
          .toLowerCase`, `link.destination
          .replace(/\.md$/i, "")
          .replace`, `link.destination
          .replace`, `byDestination.get`, `link.destination.startsWith`, `path.resolve`, `link.destination.replace`, `byPath.get`, `candidates
          .map((note) => ({
            note,
            kind: linkTargetsDocument(
              link,
              source.path,
              note.path,
              note.vaultRoot,
              note.aliases,
            ),
          }))
          .filter`, `candidates
          .map`, `matches.filter`, `matches.some`, `unresolved.add`, `matchingTargets`, `targetDocument.getText`, `headings.some`, `JSON.stringify`, `broken.get`, `group.push`, `broken.set`, `broken.values`, `target.targets
      .filter(
        (candidate) =>
          matchingTargets(targetAnchor(candidate), target.targets).length === 1,
      )
      .map((candidate) => ({
        candidate,
        score: similarity(link.anchor, candidate),
      }))
      .sort`, `target.targets
      .filter(
        (candidate) =>
          matchingTargets(targetAnchor(candidate), target.targets).length === 1,
      )
      .map`, `target.targets
      .filter`, `vscode.window.showQuickPick`, `candidates.map`, `targets.add`, `changes.get`, `replacements.push`, `changes.set`, `changes.keys`, `[...protectedNotes].map`, `[...changes].map`, `verify`, `markInternalWrite`, `updateFile`, `path.relative`, `written.set`, `pending.slice(written.size).map`, `pending.slice`, `[...written.keys()].map((note) => note.path).join`, `[...written.keys()].map`, `written.keys`, `remaining.join`, `getErrorMessage`, `vscode.window.showWarningMessage`, `[...unresolved].join`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:03ff9d2f6ed62213b3bdb3a5471bf8a0b6789bd3de6a1cc768df1eae93b94656 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `../config`, `../fileSync/markdown/obsidianLinkUpdates`, `node:fs/promises`, `node:path`, `../fileSync/markdown/obsidianLinks`, `vscode`, `../fileSync/markdown/documentGuard`, `../fileSync/scheduling`, `../fileSync/fileSystem`, `../errorMessage`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:97781de128f28d257abe4fbc232c6957b9db2625e5de56a27edb60dd59efd2d6 -->


---
<br>
<br>

## Bugs
---
<!-- id:bugs -->

<!-- /id:bugs -->
<!-- odm:excluded-functions:W1sibWlncmF0ZUV4aXN0aW5nT2JzaWRpYW5MaW5rcyIsIiMgbWlncmF0ZUV4aXN0aW5nT2JzaWRpYW5MaW5rc1xuLS0tXG48IS0tIGlkOmZ1bmN0aW9uRGVzY3JpcHRpb24gLS0-XG5NaWdyYXRlcyBleGlzdGluZyBPYnNpZGlhbiBsaW5rcyBmb3IgdGhlIGdpdmVuIHdvcmtzcGFjZS5cblRoaXMgd2lsbCBhdHRlbXB0IHRvIHJlcGFpciBhbnkgYnJva2VuIGxpbmtzIGluIHRoZSBtYXJrZG93biBmaWxlcyB3aXRoaW4gdGhlIGRvY3VtZW50YXRpb24gcm9vdC5cbjwhLS0gL2lkOmZ1bmN0aW9uRGVzY3JpcHRpb24gLS0-XG4jIyBBcmd1bWVudHNcbi0tLVxuPCEtLSBpZDpleHRlbmRzIC0tPlxuXG48IS0tIC9pZDpleHRlbmRzIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlIC0tPlxuPHRhYmxlPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWRlciAtLT5cbjx0cj5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFkZXIubmFtZSAtLT5cbjx0aCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-TmFtZTwvdGg-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmhlYWRlci5uYW1lIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWRlci50eXBlIC0tPlxuPHRoIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPlR5cGU8L3RoPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIudHlwZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFkZXIucmVxdWlyZWQgLS0-XG48dGggc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-UmVxdWlyZWQ8L3RoPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIucmVxdWlyZWQgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuaGVhZGVyLmRlZmF1bHQgLS0-XG48dGggc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-RGVmYXVsdDwvdGg-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmhlYWRlci5kZWZhdWx0IC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWRlci5kZXNjcmlwdGlvbiAtLT5cbjx0aCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-RGVzY3JpcHRpb248L3RoPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIuZGVzY3JpcHRpb24gLS0-XG48L3RyPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuc3RvcmFnZSAtLT5cbjx0cj5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5zdG9yYWdlLm5hbWUgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPjxjb2RlPnN0b3JhZ2U8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUuc3RvcmFnZS5uYW1lIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLnN0b3JhZ2UudHlwZSAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj48Y29kZT52c2NvZGUuTWVtZW50bzwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5zdG9yYWdlLnR5cGUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuc3RvcmFnZS5yZXEgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-dHJ1ZTwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5zdG9yYWdlLnJlcSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5zdG9yYWdlLmRlZmF1bHQgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-LTwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5zdG9yYWdlLmRlZmF1bHQgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuc3RvcmFnZS5kZXNjaXB0aW9uIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTtcIj5UaGUgVlMgQ29kZSBtZW1lbnRvIHN0b3JhZ2UgdG8gdHJhY2sgbWlncmF0aW9uIHByb2dyZXNzLjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLnN0b3JhZ2UuZGVzY2lwdGlvbiAtLT5cbjwvdHI-XG48IS0tIC9pZDpwcm9wc1RhYmxlLnN0b3JhZ2UgLS0-XG48IS0tIGlkOnByb3BzVGFibGUud29ya3NwYWNlIC0tPlxuPHRyPlxuPCEtLSBpZDpwcm9wc1RhYmxlLndvcmtzcGFjZS5uYW1lIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTtcIj48Y29kZT53b3Jrc3BhY2U8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUud29ya3NwYWNlLm5hbWUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUud29ya3NwYWNlLnR5cGUgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-c3RyaW5nPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLndvcmtzcGFjZS50eXBlIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLndvcmtzcGFjZS5yZXEgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-dHJ1ZTwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS53b3Jrc3BhY2UucmVxIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLndvcmtzcGFjZS5kZWZhdWx0IC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPi08L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUud29ya3NwYWNlLmRlZmF1bHQgLS0-XG48IS0tIGlkOnByb3BzVGFibGUud29ya3NwYWNlLmRlc2NpcHRpb24gLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPlRoZSByb290IHBhdGggb2YgdGhlIHdvcmtzcGFjZSB0byBhbmFseXplLjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLndvcmtzcGFjZS5kZXNjaXB0aW9uIC0tPlxuPC90cj5cbjwhLS0gL2lkOnByb3BzVGFibGUud29ya3NwYWNlIC0tPlxuPC90YWJsZT5cbjwhLS0gL2lkOnByb3BzVGFibGUgLS0-XG5cbjwhLS0gaWQ6cmV0dXJucyAtLT5cbiMjIyBSZXR1cm5zOiBQcm9taXNlJmx0O3ZvaWQmZ3Q7XG48IS0tIC9pZDpyZXR1cm5zIC0tPlxuPCEtLSBpZDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzIC0tPlxuQSBwcm9taXNlIHRoYXQgcmVzb2x2ZXMgd2hlbiB0aGUgbWlncmF0aW9uIGlzIGNvbXBsZXRlLlxuPCEtLSAvaWQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlscyAtLT5cbjwhLS0gb2RtOmZ1bmN0aW9uLWRldGFpbC1oYXNoOmZ1bmN0aW9uLXJldHVybkRldGFpbHM6NTU2NWJhNjg0MDExOTJkMDg5ODQzY2QwNzFkY2JiMzBkNTEzNDNkNjk0ODVjZWQzMjNlZjc4Y2ZhNTc2Njg1NCAtLT5cblxuPCEtLSBpZDpleGFtcGxlIC0tPlxuIyMjIFVzYWdlIGV4YW1wbGVcblxuYGBgdHNcbi8vIFJ1biBpbnNpZGUgYW4gYXN5bmMgZnVuY3Rpb24uXG4vLyBSZXBsYWNlIGFyZ3VtZW50IHBsYWNlaG9sZGVycyB3aXRoIHZhbHVlcyBmcm9tIHlvdXIgYXBwbGljYXRpb24uXG4vLyBzdG9yYWdlOiB2c2NvZGUuTWVtZW50byAocmVxdWlyZWQpIC0gVGhlIFZTIENvZGUgbWVtZW50byBzdG9yYWdlIHRvIHRyYWNrIG1pZ3JhdGlvbiBwcm9ncmVzcy5cbi8vIHdvcmtzcGFjZTogc3RyaW5nIChyZXF1aXJlZCkgLSBUaGUgcm9vdCBwYXRoIG9mIHRoZSB3b3Jrc3BhY2UgdG8gYW5hbHl6ZS5cbmF3YWl0IG1pZ3JhdGVFeGlzdGluZ09ic2lkaWFuTGlua3Moc3RvcmFnZSwgd29ya3NwYWNlKTtcbmBgYFxuPCEtLSAvaWQ6ZXhhbXBsZSAtLT5cbjwhLS0gb2RtOmV4YW1wbGUtaGFzaDowNTUyMmM3MTc5YmNkMmVkMzhiNGJlYWY0YjUzYzM5Y2RiNTljMGE5YjAxZjdkNTc0ZDE2ZjdhMzc1NGQ1M2QyIC0tPlxuXG4jIyMgU2lkZSBlZmZlY3RzXG5cbjwhLS0gaWQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHMgLS0-XG5OZWVkcyByZXZpZXcuIE9ic2VydmVkIGNhbGxzOiBgSlNPTi5zdHJpbmdpZnlgLCBgc3RvcmFnZS5nZXRgLCBgcmVwYWlyRXhpc3RpbmdPYnNpZGlhbkxpbmtzYCwgYHN0b3JhZ2UudXBkYXRlYC5cbjwhLS0gL2lkOmZ1bmN0aW9uLXNpZGVFZmZlY3RzIC0tPlxuPCEtLSBvZG06ZnVuY3Rpb24tZGV0YWlsLWhhc2g6ZnVuY3Rpb24tc2lkZUVmZmVjdHM6YjM2MTAyNTNjMWU1N2JlNTFkN2Y0MTQ5ZGUxYTZkOGZhMDQ2YzUzNTFiZjM0MDViMmU3MmI4MzgxOTVmMGQwYSAtLT5cblxuIyMjIEZhaWx1cmUgYmVoYXZpb3JcblxuPCEtLSBpZDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3IgLS0-XG5OZWVkcyByZXZpZXcuIE9ic2VydmVkIHRocm93IG1lc3NhZ2VzOiBgVGhlIGRvY3VtZW50YXRpb24gd29ya3NwYWNlIGNoYW5nZWQgZHVyaW5nIGxpbmsgcmVwYWlyLmAuXG48IS0tIC9pZDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3IgLS0-XG48IS0tIG9kbTpmdW5jdGlvbi1kZXRhaWwtaGFzaDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3I6OTUyZWEwZGM0ZDc2Yzc4MjIyN2I0N2M5MjljYjA0ZmQxMWE4ZDk0NTg3ZGJjNDY3MmRmNmEwMDNiOTI0ZTFmOSAtLT5cblxuIyMjIEVudmlyb25tZW50XG5cbjwhLS0gaWQ6ZnVuY3Rpb24tZW52aXJvbm1lbnQgLS0-XG5OZWVkcyByZXZpZXcuIE9ic2VydmVkIGltcG9ydHM6IGAuLi9jb25maWdgLCBgLi4vZmlsZVN5bmMvbWFya2Rvd24vZG9jdW1lbnRHdWFyZGAuXG48IS0tIC9pZDpmdW5jdGlvbi1lbnZpcm9ubWVudCAtLT5cbjwhLS0gb2RtOmZ1bmN0aW9uLWRldGFpbC1oYXNoOmZ1bmN0aW9uLWVudmlyb25tZW50OmQwN2IzMTQzYTk0YWVmNDliZjg5ZmM4N2JmNmZjOTI0OTJmYjAwNjAyMTk5ZTViYTZjYWNmNjExM2JmZWFkZjUgLS0-XG5cblxuLS0tXG48YnI-XG48YnI-XG5cbiJdXQ -->
<!-- component-type:generic -->

<!-- odm:generated-baseline:eyJbXCJyZXBhaXJFeGlzdGluZ09ic2lkaWFuTGlua3NcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiJjNjQzYzFmODhkNDhjZTc3NzQyODQ2ZTE4NzU5MzI4ZWU5YzZmNmJlNzdhZWMzNjlkZDJlYTViNTFmODBhNDQ4Iiwic2VsZWN0ZWQiOiJjNjQzYzFmODhkNDhjZTc3NzQyODQ2ZTE4NzU5MzI4ZWU5YzZmNmJlNzdhZWMzNjlkZDJlYTViNTFmODBhNDQ4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVwYWlyRXhpc3RpbmdPYnNpZGlhbkxpbmtzXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjBlMjk5NGJiY2Q1ZDk0OWNiMGUyODk4NmY5NWQ3YTUyZmNmYjkyNjk5MDBiZGFhMmUxMmMyNGYxOGQ4ZmEyYmYiLCJzZWxlY3RlZCI6IjBlMjk5NGJiY2Q1ZDk0OWNiMGUyODk4NmY5NWQ3YTUyZmNmYjkyNjk5MDBiZGFhMmUxMmMyNGYxOGQ4ZmEyYmYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXBhaXJFeGlzdGluZ09ic2lkaWFuTGlua3NcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXBhaXJFeGlzdGluZ09ic2lkaWFuTGlua3NcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiNzk3MzVkYzUzNGRiYjk3ZTk3NjE2MzU3NjExMDcxMzQxYWZkODBlNDFmM2I2ZGM1MTY2NzQ4ZjRjZDM5ZTc3YyIsInNlbGVjdGVkIjoiNzk3MzVkYzUzNGRiYjk3ZTk3NjE2MzU3NjExMDcxMzQxYWZkODBlNDFmM2I2ZGM1MTY2NzQ4ZjRjZDM5ZTc3YyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlcGFpckV4aXN0aW5nT2JzaWRpYW5MaW5rc1wiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlcGFpckV4aXN0aW5nT2JzaWRpYW5MaW5rc1wiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI1MTU1M2JkYWZlYmE5NjRmZWY4NDBhMmQzNDc0MjNkOTdiMTYwMTQ5MzUxMWIwMTIyNzA3ZTEyYjJkOGY1OTMyIiwic2VsZWN0ZWQiOiI1MTU1M2JkYWZlYmE5NjRmZWY4NDBhMmQzNDc0MjNkOTdiMTYwMTQ5MzUxMWIwMTIyNzA3ZTEyYjJkOGY1OTMyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVwYWlyRXhpc3RpbmdPYnNpZGlhbkxpbmtzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVwYWlyRXhpc3RpbmdPYnNpZGlhbkxpbmtzXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6ImJlYWUxOWRmY2E5NWQzMjJlMDliZjRiODFkYThhYzc4YzdhZTU0ZTM0NGViYmNkMGIwODAzMTVmYTQ5MGU5YjkiLCJzZWxlY3RlZCI6ImJlYWUxOWRmY2E5NWQzMjJlMDliZjRiODFkYThhYzc4YzdhZTU0ZTM0NGViYmNkMGIwODAzMTVmYTQ5MGU5YjkiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXBhaXJFeGlzdGluZ09ic2lkaWFuTGlua3NcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXBhaXJFeGlzdGluZ09ic2lkaWFuTGlua3NcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAzZmY5ZDJmNmVkNjIyMTNiM2JkYjNhNTQ3MWJmOGEwYjY3ODliZDNkZTZhMWNjNzY4ZGYxZWFlOTNiOTQ2NTYiLCJzZWxlY3RlZCI6IjAzZmY5ZDJmNmVkNjIyMTNiM2JkYjNhNTQ3MWJmOGEwYjY3ODliZDNkZTZhMWNjNzY4ZGYxZWFlOTNiOTQ2NTYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXBhaXJFeGlzdGluZ09ic2lkaWFuTGlua3NcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVwYWlyRXhpc3RpbmdPYnNpZGlhbkxpbmtzXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlcGFpckV4aXN0aW5nT2JzaWRpYW5MaW5rc1wiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVwYWlyRXhpc3RpbmdPYnNpZGlhbkxpbmtzXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI5Nzc4MWRlMTI4ZjI4ZDI1N2FiZTRmYmMyMzJjNjk1N2I5ZGIyNjI1ZTVkZTU2YTI3ZWRiNjBkZDU5ZWZkMmQ2Iiwic2VsZWN0ZWQiOiI5Nzc4MWRlMTI4ZjI4ZDI1N2FiZTRmYmMyMzJjNjk1N2I5ZGIyNjI1ZTVkZTU2YTI3ZWRiNjBkZDU5ZWZkMmQ2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVwYWlyRXhpc3RpbmdPYnNpZGlhbkxpbmtzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiOTdmYTI4MmE0NTk0NjA4ZmIwYzQ4ZWMwNzk3MmYyNWU2NGUwOWM4MWJhZWZkOWJlMTAxMjU5Y2YwMDQxN2M2ZiIsInNlbGVjdGVkIjoiOTdmYTI4MmE0NTk0NjA4ZmIwYzQ4ZWMwNzk3MmYyNWU2NGUwOWM4MWJhZWZkOWJlMTAxMjU5Y2YwMDQxN2M2ZiIsImNvbmZpcm1lZCI6dHJ1ZX19 -->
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
