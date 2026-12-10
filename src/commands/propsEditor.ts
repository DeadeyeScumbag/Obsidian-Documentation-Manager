import * as vscode from "vscode";
import fs from "node:fs/promises";
import YAML from "yaml";
import {
  COMPONENT_KINDS,
  CUSTOM_DOC_PROPS,
  CUSTOM_DOC_PROP_OPTIONS,
  DOC_PROPERTY_DEFINITIONS,
  DOC_STATUSES,
  docRoot,
  FRONT_MATTER_REGEX,
  PLATFORMS,
} from "../config";
import {
  getDocPropertyOptions,
  HIDDEN_DOC_PROPERTIES,
  isDocPropertyValue,
  isUntypedDocPropertyValue,
} from "../config/docProperties";
import type { DocPropertyValue } from "../config/docProperties";
import { updateFile } from "../fileSync/fileSystem";
import { getCustomDocDefaults } from "../fileSync/markdown/blocks/docProps";
import { YAML_HEADER_OPTIONS } from "../fileSync/markdown/blocks/yamlHeader";
import { updateComponentTemplate } from "../fileSync/markdown/crud";
import { guardDocumentation } from "../fileSync/markdown/documentGuard";
import { prepareObsidianLinkUpdates } from "../fileSync/markdown/obsidianLinkUpdates";
import { getRelPath } from "../fileSync/paths";
import { markInternalWrite } from "../fileSync/scheduling";

const HIDDEN_EDITOR_PROPERTIES = new Set([...HIDDEN_DOC_PROPERTIES, "Author"]);
const PROPERTY_LABELS: Record<string, string> = {
  componentType: "Component Type",
};

/**
 * Opens the properties editor for a given Markdown document, allowing the user to view and edit its frontmatter properties.
 * @param targetPath The path to the target Markdown document.
 * @param sourcePath Optional path to the source Markdown document for resolving defaults.
 * @returns A promise that resolves when the properties editor has been opened and any changes have been applied.
 * @environment Needs review. Observed imports: `../config`, `../fileSync/paths`, `vscode`, `node:fs/promises`, `yaml`, `../fileSync/markdown/blocks/docProps`, `../config/docProperties`, `../fileSync/markdown/blocks/yamlHeader`, `../fileSync/markdown/documentGuard`, `../fileSync/markdown/crud`, `../fileSync/markdown/obsidianLinkUpdates`, `../fileSync/scheduling`, `../fileSync/fileSystem`.
 */
export async function openPropsEditor(
  targetPath: string,
  sourcePath?: string,
): Promise<void> {
  const root = docRoot;
  const relativePath = getRelPath(root, targetPath);
  if (!relativePath || relativePath.startsWith("..")) {
    void vscode.window.showErrorMessage(
      "Could not locate the paired Markdown document.",
    );
    return;
  }

  let markdown: string;
  try {
    markdown = await fs.readFile(targetPath, "utf8");
  } catch (error) {
    void vscode.window.showErrorMessage(
      `Could not read the paired Markdown document: ${String(error)}`,
    );
    return;
  }

  const frontMatterMatch = FRONT_MATTER_REGEX.exec(markdown);
  if (!frontMatterMatch) {
    void vscode.window.showErrorMessage(
      "The Markdown document does not have a YAML frontmatter block.",
    );
    return;
  }

  let parsed: unknown;
  try {
    parsed = YAML.parse(frontMatterMatch[1]);
  } catch (error) {
    void vscode.window.showErrorMessage(
      `Could not parse the Markdown YAML frontmatter: ${String(error)}`,
    );
    return;
  }
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    void vscode.window.showErrorMessage(
      "The Markdown YAML frontmatter must contain a properties object.",
    );
    return;
  }

  const selectOptions: Record<string, string[]> = {
    ...CUSTOM_DOC_PROP_OPTIONS,
    componentType: [...COMPONENT_KINDS],
    Status: [...DOC_STATUSES],
    Platforms: [...PLATFORMS],
  };
  const unresolvedDefaults = sourcePath
    ? []
    : Object.keys(CUSTOM_DOC_PROPS).filter((key) =>
        Object.values(DOC_PROPERTY_DEFINITIONS[key]?.rootDefaults ?? {}).some(
          (value) => value !== null,
        ),
      );
  const properties = {
    ...(sourcePath
      ? getCustomDocDefaults(sourcePath)
      : Object.fromEntries(
          Object.entries(CUSTOM_DOC_PROPS).filter(
            ([key]) => !unresolvedDefaults.includes(key),
          ),
        )),
    ...(parsed as Record<string, unknown>),
  };
  const fields = Object.entries(properties)
    .filter(([key]) => !HIDDEN_EDITOR_PROPERTIES.has(key))
    .filter(([, value]) => isUntypedDocPropertyValue(value))
    .map(([key, value]) => {
      const field = DOC_PROPERTY_DEFINITIONS[key];
      const allowed = getDocPropertyOptions(
        key,
        DOC_PROPERTY_DEFINITIONS,
        COMPONENT_KINDS,
      );
      const options = field ? allowed : (selectOptions[key] ?? []);
      const isArray = field
        ? field.type === "list" || field.type === "tags"
        : Array.isArray(value);
      if (options.length && !isArray) {
        const label = PROPERTY_LABELS[key] ?? key;
        if (
          (key === "Status" || key === "Platforms") &&
          options.every((option) => typeof option === "string")
        ) {
          return createChipField(
            key,
            label,
            typeof value === "string" ? value : "",
            options.filter(
              (option): option is string => typeof option === "string",
            ),
          );
        }

        if (options.every((option) => typeof option === "string")) {
          return createSelectField(
            key,
            label,
            typeof value === "string" ? value : "",
            options.filter(
              (option): option is string => typeof option === "string",
            ),
          );
        }
        const selected = options.some((option) => option === value);
        const choices = options
          .map(
            (option) =>
              `<option value="${escapeHtml(JSON.stringify(option))}"${option === value ? " selected" : ""}>${escapeHtml(String(option))}</option>`,
          )
          .join("");
        const placeholder = selected
          ? ""
          : '<option value="" selected disabled>Choose a valid value</option>';
        return `<label><span>${escapeHtml(label)}</span><select name="${escapeHtml(key)}" data-kind="scalar" required>${placeholder}${choices}</select></label>`;
      }

      const initialValue = isArray
        ? JSON.stringify(value)
        : String(value ?? "");
      const type =
        field?.type ??
        (typeof value === "boolean"
          ? "checkbox"
          : typeof value === "number"
            ? "number"
            : "text");
      const invalid =
        field && !isDocPropertyValue(field.type, value, allowed)
          ? ' data-invalid-value="true"'
          : "";
      const control = isArray
        ? `<textarea name="${escapeHtml(key)}" data-kind="list">${escapeHtml(initialValue)}</textarea>`
        : type === "checkbox"
          ? `<input type="checkbox" name="${escapeHtml(key)}" data-kind="checkbox"${value === true ? " checked" : ""}${invalid} />`
          : `<input type="${type === "number" ? "number" : type === "date" ? "date" : type === "datetime" ? "datetime-local" : "text"}" name="${escapeHtml(key)}" value="${escapeHtml(initialValue)}"${type === "number" ? ' step="any"' : ""}${type === "number" || type === "date" || type === "datetime" ? " required" : ""}${key === "componentType" ? " disabled" : ""}${invalid} />`;

      return `<label><span>${escapeHtml(key)}</span>${control}</label>`;
    })
    .join("");

  const panel = vscode.window.createWebviewPanel(
    "docPropsEditor",
    "Document Properties",
    vscode.ViewColumn.Active,
    { enableScripts: true },
  );
  panel.webview.html = `<!doctype html>
<html lang="en">
  <meta charset="UTF-8" />
  <style>
    body {
      color: var(--vscode-foreground);
      background: var(--vscode-editor-background);
      font-family: var(--vscode-font-family);
    }
    #props-form {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }
    #props-form label {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }
    #props-form input:not([type="radio"]):not([type="hidden"]),
    #props-form select,
    #props-form textarea {
      box-sizing: border-box;
      width: 100%;
      padding: 0.4rem 0.5rem;
      color: inherit;
      background: transparent;
      border: 1px solid lightgray;
      border-radius: 5px;
    }
    #props-form select,
    #props-form select option {
      color: var(--vscode-foreground);
      background-color: var(--vscode-editor-background);
    }
    #props-form fieldset {
      margin: 0;
      padding: 0;
      border: 0;
    }
    #props-form legend {
      margin-bottom: 0.5rem;
    }
    #props-form .chip-options {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
    }
    #props-form label.chip {
      display: inline-flex;
      flex-direction: row;
      gap: 0;
      cursor: pointer;
    }
    #props-form .chip input[type="radio"] {
      position: absolute;
      width: 1px;
      height: 1px;
      margin: -1px;
      overflow: hidden;
      clip: rect(0, 0, 0, 0);
      white-space: nowrap;
      clip-path: inset(50%);
    }
    #props-form .chip span {
      padding: 0.35rem 0.75rem;
      border: 1px solid lightgray;
      border-radius: 999px;
      cursor: pointer;
    }
    #props-form .chip input:checked + span {
      color: var(--vscode-button-foreground);
      background: var(--vscode-button-background);
      border-color: var(--vscode-button-background);
    }
    #props-form .chip input:focus-visible + span {
      outline: 1px solid var(--vscode-focusBorder);
      outline-offset: 2px;
    }
    #props-form .invalid-choice {
      margin: 0.5rem 0 0;
      color: var(--vscode-errorForeground);
    }
    #save-status {
      margin: 0;
      color: var(--vscode-descriptionForeground);
    }
    #save-status[data-state="error"] {
      color: var(--vscode-errorForeground);
    }
  </style>
  <form id="props-form">
    ${unresolvedDefaults.length ? "<p>Open the paired source file to edit missing properties with source-root defaults.</p>" : ""}
    ${fields}
    <p id="save-status" role="status" aria-live="polite">Changes save automatically.</p>
  </form>
  <script>
    const vscode = acquireVsCodeApi();
    const form = document.querySelector("#props-form");
    const saveStatus = document.querySelector("#save-status");
    let revision = 0;
    let lastSentRevision = 0;
    let saveTimer;

    for (const element of form.querySelectorAll('[data-invalid-value]')) {
      element.setCustomValidity("Change this invalid value before saving.");
      element.addEventListener("input", () => element.setCustomValidity(""));
    }

    function collectValues() {
      return Object.fromEntries(
        [...form.elements]
          .filter(
            (element) =>
              element.name &&
              !element.disabled &&
              (element.type !== "radio" || element.checked),
          )
          .map((element) => [
            element.name,
            element.dataset.kind === "list" || element.dataset.kind === "scalar"
              ? JSON.parse(element.value)
              : element.dataset.kind === "checkbox"
                ? element.checked
                : element.type === "number"
                  ? element.valueAsNumber
                  : element.value,
          ]),
      );
    }

    function sendSave() {
      if (revision === lastSentRevision) return;
      for (const element of form.querySelectorAll('[data-kind="list"]')) {
        try {
          const value = JSON.parse(element.value);
          element.setCustomValidity(Array.isArray(value) ? "" : "Enter a JSON list.");
        } catch {
          element.setCustomValidity("Enter a JSON list.");
        }
      }
      if (!form.reportValidity()) {
        saveStatus.textContent = "Choose valid values before saving.";
        saveStatus.dataset.state = "error";
        return;
      }

      lastSentRevision = revision;
      saveStatus.textContent = "Saving...";
      saveStatus.dataset.state = "";
      vscode.postMessage({
        type: "save",
        revision,
        values: collectValues(),
      });
    }

    function scheduleSave(deferSave = false) {
      revision++;
      saveStatus.textContent = "Unsaved changes";
      saveStatus.dataset.state = "";
      clearTimeout(saveTimer);
      if (!deferSave) saveTimer = setTimeout(sendSave, 400);
    }

    function isTextInput(element) {
      return element instanceof HTMLTextAreaElement ||
        (element instanceof HTMLInputElement &&
          !["checkbox", "radio", "button", "submit", "reset", "hidden", "range", "color", "file"].includes(element.type));
    }

    form.addEventListener("focusin", (event) => {
      if (isTextInput(event.target)) clearTimeout(saveTimer);
    });
    form.addEventListener("input", (event) => {
      if (event.target.type !== "radio" && event.target.tagName !== "SELECT") {
        scheduleSave(isTextInput(event.target));
      }
    });
    form.addEventListener("change", (event) => {
      if (!isTextInput(event.target)) scheduleSave();
    });
    form.addEventListener("focusout", (event) => {
      if (isTextInput(event.target) &&
          !(form.contains(event.relatedTarget) && isTextInput(event.relatedTarget)) &&
          revision !== lastSentRevision) {
        clearTimeout(saveTimer);
        saveTimer = setTimeout(sendSave, 400);
      }
    });

    window.addEventListener("message", (event) => {
      const message = event.data;
      if (message.revision !== revision) return;

      if (message.type === "cancelled") {
        const component = form.elements.namedItem("componentType");
        if (component) component.value = message.previousComponentType;
        saveStatus.textContent = "Component type change cancelled. Other changes remain unsaved.";
        saveStatus.dataset.state = "";
      } else if (message.type === "saved") {
        saveStatus.textContent = "Saved";
        saveStatus.dataset.state = "";
      } else if (message.type === "saveError") {
        saveStatus.textContent = "Save failed: " + message.error;
        saveStatus.dataset.state = "error";
      }
    });

    window.addEventListener("beforeunload", () => {
      clearTimeout(saveTimer);
      sendSave();
    });
  </script>
</html>`;

  let saveQueue: Promise<void> = Promise.resolve();
  let editorReplaced = false;
  panel.webview.onDidReceiveMessage((message: unknown) => {
    if (
      !message ||
      typeof message !== "object" ||
      !("type" in message) ||
      message.type !== "save" ||
      !("revision" in message) ||
      typeof message.revision !== "number" ||
      !Number.isInteger(message.revision) ||
      !("values" in message) ||
      !message.values ||
      typeof message.values !== "object" ||
      Array.isArray(message.values)
    ) {
      return;
    }

    const revision = message.revision;
    const submittedValues = message.values;
    saveQueue = saveQueue
      .then(async () => {
        if (editorReplaced) return;
        const values: [string, DocPropertyValue][] = [];
        for (const [key, value] of Object.entries(submittedValues)) {
          if (HIDDEN_EDITOR_PROPERTIES.has(key)) continue;

          const field = DOC_PROPERTY_DEFINITIONS[key];
          if (
            !isUntypedDocPropertyValue(value) ||
            (field &&
              !isDocPropertyValue(
                field.type,
                value,
                getDocPropertyOptions(
                  key,
                  DOC_PROPERTY_DEFINITIONS,
                  COMPONENT_KINDS,
                ),
              ))
          ) {
            throw new Error(`Invalid value for document property "${key}".`);
          }
          if (
            key === "componentType" &&
            (typeof value !== "string" ||
              !getDocPropertyOptions(
                key,
                DOC_PROPERTY_DEFINITIONS,
                COMPONENT_KINDS,
              ).includes(value))
          ) {
            throw new Error(
              "The selected component type has no matching template.",
            );
          }
          values.push([key, value]);
        }

        const currentMarkdown = await fs.readFile(targetPath, "utf8");
        const currentFrontMatterMatch =
          FRONT_MATTER_REGEX.exec(currentMarkdown);
        if (!currentFrontMatterMatch) {
          throw new Error(
            "The Markdown document no longer has a YAML frontmatter block.",
          );
        }

        const currentProperties: unknown = YAML.parse(
          currentFrontMatterMatch[1],
        );
        if (
          !currentProperties ||
          typeof currentProperties !== "object" ||
          Array.isArray(currentProperties)
        ) {
          throw new Error(
            "The current Markdown YAML frontmatter must contain a properties object.",
          );
        }

        const updatedProperties = {
          ...(currentProperties as Record<string, unknown>),
          ...Object.fromEntries(values),
        };
        const serializedProperties = YAML.stringify(
          updatedProperties,
          YAML_HEADER_OPTIONS,
        );
        const updatedFrontMatter = `---\n${serializedProperties}---`;
        const updatedMarkdown =
          updatedFrontMatter +
          currentMarkdown.slice(currentFrontMatterMatch[0].length);

        const verifyDocument = guardDocumentation(targetPath, currentMarkdown);
        const componentType = updatedProperties.componentType;
        if (
          typeof componentType === "string" &&
          componentType !==
            (currentProperties as Record<string, unknown>).componentType
        ) {
          if (!sourcePath)
            throw new Error(
              "Open the paired source file before changing the component type.",
            );
          const regenerated = await updateComponentTemplate(
            componentType,
            targetPath,
            sourcePath,
          );
          if (!regenerated) {
            await panel.webview.postMessage({
              type: "cancelled",
              revision,
              previousComponentType:
                (currentProperties as Record<string, unknown>).componentType ??
                "",
            });
            return;
          }
          const links = await prepareObsidianLinkUpdates(
            targetPath,
            currentMarkdown,
            regenerated.markdown,
            { promptForReplacements: false },
          );
          if (!links)
            throw new Error("Link update cancelled; no changes were saved.");
          const verify = async () => {
            if (root !== docRoot)
              throw new Error("The documentation workspace changed.");
            await regenerated.verifyTemplate();
            await verifyDocument();
            await links.verify();
          };
          await verify();
          markInternalWrite(targetPath);
          await updateFile(root, relativePath, ".md", links.markdown, verify);
          await links.writeLinks();
          editorReplaced = true;
          panel.dispose();
          await openPropsEditor(targetPath, sourcePath);
          return;
        }

        markInternalWrite(targetPath);
        await updateFile(docRoot, relativePath, ".md", updatedMarkdown);
        await panel.webview.postMessage({ type: "saved", revision });
      })
      .catch((error: unknown) => {
        void panel.webview.postMessage({
          type: "saveError",
          revision,
          error: String(error),
        });
      });
  });
}

/**
 * Renders an HTML select for a document property.
 * @param key The property key.
 * @param label The visible field label.
 * @param currentValue The current property value.
 * @param options The available choices.
 * @returns The HTML select field.
 */
function createSelectField(
  key: string,
  label: string,
  currentValue: string,
  options: string[],
): string {
  const selectedValue = options.find(
    (option) => option.toLowerCase() === currentValue.trim().toLowerCase(),
  );
  const placeholder = selectedValue
    ? ""
    : `<option value="" selected disabled>${
        currentValue
          ? `Invalid current value: ${escapeHtml(currentValue)}`
          : "Select a value"
      }</option>`;
  const optionElements = options
    .map(
      (option) =>
        `<option value="${escapeHtml(option)}"${
          option === selectedValue ? " selected" : ""
        }>${escapeHtml(option)}</option>`,
    )
    .join("");

  return `<label><span>${escapeHtml(label)}</span><select name="${escapeHtml(key)}" required>${placeholder}${optionElements}</select></label>`;
}

/**
 * Renders an HTML radio chip group for a document property.
 * @param key The property key.
 * @param label The visible group label.
 * @param currentValue The current property value.
 * @param options The available choices.
 * @returns The HTML chip group.
 */
function createChipField(
  key: string,
  label: string,
  currentValue: string,
  options: string[],
): string {
  const selectedValue = options.find(
    (option) => option.toLowerCase() === currentValue.trim().toLowerCase(),
  );
  const hiddenValue = `<input type="hidden" name="${escapeHtml(key)}" value="${escapeHtml(currentValue)}" />`;
  const chips = options
    .map((option, index) => {
      const inputId = `${key}-${index}`;
      const checked = option === selectedValue ? " checked" : "";
      const required = index === 0 ? " required" : "";
      return `<label class="chip" for="${escapeHtml(inputId)}"><input id="${escapeHtml(inputId)}" type="radio" name="${escapeHtml(key)}" value="${escapeHtml(option)}"${checked}${required} /><span>${escapeHtml(option)}</span></label>`;
    })
    .join("");
  const invalidMessage =
    selectedValue || !currentValue
      ? ""
      : `<p class="invalid-choice">Current value "${escapeHtml(currentValue)}" is invalid. Choose an option.</p>`;

  return `<fieldset><legend>${escapeHtml(label)}</legend>${hiddenValue}<div class="chip-options" role="radiogroup" aria-label="${escapeHtml(label)}">${chips}</div>${invalidMessage}</fieldset>`;
}

/**
 * Escapes text for inclusion in the properties editor HTML.
 * @param value The text to escape.
 * @returns The escaped HTML text.
 */
function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (char) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[char];
  });
}
