import { LOCALES, useI18n } from '@/lib/i18n';

export function LanguageSwitcher() {
  const { locale, setLocale, t } = useI18n();

  return (
    <div
      role="group"
      aria-label={t('language.label')}
      className="flex rounded-lg border border-slate-300 p-0.5 dark:border-slate-700"
    >
      {LOCALES.map((option) => {
        const active = option === locale;
        return (
          <button
            key={option}
            type="button"
            lang={option}
            aria-pressed={active}
            title={t(`language.${option}`)}
            onClick={() => {
              setLocale(option);
            }}
            className={`min-h-11 min-w-11 rounded-md px-2 text-sm font-medium uppercase ${
              active
                ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'
                : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
            }`}
          >
            {option}
          </button>
        );
      })}
    </div>
  );
}
