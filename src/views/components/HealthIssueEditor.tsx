import { useEffect, useId, useMemo, useState } from "react";
import MDIt from "markdown-it";
import { Markdown as MD } from "@tiptap/markdown";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import hljs from "highlight.js/lib/core";
import javascript from "highlight.js/lib/languages/javascript";
import typescript from "highlight.js/lib/languages/typescript";
import xml from "highlight.js/lib/languages/xml";

const md = new MDIt({ html: true });
hljs.registerLanguage("javascript", javascript);
hljs.registerLanguage("typescript", typescript);
hljs.registerLanguage("xml", xml);

function mdStructure(value: string): string {
  const tokens = md.parse(value, {});
  return JSON.stringify(
    tokens.map(function serialize(token): unknown {
      return {
        type: token.type,
        tag: token.tag,
        nesting: token.nesting,
        attrs: token.attrs,
        content: token.type === "inline" ? undefined : token.content,
        info: token.info,
        children: token.children?.map(serialize),
      };
    }),
  );
}

function hasWikiLink(value: string): boolean {
  return md
    .parse(value, {})
    .some((token) =>
      token.children?.some(
        (child) =>
          child.type === "text" && /!?\[\[[^\]\r\n]+\]\]/.test(child.content),
      ),
    );
}

interface HealthIssueEditorProps {
  description?: string;
  exampleLabel?: string;
  expectedExample?: string;
  content: string;
  functionSource?: string;
  functionLanguage?: "javascript" | "typescript";
  busy?: boolean;
  error?: string;
  unsupportedReason?: string;
  onSave(content: string): void;
  onCancel(): void;
}

/**
 * Renders the health issue editor, allowing users to view and edit issue content, with optional function source highlighting and validation for unsupported content.
 * @param param1 The props object.
 * @param param1.description What the health issue means and what needs to be added.
 * @param param1.exampleLabel The label for the expected text example.
 * @param param1.expectedExample An example of the expected documentation text.
 * @param param1.content The content of the health issue in markdown format.
 * @param param1.functionSource The source code of the related function, if any.
 * @param param1.functionLanguage The programming language of the function source.
 * @param param1.busy Whether the editor is in a busy state.
 * @param param1.error The error message, if any.
 * @param param1.unsupportedReason The reason why the content is unsupported, if any.
 * @param param1.onSave Callback to save the edited content.
 * @param param1.onCancel Callback to cancel the editing.
 * @returns The rendered health issue editor component.
 * @environment
 */
export function HealthIssueEditor({
  description,
  exampleLabel = "Expected Markdown example",
  expectedExample,
  content,
  functionSource: funcSource,
  functionLanguage: funcLanguage = "typescript",
  busy = false,
  error,
  unsupportedReason,
  onSave,
  onCancel,
}: HealthIssueEditorProps) {
  const linkId = useId();
  const [link, setLink] = useState("");
  const [linkError, setLinkError] = useState("");
  const highlightedSource = useMemo(
    () =>
      funcSource === undefined
        ? undefined
        : hljs.highlight(funcSource, { language: funcLanguage }).value,
    [funcSource, funcLanguage],
  );
  const editor = useEditor(
    {
      extensions: [
        StarterKit.configure({
          link: { openOnClick: false, autolink: false },
          gapcursor: false,
        }),
        MD,
      ],
      content,
      contentType: "markdown",
      injectCSS: false,
      editorProps: {
        attributes: {
          role: "textbox",
          "aria-label": "Issue content",
          "aria-multiline": "true",
        },
      },
    },
    [content],
  );

  const initial = useMemo(
    () =>
      editor && {
        document: JSON.stringify(editor.getJSON()),
        unsupported:
          Boolean(unsupportedReason) ||
          hasWikiLink(content) ||
          mdStructure(content) !== mdStructure(editor.getMarkdown()),
      },
    [editor, content, unsupportedReason],
  );

  useEffect(() => {
    editor?.setEditable(!busy && !initial?.unsupported);
  }, [editor, busy, initial]);

  const unsupported = initial?.unsupported;
  const disabled = busy || !editor || Boolean(unsupported);

  return (
    <main className="health-editor-panel native-scrollbar">
      {description && (
        <section
          className="health-editor-description"
          aria-label="Issue description"
        >
          <h3>Issue description</h3>
          <p>{description}</p>
        </section>
      )}
      {expectedExample && (
        <section className="health-editor-example" aria-label={exampleLabel}>
          <h3>{exampleLabel}</h3>
          <pre className="native-scrollbar">
            <code>{expectedExample}</code>
          </pre>
        </section>
      )}
      {funcSource !== undefined && (
        <>
          <pre
            className="health-editor-source native-scrollbar"
            role="region"
            aria-label="Function source"
            tabIndex={0}
          >
            <code
              dangerouslySetInnerHTML={{ __html: highlightedSource ?? "" }}
            />
          </pre>
          <hr className="health-editor-source-divider" />
        </>
      )}
      {unsupported && (
        <p className="error" role="alert">
          {unsupportedReason ??
            "This content uses formatting the visual editor cannot safely preserve. Edit it in the source file instead."}
        </p>
      )}
      <div
        className="health-editor-toolbar"
        role="toolbar"
        aria-label="Formatting"
      >
        {(
          [
            ["Bold", () => editor?.chain().focus().toggleBold().run()],
            ["Italic", () => editor?.chain().focus().toggleItalic().run()],
            [
              "Heading",
              () => editor?.chain().focus().toggleHeading({ level: 2 }).run(),
            ],
            ["Bullets", () => editor?.chain().focus().toggleBulletList().run()],
            [
              "Numbered list",
              () => editor?.chain().focus().toggleOrderedList().run(),
            ],
            ["Inline code", () => editor?.chain().focus().toggleCode().run()],
            [
              "Code block",
              () => editor?.chain().focus().toggleCodeBlock().run(),
            ],
          ] as const
        ).map(([label, action]) => (
          <button
            type="button"
            key={label}
            disabled={disabled}
            onMouseDown={(event) => event.preventDefault()}
            onClick={action}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="health-editor-link">
        <label htmlFor={`${linkId}-link`}>Link destination</label>
        <input
          id={`${linkId}-link`}
          value={link}
          disabled={disabled}
          onChange={(event) => {
            setLink(event.currentTarget.value);
            setLinkError("");
          }}
        />
        <button
          type="button"
          disabled={disabled || !link.trim()}
          onClick={() => {
            if (!editor) return;
            if (editor.state.selection.empty && !editor.isActive("link")) {
              setLinkError("Select text or an existing link first.");
              return;
            }
            if (
              !editor
                .chain()
                .focus()
                .extendMarkRange("link")
                .setLink({ href: link.trim() })
                .run()
            ) {
              setLinkError("Enter a valid link destination.");
            } else {
              setLinkError("");
            }
          }}
        >
          Apply link
        </button>
      </div>
      {linkError && (
        <p className="error" role="alert">
          {linkError}
        </p>
      )}
      <EditorContent
        editor={editor}
        className="health-editor-content native-scrollbar"
      />
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
      <div className="health-editor-actions">
        <button type="button" disabled={busy} onClick={onCancel}>
          Cancel
        </button>
        <button
          type="button"
          disabled={disabled}
          onClick={() => {
            if (!editor) return;
            onSave(
              JSON.stringify(editor.getJSON()) === initial?.document
                ? content
                : editor.getMarkdown(),
            );
          }}
        >
          Save
        </button>
      </div>
    </main>
  );
}
