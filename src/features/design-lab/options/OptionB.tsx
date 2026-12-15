/** Option B · "Arcade": playful and colorful, visible gamification, chunky 3D buttons. */
import { LabIcon, type IconName } from '../LabIcon';
import { MockCodeEditor } from '../MockCodeEditor';
import { MockResultTable } from '../MockResultTable';
import { CODE_CHALLENGE, DASHBOARD, type ModuleId } from '../mockData';
import {
  DEMO_TOTAL_SECONDS,
  PAD_KEY_LABELS,
  PAD_KEYS,
  formatClock,
  useArithmeticDemo,
} from '../useArithmeticDemo';
import { useRunDemo } from '../useRunDemo';

const MODULE_STYLE: Record<ModuleId, { emoji: string; bg: string }> = {
  arithmetic: { emoji: '🧮', bg: 'bg-(--lab-primary)' },
  sql: { emoji: '🗃️', bg: 'bg-(--lab-sky)' },
  python: { emoji: '🐍', bg: 'bg-(--lab-success)' },
  typescript: { emoji: '🟦', bg: 'bg-(--lab-pink)' },
  reading: { emoji: '👀', bg: 'bg-(--lab-orange)' },
  memory: { emoji: '🧠', bg: 'bg-(--lab-primary-dark)' },
};

const NAV: { label: string; icon: IconName }[] = [
  { label: 'Inicio', icon: 'home' },
  { label: 'Jugar', icon: 'bolt' },
  { label: 'Retos', icon: 'code' },
  { label: 'Logros', icon: 'star' },
];

const TAG_COLORS = ['bg-(--lab-sky)', 'bg-(--lab-pink)', 'bg-(--lab-orange)'];

function XpBar() {
  const { xp } = DASHBOARD;
  return (
    <div className="flex flex-1 items-center gap-2">
      <span className="grid size-10 shrink-0 place-items-center rounded-full bg-(--lab-primary) text-sm font-black text-(--lab-primary-fg) shadow-[0_3px_0_var(--lab-primary-dark)]">
        {xp.level}
      </span>
      <div className="flex-1">
        <div className="h-3.5 overflow-hidden rounded-full bg-(--lab-surface-2)">
          <div
            className="h-full rounded-full bg-(--lab-yellow)"
            style={{ width: `${(xp.current / xp.next) * 100}%` }}
          />
        </div>
        <p className="tabular mt-0.5 text-xs font-bold text-(--lab-muted)">
          {xp.current} / {xp.next} XP
        </p>
      </div>
    </div>
  );
}

function StreakPill() {
  return (
    <span className="flex items-center gap-1 rounded-full bg-(--lab-surface) px-3 py-1.5 font-black text-(--lab-orange) shadow-[0_3px_0_var(--lab-border)]">
      🔥 <span className="tabular">{DASHBOARD.streakDays}</span>
    </span>
  );
}

export function OptionBHome() {
  const { session, week } = DASHBOARD;

  return (
    <div className="flex h-full flex-col">
      <header className="flex items-center gap-3 px-4 pt-4 pb-2 @3xl:px-8 @3xl:pt-6">
        <p className="mr-4 hidden text-xl font-black text-(--lab-primary) @3xl:block">
          Brain Trainer
        </p>
        <XpBar />
        <StreakPill />
      </header>

      <main className="flex-1 overflow-y-auto px-4 pt-3 pb-6 @3xl:px-8">
        <div className="grid gap-5 @3xl:grid-cols-[1.1fr_1fr]">
          <div className="space-y-5">
            <section
              aria-labelledby="b-mission"
              className="relative overflow-hidden rounded-3xl bg-linear-135 from-(--lab-primary) to-(--lab-pink) p-5 text-white"
            >
              <span aria-hidden="true" className="absolute -top-2 -right-2 text-7xl opacity-90">
                🧠
              </span>
              <p className="text-sm font-bold opacity-90">Misión del día</p>
              <h2 id="b-mission" className="mt-1 text-2xl font-black">
                {session.done} de {session.total} completadas
              </h2>
              <ol className="mt-4 flex gap-1.5" aria-label="Actividades">
                {session.items.map((item) => (
                  <li
                    key={item.label}
                    title={item.label}
                    className={`h-3 flex-1 rounded-full ${item.done ? 'bg-(--lab-yellow)' : 'bg-white/30'}`}
                  >
                    <span className="sr-only">
                      {item.label}: {item.done ? 'hecha' : 'pendiente'}
                    </span>
                  </li>
                ))}
              </ol>
              <p className="mt-3 text-sm font-semibold opacity-90">
                Siguiente: {session.items.find((item) => !item.done)?.label}
              </p>
              <button
                type="button"
                className="mt-4 min-h-12 w-full rounded-2xl bg-(--lab-yellow) text-lg font-black text-[#24124d] shadow-[0_5px_0_var(--lab-yellow-dark)] active:translate-y-1 active:shadow-none"
              >
                ¡A jugar! · {session.minutesLeft} min
              </button>
            </section>

            <section
              aria-labelledby="b-week"
              className="rounded-3xl bg-(--lab-surface) p-4 shadow-[0_4px_0_var(--lab-border)]"
            >
              <div className="flex items-baseline justify-between">
                <h2 id="b-week" className="font-black">
                  Racha de {DASHBOARD.streakDays} días 🔥
                </h2>
                <span className="text-xs font-bold text-(--lab-muted)">
                  récord {DASHBOARD.bestStreak}
                </span>
              </div>
              <ol className="mt-3 flex justify-between" aria-label="Últimos 7 días">
                {week.map((day, i) => (
                  <li key={i} className="flex flex-col items-center gap-1">
                    <span
                      className={`grid size-9 place-items-center rounded-full text-sm font-black ${
                        day.done
                          ? 'bg-(--lab-orange) text-white'
                          : 'bg-(--lab-surface-2) text-(--lab-muted)'
                      } ${day.today ? 'ring-4 ring-(--lab-yellow)' : ''}`}
                    >
                      {day.done ? <LabIcon name="check" className="size-4" /> : ''}
                    </span>
                    <span className="text-xs font-bold text-(--lab-muted)">{day.label}</span>
                  </li>
                ))}
              </ol>
            </section>

            <section aria-labelledby="b-badges">
              <h2 id="b-badges" className="font-black">
                Insignias
              </h2>
              <ul className="mt-2 flex gap-3">
                {DASHBOARD.badges.map((badge) => (
                  <li
                    key={badge.id}
                    className="flex flex-1 flex-col items-center gap-1 rounded-2xl bg-(--lab-surface) p-3 text-center shadow-[0_4px_0_var(--lab-border)]"
                  >
                    <span className="text-3xl" aria-hidden="true">
                      {badge.emoji}
                    </span>
                    <span className="text-xs font-bold">{badge.name}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <section aria-labelledby="b-modules">
            <h2 id="b-modules" className="font-black">
              Elige tu juego
            </h2>
            <ul className="mt-2 grid grid-cols-2 gap-3">
              {DASHBOARD.modules.map((module) => {
                const style = MODULE_STYLE[module.id];
                return (
                  <li key={module.id}>
                    <button
                      type="button"
                      className={`flex h-full min-h-32 w-full flex-col items-start rounded-3xl p-4 text-left text-white shadow-[0_5px_0_rgb(0_0_0/0.2)] active:translate-y-1 active:shadow-none ${style.bg}`}
                    >
                      <span className="text-3xl" aria-hidden="true">
                        {style.emoji}
                      </span>
                      <span className="mt-auto pt-2 font-black">{module.name}</span>
                      <span className="text-xs font-bold opacity-90">
                        {module.rating ? `⭐ ${module.rating}` : '¡Nuevo!'}
                      </span>
                      <span className="mt-2 h-2 w-full rounded-full bg-white/30">
                        <span
                          className="block h-full rounded-full bg-white"
                          style={{ width: `${module.progress * 100}%` }}
                        />
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>
        </div>
      </main>

      <nav aria-label="Navegación (maqueta)" className="px-3 pt-1 pb-3">
        <ul className="grid grid-cols-4 gap-1 rounded-3xl bg-(--lab-surface) p-1.5 shadow-[0_4px_0_var(--lab-border)] @3xl:mx-auto @3xl:max-w-lg">
          {NAV.map((item, i) => (
            <li key={item.label}>
              <button
                type="button"
                aria-current={i === 0 ? 'page' : undefined}
                className={`flex min-h-12 w-full flex-col items-center justify-center rounded-2xl text-[11px] font-black ${
                  i === 0
                    ? 'bg-(--lab-primary) text-(--lab-primary-fg)'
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
    </div>
  );
}

export function OptionBArithmetic() {
  const demo = useArithmeticDemo();
  const timePct = (demo.timeLeft / DEMO_TOTAL_SECONDS) * 100;
  const feedback = demo.feedback;

  return (
    <div className="mx-auto flex h-full max-w-xl flex-col px-4 pt-4 pb-5">
      <header className="flex items-center gap-3">
        <button
          type="button"
          aria-label="Salir"
          className="grid size-11 shrink-0 place-items-center rounded-full bg-(--lab-surface) text-(--lab-muted) shadow-[0_3px_0_var(--lab-border)]"
        >
          <LabIcon name="x" />
        </button>
        <div className="relative h-7 flex-1 overflow-hidden rounded-full bg-(--lab-surface-2)">
          <div
            className="h-full rounded-full bg-linear-to-r from-(--lab-orange) to-(--lab-yellow) transition-[width] duration-1000 ease-linear"
            style={{ width: `${timePct}%` }}
          />
          <span className="absolute inset-0 grid place-items-center">
            <span className="tabular rounded-full bg-(--lab-surface) px-2 text-xs font-black">
              ⏱ {formatClock(demo.timeLeft)}
            </span>
          </span>
        </div>
        <span className="rounded-full bg-(--lab-orange) px-3 py-1.5 text-sm font-black text-[#24124d]">
          🔥 x{demo.streak}
        </span>
      </header>

      <p className="tabular mt-3 text-center text-sm font-bold text-(--lab-muted)">
        ⭐ {demo.correct} aciertos · pregunta {demo.attempted + 1}
      </p>

      <main className="flex flex-1 flex-col items-center justify-center gap-4">
        <div className="w-full rounded-3xl border-b-8 border-(--lab-border) bg-(--lab-surface) px-4 py-7 text-center">
          <h2 className="tabular text-6xl font-black tracking-tight">{demo.problem.text}</h2>
        </div>
        <div
          key={`${demo.problemIndex}-${feedback?.kind ?? ''}`}
          className={`tabular grid h-16 w-44 place-items-center rounded-2xl text-4xl font-black ${
            feedback?.kind === 'correct'
              ? 'lab-pop bg-(--lab-success) text-white'
              : feedback?.kind === 'wrong'
                ? 'lab-shake bg-(--lab-danger) text-white'
                : 'bg-(--lab-surface-2)'
          }`}
        >
          {demo.input || (feedback ? '' : '?')}
        </div>
        <p role="status" className="h-7 text-lg font-black">
          {feedback?.kind === 'correct' && (
            <span className="text-(--lab-success)">¡Correcto! +10 XP</span>
          )}
          {feedback?.kind === 'wrong' && (
            <span className="text-(--lab-danger)">¡Casi! Era {feedback.expected}</span>
          )}
        </p>
      </main>

      <div className="grid grid-cols-3 gap-2.5">
        {PAD_KEYS.map((key) => {
          const special =
            key === 'submit'
              ? 'bg-(--lab-success) text-white shadow-[0_4px_0_var(--lab-success-dark)]'
              : key === 'back'
                ? 'bg-(--lab-orange) text-[#24124d] shadow-[0_4px_0_var(--lab-orange-dark)]'
                : 'bg-(--lab-surface) shadow-[0_4px_0_var(--lab-border)]';
          return (
            <button
              key={key}
              type="button"
              aria-label={key === 'back' || key === 'submit' ? PAD_KEY_LABELS[key] : undefined}
              onClick={() => {
                demo.press(key);
              }}
              className={`grid h-14 place-items-center rounded-2xl text-2xl font-black active:translate-y-1 active:shadow-none ${special}`}
            >
              {key === 'back' ? (
                <LabIcon name="backspace" className="size-6" />
              ) : key === 'submit' ? (
                <LabIcon name="check" className="size-7" />
              ) : (
                key
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function OptionBCode() {
  const c = CODE_CHALLENGE;
  const { status, run } = useRunDemo();
  const passed = c.tests.filter((t) => t.passed).length;

  return (
    <div className="flex h-full flex-col">
      <header className="flex items-center gap-3 px-4 pt-4 pb-2">
        <button
          type="button"
          aria-label="Volver"
          className="grid size-11 shrink-0 place-items-center rounded-full bg-(--lab-surface) shadow-[0_3px_0_var(--lab-border)]"
        >
          <LabIcon name="arrowLeft" />
        </button>
        <div className="min-w-0 flex-1">
          <p className="text-xs font-bold text-(--lab-muted)">
            Reto SQL ·{' '}
            <span
              className="text-(--lab-yellow-dark)"
              aria-label={`Dificultad ${c.difficulty} de 3`}
            >
              ★★<span className="opacity-30">★</span>
            </span>
          </p>
          <h2 className="line-clamp-2 text-lg leading-tight font-black">{c.title}</h2>
        </div>
        <span className="shrink-0 rounded-full bg-(--lab-yellow) px-3 py-1 text-xs font-black text-[#24124d]">
          +{c.xpReward} XP
        </span>
      </header>

      <div className="flex-1 overflow-y-auto px-4 pb-4 @3xl:grid @3xl:grid-cols-2 @3xl:gap-6 @3xl:overflow-hidden @3xl:px-8">
        <div className="space-y-4 @3xl:overflow-y-auto @3xl:pb-4">
          <ul className="flex flex-wrap gap-2 pt-2">
            {c.tags.map((tag, i) => (
              <li
                key={tag}
                className={`rounded-full px-3 py-1 text-xs font-black text-white ${TAG_COLORS[i % TAG_COLORS.length] ?? ''}`}
              >
                {tag}
              </li>
            ))}
          </ul>

          <div className="flex items-start gap-3">
            <span
              aria-hidden="true"
              className="grid size-11 shrink-0 place-items-center rounded-full bg-(--lab-primary) text-2xl"
            >
              🧠
            </span>
            <p className="rounded-3xl rounded-tl-md bg-(--lab-surface) p-4 font-semibold shadow-[0_4px_0_var(--lab-border)]">
              {c.statement}
            </p>
          </div>

          <ul className="flex flex-wrap gap-2">
            {c.tables.map((table) => (
              <li
                key={table.name}
                className="rounded-xl bg-(--lab-surface-2) px-3 py-1.5 font-(family-name:--lab-font-mono) text-xs"
              >
                🗃️ <strong>{table.name}</strong>({table.columns.join(', ')})
              </li>
            ))}
          </ul>

          <div className="overflow-hidden rounded-3xl @3xl:hidden">
            <MockCodeEditor code={c.code} caret />
          </div>

          <section
            aria-labelledby="b-results"
            aria-busy={status === 'running'}
            className={`rounded-3xl bg-(--lab-surface) p-4 shadow-[0_4px_0_var(--lab-border)] ${status === 'running' ? 'opacity-50' : ''}`}
          >
            <h3 id="b-results" className="font-black">
              {status === 'running' ? 'Probando… 🤔' : `${passed} de ${c.tests.length} pruebas ✨`}
            </h3>
            <ul className="mt-3 space-y-2">
              {c.tests.map((test) => (
                <li
                  key={test.name}
                  className={`rounded-2xl p-3 ${test.passed ? 'bg-(--lab-success-soft)' : 'bg-(--lab-danger-soft)'}`}
                >
                  <p className="flex items-center gap-2 text-sm font-bold">
                    <span
                      className={`grid size-6 shrink-0 place-items-center rounded-full text-white ${test.passed ? 'bg-(--lab-success)' : 'bg-(--lab-danger)'}`}
                    >
                      <LabIcon name={test.passed ? 'check' : 'x'} className="size-3.5" />
                    </span>
                    {test.name}
                  </p>
                  {!test.passed && (
                    <p className="mt-2 pl-8 text-xs leading-5 font-semibold">
                      Esperaba: {test.expected}
                      <br />
                      Obtuve: {test.received}
                    </p>
                  )}
                </li>
              ))}
            </ul>
            <MockResultTable
              caption="Resultado de la consulta"
              columns={c.result.columns}
              rows={c.result.rows}
              className="mt-3 overflow-hidden rounded-2xl"
            />
          </section>
        </div>

        <div className="hidden overflow-hidden rounded-3xl @3xl:block">
          <MockCodeEditor code={c.code} caret className="h-full" />
        </div>
      </div>

      <footer className="flex gap-3 px-4 pt-2 pb-4 @3xl:px-8">
        <button
          type="button"
          className="min-h-14 rounded-2xl bg-(--lab-yellow) px-4 font-black text-[#24124d] shadow-[0_4px_0_var(--lab-yellow-dark)] active:translate-y-1 active:shadow-none"
        >
          💡 {c.hintsLeft}
          <span className="sr-only"> pistas</span>
        </button>
        <button
          type="button"
          onClick={run}
          disabled={status === 'running'}
          className="flex min-h-14 flex-1 items-center justify-center gap-2 rounded-2xl bg-(--lab-success) text-lg font-black text-white shadow-[0_4px_0_var(--lab-success-dark)] active:translate-y-1 active:shadow-none disabled:opacity-70"
        >
          <LabIcon name="play" className="size-5" />
          {status === 'running' ? 'Ejecutando…' : '¡Ejecutar!'}
        </button>
      </footer>
    </div>
  );
}
