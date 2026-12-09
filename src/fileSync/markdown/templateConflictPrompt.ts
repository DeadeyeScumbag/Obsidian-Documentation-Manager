import { randomBytes } from "node:crypto";
import * as vscode from "vscode";
import type { AddedTemplateSection, TemplateConflict } from "./templateMerge";
import { templateConflictSession } from "./templateConflictSession";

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
 * @returns The keys of retained existing sections, or undefined if the update is skipped.
 */
export async function chooseTemplateSections(
  documentPath: string,
  conflicts: TemplateConflict[],
  additions: AddedTemplateSection[] = [],
): Promise<ReadonlySet<string> | undefined> {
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
      <button type="button" class="card" aria-label="${label}" aria-pressed="${current}" data-current="${current}">
        <span class="card-heading"><strong>${label}</strong><span class="selected" aria-hidden="true">Selected</span></span>
        <span class="preview">${value === undefined ? "<em>Section not present</em>" : value === "" ? "<em>Section is empty</em>" : escapeHtml(value)}</span>
      </button>`;
      return `<fieldset><legend>${escapeHtml(title)}</legend><div class="choices">
      ${card("Original text", conflict.existing, true)}
      ${card("Generated text", conflict.template, false)}
    </div></fieldset>`;
    })
    .join("");

  const panel = vscode.window.createWebviewPanel(
    "templateConflict",
    "Resolve Template Changes",
    vscode.ViewColumn.Active,
    { enableScripts: true },
  );
  return new Promise((resolve) => {
    let settled = false;
    const finish = (selection: ReadonlySet<string> | undefined) => {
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
      } else if (message.type === "accept") {
        if (
          !("current" in message) ||
          !Array.isArray(message.current) ||
          message.current.length !== conflicts.length ||
          !message.current.every((value: unknown) => typeof value === "boolean")
        ) {
          console.warn("Invalid template conflict selection.");
          return;
        }
        const current: boolean[] = message.current;
        finish(
          new Set(
            conflicts
              .filter((_, index) => current[index])
              .map((conflict) => conflict.key),
          ),
        );
      }
    });
    panel.webview.html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'nonce-${nonce}'; script-src 'nonce-${nonce}';">
  <style nonce="${nonce}">
    body { color: var(--vscode-foreground); background: var(--vscode-editor-background); font-family: var(--vscode-font-family); }
    form { display: flex; flex-direction: column; gap: 1rem; }
    fieldset { border: 0; padding: 0; margin: 0; min-width: 0; }
    legend { font-weight: bold; margin-bottom: 0.5rem; }
    .choices { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0.75rem; }
    .card { display: flex; flex-direction: column; gap: 0.75rem; padding: 1rem; border: 2px solid var(--vscode-panel-border); border-radius: 5px; cursor: pointer; min-width: 0; text-align: left; font: inherit; color: var(--vscode-foreground); background: var(--vscode-editor-background); }
    .card:hover { background: var(--vscode-list-hoverBackground); }
    .card[aria-pressed="true"] { border-color: var(--vscode-focusBorder); background: var(--vscode-list-activeSelectionBackground); color: var(--vscode-list-activeSelectionForeground); }
    button:focus-visible { outline: 2px solid var(--vscode-focusBorder); outline-offset: 2px; }
    .card-heading { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 0.5rem; width: 100%; }
    .selected { visibility: hidden; }
    .card[aria-pressed="true"] .selected { visibility: visible; }
    .preview { white-space: pre-wrap; overflow-wrap: anywhere; font-family: var(--vscode-editor-font-family); min-width: 0; width: 100%; }
    .added-preview { box-sizing: border-box; padding: 1rem; border: 1px solid var(--vscode-panel-border); border-radius: 5px; }
    .actions { display: flex; gap: 0.5rem; }
    .actions button { padding: 0.4rem 1rem; color: var(--vscode-button-foreground); background: var(--vscode-button-background); border: 0; cursor: pointer; }
    .actions button:hover { background: var(--vscode-button-hoverBackground); }
    #cancel, #skip-all { color: var(--vscode-button-secondaryForeground); background: var(--vscode-button-secondaryBackground); }
  </style>
</head>
<body>
  <h1>Resolve template changes</h1>
  <p>${escapeHtml(documentPath)}</p>
  <p>Click the original or generated card to choose the text to keep for each section, then select Accept. Original text is selected initially.</p>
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
  <p>Skip All leaves this document and later documents with template conflicts unchanged for this sync. A new sync will prompt again.</p>
  <form>
    ${sections}
    <div class="actions"><button type="submit">Accept</button><button type="button" id="cancel">Cancel</button><button type="button" id="skip-all">Skip All</button></div>
  </form>
  <script nonce="${nonce}">
    const vscode = acquireVsCodeApi();
    const form = document.querySelector("form");
    form.querySelectorAll(".card").forEach((card) => {
      card.addEventListener("click", () => {
        card.closest(".choices").querySelectorAll(".card").forEach((choice) => {
          choice.setAttribute("aria-pressed", String(choice === card));
        });
      });
    });
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const current = Array.from(form.querySelectorAll("fieldset"), (section) =>
        section.querySelector('.card[aria-pressed="true"]').dataset.current === "true");
      vscode.postMessage({ type: "accept", current });
    });
    document.querySelector("#cancel").addEventListener("click", () => vscode.postMessage({ type: "cancel" }));
    document.querySelector("#skip-all").addEventListener("click", () => vscode.postMessage({ type: "skipAll" }));
  </script>
</body>
</html>`;
  });
}
