# Obsidian Documentation Manager

I built this extension to track progress on personal projects and automate documentation.

Obsidian Documentation Manager is a VS Code / VSCodium extension that generates Markdown documentation from TypeScript and JavaScript source files. It mirrors source directories into a documentation directory, creates and updates Markdown files as source files change, tracks to-do lists, and provides links between source files, documentation, and Obsidian.

**Status: Early beta.** Features and behavior may change, and bugs are possible. Back up your source files and documentation before using ODM on an existing project.

## Features

### CodeLens

CodeLens appears in paired source files with the documentation's checklist completion percentage, a link to open the Markdown document in Obsidian, and an action to edit its YAML properties. Completion is the number of checked boxes divided by the total number of boxes.

Open in Obsidian links use the document's absolute path, so Obsidian can select the containing registered vault, including when the documentation directory is nested inside it.

### ODM Dashboard

The window status bar shows the **Src** and **Docs** watcher statuses followed by the currently syncing file and number of files remaining. Click a watcher status to pause or resume it. Already queued work finishes while paused; changes are caught up when the watcher resumes in the same session. The documentation watcher also handles template changes; pausing the source watcher does not pause template updates or manual sync. If the active workspace changes while paused, return to the indicated workspace to resume its buffered changes.
The dashboard shows placeholders while properties and root completion load in the background; root task counts update when Markdown files are saved or changed on disk. Completion covers the active tracked file's documentation root, or the configured documentation root when no tracked file is active.
The Props tab shows document properties when either a watched source file or its paired Markdown file is active. Tasks and completion are in the To Do tab; document actions are in the Health tab. Markdown files must have exactly one matching watched, non-ignored source file; missing or ambiguous matches are reported. It reads saved Markdown, so save open edits before changing properties or tasks.
An alert badge on the Props tab indicates unsaved property changes.
The dashboard continues to follow the selected source or Markdown editor while the Output panel is focused.
When Markdown is reopened as a preview editor, the dashboard continues to use that file. For **Open Preview** and **Open Preview to the Side**, VS Code does not expose the previewed file to the dashboard, so it shows the last document as a read-only snapshot with a warning until a source or Markdown editor is selected.
While a health issue or collision remediation editor is selected, the dashboard shows its document read-only, including when the activity panel has focus. You can open additional health issues in separate editor tabs while an issue editor is selected.
The Project and Document cards in Health display their health details directly.
The **Health** tab shows project and current-document health. Its badge counts only the current document's issues, uses their highest severity color, and is hidden when there are none. Project health averages the document health scores of all watched source files, including missing documents as 0%. Select an affected file to open the linked source file, or the Markdown file if no unique source is available. Hover over or keyboard-focus a file for one second to see its issues in a non-interactive popup; long issue lists may be clipped. The affected-files list scrolls above 10rem. Large lists render only nearby rows; Tab and Shift+Tab navigate through them, but find-in-page searches only rendered rows. Broken links in other Markdown files are listed but do not change the average. The audit updates when watched files change. During queued source syncs, health scans and sync-triggered property refreshes wait until the queue drains.
Project health caches file hashes and audit results in workspace-storage files across sessions. Source results are updated in buckets, so a change does not rewrite the entire snapshot; existing snapshots migrate automatically. Unchanged source files reuse their results, and link results are reused when their inputs match; file contents are not stored in the cache. This disk cache has no size limit.
Use **Refresh project health** in the Project card to force a full source and vault recheck.
Use **Sync all documentation** in the Health tab to queue regeneration for all watched source files. No queued-files notification is shown when no files are queued. Its queued-files message clears when no files remain queued or syncing; errors remain visible.
The first and default tab, **To Do**, shows project completion tracking, the current document's progress bar, and its checkboxes grouped under collapsible Markdown headings. Checkbox changes update the paired Markdown file. To Do headings are omitted; their direct tasks appear as rows. Each heading's Clear button unchecks its tasks, including those under nested headings. Save any open edits in VS Code or Obsidian first; ODM cannot see unsaved Obsidian edits.

#### Obsidian Document Properties Tab

The web view places configured custom Document Properties below the default properties, using source-root defaults when a field is missing from the YAML header. Existing unconfigured properties are displayed using their stored value types; unsupported values are shown read-only and preserved. Use **Add property** in the current document properties card to add a text, number, checkbox, or list field to that document only. Use the × button beside a document-only property to remove it and its value; save pending property edits first. Changes automatically update the YAML header while preserving manually entered fields.
Status remains manually assigned. The built-in statuses are `alpha`, `beta`, `in-review`, `production`, and `deprecated`.
Click the last reviewed date field to open the themed calendar, or type a date in `YYYY-MM-DD` format while it is open; separators are added as each segment is completed. Use **Today** to enter the current date. Pasting into the date field is disabled.

#### ODM Settings

The Props tab shows the current document properties' save status. Use the cog beside the Dashboard title to open Settings; the back chevron returns to the previous tab. Settings groups extension settings into expandable sections and lets you choose the default component type from scanned Markdown templates. Use **Markdown Generation** to include non-exported functions and non-public class methods in generated documentation. Edit ordinary text list entries with the edit button; press Enter or leave the entry to save. Directory paths are displayed and changed using a folder browser.

Under **Dashboard**, **Dashboard Cache Refresh Seconds** (`source-doc-watcher.dashboardCacheRefreshSeconds`) controls how long source inventories, file metadata, Git remote discovery, and detected root frameworks are cached. The default is 30 seconds; enter `300` for five minutes. While the dashboard is visible, expired project-health and bug caches are rechecked when scans and file synchronization are idle; detected frameworks are rechecked while Settings is open. Watcher events can update caches sooner. **Refresh project health** forces a source and vault recheck; **Refresh bugs** forces a bug inventory and Git remote recheck. Periodic file rechecks use metadata; an explicit refresh can detect changes with unchanged metadata.

**Dashboard Markdown Cache MiB** (`source-doc-watcher.dashboardMarkdownCacheMiB`) limits retained Markdown text in memory, defaulting to 256 MiB; set it to `0` to disable text caching. Health audits process notes without retaining the entire vault's text, but evicted notes may be reread multiple times. Updates to known notes replace only affected vault-index chunks; audits may still examine the whole vault. Project audits read link inputs in bounded batches; current-document audits batch alias reads and reuse link-resolution indexes until the vault changes. The limit excludes temporary audit memory, indexes, TypeScript projects, and disk storage.

**Root frameworks** shows frameworks detected from each root's nearest package manifest alongside its name. The selector sets a fallback override independently of the detected list.

Under **Editor Settings**, enable **Open Markdown as preview** to set VS Code's Markdown Preview as the default for `*.md` in the current workspace. Turning it off removes that workspace association; inherited settings still apply. Other associations are preserved, and an existing workspace association for `*.md` must be removed before enabling it. The preview is read-only; reopen the file as source to edit it.
When `markdown.preview.frontMatter` is set to `table`, generated source links display as clickable filenames and long frontmatter values wrap within the preview.

Cell styles accept multiline CSS declarations with syntax highlighting. Invalid declarations show an error and are not saved. Text fields save after you leave them.
Edit property table header cells as groups under **Props table header**. New cells default their content to the ID with its first character capitalized. Cells can be added or removed; the generated table body still has five fixed columns. Header cells are always rendered as headers.

Scheduler settings have sliders and editable numeric values. On first activation with a workspace, ODM briefly writes and removes a benchmark file in the active workspace and uses its storage latency and system memory to choose conservative machine-local defaults. Use **Re-analyze** in the Scheduler Settings title bar or run **ODM: Re-analyze Scheduler Defaults** to repeat the analysis and apply the results without reloading. Existing overrides for analyzed settings are replaced in the active workspace; user-level settings and other workspaces' overrides are not changed. Maximum read attempts and maximum retries are not analyzed. Results may remain unchanged if hardware measurements yield the same defaults. Watcher events already waiting for a stable write retain their previous timing. Benchmark-derived values appear in the Dashboard; VS Code's settings editor continues to show the extension's standard defaults for settings without overrides. If initial benchmarking fails, ODM reports the error and uses standard defaults. Re-analysis failures include details in the notification and the ODM output channel.

For new documents, an unset component property default allows component type inference. When no supported type is confidently identified, ODM uses the `generic` template, or `general` if `generic` is unavailable. Configured defaults take precedence.

Built-in and custom document properties share the `source-doc-watcher.docProps` setting. Each field has a type, default and optional list of valid values, editable in the Dashboard, for example `"priority": { "type": "text", "default": "high", "validValues": ["high", "low"] }`. Valid changes save automatically after leaving text fields; new properties and renamed properties save after leaving their group. Failed saves retain changes and can be retried. Enter a custom name and press Enter or leave the input; use the edit icon beside its title to change it. Check **Constrain values** to edit valid values inline; press Enter or leave an entry to save it. Add a valid value to save a new constraint; turning it off removes the constraint. Choose constrained defaults from the available values. List and tag defaults and current document values use chips: type a value and press Enter or leave the input, with suggestions from configured valid values; use **Add empty value** for an empty string. Numeric list entries are inferred as numbers; tags remain text. A single valid value is applied as a one-item list for list and tag properties; use **Use only valid value** to replace an existing different default. Component type values cannot be edited in the Dashboard and must have matching scanned templates; existing constraints remain in effect. Supported types are text, Markdown link, number, checkbox, date (`YYYY-MM-DD`), date and time, and lists of strings or numbers; the `tags` property uses the tags type. The standalone property editor uses JSON arrays for lists. Valid values constrain each list item. Built-in names, including generated `Author` and `whereUsed`, are reserved (case-insensitively); built-in names and types cannot be changed.

Document Properties setting changes made while Settings is open queue a resync without running it until you leave Settings or close the dashboard or workspace. Other watcher and settings syncs continue normally.

Use each property's **Defaults scope** chips to edit its global default or overrides for a tracked source root. An unset or cleared root override uses the global default; the most specific tracked root is used for nested roots. Use **Use global default** to clear an override. In settings JSON, overrides are stored as `rootDefaults`, for example `"rootDefaults": { "src": "high" }`; `null` explicitly restores global inheritance.

Configure document properties through `source-doc-watcher.docProps`; legacy property settings and automatic settings migration are not supported. Generated source links, component types, platforms and review metadata may be derived from the source or current context; their generated values must satisfy any configured constraints.

### Automatic Parent / Child Linking

When you save a source file, ODM analyzes the import headers and adds a link to the component's Markdown file into the `whereUsed` field, and removes it if the import is removed. Test and spec files and files in `test`, `tests`, or `__tests__` directories are excluded.
Generated `Author` and `whereUsed` frontmatter properties can be enabled or disabled independently with the `source-doc-watcher.includeAuthor` and `source-doc-watcher.includeWhereUsed` settings.

### TypeScript Parsing

ODM extracts function names, arguments, comments, and return types from your source code, parses them into headings and tables, and inserts them into the generated Markdown file.

Each documented function has a top-level heading with its name and a `Props` section. Its description is populated from JSDoc directly above the declaration and refreshed from source on sync. Each function section ends with a divider and two line breaks.

Function sections include a return type and, for functions returning a value, return details, plus side effects, failure behavior, and environment requirements. ODM reads these from JSDoc `@returns`, `@sideEffects`, `@throws`/`@exception`, and `@environment` tags. Missing details are marked **Needs review**; observed calls and literal throw messages are hints, not verified behavior. Health audits flag unreviewed return details only when the return details block exists. Edit the marked details in Markdown or add the JSDoc tags; manual Markdown edits are preserved on sync by default. Side-effect collisions automatically retain manually modified content without prompting; untouched side effects still update from source. Shared `## Behavior contract` sections are omitted from templates and removed from existing documents on sync, including customized content and nested sections.

By default, ODM documents exported file-level functions and public methods of exported classes. Enable **Include Non Exported Functions** (`source-doc-watcher.includeNonExportedFunctions`) to also include non-exported file-level functions and all class methods, including non-public ones. Nested functions are not included. Method headings use names such as `Service.run`; instance examples use an `instance` placeholder. When functions are excluded, their sections are retained in hidden Markdown metadata so manual edits can be restored if they are included again.

Saving a watched TypeScript or JavaScript source file automatically adds missing JSDoc blocks and completes missing parameter, return, and environment tags for exported functions and public methods of exported classes. Environment tags are blank when no evidence is found; otherwise they list directly referenced imports and runtime APIs as **Needs review** hints, not verified requirements. Review and update the tag manually; existing tags are preserved and hints are not refreshed automatically. Manual document and full-sync actions also complete JSDoc before generating Markdown. Full sync requires source files with unsaved edits to be saved first; background startup and settings syncs do not independently rewrite source comments.

Existing descriptions and tags are preserved. Destructured parameters receive a parent name and property paths such as `param1.user.name`; existing documented parent names are reused. Aliases use their original property names, array bindings use indexes, and defaults and named rest parameters are supported. Object rest bindings and dynamic computed keys are covered by their parent parameter rather than invented property names. Generated descriptions are left blank for you to fill in. Missing JSDoc descriptions on existing lines are underlined as warnings while editing watched source files. Documentation health also reports missing parameter descriptions and missing return descriptions for functions that return a value. **ODM: Generate JSDoc for Undocumented Functions** also works on demand, completing existing blocks and including non-exported file-level functions and class methods.

JSDoc `@bug` tags on documented functions and methods appear in each function's **Bugs** section. Bugs from statically resolved calls, including transitive calls, appear with Obsidian links to their originating functions when those functions have linkable documentation. After initial analysis, callers refresh only when a dependency's bugs, GitHub issue status, resolved calls, or documented function headings change, avoiding redundant refreshes during forced syncs. Tags outside functions remain in the file-level **Bugs** section; functions excluded by the documentation settings do not have their own sections. Empty Bugs sections are omitted, while sections with manual notes are preserved. Empty tags display **Needs description.** For example, `@bug The cache expires too early https://github.com/owner/repo/issues/123` displays a link to the issue. Update or remove generated entries in source; add manual bug notes outside the generated bug markers. Editing a generated entry or its checkbox blocks sync until the generated text is restored or both markers are removed, making those entries manual.

Called-bug documents are read in bounded parallel batches during sync.

ODM reads the first GitHub issue URL in each `@bug` description. Confirmed open issues show **(GitHub: open)**; confirmed closed issues are omitted from generated file, function, and caller bug lists. Reopened issues return after refresh. Unlinked bugs remain local. Lookups run in the background after discovery during sync, not in the per-file sync path, and results are cached in workspace storage. Subsequent syncs refresh results older than five minutes and queue affected documents when status changes. Unknown issues remain visible until verified; network, authentication, and rate-limit errors are reported and retain previously confirmed status. Manual notes are never removed by GitHub status filtering.

Run **ODM: Refresh GitHub Bugs** to refresh all discovered issue links immediately, including links retained from a previous session. It requests VS Code GitHub sign-in with repository access for private issues. Background lookups reuse existing authorization without prompting, or read public issues anonymously. Creating or updating GitHub issues is not implemented.

The Dashboard's **Bugs** tab combines JSDoc bugs from watched source files with open, labeled GitHub repository issues. Its badge shows the number of active bugs when any are present. The tab shows descriptions, associated functions and methods, and buttons to open the source, available documentation, or GitHub issue. Multiple JSDoc tags linking to the same issue become one entry with their descriptions and locations. Explicitly linked issues appear regardless of the repository bug label; unlinked repository issues appear only in the dashboard. Confirmed closed bugs are omitted, including from stale cached results, while unverified links remain visible.

Repository discovery prefers a GitHub `origin` remote, otherwise requiring one unique GitHub repository among the remotes. Set `source-doc-watcher.githubBugLabel` in VS Code settings to change the default `bug` label. Repository listing follows all GitHub issue pages and excludes pull requests. Results are cached per workspace, repository, and label for five minutes; expired results are marked stale and rechecked on the next dashboard refresh. Repository lookup failures retain cached results and display an error, while local JSDoc bugs remain available. **Refresh bugs** on the tab refreshes both linked issue statuses and the repository list, requesting GitHub sign-in for private repositories. Automatic dashboard collection waits for active file synchronization to finish.

To populate the **Description** column, add JSDoc to properties declared in the same source file:

```ts
interface Props {
  /** Text displayed on the button. */
  label: string;
}

export function Button(props: Props) {
  return props.label;
}
```

ODM expands locally declared properties into table rows whether the parameter is destructured or not. If a non-destructured parameter has no locally declared properties, it remains a single parameter row.

For example, the rendered document includes:

````md
# Button

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| label | string | true | | Text displayed on the button. |

### Returns: string

### Usage example

```ts
// Replace argument placeholders with values from your application.
const result = Button(props);
// result: string
```

<!-- DOC-BODY -->

# To Do

...template content...
````

This excerpt is simplified: the generated Markdown uses an HTML table and ID markers to support later syncs. Template sections depend on the selected component type.

Each function's props section includes an editable usage example. ODM uses JSDoc `@example` content when available; otherwise it generates a call scaffold with parameter types, defaults, and return or async handling. For PascalCase JSX components and anonymous default function components with a directly returned JSX expression, including React, Next.js, and React Native components, it generates JSX usage with explicit known props and a schematic of nested components, omitting HTML elements, props, and conditions. Unknown props use a spread placeholder. Arguments are placeholders, not invented values. Unchanged generated examples refresh on sync, while edited examples are preserved by default. Keep the example's ID markers intact.

New documents do not receive a default shared example. An existing unchanged shared placeholder is removed once every selected function has a nonempty fenced code example and no function sections are excluded; customized examples are preserved.

You can edit generated Markdown tables directly; keep their surrounding ID markers intact. Each function's property table is resolved as a whole, independently of other functions.

Under **Markdown Generation**, **Markdown Collision Remediation** is on by default and prompts during sync to choose original or generated content, including descriptions, tables, return information, and examples. Sections differing only in whitespace or line wrapping automatically keep the version with more lines; ties keep the existing version. Turn it off to preserve other manual edits without prompting. You can edit the selected text before accepting. When both versions exist, the merge button combines their differences into an editable draft; review it carefully, especially for tables and code. The scissors button splits the cards again without losing their drafts. Reopening a merge restores its previous draft, even if the split text has changed. Cancel leaves the document unchanged. ODM stores hashes of generated and selected content in the document so a retained choice is prompted again only when either version changes. Older documents without a baseline treat differing content conservatively as a possible manual edit. Template-body conflicts continue to use their existing resolution behavior.

### Markdown Templating

Markdown templates in the configured template directory and its subdirectories are discovered by ODM and added to the list of component types. The filename without `.md` is the component type; names must be unique across all folders. Templates are inserted below the Markdown generated by ODM, after the `<!-- DOC-BODY -->` marker.

ODM composes each document from its component template, matching framework checklists, and the universal checklist, in that order. The shared checklists are editable Markdown files in `_fragments` and are not component types. ODM detects frameworks from each source file's imports, exports, `require` calls, and dynamic imports. It includes every matching checklist, including React when imported alongside another framework. A framework-specific template also contributes its folder's checklist, even when the file imports a different framework.

If neither the file nor its template identifies a framework, ODM uses the fallback configured for its most specific source root. Otherwise, it detects dependencies from the nearest `package.json` between that root and the workspace root. When React and one more specific framework are installed, the more specific framework is selected; when multiple specific frameworks are detected without a matching import or fallback, no framework checklist is selected. Manifest changes queue a documentation sync. Editing a shared checklist also queues a full sync, and removing one is reported. Existing template conflict handling applies to composed sections, including checked tasks.

Set a source-root fallback in VS Code settings or the Dashboard's Settings using `source-doc-watcher.rootFrameworks`, for example `{ "src": "nextjs", "mobile/src": "react-native" }`. File imports and framework-specific templates take precedence over this fallback.

To add or replace a framework, configure `source-doc-watcher.frameworkDefinitions` and create a matching shared checklist, such as `_fragments/custom.md`:

```json
{
  "custom": {
    "dependencies": ["custom-framework"],
    "imports": ["custom-framework"]
  }
}
```

Module names also match subpaths, such as `custom-framework/client`. Framework names use letters, numbers, hyphens, or underscores. Built-in definitions are maintained in the framework registry.

For checks shared by related component types, place directives such as `<!-- odm:include:react-native-list -->` at the very start of a component template, one per line. ODM inserts the corresponding `_fragments/react-native-list.md` after the component content and before the framework checklist; directives do not appear in generated documents. Fragment names use letters, numbers, hyphens, or underscores. Nested and duplicate includes are not supported.

On startup, ODM restores missing default templates and shared checklists in the configured template directory without replacing or relocating existing files. If all component templates are removed while the documentation watcher is active, ODM automatically restores the defaults. Defaults are organized under `shared`, `react`, `react-native`, and `nextjs`, with `generic` at the root. Duplicate names are reported rather than overwritten.

Run **ODM: Re-create Default Templates** to restore missing templates immediately or replace existing defaults; if defaults already exist, choose whether to replace them or create only the missing files. Missing shared checklists prevent generation and must be restored. If startup setup fails, use the same command to retry.

Default templates cover:

- **React Native:** Native controls, text, images, layouts, lists, animations, touchables, permissions, alerts, and back handling. Touchable templates share interaction checks while retaining feedback-specific checks. Use `screen` for routed screens and `navigation` for routing configuration.
- **Shared logic:** `service`, `utility`, and `callbackFunction`. The `generic` fallback is framework-neutral and does not require mobile UI checks.
- **React:** `hook`, `provider`, error boundaries, Suspense, and portals, plus `reactComponent`, `webForm`, and `webDialog` for web UI.
- **Next.js:** App and Pages Router conventions, metadata routes, request interception, and common framework components. The boundary template covers loading, error, not-found, and template conventions; apply checks for the actual file convention. Checklists defer version-specific APIs to the installed Next.js version.

ODM can infer Next.js App and Pages Router conventions, a single exported React hook, and an exported web component that directly returns JSX. If multiple components are exported, one must match the filename. Framework detection and the available, permitted component templates constrain the result; ambiguous or unsupported files use the fallback. Inference does not identify every component type.

Existing component selections are never changed automatically. When an existing document uses `generic`, `general`, or its configured default, the Props tab can suggest a different inferred type. Accept to apply its template or reject to keep the current type; a rejection is remembered for that source file and suggestion. Suggestions also let you override a configured default without changing the setting. Save pending property edits before responding.

Adding a template makes it available but does not add an inference rule. Choose **Create Missing Only** when re-creating defaults to add missing types without replacing custom templates, or **Replace Existing** to also update their checklists. Template changes can prompt for conflict resolution when syncing documents with manual edits.

### Codebase File Tree Mirroring

On first startup, ODM scans the configured source directories and creates paired Markdown files and directories. If you rename, move, copy, or delete a source file, the same operation is executed on the linked Markdown file to keep your documentation in sync with your source code. Renaming a configured source directory or one of its parent directories in VS Code updates the tracked root and moves its documentation directory.

During startup and full syncs, ODM deletes a paired Markdown file when its linked source is ignored, including any notes in that file. Documents without a matching source link and documents shared with a watched source are preserved. Save open Markdown edits before cleanup.

Use **Project-wide index** under **Settings → Markdown Generation** (`source-doc-watcher.indexMode`):

- **Off — `per-root`** (default): each documentation root has its own index directly under the documentation directory, such as `src.md` or `apps-web.md` for `apps/web/src`. Workspace-root package entry files share a separate `projectIndex.md`.
- **On — `project`**: one `projectIndex.md` combines all tracked source roots and package entry files.

Indexes contain relative Markdown links grouped by subfolder and refresh when documents are added or removed. Switching modes removes obsolete generated entries while preserving user notes; empty ownership markers are retained alongside notes so switching back is safe. Unmarked files are never overwritten, and colliding per-root index names are reported rather than combined or overwritten.

After sync work completes, ODM saves source hashes and dependency metadata in workspace-storage files, rewriting only changed buckets. It still compares the full snapshot when saving. Existing snapshots migrate automatically; if VS Code does not provide a workspace-storage directory, ODM uses workspace state. On later startups, it skips unchanged files with existing documentation and syncs changed files and affected dependents. Changed sync settings or templates, document migration changes, and an interruption during sync trigger a full sync. The **ODM: Sync All Documentation** command also forces a full sync. Manual edits are preserved as described below, but changing a document's component type regenerates the document after confirmation.

### Backups and Recovery

Before sync replaces an existing document, ODM stores one previous copy in VS Code workspace storage. The Document card's **Restore previous document** button replaces the entire document with that copy after confirmation; linked documents are not restored. The button becomes available after a backup is created and cannot recover changes made before this feature was enabled. Non-sync edits and newly created documents do not create backups.

Use version control or another independent backup for both source files and documentation. To recover a file, pause the relevant watchers, restore it from your backup, and review it before resuming synchronization. Save open edits first and review any conflict prompts when syncing again.

### User Generated Markdown Preservation

ODM tracks template baselines in hidden document metadata and syncs sections by heading. Unchanged sections receive template updates; manual edits are preserved when the template section is unchanged. When both versions changed, or a template section was removed, choose which document sections to keep and optionally edit the selected text. If a removed parent is not kept, retained children are reparented. Existing documents without a baseline prompt when their content differs from the template. Cancelling leaves that document unchanged. Save any unsaved Markdown edits before syncing; sync stops if the document or template changes while conflicts are resolved.

Changing a document's component type requires confirmation to regenerate the entire document from source and defaults, discarding all user edits. Cancel restores the previous type. Direct frontmatter changes are detected on sync when the previous type is recorded in the baseline or component marker. Regeneration leaves affected Obsidian links unchanged and warns when they may need repair.

Each conflicting section shows two side-by-side cards containing its **Original text** and **Generated text**, with changed lines lightly shaded and changed words highlighted more strongly. Click a card to select and edit that section's version in place, then choose **Accept** to apply the selections. Text inputs automatically fit their content without internal scrollbars. Remediation and issue editor tabs use matching button styling and the activity panel's slim, auto-hiding page scrollbar, with dragging and keyboard support. Original text is selected initially; missing and empty sections are identified explicitly. For removed sections, choosing the missing generated text removes that section. New template sections are displayed separately and added automatically; existing marked content may replace their template text. **Cancel** leaves the current document unchanged. **Skip All** also skips later template-conflict prompts in the same sync, leaving those documents unchanged; documents without conflicts continue syncing. A new sync prompts normally again.

Headings inside lists and blockquotes, including callouts, remain part of their surrounding top-level section. Obsidian `%%` comments do not create section headings or markers. When marked content moves into or out of a callout, its quote prefixes are adapted.

Matching named section markers also preserve their existing content. Use unique, properly paired markers. Nested sections can be preserved if their outer marker is added or removed; when the outer marker matches, its entire content is preserved. Escaped markers and examples in code, math, link titles, or HTML attributes and code elements are not treated as markers. Actual marker comments inside HTML containers remain active:

Add matching markers to a template around content users may edit:

```md
<!-- section:notes -->
Editable notes
<!-- /section:notes -->
```

When a heading or block ID disappears during sync, ODM offers replacement targets for identifiable links in the documentation root. Ambiguous links and links in properties are reported for manual review. Linked documents are checked for changes before writing; if a multi-file update fails, ODM reports any partial updates.

Run **ODM: Repair Broken Obsidian Links** to scan documentation for broken links with identifiable destinations. Choose a replacement or leave each group unchanged; suggestions are not applied automatically. Ambiguous links and links in properties or headings are reported for manual review. Link repair does not run automatically on startup. Save open Markdown edits before repairing links.

## Requirements

- VS Code or VSCodium 1.143 or later.
- A workspace containing TypeScript or JavaScript source files.
- Obsidian is optional; it is only needed to open documentation through Obsidian links.

## Install

Install the packaged `.vsix` file from the Extensions view: open the view, select the **...** menu, choose **Install from VSIX...**, and select the package.

To package this repository locally, install the project dependencies and `@vscode/vsce` locally, then run:

```sh
npm install
npm install --no-save @vscode/vsce
npm run package:vsix
```

The package is written to `dist/`; `npm run install:local` installs it using the `code` command-line tool.

## Quick Start

1. Open a workspace containing your source code.
2. Open **ODM** from the Activity Bar. On first startup, ODM detects supported files under `src`, `source`, or `lib` directories and begins generating paired documentation under `docs`.
3. Use the cog beside the dashboard title to review the detected source roots and adjust settings.
4. Customize templates in `docs/templates` and edit the content below the `<!-- DOC-BODY -->` marker in generated documents.
5. To update the active source file manually, run **ODM: Generate or Update** from the Command Palette or click on the regen button at the top of the current document properties card. Use **ODM: Generate or Update All** to force a full sync.

## Development

Install Node.js and npm, then install dependencies and run the checks:

```sh
npm ci
npm run typecheck
npm test
```

To debug the extension, open this repository in VS Code and use an extension-host launch configuration pointing to a test workspace. Run `npm run compile:dev` before launching, or configure it as the launch task. Avoid using a workspace with unbacked-up files: the extension can modify source and documentation files.

Documentation health orchestration and caching live in `src/commands/documentationHealth.ts`. Alongside it, scheduling lives in `projectHealthController.ts`, per-document auditing in `documentHealthAudit.ts`, full and incremental project report aggregation in `projectHealthReport.ts`, persisted-cache types and validation in `projectHealthSnapshot.ts`, and bucket preparation and storage in `projectHealthStorage.ts`. Health commands are exported from `documentationHealth.ts`.

Markdown health helpers live in `src/fileSync/markdown`: `functionSectionHealth.ts` inspects generated function sections, `documentationLinkParsing.ts` parses local links and resolves finding ranges, `documentationLinkResolution.ts` resolves link destinations, and `documentationLinkCache.ts` caches parsed link data. Selected helpers are re-exported from `documentationHealth.ts`.

Markdown parsing and masking helpers live in `src/fileSync/markdown/markdownMasking.ts` and are re-exported from `templateSections.ts`.

Shared-template preparation for document creation and sync lives in `src/fileSync/markdown/sharedTemplate.ts`.

Shared path formatting lives in `src/fileSync/paths/formatting.ts` without configuration dependencies. Existing `toPosixPath` exports remain available through the path modules.

GitHub remote parsing and repository issue retrieval for the Bugs dashboard live in `src/views/githubRepositoryBugs.ts`; the helpers are re-exported from `bugDashboard.ts`. Bug aggregation lives in `src/views/bugAggregation.ts`.

The document property editor's shared field group lives in `src/views/components/forms/DocPropertyFieldGroup.tsx`.

The project disables VS Code's experimental JavaScript Network view to avoid an extension-host startup crash in Node's network inspector. This affects JavaScript debugging in this workspace.

In an extension development window, startup milestones are logged as `[ODM startup]` in the Extension Host output. Times are measured from activation and include dashboard registration, webview readiness, runtime loading, and the first dashboard state.

## Troubleshooting

- **A source file is not syncing:** Check the configured source roots, file extensions, and excluded files and directories in Settings. Confirm the source watcher is running, or use **ODM: Rescan Source Directories** to detect roots again.
- **Templates are missing or conflicting:** Use **ODM: Re-create Default Templates** to restore missing defaults. Template names must be unique; resolve duplicates and save any open edits before retrying.
- **Links are broken:** Run **ODM: Check Documentation Health** to locate findings, then **ODM: Repair Broken Obsidian Links** to review suggested replacements. Some links require manual repair.
- **A sync fails:** Check notifications and the Extension Host output for details. Save open source and Markdown edits before retrying; use **ODM: Sync All Documentation** to queue a full sync.

## Configuration

On first startup, ODM detects directories named `src`, `source`, or `lib` that contain supported TypeScript or JavaScript files and saves them to the editable `source-doc-watcher.sourceRoots` workspace setting. Edit or remove entries there; set the list to `[]` to disable tracking. Run **ODM: Rescan Source Directories** to replace the list with newly detected roots. A root such as `admin/src` is mirrored under `docs/admin`; renaming that root or its parent in VS Code updates the setting and moves the corresponding documentation.

When loading configuration, ODM also checks `package.json` entry fields (`main`, `module`, `browser`, `bin`, and `exports`) for TypeScript or JavaScript source files directly in the workspace root. Compiled entry paths can match root-level source counterparts: for example, `dist/extension.js` matches `extension.ts`. These individual files are watched and documented alongside the source directories without watching the entire workspace. Their paired Markdown files live directly under the documentation root. Explicitly setting `sourceRoots` to `[]` disables this tracking too.

## Commands

Run these commands from the VS Code Command Palette:

- **ODM: Generate or Update** — generate or update documentation for the active source file.
- **ODM: Generate or Update All** and **ODM: Sync All Documentation** — force a full documentation sync.
- **ODM: Refresh GitHub Bugs** — refresh discovered GitHub issue links and update affected documents; confirmed closed issues are omitted from generated bug lists.
- **ODM: Generate JSDoc for Undocumented Functions** — add editable JSDoc skeletons and complete missing parameter and return tags in existing blocks in the active TypeScript or JavaScript file.
- **ODM: Check Documentation Health** — find missing paired documents, JSDoc function, parameter or return descriptions, empty generated descriptions or usage examples, missing or unreviewed function contract details, and broken internal links. Select a finding to open its location.
- The Health tab also shows a weighted health score for the active document and an audit with clickable findings. Selecting a finding opens an editor tab; missing documents are generated directly. Function findings show a scrollable, syntax-highlighted source preview above the editor. Save applies the verified edit, while Cancel or closing the tab discards unsaved changes. If a file changes, ODM refreshes the issue and retries when it is safe; otherwise the draft remains open for review. A save already in progress may finish after the tab closes. The findings list fills the available card space and scrolls when needed. A missing paired document scores 0; otherwise documentation checks are normalized by their configured weights. Test results are not included.
- Health percentages and audit check rows are red at 50% or less, orange above 50% through 75%, yellow above 75% but below 100%, and green at 100%. Issue links use severity colors: red for missing documents and broken links, orange for missing JSDoc, descriptions, or function details, and yellow for missing examples. Affected-file links use their highest issue severity.
- Link checks resolve relative paths, documentation-root paths, and links to notes in the containing Obsidian vault.
- **ODM: Repair Broken Obsidian Links** — scan documentation and choose replacements for identifiable broken links.
- **ODM: Open Documentation Properties Editor** — open the properties editor for the active source file's paired Markdown document.
- **ODM: Rescan Source Directories** — detect source directories again and update the tracked roots.
- **ODM: Re-create Default Templates** — restore missing default templates or replace existing defaults.
- **ODM: Re-analyze Scheduler Defaults** — measure workspace storage and system memory, then apply scheduler defaults.

## Contributing

Report bugs and feature requests in [GitHub Issues](https://github.com/DeadeyeScumbag/Obsidian-Documentation-Manager/issues). For bugs, include reproduction steps, expected and actual behavior, extension and VS Code versions, and relevant error output with sensitive information removed. Contributions can be submitted as pull requests; run the checks above before submitting.

## License

This project is licensed under the [GNU Affero General Public License, version 3](./License.md).
