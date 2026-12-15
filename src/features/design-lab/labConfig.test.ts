import { describe, expect, it } from 'vitest';
import { parseLabParams } from './labConfig';

const parse = (query: string) => parseLabParams(new URLSearchParams(query));

describe('parseLabParams', () => {
  it('uses defaults when nothing is given', () => {
    expect(parse('')).toEqual({ option: 'a', screen: 'home', theme: 'dark', frame: 'mobile' });
  });

  it('reads every valid value', () => {
    expect(parse('option=d&screen=code&theme=dark&frame=desktop')).toEqual({
      option: 'd',
      screen: 'code',
      theme: 'dark',
      frame: 'desktop',
    });
  });

  it("falls back to the option's natural theme", () => {
    expect(parse('option=b').theme).toBe('light');
    expect(parse('option=c').theme).toBe('dark');
  });

  it('ignores unknown values', () => {
    expect(parse('option=z&screen=nope&theme=sepia&frame=watch')).toEqual(parse(''));
  });
});
