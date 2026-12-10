import { randomBytes } from "node:crypto";
import { diffWordsWithSpace } from "diff";
import * as vscode from "vscode";
import type {
  AddedTemplateSection,
  ConflictSelection,
  TemplateConflict,
} from "./templateMerge";
import { templateConflictSession } from "./templateConflictSession";
import { registerEditorDocument } from "../editorDocumentContext";
import { getEditorScrollbarTrack, getScrollbarMetrics, mountOverlayScrollbar } from "../../views/overlayScrollbar";

/**
 * Escapes text for inclusion in the conflict resolution webview.
 * @param value The text to escape.
 * @returns The escaped HTML text.
 */
function escapeHtml(value: string): string {
  return value.replace(
    /[&<>"']/g,
    (character) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      })[character]!,
  );
}

/**
 * Prompts for which existing sections to retain during a template update.
 * @param documentPath The affected document path.
 * @param conflicts The conflicting sections to choose between.
 * @param additions The new sections to preview.
 * @returns The selected versions and edits, or undefined if the update is skipped.
 * @environment Needs review. Observed imports: `./templateConflictSession`, `node:crypto`, `vscode`.
 * @param generatedSections
 */
export async function chooseTemplateSections(
  documentPath: string,
  conflicts: TemplateConflict[],
  additions: AddedTemplateSection[] = [],
  generatedSections = false,
): Promise<ConflictSelection | undefined> {
  const session = templateConflictSession.getStore();
  if (session?.skipAll) return undefined;

  const nonce = randomBytes(16).toString("base64");
  const titleForPath = (path: TemplateConflict["path"]) =>
    path.length
      ? path
          .map(
            (part) =>
              `${part.title}${part.occurrence > 1 ? ` (${part.occurrence})` : ""}`,
          )
          .join(" > ")
      : "Preamble";
  const addedSections = additions
    .map(
      (section) => `
    <section>
      <h3>${escapeHtml(titleForPath(section.path))}</h3>
      <div class="added-preview preview">${escapeHtml(section.content)}</div>
    </section>`,
    )
    .join("");
  const sections = conflicts
    .map((conflict) => {
      const title = titleForPath(conflict.path);
      const card = (
        label: string,
        value: string | undefined,
        current: boolean,
      ) => `
      <div class="card" data-selected="${current}" data-current="${current}" data-present="${value !== undefined}" data-empty="${value === ""}">
        <button type="button" class="card-select" aria-label="${label}" aria-pressed="${current}">
          <span class="card-heading"><strong>${label}</strong><span class="selected" aria-hidden="true">Selected</span></span>
          <span class="preview">${value === undefined ? "<em>Section not present</em>" : value === "" ? "<em>Section is empty</em>" : escapeHtml(value)}</span>
        </button>
        ${value === undefined ? "" : `<div class="editor" hidden><div class="editor-highlight" aria-hidden="true"></div><textarea aria-label="Edit ${label}" placeholder="Section is empty" rows="1" spellcheck="false"></textarea></div>`}
      </div>`;
      return `<fieldset><legend>${escapeHtml(title)}</legend><div class="choices">
      ${card("Original text", conflict.existing, true)}
      ${card("Generated text", conflict.template, false)}
    </div>
    <div class="diff-status" role="status"></div>
    </fieldset>`;
    })
    .join("");

  const panel = vscode.window.createWebviewPanel(
    "templateConflict",
    generatedSections
      ? "Resolve Markdown Collisions"
      : "Resolve Template Changes",
    vscode.ViewColumn.Active,
    { enableScripts: true },
  );
  registerEditorDocument(panel, documentPath);
  return new Promise((resolve) => {
    let settled = false;
    const finish = (selection: ConflictSelection | undefined) => {
      if (settled) return;
      settled = true;
      resolve(selection);
      panel.dispose();
    };
    panel.onDidDispose(() => {
      if (!settled) {
        settled = true;
        resolve(undefined);
      }
    });
    panel.webview.onDidReceiveMessage((message: unknown) => {
      if (!message || typeof message !== "object" || !("type" in message))
        return;
      if (message.type === "cancel") {
        finish(undefined);
      } else if (message.type === "skipAll") {
        if (session) session.skipAll = true;
        finish(undefined);
      } else if (message.type === "diff") {
        if (!("index" in message) || !Number.isInteger(message.index) ||
          typeof message.index !== "number" || message.index < 0 || message.index >= conflicts.length ||
          !("revision" in message) || !Number.isInteger(message.revision) ||
          !("original" in message) || typeof message.original !== "string" ||
          !("generated" in message) || typeof message.generated !== "string") {
          console.warn("Invalid collision diff request.");
          return;
        }
        const { index, revision, original, generated } = message;
        diffWordsWithSpace(original, generated, {
          timeout: 1000,
          callback: (changes) => {
            if (!settled) {
              if (!changes) console.warn("Collision highlighting timed out.");
              void panel.webview.postMessage({ type: "diff", index, revision, changes });
            }
          },
        });
      } else if (message.type === "accept") {
        if (
          !("current" in message) ||
          !Array.isArray(message.current) ||
          message.current.length !== conflicts.length ||
          !message.current.every(
            (value: unknown) => typeof value === "boolean",
          ) ||
          !("edits" in message) ||
          !Array.isArray(message.edits) ||
          message.edits.length !== conflicts.length ||
          !message.edits.every(
            (value: unknown) => value === null || typeof value === "string",
          )
        ) {
          console.warn("Invalid template conflict selection.");
          return;
        }
        const current: boolean[] = message.current;
        const edits: Array<string | null> = message.edits;
        const replacements = new Map<string, string>();
        for (const [index, edit] of edits.entries()) {
          if (edit === null) continue;
          const original = current[index]
            ? conflicts[index].existing
            : conflicts[index].template;
          if (original === undefined) {
            console.warn("Invalid template conflict edit.");
            return;
          }
          const ending = original.includes("\r\n")
            ? "\r\n"
            : original.includes("\r")
              ? "\r"
              : "\n";
          replacements.set(
            conflicts[index].key,
            edit.replace(/\r\n|\r|\n/g, ending),
          );
        }
        finish({
          keepExisting: new Set(
            conflicts
              .filter((_, index) => current[index])
              .map((conflict) => conflict.key),
          ),
          edits: replacements,
        });
      }
    });
    panel.webview.html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'nonce-${nonce}'; script-src 'nonce-${nonce}';">
  <style nonce="${nonce}">
    body { color: var(--vscode-foreground); background: var(--vscode-editor-background); font-family: var(--vscode-font-family); padding-bottom: 1rem; }
    html { scrollbar-width: none; }
    html::-webkit-scrollbar { display: none; }
    [hidden] { display: none !important; }
    .overlay-scrollbar { position: fixed; z-index: 4; right: 0; width: 10px; opacity: 0; touch-action: none; transition: opacity 250ms linear; }
    .overlay-scrollbar.visible, .overlay-scrollbar:hover, .overlay-scrollbar:focus-visible, .overlay-scrollbar:active { opacity: 1; }
    .overlay-scrollbar:focus-visible { outline: 1px solid var(--vscode-focusBorder); outline-offset: -1px; }
    .overlay-scrollbar-thumb { position: absolute; right: 0; width: 50%; border-radius: 5px; background: var(--vscode-scrollbarSlider-background); }
    .overlay-scrollbar:hover .overlay-scrollbar-thumb { background: var(--vscode-scrollbarSlider-hoverBackground); }
    .overlay-scrollbar:active .overlay-scrollbar-thumb { background: var(--vscode-scrollbarSlider-activeBackground); }
    @media (prefers-reduced-motion: reduce) { .overlay-scrollbar { transition: none; } }
    form { display: flex; flex-direction: column; gap: 1rem; }
    fieldset { border: 0; padding: 0; margin: 0; min-width: 0; }
    legend { font-weight: bold; margin-bottom: 0.5rem; }
    .choices { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0.75rem; }
    .card { display: flex; flex-direction: column; padding: 1rem; border: 2px solid var(--vscode-panel-border); border-radius: 5px; min-width: 0; color: var(--vscode-foreground); background: var(--vscode-editor-background); }
    .card:hover, .card[data-selected="true"] { border-color: var(--vscode-focusBorder); }
    .card-select { display: flex; flex-direction: column; gap: 0.75rem; padding: 0; border: 0; cursor: pointer; min-width: 0; width: 100%; text-align: left; font: inherit; color: inherit; background: transparent; }
    button:focus-visible { outline: 2px solid var(--vscode-focusBorder); outline-offset: 2px; }
    .card-heading { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 0.5rem; width: 100%; }
    .selected { visibility: hidden; }
    .card[data-selected="true"] .selected { visibility: visible; }
    .preview { white-space: pre-wrap; overflow-wrap: anywhere; font-family: var(--vscode-editor-font-family); min-width: 0; width: 100%; }
    .editor { position: relative; margin-top: 0.75rem; }
    .editor-highlight, .card textarea { box-sizing: border-box; width: 100%; font: inherit; font-family: var(--vscode-editor-font-family); line-height: normal; letter-spacing: normal; tab-size: 4; padding: 0; border: 0; white-space: pre-wrap; overflow-wrap: anywhere; }
    .editor-highlight { position: absolute; inset: 0; pointer-events: none; }
    .card textarea { display: block; position: relative; resize: none; overflow: hidden; color: transparent; caret-color: var(--vscode-editor-foreground); background: transparent; }
    .card textarea::placeholder { color: var(--vscode-input-placeholderForeground); }
    .card { --diff-color: var(--vscode-diffEditor-removedTextBackground, rgba(255, 80, 80, 0.35)); }
    .card[data-current="false"] { --diff-color: var(--vscode-diffEditor-insertedTextBackground, rgba(80, 200, 80, 0.35)); }
    .diff-line { display: block; min-height: 1lh; }
    .diff-line.changed { background: color-mix(in srgb, var(--diff-color) 35%, transparent); }
    .card mark { color: inherit; background: var(--diff-color); }
    .added-preview { box-sizing: border-box; padding: 1rem; border: 1px solid var(--vscode-panel-border); border-radius: 5px; }
    .actions { display: flex; justify-content: flex-end; gap: 0.5rem; }
    .actions button { padding: 0.4rem 1rem; color: var(--vscode-button-foreground); background: var(--vscode-button-background); border: 0; cursor: pointer; }
    .actions button:hover { background: var(--vscode-button-hoverBackground); }
    #cancel, #skip-all { color: var(--vscode-button-secondaryForeground); background: var(--vscode-button-secondaryBackground); }
  </style>
</head>
<body>
  <h1>${generatedSections ? "Resolve Markdown collisions" : "Resolve template changes"}</h1>
  <p>${escapeHtml(documentPath)}</p>
  <p>Choose the original or generated text for each section, edit it if needed, then select Accept. Original text is selected initially.</p>
  ${
    additions.length
      ? `<section aria-label="New template sections">
    <h2>New template sections</h2>
    <p>These sections are added automatically, regardless of the choices below. Existing marked content may be preserved in place of template text.</p>
    ${addedSections}
  </section>`
      : ""
  }
  <p>For a removed section, "Section not present" means choosing generated text removes that section; new sections are listed separately.</p>
  <p>Skip All leaves this document and later documents with ${generatedSections ? "Markdown collisions" : "template conflicts"} unchanged for this sync. A new sync will prompt again.</p>
  <div class="overlay-scrollbar" role="scrollbar" aria-label="Editor scrollbar" aria-controls="conflict-form" aria-orientation="vertical" aria-valuemin="0" tabindex="0" hidden></div>
  <form id="conflict-form">
    ${sections}
    <div class="actions"><button type="submit">Accept</button><button type="button" id="cancel">Cancel</button><button type="button" id="skip-all">Skip All</button></div>
  </form>
  <script nonce="${nonce}">
    const vscode = acquireVsCodeApi();
    const form = document.querySelector("form");
    const sections = Array.from(form.querySelectorAll("fieldset"));
    const disposeScrollbar = (${mountOverlayScrollbar.toString()})(
      document.querySelector(".overlay-scrollbar"),
      ${getScrollbarMetrics.toString()},
      ${getEditorScrollbarTrack.toString()},
      [document.body],
    );
    window.addEventListener("pagehide", disposeScrollbar, { once: true });
    const fitContent = (textarea) => {
      textarea.style.height = "auto";
      textarea.style.height = textarea.scrollHeight + "px";
    };
    window.addEventListener("resize", () => {
      form.querySelectorAll(".editor:not([hidden]) textarea").forEach(fitContent);
    });
    const updateHighlights = (index, changes) => {
      const cards = sections[index].querySelectorAll(".card");
      cards.forEach((card, side) => {
        const textarea = card.querySelector("textarea");
        if (!textarea) return;
        const preview = card.querySelector(".preview");
        const highlight = card.querySelector(".editor-highlight");
        const newLine = () => {
          const line = document.createElement("span");
          line.className = "diff-line";
          return line;
        };
        let line = newLine();
        const nodes = [line];
        changes.filter((change) => side === 0 ? !change.added : !change.removed)
          .forEach((change) => {
            const changed = side === 0 ? change.removed : change.added;
            const parts = change.value.split("\\n");
            parts.forEach((text, index) => {
              if (changed && (text || index < parts.length - 1)) line.classList.add("changed");
              if (text) {
                const node = changed ? document.createElement("mark") : document.createTextNode("");
                node.textContent = text;
                line.append(node);
              }
              if (index < parts.length - 1) {
                line.append(document.createTextNode("\\n"));
                line = newLine();
                nodes.push(line);
              }
            });
          });
        highlight.replaceChildren(...nodes);
        if (textarea.value) preview.replaceChildren(...nodes.map((node) => node.cloneNode(true)));
        else {
          const empty = document.createElement("em");
          empty.textContent = "Section is empty";
          preview.replaceChildren(empty);
        }
      });
    };
    window.addEventListener("message", (event) => {
      const message = event.data;
      if (!message || message.type !== "diff" || !sections[message.index] ||
        sections[message.index].revision !== message.revision) return;
      const section = sections[message.index];
      section.querySelector(".diff-status").textContent = message.changes ? "" : "Difference highlighting timed out.";
      if (message.changes) updateHighlights(message.index, message.changes);
    });
    sections.forEach((section, index) => {
      const cards = Array.from(section.querySelectorAll(".card"));
      section.revision = 0;
      const update = () => {
        const values = cards.map((card) => card.querySelector("textarea")?.value ?? "");
        vscode.postMessage({ type: "diff", index, revision: section.revision, original: values[0], generated: values[1] });
      };
      let timer;
      const drafts = new Map(cards.map((card) => {
        const textarea = card.querySelector("textarea");
        const value = card.dataset.present === "true" && card.dataset.empty !== "true"
          ? card.querySelector(".preview").textContent : "";
        if (textarea) {
          textarea.value = value;
          card.querySelector(".editor-highlight").textContent = textarea.value;
          textarea.addEventListener("input", () => {
            fitContent(textarea);
            section.revision++;
            clearTimeout(timer);
            section.querySelector(".diff-status").textContent = "";
            cards.forEach((choice) => {
              const input = choice.querySelector("textarea");
              if (!input) return;
              const preview = choice.querySelector(".preview");
              choice.querySelector(".editor-highlight").textContent = input.value;
              if (input.value) preview.textContent = input.value;
              else {
                const empty = document.createElement("em");
                empty.textContent = "Section is empty";
                preview.replaceChildren(empty);
              }
            });
            timer = setTimeout(update, 150);
          });
        }
        return [card, value];
      }));
      const show = (card, focus = false) => {
        cards.forEach((choice) => {
          const selected = choice === card;
          const textarea = choice.querySelector("textarea");
          const editor = choice.querySelector(".editor");
          choice.dataset.selected = String(selected);
          choice.querySelector(".card-select").setAttribute("aria-pressed", String(selected));
          choice.querySelector(".preview").hidden = selected && !!textarea;
          if (textarea) {
            editor.hidden = !selected;
            textarea.hidden = !selected;
            if (selected) fitContent(textarea);
          }
        });
        if (focus) card.querySelector("textarea")?.focus();
      };
      section.drafts = drafts;
      cards.forEach((card) => card.addEventListener("click", (event) => {
        if (event.target !== card.querySelector("textarea")) show(card, true);
      }));
      show(cards[0]);
      update();
    });
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const current = sections.map((section) =>
        section.querySelector('.card[data-selected="true"]').dataset.current === "true");
      const edits = sections.map((section) => {
        const card = section.querySelector('.card[data-selected="true"]');
        const textarea = card.querySelector("textarea");
        return !textarea || textarea.value === section.drafts.get(card) ? null : textarea.value;
      });
      vscode.postMessage({ type: "accept", current, edits });
    });
    document.querySelector("#cancel").addEventListener("click", () => vscode.postMessage({ type: "cancel" }));
    document.querySelector("#skip-all").addEventListener("click", () => vscode.postMessage({ type: "skipAll" }));
  </script>
</body>
</html>`;
  });
}
