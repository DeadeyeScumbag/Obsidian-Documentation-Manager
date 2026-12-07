# Obsidian Documentation Manager

I developed this extension to assist me in tracking progress on my personal projects and automating documenation writing.

Obsidian Documentation Manager is a VSCode / VSCodium extension that automates markdown documentation generation based on your source files. Currently it only supports typescript and javascript source files. It mirrors your source directory into a documentation directory, and compiles markdown files automatically on file creation, updates existing markdown files on source modification, tracks to-do lists and makes them visible in VSCode, provides links to open docs directly in Obsidian, and links in the markdown files to open the source files in vscode.

## Features

### CodeLens

CodeLens subscriptions to the markdown files display current completion percentage of all todo checkbox lists, a link that opens the linked markdown file in Obsidian, and a webview to control Obsidian YAML header properties from within VSCode

### ODM Dashboard

The sync status shows the currently syncing file and the number of files remaining. It and the source and documentation watcher statuses stay above the tab bar at the bottom of the dashboard. Each watcher has its own pause/play button. Already queued work finishes while paused; changes are caught up when the watcher resumes in the same session. The documentation watcher also handles template changes; pausing the source watcher does not pause template updates or manual sync. If the active workspace changes while paused, return to the indicated workspace to resume its buffered changes.
The dashboard shows placeholders while properties and root completion load in the background; root task counts update when Markdown files are saved or changed on disk.
Click the current document's task count to expand its checkboxes grouped under collapsible Markdown headings and update them in the paired Markdown file. To Do headings are omitted; their direct tasks appear as rows. Each heading's Clear button unchecks its tasks, including those under nested headings. Save any open edits in VS Code or Obsidian first; ODM cannot see unsaved Obsidian edits.

#### Obsidian Document Properties Tab

The web view places configured custom Document Properties below the default properties, using source-root defaults when a field is missing from the YAML header. Unsupported existing values are flagged and preserved until edited. Changes automatically update the YAML header while preserving manually entered fields.
Click the last reviewed date field to open the themed calendar, or type a date in `YYYY-MM-DD` format while it is open; separators are added as each segment is completed. Use **Today** to enter the current date. Pasting into the date field is disabled.

#### ODM Settings Tab

The Activity tab shows the current document properties' save status. The Dashboard's Settings tab groups the extension settings into expandable sections and lets you choose the default component type from scanned Markdown templates. Edit ordinary text list entries with the edit button; press Enter or leave the entry to save. Directory paths are displayed and changed using a folder browser.

Cell styles accept multiline CSS declarations with syntax highlighting. Invalid declarations show an error and are not saved. Text fields save after you leave them.
Edit property table header cells as groups under **Props table header**. New cells default their content to the ID with its first character capitalized. Cells can be added or removed; the generated table body still has five fixed columns. Header cells are always rendered as headers.

Scheduler settings have sliders and editable numeric values. On first activation with a workspace, ODM briefly writes and removes a benchmark file in the active workspace and uses its storage latency and system memory to choose conservative machine-local defaults. Use **Re-analyze** in the Scheduler Settings title bar or run **ODM: Re-analyze Scheduler Defaults** to repeat the analysis and apply the results without reloading. Existing overrides for analyzed settings are replaced in the active workspace; user-level settings and other workspaces' overrides are not changed. Maximum read attempts and maximum retries are not analyzed. Results may remain unchanged if hardware measurements yield the same defaults. Watcher events already waiting for a stable write retain their previous timing. Benchmark-derived values appear in the Dashboard; VS Code's settings editor continues to show the extension's standard defaults for settings without overrides. If initial benchmarking fails, ODM reports the error and uses standard defaults. Re-analysis failures include details in the notification and the ODM output channel.

An unset component property default uses the `generic` template, or `general` if `generic` is unavailable.

Built-in and custom document properties share the `source-doc-watcher.docProps` setting. Each field has a type, default and optional list of valid values, editable in the Dashboard, for example `"priority": { "type": "text", "default": "high", "validValues": ["high", "low"] }`. Valid changes save automatically after leaving text fields; new properties and renamed properties save after leaving their group. Failed saves retain changes and can be retried. Enter a custom name and press Enter or leave the input; use the edit icon beside its title to change it. Check **Constrain values** to edit valid values inline; press Enter or leave an entry to save it. Add a valid value to save a new constraint; turning it off removes the constraint. Choose constrained defaults from the available values. List and tag defaults and current document values use chips: type a value and press Enter or leave the input, with suggestions from configured valid values; use **Add empty value** for an empty string. Numeric list entries are inferred as numbers; tags remain text. A single valid value is applied as a one-item list for list and tag properties; use **Use only valid value** to replace an existing different default. Component type values cannot be edited in the Dashboard and must have matching scanned templates; existing constraints remain in effect. Supported types are text, Markdown link, number, checkbox, date (`YYYY-MM-DD`), date and time, and lists of strings or numbers; the `tags` property uses the tags type. The standalone property editor uses JSON arrays for lists. Valid values constrain each list item. Built-in names, including generated `Author` and `whereUsed`, are reserved (case-insensitively); built-in names and types cannot be changed.

Document Properties setting changes made while the Settings tab is open queue a resync without running it until you return to Activity or close the dashboard or workspace. Other watcher and settings syncs continue normally.

Use each property's **Defaults scope** chips to edit its global default or overrides for a tracked source root. An unset or cleared root override uses the global default; the most specific tracked root is used for nested roots. Use **Use global default** to clear an override. In settings JSON, overrides are stored as `rootDefaults`, for example `"rootDefaults": { "src": "high" }`; `null` explicitly restores global inheritance. The deprecated `rootPlatforms` mapping no longer affects generated documents; configure platform defaults in `docProps` instead.

Existing `defaultDocProps`, `customDocProps`, `docStatuses`, `platforms`, `customDocPropOptions` and `defaultComponentType` values are migrated automatically. An explicit component property default takes precedence over the old standalone default. Migrated explicit defaults must have matching templates. Options without an existing property become text fields with the first option as their default. Rename conflicting custom properties before migration. Generated source links, component types, platforms and review metadata may be derived from the source or current context; their generated values must satisfy any configured constraints.

### Automatic Parent / Child Linking

When you save a source file, ODM analyzes the import headers and adds a link to the component's markdown file into the whereUsed field, and removes it if the import is removed.
Generated `Author` and `whereUsed` frontmatter properties can be enabled or disabled independently with the `source-doc-watcher.includeAuthor` and `source-doc-watcher.includeWhereUsed` settings.

### Typescript Parsing

ODM extracts function names, arguments, comments, and return types from your source code, parses them into headings and tables, and inserts them into the generated markdown file.

### Markdown Templating

All templates stored in the configured template directory are discovered by ODM and are automatically added to the list of component types. Templates are always inserted below the markdown generated by ODM, below the &lt;<!-- DOC-BODY -->&gt; tag.

On the first load of each workspace folder, ODM copies its default templates into the configured template directory without replacing existing files. It does not restore deleted templates on subsequent opens. Run **ODM: Re-create Default Templates** to restore them; if defaults already exist, choose whether to replace them or create only the missing files. If initial setup fails, use the same command to retry.

### ToDo List Tracking

ODM calculates completion percentage by compiling the total number of checkboxes in a markdown file and dividing the total number that are checked by the total.

### Codebase File Tree Mirroring

On startup, ODM traverses your source directories searching for files with extensions in the configured list, and compares the source path to the documentation path, and creates the directories and markdown files. If you rename, move, copy, or delete a source file, the same operation is executed on the linked markdown file to keep your documentation in sync with your source code. Renaming a configured source directory or one of its parent directories in VS Code updates the tracked root and moves its documentation directory.

After sync work completes, ODM saves source hashes and dependency metadata in VS Code workspace storage. On the next startup, it skips unchanged files with existing documentation and syncs changed files and affected dependents. The first startup, changed sync settings or templates, and an interruption during sync trigger a full sync. The **ODM: Sync All Documentation** command also forces a full sync.

### Automatic Backups

Whenever a source file changes, before modifications to a markdown file are written, the previous markdown document is saved to a .bak file.

### User Generated Markdown Preservation

During source syncs and template changes, ODM refreshes the document body from its component template. Only content inside matching section markers is carried over; unmarked content is replaced by the template.

Add matching markers to a template around content users may edit:

```md
<!-- section:notes -->
Editable notes
<!-- /section:notes -->
```

## Requirements

## Install

## Quick Start

## Debugging

The project disables VS Code's experimental JavaScript Network view to avoid an extension-host startup crash in Node's network inspector. This affects JavaScript debugging in this workspace.

In an extension development window, startup milestones are logged as `[ODM startup]` in the Extension Host output. Times are measured from activation and include dashboard registration, webview readiness, runtime loading, and the first dashboard state.

## Configuration

On first startup, ODM detects directories named `src`, `source`, or `lib` that contain supported TypeScript or JavaScript files and saves them to the editable `source-doc-watcher.sourceRoots` workspace setting. Edit or remove entries there; set the list to `[]` to disable tracking. Run **ODM: Rescan Source Directories** to replace the list with newly detected roots. A root such as `admin/src` is mirrored under `docs/admin`; renaming that root or its parent in VS Code updates the setting and moves the corresponding documentation.

## Commands
