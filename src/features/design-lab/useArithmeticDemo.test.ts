import { describe, expect, it } from 'vitest';
import {
  arithmeticDemoReducer,
  DEMO_PROBLEMS,
  DEMO_TOTAL_SECONDS,
  INITIAL_DEMO_STATE,
  type ArithmeticDemoState,
  type PadKey,
} from './useArithmeticDemo';

function pressAll(state: ArithmeticDemoState, keys: PadKey[]): ArithmeticDemoState {
  return keys.reduce((s, key) => arithmeticDemoReducer(s, { type: 'press', key }), state);
}

describe('arithmeticDemoReducer', () => {
  it('types digits and deletes with backspace', () => {
    const state = pressAll(INITIAL_DEMO_STATE, ['3', '7', '9', 'back']);
    expect(state.input).toBe('37');
  });

  it('limits the answer length', () => {
    const state = pressAll(INITIAL_DEMO_STATE, ['1', '2', '3', '4', '5', '6', '7']);
    expect(state.input).toBe('123456');
  });

  it('ignores submit with an empty answer', () => {
    expect(pressAll(INITIAL_DEMO_STATE, ['submit'])).toBe(INITIAL_DEMO_STATE);
  });

  it('scores a correct answer', () => {
    // First problem: 47 × 8 = 376
    const state = pressAll(INITIAL_DEMO_STATE, ['3', '7', '6', 'submit']);
    expect(state.feedback).toEqual({ kind: 'correct', expected: 376 });
    expect(state.correct).toBe(INITIAL_DEMO_STATE.correct + 1);
    expect(state.attempted).toBe(INITIAL_DEMO_STATE.attempted + 1);
    expect(state.streak).toBe(INITIAL_DEMO_STATE.streak + 1);
    expect(state.history[0]).toEqual({ problem: '47 × 8', given: 376, expected: 376 });
  });

  it('resets the streak on a wrong answer and keeps the history short', () => {
    const state = pressAll(INITIAL_DEMO_STATE, ['1', 'submit']);
    expect(state.feedback).toEqual({ kind: 'wrong', expected: 376 });
    expect(state.correct).toBe(INITIAL_DEMO_STATE.correct);
    expect(state.streak).toBe(0);
    expect(state.history).toHaveLength(5);
  });

  it('locks the pad while feedback is shown, then moves to the next problem', () => {
    const answered = pressAll(INITIAL_DEMO_STATE, ['3', '7', '6', 'submit']);
    expect(pressAll(answered, ['5'])).toBe(answered);

    const next = arithmeticDemoReducer(answered, { type: 'next' });
    expect(next.problemIndex).toBe(1);
    expect(next.input).toBe('');
    expect(next.feedback).toBeNull();
  });

  it('cycles through the problem list', () => {
    const last = { ...INITIAL_DEMO_STATE, problemIndex: DEMO_PROBLEMS.length - 1 };
    expect(arithmeticDemoReducer(last, { type: 'next' }).problemIndex).toBe(0);
  });

  it('counts the timer down and restarts it at zero', () => {
    expect(arithmeticDemoReducer(INITIAL_DEMO_STATE, { type: 'tick' }).timeLeft).toBe(
      INITIAL_DEMO_STATE.timeLeft - 1,
    );
    const almostDone = { ...INITIAL_DEMO_STATE, timeLeft: 1 };
    expect(arithmeticDemoReducer(almostDone, { type: 'tick' }).timeLeft).toBe(DEMO_TOTAL_SECONDS);
  });
});
