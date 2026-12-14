import { en } from './messages/en';
import { es, type MessageKey, type Messages } from './messages/es';

export const LOCALES = ['es', 'en'] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = 'es';
export const LOCALE_STORAGE_KEY = 'bt.locale';

export const MESSAGES: Record<Locale, Messages> = { es, en };

export function isLocale(value: unknown): value is Locale {
  return typeof value === 'string' && (LOCALES as readonly string[]).includes(value);
}

/**
 * Picks the initial locale: a saved preference wins, then the first browser
 * language we support (matching on the primary subtag, so "en-US" -> "en"),
 * then the default.
 */
export function detectLocale(saved: string | null, browserLanguages: readonly string[]): Locale {
  if (isLocale(saved)) return saved;

  for (const language of browserLanguages) {
    const primary = language.toLowerCase().split('-')[0];
    if (isLocale(primary)) return primary;
  }

  return DEFAULT_LOCALE;
}

export type TranslateParams = Record<string, string | number>;

/** Looks up a message and replaces `{name}` placeholders with the given params. */
export function translate(locale: Locale, key: MessageKey, params?: TranslateParams): string {
  const template = MESSAGES[locale][key];
  if (!params) return template;

  return template.replace(/\{(\w+)\}/g, (match, name: string) =>
    name in params ? String(params[name]) : match,
  );
}
