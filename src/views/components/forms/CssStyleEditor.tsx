import { useRef } from "react";
import type { ReactNode } from "react";
import { tokenize, tokenTypes } from "css-tree";

interface CssStyleEditorProps {
  label: string;
  value: string;
  errorId?: string;
  disabled: boolean;
  onChange(value: string): void;
  onBlur(value: string): void;
}

/**
 * Tokenizes CSS declarations into highlighted display nodes.
 * @param source The CSS declaration text.
 * @returns The highlighted tokens.
 */
function highlightCss(source: string): ReactNode[] {
  const tokens: ReactNode[] = [];
  let property = true;
  let depth = 0;
  tokenize(source, (type, start, end) => {
    let kind = "";
    if (type === tokenTypes.Comment) kind = "comment";
    else if (
      type === tokenTypes.String ||
      type === tokenTypes.BadString ||
      type === tokenTypes.Url ||
      type === tokenTypes.BadUrl
    )
      kind = "string";
    else if (
      type === tokenTypes.Number ||
      type === tokenTypes.Dimension ||
      type === tokenTypes.Percentage
    )
      kind = "number";
    else if (type === tokenTypes.Hash) kind = "color";
    else if (type === tokenTypes.Function) kind = "function";
    else if (type === tokenTypes.Ident)
      kind = property && depth === 0 ? "property" : "value";

    const text = source.slice(start, end);
    tokens.push(
      kind ? (
        <span className={`css-token-${kind}`} key={start}>
          {text}
        </span>
      ) : (
        text
      ),
    );
    if (
      type === tokenTypes.Function ||
      type === tokenTypes.LeftParenthesis ||
      type === tokenTypes.LeftSquareBracket ||
      type === tokenTypes.LeftCurlyBracket
    )
      depth++;
    else if (
      type === tokenTypes.RightParenthesis ||
      type === tokenTypes.RightSquareBracket ||
      type === tokenTypes.RightCurlyBracket
    )
      depth = Math.max(0, depth - 1);
    else if (type === tokenTypes.Colon && depth === 0) property = false;
    else if (type === tokenTypes.Semicolon && depth === 0) property = true;
  });
  return tokens;
}

/**
 * Renders a CSS declaration editor with syntax highlighting.
 * @param param1 The CSS editor properties.
 * @param param1.label The accessible input label.
 * @param param1.value The current CSS declarations.
 * @param param1.errorId The identifier of an associated error message.
 * @param param1.disabled Whether editing is disabled.
 * @param param1.onChange Receives changes to the draft.
 * @param param1.onBlur Receives the draft when the editor loses focus.
 * @returns The CSS style editor.
 * @environment Needs review. Observed imports: `react`.
 */
export function CssStyleEditor({
  label,
  value,
  errorId,
  disabled,
  onChange,
  onBlur,
}: CssStyleEditorProps) {
  const highlightRef = useRef<HTMLPreElement>(null);
  return (
    <div className="css-style-editor">
      <pre
        className="css-style-highlight native-scrollbar"
        ref={highlightRef}
        aria-hidden="true"
      >
        {highlightCss(value)}
        {value.endsWith("\n") && "\n"}
      </pre>
      <textarea
        rows={3}
        aria-label={label}
        aria-invalid={Boolean(errorId)}
        aria-describedby={errorId}
        value={value}
        disabled={disabled}
        onChange={(event) => onChange(event.currentTarget.value)}
        onBlur={(event) => onBlur(event.currentTarget.value)}
        onScroll={(event) => {
          if (!highlightRef.current) return;
          highlightRef.current.scrollTop = event.currentTarget.scrollTop;
          highlightRef.current.scrollLeft = event.currentTarget.scrollLeft;
        }}
      />
    </div>
  );
}
