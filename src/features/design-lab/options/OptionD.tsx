/** Option D · "Aula": clean educational app. Cards, soft color tiles, white space and explanations. */
import { LabIcon, type IconName } from '../LabIcon';
import { MockCodeEditor } from '../MockCodeEditor';
import { MockResultTable } from '../MockResultTable';
import { CODE_CHALLENGE, DASHBOARD, type ModuleId } from '../mockData';
import {
  DEMO_QUESTION_COUNT,
  PAD_KEY_LABELS,
  PAD_KEYS,
  formatClock,
  useArithmeticDemo,
} from '../useArithmeticDemo';
import { useRunDemo } from '../useRunDemo';

const CARD = 'rounded-2xl bg-(--lab-surface) shadow-(--lab-shadow)';

const MODULE_STYLE: Record<ModuleId, { icon: IconName; tile: string }> = {
  arithmetic: { icon: 'calculator', tile: 'bg-(--lab-primary-soft) text-(--lab-primary)' },
  sql: { icon: 'database', tile: 'bg-(--lab-teal-soft) text-(--lab-teal)' },
  python: { icon: 'code', tile: 'bg-(--lab-success-soft) text-(--lab-success)' },
  typescript: { icon: 'code', tile: 'bg-(--lab-purple-soft) text-(--lab-purple)' },
  reading: { icon: 'book', tile: 'bg-(--lab-orange-soft) text-(--lab-orange)' },
  memory: { icon: 'brain', tile: 'bg-(--lab-danger-soft) text-(--lab-danger)' },
};

const NAV: { label: string; icon: IconName }[] = [
  { label: 'Inicio', icon: 'home' },
  { label: 'Aritmética', icon: 'calculator' },
  { label: 'SQL', icon: 'database' },
  { label: 'Progreso', icon: 'chart' },
];

function Nav() {
  return (
    <nav
      aria-label="Navegación (maqueta)"
      className="border-t border-(--lab-border) bg-(--lab-surface) @3xl:order-first @3xl:w-60 @3xl:border-t-0 @3xl:border-r @3xl:p-5"
    >
      <p className="mb-8 hidden items-center gap-2 font-extrabold @3xl:flex">
        <span className="grid size-9 place-items-center rounded-xl bg-(--lab-primary) text-(--lab-primary-fg)">
          <LabIcon name="brain" className="size-5" />
        </span>
        Brain Trainer
      </p>
      <ul className="grid grid-cols-4 @3xl:grid-cols-1 @3xl:gap-1">
        {NAV.map((item, i) => (
          <li key={item.label}>
            <button
              type="button"
              aria-current={i === 0 ? 'page' : undefined}
              className={`flex min-h-16 w-full flex-col items-center justify-center gap-1 text-[11px] font-semibold @3xl:min-h-11 @3xl:flex-row @3xl:justify-start @3xl:gap-3 @3xl:rounded-xl @3xl:px-3 @3xl:text-sm ${
                i === 0
                  ? 'text-(--lab-primary) @3xl:bg-(--lab-primary-soft)'
                  : 'text-(--lab-muted) hover:text-(--lab-fg)'
              }`}
            >
              <LabIcon name={item.icon} className="size-5" />
              {item.label}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function ProgressBar({ value, color = 'bg-(--lab-primary)' }: { value: number; color?: string }) {
  return (
    <div className="h-2 overflow-hidden rounded-full bg-(--lab-surface-2)">
      <div className={`h-full rounded-full ${color}`} style={{ width: `${value * 100}%` }} />
    </div>
  );
}

export function OptionDHome() {
  const { session, week, today } = DASHBOARD;
  const next = session.items.findIndex((item) => !item.done);

  const stats = [
    {
      label: 'días de racha',
      value: DASHBOARD.streakDays,
      icon: 'flame' as const,
      tile: 'bg-(--lab-orange-soft) text-(--lab-orange)',
    },
    {
      label: 'precisión hoy',
      value: `${Math.round(today.accuracy * 100)}%`,
      icon: 'check' as const,
      tile: 'bg-(--lab-success-soft) text-(--lab-success)',
    },
    {
      label: 'minutos hoy',
      value: today.minutes,
      icon: 'clock' as const,
      tile: 'bg-(--lab-purple-soft) text-(--lab-purple)',
    },
  ];

  return (
    <div className="flex h-full flex-col @3xl:flex-row">
      <main className="flex-1 overflow-y-auto px-5 pt-6 pb-8 @3xl:px-10 @3xl:pt-8">
        <header>
          <p className="text-sm text-(--lab-muted)">{DASHBOARD.date}</p>
          <h2 className="mt-1 text-2xl font-extrabold tracking-tight">{DASHBOARD.greeting} 👋</h2>
        </header>

        <ul className="mt-5 grid grid-cols-3 gap-3">
          {stats.map((stat) => (
            <li key={stat.label} className={`${CARD} p-3`}>
              <span className={`grid size-8 place-items-center rounded-lg ${stat.tile}`}>
                <LabIcon name={stat.icon} className="size-4" />
              </span>
              <p className="tabular mt-2 text-xl font-extrabold">{stat.value}</p>
              <p className="text-xs text-(--lab-muted)">{stat.label}</p>
            </li>
          ))}
        </ul>

        <div className="mt-5 grid items-start gap-5 @3xl:grid-cols-[1.4fr_1fr]">
          <section aria-labelledby="d-session" className={`${CARD} p-5`}>
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 id="d-session" className="text-lg font-bold">
                  Sesión de hoy
                </h2>
                <p className="text-sm text-(--lab-muted)">
                  {session.done} de {session.total} actividades · ≈ {session.minutesLeft} min
                </p>
              </div>
              <span className="rounded-full bg-(--lab-primary-soft) px-2.5 py-1 text-xs font-bold text-(--lab-primary)">
                {Math.round((session.done / session.total) * 100)}%
              </span>
            </div>
            <div className="mt-4">
              <ProgressBar value={session.done / session.total} />
            </div>
            <ul className="mt-4 space-y-1">
              {session.items.map((item, i) => (
                <li
                  key={item.label}
                  className={`flex items-center gap-3 rounded-xl px-2 py-2 text-sm ${
                    i === next ? 'bg-(--lab-primary-soft) font-semibold' : ''
                  }`}
                >
                  <span
                    className={`grid size-6 shrink-0 place-items-center rounded-full ${
                      item.done
                        ? 'bg-(--lab-success-soft) text-(--lab-success)'
                        : 'border-2 border-(--lab-border)'
                    }`}
                  >
                    {item.done && <LabIcon name="check" className="size-3.5" />}
                  </span>
                  <span className={item.done ? 'text-(--lab-muted) line-through' : ''}>
                    {item.label}
                  </span>
                  {i === next && (
                    <span className="ml-auto text-xs text-(--lab-primary)">Siguiente</span>
                  )}
                </li>
              ))}
            </ul>
            <button
              type="button"
              className="mt-4 min-h-12 w-full rounded-xl bg-(--lab-primary) font-bold text-(--lab-primary-fg) hover:opacity-90"
            >
              Continuar sesión
            </button>
          </section>

          <section aria-labelledby="d-streak" className={`${CARD} p-5`}>
            <div className="flex items-center gap-3">
              <span className="grid size-11 place-items-center rounded-xl bg-(--lab-orange-soft) text-(--lab-orange)">
                <LabIcon name="flame" className="size-6" />
              </span>
              <div>
                <h2 id="d-streak" className="text-lg font-bold">
                  {DASHBOARD.streakDays} días seguidos
                </h2>
                <p className="text-sm text-(--lab-muted)">Tu récord: {DASHBOARD.bestStreak} días</p>
              </div>
            </div>
            <ol className="mt-5 flex justify-between" aria-label="Últimos 7 días">
              {week.map((day, i) => (
                <li key={i} className="flex flex-col items-center gap-1.5">
                  <span className="text-xs text-(--lab-muted)">{day.label}</span>
                  <span
                    className={`grid size-8 place-items-center rounded-full ${
                      day.done
                        ? 'bg-(--lab-orange) text-white'
                        : 'border-2 border-dashed border-(--lab-border)'
                    } ${day.today ? 'ring-2 ring-(--lab-orange) ring-offset-2 ring-offset-(--lab-surface)' : ''}`}
                  >
                    {day.done && <LabIcon name="check" className="size-4" />}
                  </span>
                </li>
              ))}
            </ol>
          </section>
        </div>

        <section aria-labelledby="d-modules" className="mt-7">
          <div className="flex items-baseline justify-between">
            <h2 id="d-modules" className="text-lg font-bold">
              Tus módulos
            </h2>
            <button type="button" className="min-h-11 text-sm font-semibold text-(--lab-primary)">
              Ver todo
            </button>
          </div>
          <ul className="mt-2 grid grid-cols-2 gap-3 @3xl:grid-cols-3">
            {DASHBOARD.modules.map((module) => {
              const style = MODULE_STYLE[module.id];
              return (
                <li key={module.id}>
                  <button
                    type="button"
                    className={`${CARD} flex h-full w-full flex-col p-4 text-left`}
                  >
                    <span className={`grid size-10 place-items-center rounded-xl ${style.tile}`}>
                      <LabIcon name={style.icon} className="size-5" />
                    </span>
                    <span className="mt-3 font-bold">{module.name}</span>
                    <span className="text-xs text-(--lab-muted)">{module.detail}</span>
                    <span className="mt-3 block w-full">
                      <ProgressBar value={module.progress} />
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </section>
      </main>
      <Nav />
    </div>
  );
}

export function OptionDArithmetic() {
  const demo = useArithmeticDemo();
  const feedback = demo.feedback;
  const question = (demo.attempted % DEMO_QUESTION_COUNT) + 1;

  return (
    <div className="flex h-full flex-col">
      <header className="bg-(--lab-surface) px-4 pt-3 pb-4 shadow-(--lab-shadow)">
        <div className="flex items-center justify-between">
          <button
            type="button"
            className="flex min-h-11 items-center gap-1 text-sm font-semibold text-(--lab-muted) hover:text-(--lab-fg)"
          >
            <LabIcon name="arrowLeft" className="size-4" /> Salir
          </button>
          <p className="text-sm font-bold">
            Pregunta {question}{' '}
            <span className="font-normal text-(--lab-muted)">de {DEMO_QUESTION_COUNT}</span>
          </p>
          <span className="tabular flex items-center gap-1 rounded-full bg-(--lab-surface-2) px-2.5 py-1 text-sm font-semibold">
            <LabIcon name="clock" className="size-4 text-(--lab-muted)" />
            {formatClock(demo.timeLeft)}
          </span>
        </div>
        <ol className="mt-3 flex gap-1" aria-label="Progreso">
          {Array.from({ length: DEMO_QUESTION_COUNT }, (_, i) => (
            <li
              key={i}
              className={`h-1.5 flex-1 rounded-full ${
                i < question - 1
                  ? 'bg-(--lab-primary)'
                  : i === question - 1
                    ? 'bg-(--lab-primary) opacity-40'
                    : 'bg-(--lab-surface-2)'
              }`}
            />
          ))}
        </ol>
      </header>

      <main className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center gap-4 px-5 py-4">
        <div className={`${CARD} p-6 text-center`}>
          <p className="text-sm font-semibold text-(--lab-muted)">Calcula</p>
          <h2 className="tabular mt-1 text-5xl font-extrabold tracking-tight">
            {demo.problem.text}
          </h2>
          <div
            key={`${demo.problemIndex}-${feedback?.kind ?? ''}`}
            className={`tabular mx-auto mt-5 grid h-14 w-40 place-items-center rounded-xl border-2 text-3xl font-bold ${
              feedback?.kind === 'correct'
                ? 'lab-pop border-(--lab-success) text-(--lab-success)'
                : feedback?.kind === 'wrong'
                  ? 'lab-shake border-(--lab-danger) text-(--lab-danger)'
                  : 'border-(--lab-primary)'
            }`}
          >
            {demo.input}
          </div>
        </div>

        <div role="status" className="min-h-20">
          {feedback?.kind === 'correct' && (
            <div className="flex items-center gap-3 rounded-2xl bg-(--lab-success-soft) p-4 text-(--lab-success)">
              <LabIcon name="check" className="size-6 shrink-0" />
              <p className="font-bold">
                ¡Muy bien! {demo.problem.text} = {feedback.expected}
              </p>
            </div>
          )}
          {feedback?.kind === 'wrong' && (
            <div className="rounded-2xl bg-(--lab-danger-soft) p-4">
              <p className="font-bold text-(--lab-danger)">La respuesta es {feedback.expected}</p>
              <p className="mt-1 text-sm">
                <LabIcon name="lightbulb" className="mr-1 inline size-4 align-[-2px]" />
                Truco: {demo.problem.explanation}
              </p>
            </div>
          )}
          {!feedback && (
            <p className="flex items-center justify-center gap-4 pt-3 text-sm text-(--lab-muted)">
              <span>
                <strong className="text-(--lab-success)">{demo.correct}</strong> correctas
              </span>
              <span>
                <strong className="text-(--lab-danger)">{demo.attempted - demo.correct}</strong>{' '}
                {demo.attempted - demo.correct === 1 ? 'error' : 'errores'}
              </span>
              <span>
                racha <strong className="text-(--lab-fg)">{demo.streak}</strong>
              </span>
            </p>
          )}
        </div>
      </main>

      <div className="mx-auto grid w-full max-w-md grid-cols-3 gap-2.5 px-5 pb-5">
        {PAD_KEYS.map((key) => (
          <button
            key={key}
            type="button"
            aria-label={key === 'back' || key === 'submit' ? PAD_KEY_LABELS[key] : undefined}
            onClick={() => {
              demo.press(key);
            }}
            className={`grid h-14 place-items-center rounded-xl text-2xl font-semibold ${
              key === 'submit'
                ? 'bg-(--lab-primary) text-(--lab-primary-fg)'
                : `${CARD} active:bg-(--lab-surface-2)`
            }`}
          >
            {key === 'back' ? (
              <LabIcon name="backspace" className="size-6 text-(--lab-muted)" />
            ) : key === 'submit' ? (
              <LabIcon name="check" className="size-7" />
            ) : (
              key
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

export function OptionDCode() {
  const c = CODE_CHALLENGE;
  const { status, run } = useRunDemo();
  const passed = c.tests.filter((t) => t.passed).length;

  const runButtons = (
    <div className="flex gap-3">
      <button
        type="button"
        className="flex min-h-12 items-center gap-2 rounded-xl border-2 border-(--lab-border) bg-(--lab-surface) px-4 font-semibold"
      >
        <LabIcon name="lightbulb" className="size-4 text-(--lab-orange)" />
        Pista
      </button>
      <button
        type="button"
        onClick={run}
        disabled={status === 'running'}
        className="flex min-h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-(--lab-primary) font-bold text-(--lab-primary-fg) disabled:opacity-70"
      >
        <LabIcon name="play" className="size-4" />
        {status === 'running' ? 'Ejecutando…' : 'Ejecutar consulta'}
      </button>
    </div>
  );

  return (
    <div className="flex h-full flex-col">
      <header className="flex items-center gap-2 bg-(--lab-surface) px-3 py-2 shadow-(--lab-shadow)">
        <button
          type="button"
          aria-label="Volver"
          className="grid size-11 place-items-center rounded-full text-(--lab-muted) hover:bg-(--lab-surface-2)"
        >
          <LabIcon name="arrowLeft" />
        </button>
        <p className="text-sm text-(--lab-muted)">
          SQL <span aria-hidden="true">›</span> {c.topic}
        </p>
      </header>

      <div className="flex-1 overflow-y-auto px-5 py-5 @3xl:grid @3xl:grid-cols-2 @3xl:gap-6 @3xl:px-8">
        <div className="space-y-5">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight">{c.title}</h2>
            <ul className="mt-2 flex flex-wrap gap-2 text-xs font-semibold">
              <li className="rounded-full bg-(--lab-orange-soft) px-2.5 py-1 text-(--lab-orange)">
                {c.difficultyLabel}
              </li>
              {c.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-full bg-(--lab-surface-2) px-2.5 py-1 text-(--lab-muted)"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </div>

          <section aria-labelledby="d-statement" className={`${CARD} p-5`}>
            <h3 id="d-statement" className="text-sm font-bold text-(--lab-muted)">
              Enunciado
            </h3>
            <p className="mt-2 leading-relaxed">{c.statement}</p>
            <h3 className="mt-5 text-sm font-bold text-(--lab-muted)">Tablas</h3>
            <ul className="mt-2 grid grid-cols-2 gap-3">
              {c.tables.map((table) => (
                <li
                  key={table.name}
                  className="overflow-hidden rounded-xl border border-(--lab-border)"
                >
                  <p className="flex items-center gap-1.5 bg-(--lab-teal-soft) px-3 py-1.5 text-sm font-bold text-(--lab-teal)">
                    <LabIcon name="table" className="size-4" />
                    {table.name}
                  </p>
                  <ul className="px-3 py-2 font-(family-name:--lab-font-mono) text-xs leading-5">
                    {table.columns.map((column) => (
                      <li key={column}>{column}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </section>

          <div className="space-y-3 @3xl:hidden">
            <EditorCard code={c.code} />
            {runButtons}
          </div>

          <section
            aria-labelledby="d-results"
            aria-busy={status === 'running'}
            className={`${CARD} p-5 ${status === 'running' ? 'opacity-50' : ''}`}
          >
            <div className="flex items-baseline justify-between">
              <h3 id="d-results" className="font-bold">
                Resultados
              </h3>
              <span className="text-sm font-semibold text-(--lab-muted)">
                {passed} de {c.tests.length} pruebas superadas
              </span>
            </div>
            <div className="mt-3">
              <ProgressBar value={passed / c.tests.length} color="bg-(--lab-success)" />
            </div>
            <ul className="mt-4 space-y-2">
              {c.tests.map((test) => (
                <li key={test.name} className="text-sm">
                  <p className="flex items-center gap-2 font-semibold">
                    <span
                      className={`grid size-6 shrink-0 place-items-center rounded-full ${
                        test.passed
                          ? 'bg-(--lab-success-soft) text-(--lab-success)'
                          : 'bg-(--lab-danger-soft) text-(--lab-danger)'
                      }`}
                    >
                      <LabIcon name={test.passed ? 'check' : 'x'} className="size-3.5" />
                    </span>
                    {test.name}
                  </p>
                  {!test.passed && (
                    <dl className="mt-2 ml-8 grid grid-cols-2 gap-2 text-xs">
                      <div className="rounded-lg bg-(--lab-success-soft) p-2">
                        <dt className="font-bold text-(--lab-success)">Esperado</dt>
                        <dd className="mt-0.5">{test.expected}</dd>
                      </div>
                      <div className="rounded-lg bg-(--lab-danger-soft) p-2">
                        <dt className="font-bold text-(--lab-danger)">Obtenido</dt>
                        <dd className="mt-0.5">{test.received}</dd>
                      </div>
                    </dl>
                  )}
                </li>
              ))}
            </ul>
            <h4 className="mt-5 text-sm font-bold text-(--lab-muted)">Resultado de tu consulta</h4>
            <MockResultTable
              caption="Resultado de tu consulta"
              columns={c.result.columns}
              rows={c.result.rows}
              className="mt-2 rounded-xl border border-(--lab-border)"
            />
          </section>
        </div>

        <div className="hidden space-y-3 @3xl:block">
          <EditorCard code={c.code} />
          {runButtons}
        </div>
      </div>
    </div>
  );
}

function EditorCard({ code }: { code: string }) {
  return (
    <div className={`${CARD} overflow-hidden`}>
      <p className="flex items-center justify-between border-b border-(--lab-border) px-4 py-2.5 text-sm font-bold">
        Tu consulta
        <span className="rounded-md bg-(--lab-teal-soft) px-2 py-0.5 text-xs text-(--lab-teal)">
          SQL
        </span>
      </p>
      <MockCodeEditor code={code} caret />
    </div>
  );
}
