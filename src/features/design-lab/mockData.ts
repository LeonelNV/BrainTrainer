/** Fake data shared by every design option, so they can be compared on equal terms. */

export interface WeekDay {
  label: string;
  done: boolean;
  today?: boolean;
}

export interface SessionItem {
  label: string;
  done: boolean;
}

export type ModuleId = 'arithmetic' | 'sql' | 'python' | 'typescript' | 'reading' | 'memory';

export interface ModuleSummary {
  id: ModuleId;
  name: string;
  shortName: string;
  rating: number | null;
  detail: string;
  progress: number; // 0..1
}

export const DASHBOARD = {
  greeting: 'Buenas noches',
  date: 'Domingo 14 de diciembre',
  streakDays: 12,
  bestStreak: 21,
  week: [
    { label: 'L', done: true },
    { label: 'M', done: true },
    { label: 'M', done: false },
    { label: 'J', done: true },
    { label: 'V', done: true },
    { label: 'S', done: true },
    { label: 'D', done: true, today: true },
  ] satisfies WeekDay[],
  session: {
    done: 3,
    total: 5,
    minutesLeft: 4,
    items: [
      { label: 'Aritmética · 60 s', done: true },
      { label: 'SQL · JOIN', done: true },
      { label: '¿Qué imprime?', done: true },
      { label: 'Python · listas', done: false },
      { label: 'N-back', done: false },
    ] satisfies SessionItem[],
  },
  xp: { level: 7, current: 340, next: 500 },
  badges: [
    { id: 'streak', emoji: '🔥', name: 'Racha de 10' },
    { id: 'sql', emoji: '🗃️', name: 'SQL novato' },
    { id: 'speed', emoji: '⚡', name: 'Velocista' },
  ],
  today: { answered: 46, accuracy: 0.89, minutes: 6 },
  modules: [
    {
      id: 'arithmetic',
      name: 'Aritmética',
      shortName: 'Arit',
      rating: 1240,
      detail: '92 % de precisión',
      progress: 0.72,
    },
    {
      id: 'sql',
      name: 'SQL',
      shortName: 'SQL',
      rating: 1105,
      detail: '14 de 20 retos',
      progress: 0.7,
    },
    {
      id: 'python',
      name: 'Python',
      shortName: 'Py',
      rating: 980,
      detail: '6 de 20 retos',
      progress: 0.3,
    },
    {
      id: 'typescript',
      name: 'TypeScript',
      shortName: 'TS',
      rating: null,
      detail: 'Nuevo',
      progress: 0,
    },
    {
      id: 'reading',
      name: 'Lectura de código',
      shortName: 'Leer',
      rating: 1050,
      detail: '81 % de precisión',
      progress: 0.45,
    },
    {
      id: 'memory',
      name: 'Memoria',
      shortName: 'Mem',
      rating: 1010,
      detail: 'N-back nivel 3',
      progress: 0.4,
    },
  ] satisfies ModuleSummary[],
};

export const CODE_CHALLENGE = {
  id: 'sql-007',
  language: 'SQL',
  topic: 'Agrupación',
  title: 'Clientes con más de 3 pedidos',
  difficulty: 2,
  difficultyLabel: 'Intermedio',
  tags: ['GROUP BY', 'HAVING', 'JOIN'],
  statement:
    'Devuelve el nombre y el total de pedidos de los clientes con más de 3 pedidos, ordenados de mayor a menor.',
  tables: [
    { name: 'clientes', columns: ['id', 'nombre', 'ciudad'] },
    { name: 'pedidos', columns: ['id', 'cliente_id', 'fecha', 'monto'] },
  ],
  code: [
    'SELECT c.nombre, COUNT(*) AS total',
    'FROM clientes c',
    'JOIN pedidos p ON p.cliente_id = c.id',
    'GROUP BY c.id, c.nombre',
    'HAVING COUNT(*) > 3;',
  ].join('\n'),
  tests: [
    { name: 'Columnas: nombre, total', passed: true },
    { name: 'Solo clientes con más de 3 pedidos', passed: true },
    {
      name: 'Orden de mayor a menor',
      passed: false,
      expected: 'Ana (7), Marta (5), Luis (4)',
      received: 'Luis (4), Ana (7), Marta (5)',
    },
  ],
  result: {
    columns: ['nombre', 'total'],
    rows: [
      ['Luis', '4'],
      ['Ana', '7'],
      ['Marta', '5'],
    ],
  },
  hintsLeft: 2,
  xpReward: 25,
};

export type TestResult = (typeof CODE_CHALLENGE.tests)[number];
