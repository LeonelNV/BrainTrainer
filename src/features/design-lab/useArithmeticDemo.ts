import { useEffect, useReducer } from 'react';

/** Interactive arithmetic mock for the design lab: a fixed list of problems, a working pad and a timer. */

export interface DemoProblem {
  text: string;
  answer: number;
  /** Mental-math breakdown, shown by designs that explain mistakes. */
  explanation: string;
}

export const DEMO_PROBLEMS: readonly DemoProblem[] = [
  { text: '47 × 8', answer: 376, explanation: '40 × 8 + 7 × 8 = 320 + 56' },
  { text: '156 + 289', answer: 445, explanation: '156 + 300 − 11 = 456 − 11' },
  { text: '91 − 37', answer: 54, explanation: '91 − 40 + 3 = 51 + 3' },
  { text: '144 ÷ 12', answer: 12, explanation: '12 × 12 = 144' },
  { text: '23 × 19', answer: 437, explanation: '23 × 20 − 23 = 460 − 23' },
  { text: '638 − 279', answer: 359, explanation: '638 − 280 + 1 = 358 + 1' },
];

export const DEMO_TOTAL_SECONDS = 60;
export const DEMO_QUESTION_COUNT = 20;
const MAX_INPUT_LENGTH = 6;
const FEEDBACK_MS = { correct: 450, wrong: 1400 } as const;

export type PadKey = '0' | '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' | 'back' | 'submit';

/** Phone-style layout, row by row. */
export const PAD_KEYS: readonly PadKey[] = [
  '1',
  '2',
  '3',
  '4',
  '5',
  '6',
  '7',
  '8',
  '9',
  'back',
  '0',
  'submit',
];

export const PAD_KEY_LABELS: Record<'back' | 'submit', string> = {
  back: 'Borrar',
  submit: 'Comprobar',
};

export interface Feedback {
  kind: 'correct' | 'wrong';
  expected: number;
}

export interface ArithmeticDemoState {
  problemIndex: number;
  input: string;
  feedback: Feedback | null;
  correct: number;
  attempted: number;
  streak: number;
  timeLeft: number;
  /** Most recent answers first (at most HISTORY_LENGTH). */
  history: readonly HistoryEntry[];
}

export interface HistoryEntry {
  problem: string;
  given: number;
  expected: number;
}

const HISTORY_LENGTH = 5;

export type ArithmeticDemoAction =
  { type: 'press'; key: PadKey } | { type: 'next' } | { type: 'tick' };

export const INITIAL_DEMO_STATE: ArithmeticDemoState = {
  problemIndex: 0,
  input: '',
  feedback: null,
  correct: 9,
  attempted: 10,
  streak: 4,
  timeLeft: 42,
  history: [
    { problem: '72 − 29', given: 43, expected: 43 },
    { problem: '9 × 14', given: 126, expected: 126 },
    { problem: '35 + 48', given: 83, expected: 83 },
    { problem: '600 ÷ 25', given: 24, expected: 24 },
    { problem: '17 × 6', given: 92, expected: 102 },
  ],
};

export function currentProblem(state: ArithmeticDemoState): DemoProblem {
  const problem = DEMO_PROBLEMS[state.problemIndex % DEMO_PROBLEMS.length];
  if (!problem) throw new Error('DEMO_PROBLEMS must not be empty');
  return problem;
}

export function arithmeticDemoReducer(
  state: ArithmeticDemoState,
  action: ArithmeticDemoAction,
): ArithmeticDemoState {
  switch (action.type) {
    case 'tick':
      return { ...state, timeLeft: state.timeLeft > 1 ? state.timeLeft - 1 : DEMO_TOTAL_SECONDS };

    case 'next':
      return {
        ...state,
        problemIndex: (state.problemIndex + 1) % DEMO_PROBLEMS.length,
        input: '',
        feedback: null,
      };

    case 'press': {
      if (state.feedback) return state;
      const { key } = action;

      if (key === 'back') return { ...state, input: state.input.slice(0, -1) };

      if (key === 'submit') {
        if (state.input === '') return state;
        const problem = currentProblem(state);
        const given = Number(state.input);
        const isCorrect = given === problem.answer;
        return {
          ...state,
          feedback: { kind: isCorrect ? 'correct' : 'wrong', expected: problem.answer },
          attempted: state.attempted + 1,
          correct: state.correct + (isCorrect ? 1 : 0),
          streak: isCorrect ? state.streak + 1 : 0,
          history: [
            { problem: problem.text, given, expected: problem.answer },
            ...state.history,
          ].slice(0, HISTORY_LENGTH),
        };
      }

      if (state.input.length >= MAX_INPUT_LENGTH) return state;
      return { ...state, input: state.input + key };
    }
  }
}

function keyFromKeyboard(event: KeyboardEvent): PadKey | null {
  if (/^[0-9]$/.test(event.key)) return event.key as PadKey;
  if (event.key === 'Backspace') return 'back';
  if (event.key === 'Enter') {
    // Let Enter activate focused buttons and links (e.g. the lab toolbar) normally.
    const target = event.target;
    if (target instanceof HTMLElement && target.closest('button, a, input, select, textarea')) {
      return null;
    }
    return 'submit';
  }
  return null;
}

export function useArithmeticDemo() {
  const [state, dispatch] = useReducer(arithmeticDemoReducer, INITIAL_DEMO_STATE);

  useEffect(() => {
    const id = window.setInterval(() => {
      dispatch({ type: 'tick' });
    }, 1000);
    return () => {
      window.clearInterval(id);
    };
  }, []);

  useEffect(() => {
    if (!state.feedback) return;
    const id = window.setTimeout(() => {
      dispatch({ type: 'next' });
    }, FEEDBACK_MS[state.feedback.kind]);
    return () => {
      window.clearTimeout(id);
    };
  }, [state.feedback]);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      const key = keyFromKeyboard(event);
      if (!key) return;
      event.preventDefault();
      dispatch({ type: 'press', key });
    }
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  return {
    ...state,
    problem: currentProblem(state),
    press: (key: PadKey) => {
      dispatch({ type: 'press', key });
    },
  };
}

export function formatClock(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}
