import { useEffect, useId, useMemo, useState } from "react";
import MarkdownIt from "markdown-it";
import { Markdown } from "@tiptap/markdown";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";

const markdown = new MarkdownIt({ html: true });

function markdownStructure(value: string): string {
  const tokens = markdown.parse(value, {});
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
  return markdown
    .parse(value, {})
    .some((token) =>
      token.children?.some(
        (child) =>
          child.type === "text" && /!?\[\[[^\]\r\n]+\]\]/.test(child.content),
      ),
    );
}

interface HealthIssueEditorProps {
  title: string;
  content: string;
  busy?: boolean;
  error?: string;
  unsupportedReason?: string;
  onSave(content: string): void;
  onCancel(): void;
}

/**
 *
 * @param param1
 * @param param1.title
 * @param param1.content
 * @param param1.busy
 * @param param1.error
 * @param param1.unsupportedReason
 * @param param1.onSave
 * @param param1.onCancel
 * @returns
 * @environment Needs review. Observed imports: `react`, `@tiptap/react`, `@tiptap/starter-kit`, `@tiptap/markdown`.
 */
export function HealthIssueEditor({
  title,
  content,
  busy = false,
  error,
  unsupportedReason,
  onSave,
  onCancel,
}: HealthIssueEditorProps) {
  const titleId = useId();
  const [link, setLink] = useState("");
  const [linkError, setLinkError] = useState("");
  const editor = useEditor(
    {
      extensions: [
        StarterKit.configure({
          link: { openOnClick: false, autolink: false },
          gapcursor: false,
        }),
        Markdown,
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
          markdownStructure(content) !==
            markdownStructure(editor.getMarkdown()),
      },
    [editor, content, unsupportedReason],
  );

  useEffect(() => {
    editor?.setEditable(!busy && !initial?.unsupported);
  }, [editor, busy, initial]);

  const unsupported = initial?.unsupported;
  const disabled = busy || !editor || Boolean(unsupported);

  return (
    <main
      className="health-editor-panel"
      aria-labelledby={titleId}
    >
      <h2 id={titleId}>{title}</h2>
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
        <label htmlFor={`${titleId}-link`}>Link destination</label>
        <input
          id={`${titleId}-link`}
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
      <EditorContent editor={editor} className="health-editor-content" />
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
