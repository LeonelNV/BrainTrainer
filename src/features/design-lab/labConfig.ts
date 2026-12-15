/**
 * Design lab (Phase 1): temporary module to compare visual directions.
 * It will be removed once a direction is chosen and turned into design tokens.
 */

export const OPTION_IDS = ['a', 'b', 'c', 'd'] as const;
export type OptionId = (typeof OPTION_IDS)[number];

export const SCREEN_IDS = ['home', 'arithmetic', 'code'] as const;
export type ScreenId = (typeof SCREEN_IDS)[number];

export const THEMES = ['light', 'dark'] as const;
export type Theme = (typeof THEMES)[number];

export const FRAMES = ['mobile', 'desktop'] as const;
export type Frame = (typeof FRAMES)[number];

export interface OptionInfo {
  id: OptionId;
  name: string;
  summary: string;
  defaultTheme: Theme;
}

export const OPTIONS: Record<OptionId, OptionInfo> = {
  a: {
    id: 'a',
    name: 'Enfoque',
    summary: 'Minimal y oscuro. Casi monocromo, un solo acento, nada que distraiga.',
    defaultTheme: 'dark',
  },
  b: {
    id: 'b',
    name: 'Arcade',
    summary: 'Lúdico y colorido. XP, niveles, insignias y botones con relieve.',
    defaultTheme: 'light',
  },
  c: {
    id: 'c',
    name: 'Consola',
    summary: 'Terminal / IDE. Monoespaciado, paneles y colores de sintaxis.',
    defaultTheme: 'dark',
  },
  d: {
    id: 'd',
    name: 'Aula',
    summary: 'App educativa limpia. Tarjetas, espacio en blanco y explicaciones.',
    defaultTheme: 'light',
  },
};

export const SCREEN_LABELS: Record<ScreenId, string> = {
  home: 'Inicio',
  arithmetic: 'Aritmética',
  code: 'Reto de código',
};

export const THEME_LABELS: Record<Theme, string> = { light: 'Claro', dark: 'Oscuro' };
export const FRAME_LABELS: Record<Frame, string> = { mobile: 'Móvil', desktop: 'Escritorio' };

export interface LabState {
  option: OptionId;
  screen: ScreenId;
  theme: Theme;
  frame: Frame;
}

function pick<T extends string>(allowed: readonly T[], value: string | null): T | undefined {
  return allowed.find((item) => item === value);
}

/** Reads the lab state from the URL, falling back to sensible defaults for missing or bad values. */
export function parseLabParams(params: URLSearchParams): LabState {
  const option = pick(OPTION_IDS, params.get('option')) ?? 'a';
  return {
    option,
    screen: pick(SCREEN_IDS, params.get('screen')) ?? 'home',
    theme: pick(THEMES, params.get('theme')) ?? OPTIONS[option].defaultTheme,
    frame: pick(FRAMES, params.get('frame')) ?? 'mobile',
  };
}
