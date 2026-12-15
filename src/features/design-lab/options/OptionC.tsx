/** Option C · "Consola": terminal / IDE look. Monospace everywhere, prompts, panes and a status bar. */
import { useState, type ReactNode } from 'react';
import { MockCodeEditor } from '../MockCodeEditor';
import { CODE_CHALLENGE, DASHBOARD } from '../mockData';
import {
  DEMO_TOTAL_SECONDS,
  PAD_KEY_LABELS,
  PAD_KEYS,
  formatClock,
  useArithmeticDemo,
} from '../useArithmeticDemo';
import { useRunDemo } from '../useRunDemo';

function asciiBar(fraction: number, width: number): string {
  const filled = Math.round(Math.min(Math.max(fraction, 0), 1) * width);
  if (filled >= width) return '='.repeat(width);
  return '='.repeat(Math.max(filled - 1, 0)) + (filled > 0 ? '>' : '') + '·'.repeat(width - filled);
}

function Prompt({ children }: { children: ReactNode }) {
  return (
    <p>
      <span className="text-(--lab-success)">~/brain</span>{' '}
      <span className="text-(--lab-primary)">$</span> {children}
    </p>
  );
}

const TABS = ['inicio', 'arit', 'sql', 'hist'] as const;

function StatusBar({ active, right }: { active: number; right: ReactNode }) {
  return (
    <nav
      aria-label="Navegación (maqueta)"
      className="flex items-stretch justify-between border-t border-(--lab-border) bg-(--lab-surface) text-xs"
    >
      <ul className="flex">
        {TABS.map((tab, i) => (
          <li key={tab}>
            <button
              type="button"
              aria-current={i === active ? 'page' : undefined}
              className={`min-h-11 px-2.5 ${
                i === active
                  ? 'bg-(--lab-primary) font-bold text-(--lab-primary-fg)'
                  : 'text-(--lab-muted) hover:text-(--lab-fg)'
              }`}
            >
              {i}:{tab}
            </button>
          </li>
        ))}
      </ul>
      <span className="hidden items-center px-3 text-(--lab-muted) @md:flex">{right}</span>
    </nav>
  );
}

function Pane({
  title,
  children,
  className = '',
}: {
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      aria-label={title}
      className={`relative rounded-sm border border-(--lab-border) px-3 pt-4 pb-3 ${className}`}
    >
      <h2 className="absolute -top-2.5 left-2 bg-(--lab-bg) px-1 text-xs text-(--lab-muted)">
        [ {title} ]
      </h2>
      {children}
    </section>
  );
}

export function OptionCHome() {
  const { session, week, today } = DASHBOARD;
  const next = session.items.findIndex((item) => !item.done);

  return (
    <div className="flex h-full flex-col text-[13px] leading-6">
      <header className="flex items-center justify-between border-b border-(--lab-border) bg-(--lab-surface) px-3 py-1.5 text-xs text-(--lab-muted)">
        <span>brain-trainer — zsh</span>
        <span>dom 14 dic</span>
      </header>

      <main className="flex-1 space-y-6 overflow-y-auto p-4 @3xl:grid @3xl:grid-cols-2 @3xl:gap-6 @3xl:space-y-0 @3xl:p-6">
        <div className="space-y-6">
          <Pane title="racha">
            <Prompt>streak</Prompt>
            <p className="mt-1">
              <span className="text-3xl font-bold text-(--lab-warn)">{DASHBOARD.streakDays}</span>{' '}
              días seguidos{' '}
              <span className="text-(--lab-muted)">(récord {DASHBOARD.bestStreak})</span>
            </p>
            <p aria-label="Últimos 7 días" className="mt-1 tracking-[0.35em]">
              {week.map((day, i) => (
                <span
                  key={i}
                  className={
                    day.today
                      ? 'text-(--lab-warn)'
                      : day.done
                        ? 'text-(--lab-success)'
                        : 'text-(--lab-muted)'
                  }
                >
                  {day.done ? '■' : '□'}
                </span>
              ))}
              <span className="ml-2 tracking-normal text-(--lab-muted)">L→D</span>
            </p>
          </Pane>

          <Pane title="sesión de hoy">
            <Prompt>session --today</Prompt>
            <p className="mt-1">
              <span className="text-(--lab-primary)">
                [{asciiBar(session.done / session.total, 16)}]
              </span>{' '}
              {session.done}/{session.total}{' '}
              <span className="text-(--lab-muted)">~{session.minutesLeft} min</span>
            </p>
            <ul className="mt-1">
              {session.items.map((item, i) => (
                <li key={item.label} className={item.done ? 'text-(--lab-muted)' : ''}>
                  <span className={item.done ? 'text-(--lab-success)' : ''}>
                    [{item.done ? 'x' : ' '}]
                  </span>{' '}
                  {item.label.toLowerCase()}
                  {i === next && <span className="text-(--lab-warn)"> ← siguiente</span>}
                </li>
              ))}
            </ul>
            <button
              type="button"
              className="mt-3 min-h-11 w-full border border-(--lab-primary) px-3 text-left text-(--lab-primary) hover:bg-(--lab-primary) hover:text-(--lab-primary-fg)"
            >
              &gt; continuar sesión <span className="float-right">[enter]</span>
            </button>
          </Pane>
        </div>

        <Pane title="módulos" className="@3xl:self-start">
          <Prompt>modules --list</Prompt>
          <table className="mt-2 w-full">
            <caption className="sr-only">Módulos</caption>
            <thead className="text-left text-xs text-(--lab-muted)">
              <tr>
                <th scope="col" className="font-normal">
                  MÓDULO
                </th>
                <th scope="col" className="text-right font-normal">
                  ELO
                </th>
                <th scope="col" className="hidden pl-3 font-normal @xs:table-cell">
                  PROGRESO
                </th>
              </tr>
            </thead>
            <tbody>
              {DASHBOARD.modules.map((module) => (
                <tr key={module.id} className="hover:bg-(--lab-surface)">
                  <td className="py-1">
                    <button type="button" className="min-h-9 text-left hover:text-(--lab-primary)">
                      {module.name.toLowerCase()}
                    </button>
                  </td>
                  <td className="tabular text-right text-(--lab-purple)">
                    {module.rating ?? 'new'}
                  </td>
                  <td className="hidden pl-3 text-(--lab-success) @xs:table-cell">
                    {asciiBar(module.progress, 10)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-3 text-xs text-(--lab-muted)">
            # hoy: {today.answered} respuestas · {Math.round(today.accuracy * 100)}% ·{' '}
            {today.minutes} min
          </p>
        </Pane>
      </main>

      <StatusBar
        active={0}
        right={
          <>
            ✓ {today.answered} · {Math.round(today.accuracy * 100)}% · 21:40
          </>
        }
      />
    </div>
  );
}

export function OptionCArithmetic() {
  const demo = useArithmeticDemo();
  const feedback = demo.feedback;

  return (
    <div className="flex h-full flex-col text-[13px] leading-6">
      <header className="flex items-center justify-between border-b border-(--lab-border) bg-(--lab-surface) px-3 py-1.5 text-xs">
        <button type="button" className="min-h-9 text-(--lab-muted) hover:text-(--lab-fg)">
          [esc] salir
        </button>
        <span className="text-(--lab-muted)">arit --mode 60s</span>
        <span className="tabular text-(--lab-warn)">⏱ {formatClock(demo.timeLeft)}</span>
      </header>

      <div className="mx-auto flex w-full max-w-xl flex-1 flex-col overflow-hidden px-4 pt-3">
        <p className="tabular text-(--lab-warn)" aria-hidden="true">
          [{asciiBar(demo.timeLeft / DEMO_TOTAL_SECONDS, 24)}]
        </p>

        <ol
          className="mt-3 flex flex-col-reverse text-(--lab-muted)"
          aria-label="Respuestas anteriores"
        >
          {demo.history.slice(0, 4).map((entry, i) => {
            const ok = entry.given === entry.expected;
            return (
              <li key={`${demo.attempted}-${i}`} className="tabular">
                <span className={ok ? 'text-(--lab-success)' : 'text-(--lab-danger)'}>
                  {ok ? '✓' : '✗'}
                </span>{' '}
                {entry.problem} = {entry.given}
                {!ok && <span className="text-(--lab-danger)"> (esperado {entry.expected})</span>}
              </li>
            );
          })}
        </ol>

        <div className="flex flex-1 flex-col justify-center">
          <h2 className="sr-only">Pregunta actual</h2>
          <p
            key={`${demo.problemIndex}-${feedback?.kind ?? ''}`}
            className={`tabular text-4xl font-bold @md:text-5xl ${feedback?.kind === 'wrong' ? 'lab-shake' : ''}`}
          >
            <span className="text-(--lab-primary)">&gt;</span> {demo.problem.text} ={' '}
            <span
              className={
                feedback?.kind === 'correct'
                  ? 'text-(--lab-success)'
                  : feedback?.kind === 'wrong'
                    ? 'text-(--lab-danger)'
                    : ''
              }
            >
              {demo.input}
            </span>
            {!feedback && (
              <span
                aria-hidden="true"
                className="lab-blink ml-1 inline-block h-[0.9em] w-[0.5em] translate-y-[0.1em] bg-(--lab-fg)"
              />
            )}
          </p>
          <p role="status" className="mt-2 h-6">
            {feedback?.kind === 'correct' && (
              <span className="text-(--lab-success)">✓ correcto (+1)</span>
            )}
            {feedback?.kind === 'wrong' && (
              <span className="text-(--lab-danger)">✗ esperado {feedback.expected}</span>
            )}
          </p>
        </div>

        <p className="tabular pb-3 text-xs text-(--lab-muted)">
          ok <span className="text-(--lab-success)">{demo.correct}</span> · err{' '}
          <span className="text-(--lab-danger)">{demo.attempted - demo.correct}</span> · racha{' '}
          <span className="text-(--lab-warn)">{demo.streak}</span>
        </p>
      </div>

      <div className="mx-auto grid w-full max-w-xl grid-cols-3 gap-px border-t border-(--lab-border) bg-(--lab-border)">
        {PAD_KEYS.map((key) => (
          <button
            key={key}
            type="button"
            aria-label={key === 'back' || key === 'submit' ? PAD_KEY_LABELS[key] : undefined}
            onClick={() => {
              demo.press(key);
            }}
            className={`h-14 bg-(--lab-bg) text-xl hover:bg-(--lab-surface) active:bg-(--lab-surface-2) ${
              key === 'submit' ? 'text-(--lab-primary)' : key === 'back' ? 'text-(--lab-muted)' : ''
            }`}
          >
            {key === 'back' ? '⌫' : key === 'submit' ? '⏎' : key}
          </button>
        ))}
      </div>
    </div>
  );
}

type CodePane = 'reto' | 'sql' | 'salida';

export function OptionCCode() {
  const c = CODE_CHALLENGE;
  const { status, run } = useRunDemo();
  const [pane, setPane] = useState<CodePane>('sql');
  const passed = c.tests.filter((t) => t.passed).length;

  const paneButtons: { id: CodePane; label: string }[] = [
    { id: 'reto', label: 'reto.md' },
    { id: 'sql', label: 'consulta.sql' },
    { id: 'salida', label: 'salida' },
  ];

  return (
    <div className="flex h-full flex-col text-[13px] leading-6">
      <div
        className="flex border-b border-(--lab-border) bg-(--lab-surface) text-xs @3xl:hidden"
        role="group"
        aria-label="Paneles"
      >
        {paneButtons.map((p) => (
          <button
            key={p.id}
            type="button"
            aria-pressed={pane === p.id}
            onClick={() => {
              setPane(p.id);
            }}
            className={`min-h-11 border-r border-(--lab-border) px-3 ${
              pane === p.id
                ? 'border-t-2 border-t-(--lab-primary) bg-(--lab-bg) text-(--lab-fg)'
                : 'text-(--lab-muted)'
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="min-h-0 flex-1 @3xl:grid @3xl:grid-cols-[1fr_1.3fr]">
        <section
          aria-label="reto.md"
          className={`h-full overflow-y-auto p-4 ${pane === 'reto' ? 'block' : 'hidden'} @3xl:block @3xl:border-r @3xl:border-(--lab-border)`}
        >
          <p className="mb-3 hidden text-xs text-(--lab-muted) @3xl:block">reto.md</p>
          <h2 className="font-bold">
            <span className="text-(--lab-muted)"># </span>
            {c.title}
          </h2>
          <p className="mt-1 text-(--lab-purple)">
            {c.tags.map((t) => `#${t.toLowerCase().replace(' ', '-')}`).join(' ')}
          </p>
          <p className="mt-3">{c.statement}</p>
          <h3 className="mt-4 font-bold">
            <span className="text-(--lab-muted)">## </span>tablas
          </h3>
          <ul className="mt-1">
            {c.tables.map((table) => (
              <li key={table.name}>
                <span className="text-(--lab-muted)">- </span>
                <span className="text-(--lab-primary)">{table.name}</span>(
                {table.columns.join(', ')})
              </li>
            ))}
          </ul>
          <p className="mt-4 text-(--lab-muted)">
            &lt;!-- pistas disponibles: {c.hintsLeft} --&gt;
          </p>
        </section>

        <div className="flex h-full min-h-0 flex-col">
          <section
            aria-label="consulta.sql"
            className={`min-h-0 flex-1 overflow-auto ${pane === 'sql' ? 'block' : 'hidden'} @3xl:block`}
          >
            <p className="hidden border-b border-(--lab-border) bg-(--lab-surface) px-3 py-1.5 text-xs text-(--lab-muted) @3xl:block">
              consulta.sql
            </p>
            <MockCodeEditor code={c.code} caret className="h-full" />
          </section>

          <section
            aria-label="salida"
            aria-busy={status === 'running'}
            className={`overflow-y-auto border-(--lab-border) bg-(--lab-surface) p-4 ${pane === 'salida' ? 'block h-full' : 'hidden'} @3xl:block @3xl:h-auto @3xl:max-h-[55%] @3xl:border-t`}
          >
            <Prompt>run consulta.sql</Prompt>
            {status === 'running' ? (
              <p className="text-(--lab-muted)">ejecutando…</p>
            ) : (
              <>
                <ul className="mt-1">
                  {c.tests.map((test) => (
                    <li key={test.name}>
                      <span
                        className={`font-bold ${test.passed ? 'text-(--lab-success)' : 'text-(--lab-danger)'}`}
                      >
                        {test.passed ? 'PASS' : 'FAIL'}
                      </span>{' '}
                      {test.name}
                      {!test.passed && (
                        <>
                          <br />
                          <span className="text-(--lab-success)"> - esperado: {test.expected}</span>
                          <br />
                          <span className="text-(--lab-danger)"> + obtenido: {test.received}</span>
                        </>
                      )}
                    </li>
                  ))}
                </ul>
                <pre className="mt-2 text-(--lab-muted)">
                  {`+--------+-------+
| nombre | total |
+--------+-------+
${c.result.rows.map(([n = '', t = '']) => `| ${n.padEnd(6)} | ${t.padStart(5)} |`).join('\n')}
+--------+-------+`}
                </pre>
                <p className="mt-2">
                  <span className="text-(--lab-success)">{passed} passed</span>,{' '}
                  <span className="text-(--lab-danger)">{c.tests.length - passed} failed</span>{' '}
                  <span className="text-(--lab-muted)">in 38ms</span>
                </p>
              </>
            )}
          </section>
        </div>
      </div>

      <footer className="flex items-stretch border-t border-(--lab-border) bg-(--lab-surface) text-xs">
        <button
          type="button"
          onClick={() => {
            run();
            setPane('salida');
          }}
          disabled={status === 'running'}
          className="min-h-11 bg-(--lab-primary) px-4 font-bold text-(--lab-primary-fg) disabled:opacity-70"
        >
          ▶ run
        </button>
        <button type="button" className="min-h-11 px-3 text-(--lab-muted) hover:text-(--lab-fg)">
          ? pista ({c.hintsLeft})
        </button>
        <span className="ml-auto hidden items-center px-3 text-(--lab-muted) @md:flex">
          SQLite · {c.id} · UTF-8
        </span>
      </footer>
    </div>
  );
}
