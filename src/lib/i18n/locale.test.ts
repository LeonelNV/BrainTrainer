import { describe, expect, it } from 'vitest';
import { detectLocale, isLocale, MESSAGES, translate } from './locale';

describe('isLocale', () => {
  it('accepts supported locales only', () => {
    expect(isLocale('es')).toBe(true);
    expect(isLocale('en')).toBe(true);
    expect(isLocale('fr')).toBe(false);
    expect(isLocale(null)).toBe(false);
  });
});

describe('detectLocale', () => {
  it('prefers a valid saved locale', () => {
    expect(detectLocale('en', ['es-MX'])).toBe('en');
  });

  it('ignores an invalid saved value', () => {
    expect(detectLocale('xx', ['en-US'])).toBe('en');
  });

  it('matches browser languages by primary subtag, in order', () => {
    expect(detectLocale(null, ['fr-FR', 'en-GB', 'es'])).toBe('en');
    expect(detectLocale(null, ['ES-mx'])).toBe('es');
  });

  it('falls back to Spanish', () => {
    expect(detectLocale(null, [])).toBe('es');
    expect(detectLocale(null, ['de-DE'])).toBe('es');
  });
});

describe('translate', () => {
  it('returns the message for the locale', () => {
    expect(translate('es', 'nav.home')).toBe('Inicio');
    expect(translate('en', 'nav.home')).toBe('Home');
  });

  it('keeps every locale complete and non-empty', () => {
    const esKeys = Object.keys(MESSAGES.es).sort();
    for (const messages of Object.values(MESSAGES)) {
      expect(Object.keys(messages).sort()).toEqual(esKeys);
      for (const text of Object.values(messages)) {
        expect(text.trim()).not.toBe('');
      }
    }
  });
});
