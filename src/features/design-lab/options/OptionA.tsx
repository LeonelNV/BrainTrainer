/** Option A · "Enfoque": minimal, near-monochrome, a single accent, generous type. */
import { LabIcon, type IconName } from '../LabIcon';
import { MockCodeEditor } from '../MockCodeEditor';
import { MockResultTable } from '../MockResultTable';
import { CODE_CHALLENGE, DASHBOARD } from '../mockData';
import {
  DEMO_TOTAL_SECONDS,
  PAD_KEY_LABELS,
  PAD_KEYS,
  formatClock,
  useArithmeticDemo,
} from '../useArithmeticDemo';
import { useRunDemo } from '../useRunDemo';

const NAV: { label: string; icon: IconName }[] = [
  { label: 'Inicio', icon: 'home' },
  { label: 'Aritmética', icon: 'calculator' },
  { label: 'SQL', icon: 'database' },
  { label: 'Historial', icon: 'chart' },
];

function Nav() {
  return (
    <nav
      aria-label="Navegación (maqueta)"
      className="border-t border-(--lab-border) @3xl:order-first @3xl:w-52 @3xl:border-t-0 @3xl:border-r @3xl:px-4 @3xl:py-6"
    >
      <p className="mb-8 hidden px-3 text-sm font-semibold tracking-tight @3xl:block">
        brain trainer
      </p>
      <ul className="grid grid-cols-4 @3xl:grid-cols-1 @3xl:gap-1">
        {NAV.map((item, i) => (
          <li key={item.label}>
            <button
              type="button"
              aria-current={i === 0 ? 'page' : undefined}
              className={`flex min-h-14 w-full flex-col items-center justify-center gap-1 text-[11px] @3xl:min-h-10 @3xl:flex-row @3xl:justify-start @3xl:gap-3 @3xl:rounded-lg @3xl:px-3 @3xl:text-sm ${
                i === 0
                  ? 'text-(--lab-fg) @3xl:bg-(--lab-surface-2)'
                  : 'text-(--lab-muted) hover:text-(--lab-fg)'
              }`}
            >
              <LabIcon name={item.icon} className="size-5 @3xl:size-4" />
              {item.label}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function OptionAHome() {
  const { session, week } = DASHBOARD;
  const sessionPct = (session.done / session.total) * 100;

  return (
    <div className="flex h-full flex-col @3xl:flex-row">
      <main className="flex-1 overflow-y-auto px-6 pt-8 pb-10 @3xl:px-12 @3xl:pt-12">
        <header className="flex items-baseline justify-between">
          <p className="text-sm text-(--lab-muted)">{DASHBOARD.date}</p>
          <p className="text-sm font-semibold tracking-tight @3xl:hidden">brain trainer</p>
        </header>

        <div className="mt-10 grid gap-12 @3xl:grid-cols-[1fr_1fr] @3xl:gap-16">
          <div className="space-y-12">
            <section aria-labelledby="a-streak">
              <h2 id="a-streak" className="sr-only">
                Racha
              </h2>
              <p className="tabular text-8xl leading-none font-extralight tracking-tighter">
                {DASHBOARD.streakDays}
              </p>
              <p className="mt-2 text-(--lab-muted)">
                días seguidos · récord {DASHBOARD.bestStreak}
              </p>
              <ol className="mt-6 flex gap-3" aria-label="Últimos 7 días">
                {week.map((day, i) => (
                  <li key={i} className="flex flex-col items-center gap-2">
                    <span
                      className={`size-2.5 rounded-full ${
                        day.done ? 'bg-(--lab-fg)' : 'border border-(--lab-muted)'
                      } ${day.today ? 'ring-2 ring-(--lab-primary) ring-offset-2 ring-offset-(--lab-bg)' : ''}`}
                    />
                    <span className="text-xs text-(--lab-muted)">{day.label}</span>
                  </li>
                ))}
              </ol>
            </section>

            <section
              aria-labelledby="a-session"
              className="rounded-2xl border border-(--lab-border) p-5"
            >
              <div className="flex items-baseline justify-between">
                <h2 id="a-session" className="font-medium">
                  Sesión de hoy
                </h2>
                <span className="tabular text-sm text-(--lab-muted)">
                  {session.done}/{session.total}
                </span>
              </div>
              <div className="mt-3 h-0.5 rounded-full bg-(--lab-surface-2)">
                <div
                  className="h-full rounded-full bg-(--lab-primary)"
                  style={{ width: `${sessionPct}%` }}
                />
              </div>
              <ul className="mt-4 space-y-2.5 text-sm">
                {session.items.map((item) => (
                  <li
                    key={item.label}
                    className={`flex items-center gap-3 ${item.done ? 'text-(--lab-muted)' : ''}`}
                  >
                    {item.done ? (
                      <LabIcon name="check" className="size-4" />
                    ) : (
                      <span className="mx-1 size-2 rounded-full border border-(--lab-fg)" />
                    )}
                    {item.label}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                className="mt-6 min-h-12 w-full rounded-xl bg-(--lab-primary) font-medium text-(--lab-primary-fg)"
              >
                Continuar · {session.minutesLeft} min
              </button>
            </section>
          </div>

          <section aria-labelledby="a-modules">
            <h2
              id="a-modules"
              className="text-xs font-medium tracking-widest text-(--lab-muted) uppercase"
            >
              Módulos
            </h2>
            <ul className="mt-3 divide-y divide-(--lab-border)">
              {DASHBOARD.modules.map((module) => (
                <li key={module.id}>
                  <button
                    type="button"
                    className="flex min-h-16 w-full items-center gap-4 text-left"
                  >
                    <span className="flex-1">
                      <span className="block">{module.name}</span>
                      <span className="block text-sm text-(--lab-muted)">{module.detail}</span>
                    </span>
                    <span className="tabular text-sm text-(--lab-muted)">
                      {module.rating ?? '—'}
                    </span>
                    <LabIcon name="chevronRight" className="size-4 text-(--lab-muted)" />
                  </button>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </main>
      <Nav />
    </div>
  );
}

export function OptionAArithmetic() {
  const demo = useArithmeticDemo();
  const timePct = (demo.timeLeft / DEMO_TOTAL_SECONDS) * 100;
  const feedback = demo.feedback;

  return (
    <div className="flex h-full flex-col">
      <header className="flex items-center justify-between px-4 pt-3">
        <button
          type="button"
          aria-label="Salir"
          className="grid size-11 place-items-center rounded-full text-(--lab-muted) hover:text-(--lab-fg)"
        >
          <LabIcon name="x" />
        </button>
        <span className="text-sm text-(--lab-muted)">60 segundos</span>
        <span className="tabular w-11 text-right text-sm">{formatClock(demo.timeLeft)}</span>
      </header>
      <div className="mx-5 mt-2 h-px bg-(--lab-border)">
        <div
          className="h-full bg-(--lab-primary) transition-[width] duration-1000 ease-linear"
          style={{ width: `${timePct}%` }}
        />
      </div>

      <main className="flex flex-1 flex-col items-center justify-center gap-6 px-6">
        <h2 className="tabular text-center text-6xl font-extralight tracking-tight @3xl:text-7xl">
          {demo.problem.text}
        </h2>
        <div
          key={`${demo.problemIndex}-${feedback?.kind ?? ''}`}
          className={`tabular flex h-16 w-48 items-end justify-center border-b-2 pb-1 text-5xl font-light ${
            feedback?.kind === 'correct'
              ? 'lab-pop border-(--lab-success) text-(--lab-success)'
              : feedback?.kind === 'wrong'
                ? 'lab-shake border-(--lab-danger) text-(--lab-danger)'
                : 'border-(--lab-border)'
          }`}
        >
          {demo.input}
        </div>
        <p role="status" className="h-5 text-sm">
          {feedback?.kind === 'correct' && <span className="text-(--lab-success)">Correcto</span>}
          {feedback?.kind === 'wrong' && (
            <span className="text-(--lab-danger)">Era {feedback.expected}</span>
          )}
        </p>
      </main>

      <div className="mx-auto grid w-full max-w-sm grid-cols-3 gap-1 px-4">
        {PAD_KEYS.map((key) => (
          <button
            key={key}
            type="button"
            aria-label={key === 'back' || key === 'submit' ? PAD_KEY_LABELS[key] : undefined}
            onClick={() => {
              demo.press(key);
            }}
            className={`grid h-16 place-items-center rounded-xl text-2xl font-light hover:bg-(--lab-surface) active:bg-(--lab-surface-2) ${
              key === 'submit' ? 'text-(--lab-primary)' : ''
            }`}
          >
            {key === 'back' ? (
              <LabIcon name="backspace" className="size-6" />
            ) : key === 'submit' ? (
              <LabIcon name="check" className="size-7" />
            ) : (
              key
            )}
          </button>
        ))}
      </div>

      <footer className="tabular py-5 text-center text-sm text-(--lab-muted)">
        {demo.correct} correctas · racha {demo.streak}
      </footer>
    </div>
  );
}

export function OptionACode() {
  const c = CODE_CHALLENGE;
  const { status, run } = useRunDemo();
  const passed = c.tests.filter((t) => t.passed).length;

  return (
    <div className="flex h-full flex-col">
      <header className="flex items-center gap-2 border-b border-(--lab-border) px-3 py-2">
        <button
          type="button"
          aria-label="Volver"
          className="grid size-11 place-items-center rounded-full text-(--lab-muted) hover:text-(--lab-fg)"
        >
          <LabIcon name="arrowLeft" />
        </button>
        <p className="text-sm text-(--lab-muted)">
          {c.language} · {c.topic}
        </p>
      </header>

      <div className="flex-1 overflow-y-auto @3xl:grid @3xl:grid-cols-2 @3xl:overflow-hidden">
        <div className="space-y-6 px-5 py-6 @3xl:overflow-y-auto @3xl:px-8">
          <div>
            <h2 className="text-2xl font-medium tracking-tight">{c.title}</h2>
            <p className="mt-1 text-sm text-(--lab-muted)">{c.tags.join(' · ')}</p>
          </div>
          <p className="leading-relaxed">{c.statement}</p>
          <details className="group rounded-xl border border-(--lab-border)">
            <summary className="flex min-h-11 cursor-pointer items-center px-4 text-sm text-(--lab-muted)">
              Tablas ({c.tables.length})
            </summary>
            <ul className="space-y-1 px-4 pb-3 font-(family-name:--lab-font-mono) text-xs">
              {c.tables.map((table) => (
                <li key={table.name}>
                  {table.name}
                  <span className="text-(--lab-muted)">({table.columns.join(', ')})</span>
                </li>
              ))}
            </ul>
          </details>

          <div className="@3xl:hidden">
            <MockCodeEditor
              code={c.code}
              caret
              className="rounded-xl border border-(--lab-border)"
            />
          </div>

          <section aria-labelledby="a-results" aria-busy={status === 'running'}>
            <div className="flex items-baseline justify-between">
              <h3 id="a-results" className="font-medium">
                Resultado
              </h3>
              <span className="tabular text-sm text-(--lab-muted)">
                {status === 'running' ? 'Ejecutando…' : `${passed}/${c.tests.length} pruebas`}
              </span>
            </div>
            <ul className={`mt-3 space-y-3 text-sm ${status === 'running' ? 'opacity-40' : ''}`}>
              {c.tests.map((test) => (
                <li key={test.name} className="flex gap-3">
                  <LabIcon
                    name={test.passed ? 'check' : 'x'}
                    className={`mt-0.5 size-4 shrink-0 ${test.passed ? 'text-(--lab-success)' : 'text-(--lab-danger)'}`}
                  />
                  <div>
                    <p>{test.name}</p>
                    {!test.passed && (
                      <p className="mt-1 font-(family-name:--lab-font-mono) text-xs leading-5 text-(--lab-muted)">
                        esperado: {test.expected}
                        <br />
                        obtenido: {test.received}
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
            <MockResultTable
              caption="Resultado de la consulta"
              columns={c.result.columns}
              rows={c.result.rows}
              className="mt-4 rounded-xl border border-(--lab-border)"
            />
          </section>
        </div>

        <div className="hidden border-l border-(--lab-border) @3xl:block @3xl:overflow-y-auto">
          <MockCodeEditor code={c.code} caret className="h-full" />
        </div>
      </div>

      <footer className="flex gap-3 border-t border-(--lab-border) px-4 py-3">
        <button
          type="button"
          className="min-h-12 rounded-xl px-4 text-sm text-(--lab-muted) hover:text-(--lab-fg)"
        >
          Pista ({c.hintsLeft})
        </button>
        <button
          type="button"
          onClick={run}
          disabled={status === 'running'}
          className="ml-auto flex min-h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-(--lab-primary) font-medium text-(--lab-primary-fg) disabled:opacity-60 @3xl:max-w-48"
        >
          <LabIcon name="play" className="size-4" />
          {status === 'running' ? 'Ejecutando…' : 'Ejecutar'}
        </button>
      </footer>
    </div>
  );
}
