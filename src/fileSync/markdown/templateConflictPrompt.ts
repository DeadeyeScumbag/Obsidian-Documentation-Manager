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
import {
  getEditorScrollbarTrack,
  getScrollbarMetrics,
  mountOverlayScrollbar,
} from "../../views/overlayScrollbar";
import overlayScrollbarCss from "../../views/overlayScrollbar.css?raw";
import { escapeHtml } from "../../views/escapeHtml";

/**
 * Prompts for which existing sections to retain during a template update.
 * @param documentPath The affected document path.
 * @param conflicts The conflicting sections to choose between.
 * @param additions The new sections to preview.
 * @returns The selected versions and edits, or undefined if the update is skipped.
 * @environment Needs review. Observed imports: `./templateConflictSession`, `node:crypto`, `vscode`.
 * @param generatedSections Whether to allow merging of generated sections with existing ones.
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
      const canMerge =
        generatedSections &&
        conflict.existing !== undefined &&
        conflict.template !== undefined;
      return `<fieldset><legend>${escapeHtml(title)}</legend><div class="choices"${canMerge ? ' data-mergeable="true" data-merged="false"' : ""}>
    <div class="choice-pair">
      ${card("Original text", conflict.existing, true)}
      ${card("Generated text", conflict.template, false)}
      ${
        canMerge
          ? `<button type="button" class="merge-toggle" aria-label="Merge sections" title="Merge sections">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h4l8 14h4M4 19h4l8-14h4M17 2l3 3-3 3M17 16l3 3-3 3"/></svg>
      </button>`
          : ""
      }
    </div>
    ${
      canMerge
        ? `<div class="merged-card" hidden>
      <div class="merged-heading"><strong>Merged text</strong><button type="button" class="split-toggle" aria-label="Split sections" title="Split sections">
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M8.5 7.5 20 19M8.5 16.5 20 5"/></svg>
      </button></div>
      <p class="merge-hint">Review the combined text, especially tables and code. Splitting preserves this draft and both original drafts.</p>
      <div class="merged-editor"><textarea aria-label="Edit Merged text" rows="1" spellcheck="false"></textarea></div>
    </div>`
        : ""
    }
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
      } else if (message.type === "diff" || message.type === "merge") {
        if (
          !("index" in message) ||
          !Number.isInteger(message.index) ||
          typeof message.index !== "number" ||
          message.index < 0 ||
          message.index >= conflicts.length ||
          !("revision" in message) ||
          !Number.isInteger(message.revision) ||
          !("original" in message) ||
          typeof message.original !== "string" ||
          !("generated" in message) ||
          typeof message.generated !== "string" ||
          (message.type === "merge" &&
            (!generatedSections ||
              conflicts[message.index].existing === undefined ||
              conflicts[message.index].template === undefined))
        ) {
          console.warn("Invalid collision diff request.");
          return;
        }
        const { type, index, revision, original, generated } = message;
        diffWordsWithSpace(original, generated, {
          timeout: 1000,
          callback: (changes) => {
            if (!settled) {
              if (!changes) console.warn("Collision highlighting timed out.");
              void panel.webview.postMessage({
                type,
                index,
                revision,
                changes,
              });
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
    ${overlayScrollbarCss}
    [hidden] { display: none !important; }
    form { display: flex; flex-direction: column; gap: 1rem; }
    fieldset { border: 0; padding: 0; margin: 0; min-width: 0; }
    legend { font-weight: bold; margin-bottom: 0.5rem; }
    .choices { position: relative; }
    .choice-pair { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0.75rem; position: relative; }
    .choices[data-mergeable="true"] .choice-pair { gap: 2.5rem; }
    .actions button, .merge-toggle, .split-toggle { font: inherit; min-height: 28px; padding: 4px 9px; color: var(--vscode-input-foreground); background: var(--vscode-input-background); border: 1px solid var(--vscode-input-border, transparent); border-radius: 4px; cursor: pointer; }
    .actions button:hover:not(:disabled), .merge-toggle:hover:not(:disabled), .split-toggle:hover:not(:disabled) { background: var(--vscode-toolbar-hoverBackground); }
    .actions button:disabled, .merge-toggle:disabled, .split-toggle:disabled { opacity: 0.6; cursor: default; }
    .merge-toggle, .split-toggle { display: grid; place-items: center; width: 2rem; height: 2rem; padding: 0.35rem; z-index: 1; }
    .merge-toggle { position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); }
    .merge-toggle svg, .split-toggle svg { width: 100%; height: 100%; fill: none; stroke: currentColor; stroke-width: 1.7; stroke-linecap: round; stroke-linejoin: round; }
    .card, .merged-card { min-width: 0; padding: 1rem; border-radius: 5px; background: var(--vscode-editor-background); }
    .merged-card { position: relative; border: 2px solid var(--vscode-focusBorder); }
    .merged-heading { display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; gap: 0.5rem; }
    .merged-heading::after { content: ""; }
    .merged-card::before { content: ""; position: absolute; top: 3.5rem; bottom: 1rem; left: 50%; border-left: 1px dotted var(--vscode-panel-border); pointer-events: none; }
    .merge-hint { position: relative; margin: 0.5rem 0; color: var(--vscode-descriptionForeground); }
    .merged-editor { position: relative; }
    .choices[data-animating="merge"] .choice-pair, .choices[data-animating="split"] .merged-card, .editor-highlight { position: absolute; inset: 0; pointer-events: none; }
    .choices[data-animating="merge"] .choice-pair .card:first-child { animation: zip-left 420ms cubic-bezier(.2,.75,.25,1) both; }
    .choices[data-animating="merge"] .choice-pair .card:nth-child(2) { animation: zip-right 420ms cubic-bezier(.2,.75,.25,1) both; }
    .choices[data-animating="merge"] .merge-toggle { opacity: 0; }
    .choices[data-animating="merge"] .merged-card { animation: merged-in 420ms cubic-bezier(.2,.75,.25,1) both; }
    .choices[data-animating="merge"] .merged-editor textarea { animation: merged-text-in 260ms 140ms ease-out both; }
    .choices[data-animating="split"] .merged-card { animation: merged-out 420ms cubic-bezier(.2,.75,.25,1) both; }
    .choices[data-animating="split"] .choice-pair .card:first-child { animation: unzip-left 420ms cubic-bezier(.2,.75,.25,1) both; }
    .choices[data-animating="split"] .choice-pair .card:nth-child(2) { animation: unzip-right 420ms cubic-bezier(.2,.75,.25,1) both; }
    @keyframes zip-left {
      to { transform: translateX(24%) scale(.94); opacity: 0; }
    }
    @keyframes zip-right {
      to { transform: translateX(-24%) scale(.94); opacity: 0; }
    }
    @keyframes unzip-left {
      from { transform: translateX(24%) scale(.94); opacity: 0; }
    }
    @keyframes unzip-right {
      from { transform: translateX(-24%) scale(.94); opacity: 0; }
    }
    @keyframes merged-in { from { opacity: 0; transform: translateY(8px) scale(.985); } to { opacity: 1; transform: translateY(0) scale(1); } }
    @keyframes merged-out { to { opacity: 0; transform: translateY(8px) scale(.985); } }
    @keyframes merged-text-in { from { opacity: 0; } to { opacity: 1; } }
    @media (prefers-reduced-motion: reduce) {
      .choices .choice-pair .card, .choices .merged-card, .choices .merged-editor textarea { animation-duration: 0.01ms !important; }
    }
    .card { --card-border-color: var(--vscode-panel-border); display: flex; flex-direction: column; border: 2px solid var(--card-border-color); color: var(--vscode-foreground); }
    .card:hover, .card[data-selected="true"] { --card-border-color: var(--vscode-focusBorder); }
    .card-select { display: flex; flex-direction: column; gap: 0.75rem; padding: 0; border: 0; cursor: pointer; min-width: 0; width: 100%; text-align: left; font: inherit; color: inherit; background: transparent; }
    button:focus-visible { outline: 1px solid var(--vscode-focusBorder); outline-offset: 1px; }
    .card-heading { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 0.5rem; width: 100%; }
    .selected { visibility: hidden; }
    .card[data-selected="true"] .selected { visibility: visible; }
    .preview { min-width: 0; }
    .editor { position: relative; margin-top: 0.75rem; }
    .editor-highlight, .card textarea, .merged-editor textarea { box-sizing: border-box; font: inherit; line-height: normal; letter-spacing: normal; tab-size: 4; padding: 0.5rem; border: 1px solid transparent; border-radius: 5px; }
    .preview, .editor-highlight, .card textarea, .merged-editor textarea { width: 100%; font-family: var(--vscode-editor-font-family); white-space: pre-wrap; overflow-wrap: anywhere; }
    .card textarea, .merged-editor textarea { display: block; position: relative; resize: none; overflow: hidden; background: transparent; }
    .card textarea { color: transparent; caret-color: var(--vscode-editor-foreground); border-color: var(--card-border-color); }
    .merged-editor textarea { color: var(--vscode-editor-foreground); border-color: var(--vscode-focusBorder); }
    .card textarea:focus, .merged-editor textarea:focus { outline: none; }
    .card textarea::placeholder { color: var(--vscode-input-placeholderForeground); }
    .card { --diff-color: var(--vscode-diffEditor-removedTextBackground, rgba(255, 80, 80, 0.35)); }
    .card[data-current="false"] { --diff-color: var(--vscode-diffEditor-insertedTextBackground, rgba(80, 200, 80, 0.35)); }
    .diff-line { display: block; min-height: 1lh; }
    .diff-line.changed { background: color-mix(in srgb, var(--diff-color) 35%, transparent); }
    .card mark { color: inherit; background: var(--diff-color); }
    .added-preview { box-sizing: border-box; padding: 1rem; border: 1px solid var(--vscode-panel-border); border-radius: 5px; }
    .actions { display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 6px; }
  </style>
</head>
<body>
  <h1>${generatedSections ? "Resolve Markdown collisions" : "Resolve template changes"}</h1>
  <p>${escapeHtml(documentPath)}</p>
  <p>Choose the original or generated text for each section${generatedSections ? ", or merge both when available" : ""}, edit it if needed, then select Accept. Original text is selected initially.</p>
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
      form.querySelectorAll(".editor:not([hidden]) textarea, .merged-card:not([hidden]) textarea").forEach(fitContent);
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
      if (!message || !sections[message.index]) return;
      const section = sections[message.index];
      if (message.type === "merge") {
        section.finishMerge?.(message);
        return;
      }
      if (message.type !== "diff" || section.revision !== message.revision) return;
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
      const choices = section.querySelector(".choices");
      const mergeButton = section.querySelector(".merge-toggle");
      if (mergeButton) {
        const pair = section.querySelector(".choice-pair");
        const merged = section.querySelector(".merged-card");
        const mergedInput = merged.querySelector("textarea");
        const status = section.querySelector(".diff-status");
        let animationTimer;
        let hasMergedDraft = false;
        let mergedInputs;
        const animate = (merging) => {
          clearTimeout(animationTimer);
          choices.dataset.merged = String(merging);
          choices.dataset.animating = merging ? "merge" : "split";
          pair.hidden = false;
          merged.hidden = false;
          pair.inert = merging;
          merged.inert = !merging;
          pair.setAttribute("aria-hidden", String(merging));
          merged.setAttribute("aria-hidden", String(!merging));
          if (merging) {
            fitContent(mergedInput);
            mergedInput.focus();
          } else {
            mergeButton.focus();
          }
          animationTimer = setTimeout(() => {
            pair.hidden = merging;
            merged.hidden = !merging;
            delete choices.dataset.animating;
          }, 420);
        };
        mergedInput.addEventListener("input", () => fitContent(mergedInput));
        mergeButton.addEventListener("click", () => {
          if (hasMergedDraft) {
            const values = cards.map((card) => card.querySelector("textarea").value);
            status.textContent = values.some((value, side) => value !== mergedInputs[side])
              ? "Restored the previous merge draft; split text has changed."
              : "";
            animate(true);
            return;
          }
          mergeButton.disabled = true;
          status.textContent = "Preparing merge...";
          vscode.postMessage({
            type: "merge", index, revision: section.revision,
            original: cards[0].querySelector("textarea").value,
            generated: cards[1].querySelector("textarea").value,
          });
        });
        section.finishMerge = (message) => {
          mergeButton.disabled = false;
          if (message.revision !== section.revision) {
            status.textContent = "The text changed while preparing the merge. Try again.";
            return;
          }
          if (!message.changes) {
            status.textContent = "The merge timed out. Try again or edit a selected version.";
            return;
          }
          let result = "";
          let original = "";
          let generated = "";
          const flush = () => {
            if (original && generated) {
              const separator = /[\\r\\n]/.test(original + generated)
                ? (/[\\r\\n]$/.test(original) || /^[\\r\\n]/.test(generated) ? "" : "\\n")
                : " / ";
              result += original + separator + generated;
            } else {
              result += original + generated;
            }
            original = "";
            generated = "";
          };
          message.changes.forEach((change) => {
            if (change.removed) original += change.value;
            else if (change.added) generated += change.value;
            else {
              flush();
              result += change.value;
            }
          });
          flush();
          mergedInput.value = result;
          hasMergedDraft = true;
          mergedInputs = cards.map((card) => card.querySelector("textarea").value);
          status.textContent = "";
          animate(true);
        };
        merged.querySelector(".split-toggle").addEventListener("click", () => animate(false));
      }
      show(cards[0]);
      update();
    });
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const current = sections.map((section) =>
        section.querySelector(".choices").dataset.merged === "true" ||
        section.querySelector('.card[data-selected="true"]').dataset.current === "true");
      const edits = sections.map((section) => {
        if (section.querySelector(".choices").dataset.merged === "true")
          return section.querySelector(".merged-card textarea").value;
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
