import { Link, useSearchParams } from 'react-router';
import {
  FRAME_LABELS,
  FRAMES,
  OPTION_IDS,
  OPTIONS,
  parseLabParams,
  SCREEN_IDS,
  SCREEN_LABELS,
  THEME_LABELS,
  THEMES,
  type LabState,
} from './labConfig';
import { SCREENS } from './screens';
import { useLabFonts } from './useLabFonts';
import './designLab.css';

interface SegmentedProps<T extends string> {
  label: string;
  value: T;
  options: readonly { value: T; label: string }[];
  onChange: (value: T) => void;
}

function Segmented<T extends string>({ label, value, options, onChange }: SegmentedProps<T>) {
  return (
    <div className="flex flex-col gap-1">
      <span className="text-xs font-medium text-slate-500 dark:text-slate-400">{label}</span>
      <div
        role="group"
        aria-label={label}
        className="flex flex-wrap rounded-lg bg-slate-100 p-0.5 dark:bg-slate-800"
      >
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            aria-pressed={option.value === value}
            onClick={() => {
              onChange(option.value);
            }}
            className={`min-h-11 rounded-md px-3 text-sm font-medium ${
              option.value === value
                ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-600 dark:text-white'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}

/**
 * Phase 1 design lab: compares visual directions for the key screens.
 * State lives in the URL (?option=a&screen=home&theme=dark&frame=mobile) so any view can be linked.
 */
export function DesignLabPage() {
  useLabFonts();
  const [params, setParams] = useSearchParams();
  const state = parseLabParams(params);
  const option = OPTIONS[state.option];
  const Screen = SCREENS[state.option][state.screen];

  function update(patch: Partial<LabState>) {
    const next = { ...state, ...patch };
    // Switching options resets the theme to that option's natural one.
    if (patch.option && !patch.theme) next.theme = OPTIONS[patch.option].defaultTheme;
    setParams(
      { option: next.option, screen: next.screen, theme: next.theme, frame: next.frame },
      { replace: true },
    );
  }

  const isMobile = state.frame === 'mobile';

  // "bare" mode: only the screen, full viewport. Handy on a real phone and for screenshots.
  if (params.get('bare') === '1') {
    // Optional fixed width (e.g. &w=390) to render a phone-sized box in any window.
    const width = Number(params.get('w')) || undefined;
    return (
      <div
        className="lab-root @container h-dvh"
        data-option={state.option}
        data-theme={state.theme}
        style={width ? { width, height: Math.round(width * 2.164) } : undefined}
      >
        <h1 className="sr-only">
          Design lab: {state.option.toUpperCase()} · {option.name} · {SCREEN_LABELS[state.screen]}
        </h1>
        <Screen />
      </div>
    );
  }

  const bareHref = `?option=${state.option}&screen=${state.screen}&theme=${state.theme}&bare=1`;

  return (
    <div className="min-h-dvh bg-slate-200 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <header className="sticky top-0 z-20 border-b border-slate-300 bg-white dark:border-slate-800 dark:bg-slate-900">
        <div className="mx-auto max-w-7xl space-y-3 px-4 py-3">
          <div className="flex items-center justify-between gap-4">
            <h1 className="text-lg font-bold tracking-tight">Design lab</h1>
            <div className="flex gap-4">
              <Link
                to={bareHref}
                className="flex min-h-11 items-center text-sm font-medium text-sky-700 underline dark:text-sky-300"
              >
                Pantalla completa
              </Link>
              <Link
                to="/"
                className="flex min-h-11 items-center text-sm font-medium text-sky-700 underline dark:text-sky-300"
              >
                Volver a la app
              </Link>
            </div>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-3">
            <Segmented
              label="Propuesta"
              value={state.option}
              options={OPTION_IDS.map((id) => ({
                value: id,
                label: `${id.toUpperCase()} · ${OPTIONS[id].name}`,
              }))}
              onChange={(value) => {
                update({ option: value });
              }}
            />
            <Segmented
              label="Pantalla"
              value={state.screen}
              options={SCREEN_IDS.map((id) => ({ value: id, label: SCREEN_LABELS[id] }))}
              onChange={(value) => {
                update({ screen: value });
              }}
            />
            <Segmented
              label="Tema"
              value={state.theme}
              options={THEMES.map((id) => ({ value: id, label: THEME_LABELS[id] }))}
              onChange={(value) => {
                update({ theme: value });
              }}
            />
            <Segmented
              label="Marco"
              value={state.frame}
              options={FRAMES.map((id) => ({ value: id, label: FRAME_LABELS[id] }))}
              onChange={(value) => {
                update({ frame: value });
              }}
            />
          </div>

          <p className="text-sm text-slate-600 dark:text-slate-300">
            <strong className="font-semibold">
              {state.option.toUpperCase()} · {option.name}:
            </strong>{' '}
            {option.summary}
          </p>
        </div>
      </header>

      <main className="flex justify-center px-2 py-6 md:px-8">
        <section
          aria-label={`Vista previa: ${state.option.toUpperCase()} · ${option.name} · ${SCREEN_LABELS[state.screen]}`}
          className={
            isMobile
              ? 'h-[844px] w-[390px] max-w-full overflow-hidden rounded-[2.75rem] border-[10px] border-slate-900 shadow-2xl dark:border-slate-700'
              : 'h-[800px] w-full max-w-6xl overflow-hidden rounded-xl border border-slate-300 shadow-2xl dark:border-slate-700'
          }
        >
          <div
            key={`${state.option}-${state.screen}`}
            className="lab-root @container h-full"
            data-option={state.option}
            data-theme={state.theme}
          >
            <Screen />
          </div>
        </section>
      </main>
    </div>
  );
}
