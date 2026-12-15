/**
 * Read-only stand-in for the code editor (CodeMirror arrives with the real modules).
 * Colors come from the option's CSS variables (--lab-editor-*, --lab-syn-*).
 */

const KEYWORDS = new Set([
  'SELECT',
  'FROM',
  'JOIN',
  'ON',
  'GROUP',
  'BY',
  'HAVING',
  'ORDER',
  'DESC',
  'AS',
  'WHERE',
]);
const FUNCTIONS = new Set(['COUNT', 'SUM', 'AVG']);

const TOKEN_PATTERN = /('[^']*')|(\b\d+\b)|([A-Za-z_]\w*)|(\s+)|([^\s\w']+)/g;

type TokenKind = 'keyword' | 'function' | 'string' | 'number' | 'plain';

const TOKEN_COLOR: Record<TokenKind, string | undefined> = {
  keyword: 'var(--lab-syn-keyword)',
  function: 'var(--lab-syn-function)',
  string: 'var(--lab-syn-string)',
  number: 'var(--lab-syn-number)',
  plain: undefined,
};

function tokenize(line: string): { text: string; kind: TokenKind }[] {
  return Array.from(line.matchAll(TOKEN_PATTERN), (match) => {
    const [text, str, num, word] = match;
    if (str) return { text, kind: 'string' as const };
    if (num) return { text, kind: 'number' as const };
    if (word && KEYWORDS.has(word)) return { text, kind: 'keyword' as const };
    if (word && FUNCTIONS.has(word)) return { text, kind: 'function' as const };
    return { text, kind: 'plain' as const };
  });
}

interface MockCodeEditorProps {
  code: string;
  className?: string;
  /** Show a blinking caret at the end of the last line. */
  caret?: boolean;
}

export function MockCodeEditor({ code, className = '', caret = false }: MockCodeEditorProps) {
  const lines = code.split('\n');

  return (
    <div
      className={`overflow-x-auto bg-(--lab-editor-bg) py-3 font-(family-name:--lab-font-mono) text-[13px] leading-6 text-(--lab-editor-fg) ${className}`}
    >
      <pre className="min-w-max">
        <code>
          {lines.map((line, i) => (
            <div key={i} className="flex">
              <span
                aria-hidden="true"
                className="w-10 shrink-0 pr-3 text-right text-(--lab-editor-gutter) select-none"
              >
                {i + 1}
              </span>
              <span className="pr-4">
                {tokenize(line).map((token, j) => (
                  <span key={j} style={{ color: TOKEN_COLOR[token.kind] }}>
                    {token.text}
                  </span>
                ))}
                {caret && i === lines.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="lab-blink ml-px inline-block h-[1.1em] w-0.5 translate-y-[0.2em] bg-(--lab-editor-fg)"
                  />
                )}
              </span>
            </div>
          ))}
        </code>
      </pre>
    </div>
  );
}
