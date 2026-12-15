/** Small hand-made icon set for the design lab (24×24, stroke-based). Decorative only. */

const PATHS = {
  check: 'M5 12.5l4.5 4.5L19 7.5',
  x: 'M6 6l12 12M18 6L6 18',
  arrowLeft: 'M19 12H5M11 18l-6-6 6-6',
  chevronRight: 'M9 6l6 6-6 6',
  backspace: 'M21 5H9l-6 7 6 7h12zM17 9l-6 6M11 9l6 6',
  clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2',
  flame:
    'M12 3c.6 3.2 4.6 5.4 4.6 10.2a4.6 4.6 0 0 1-9.2 0c0-2.4 1.3-3.6 2-5.3.9 1 1.3 2 1.3 3.3 1.4-1.6 1.6-4.6 1.3-8.2z',
  home: 'M3.5 11L12 4l8.5 7M6 9.5V20h12V9.5',
  calculator: 'M6 3h12v18H6zM9 7h6M9 12h.01M12 12h.01M15 12h.01M9 16h.01M12 16h.01M15 16h.01',
  database:
    'M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3zM4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3',
  chart: 'M3 21h18M7 17v-5M12 17V7M17 17v-8',
  code: 'M8 7l-5 5 5 5M16 7l5 5-5 5',
  lightbulb:
    'M9 18h6M10 21h4M12 3a6 6 0 0 0-3.8 10.6c.6.6.8 1.4.8 2.4h6c0-1 .2-1.8.8-2.4A6 6 0 0 0 12 3z',
  play: 'M7 4.5v15l12.5-7.5z',
  bolt: 'M13 2L4.5 13.5H11L10 22l8.5-11.5H12z',
  star: 'M12 3l2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3l-5.6 2.9 1.1-6.2L3 9.6l6.2-.9z',
  table: 'M3 5h18v14H3zM3 10h18M9 10v9',
  brain:
    'M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 6 0V6a2 2 0 0 0-3-2zM15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-6 0',
  book: 'M4 5a2 2 0 0 1 2-2h13v15H6a2 2 0 0 0-2 2zM4 20a2 2 0 0 0 2 2h13v-4',
} as const;

export type IconName = keyof typeof PATHS;

const FILLED: ReadonlySet<IconName> = new Set<IconName>(['play', 'bolt', 'star', 'flame']);

interface LabIconProps {
  name: IconName;
  className?: string;
  /** Fill solid shapes (play, bolt, star, flame) instead of outlining them. */
  filled?: boolean;
}

export function LabIcon({ name, className = 'size-5', filled }: LabIconProps) {
  const solid = filled ?? FILLED.has(name);
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className={className}
      fill={solid ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth={solid ? 1 : 2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={PATHS[name]} />
    </svg>
  );
}
