import { useI18n, type MessageKey } from '@/lib/i18n';

interface PagePlaceholderProps {
  titleKey: MessageKey;
  descriptionKey: MessageKey;
}

/** Temporary page body used until each module is built. */
export function PagePlaceholder({ titleKey, descriptionKey }: PagePlaceholderProps) {
  const { t } = useI18n();

  return (
    <section className="space-y-3">
      <h1 className="text-2xl font-bold tracking-tight">{t(titleKey)}</h1>
      <p className="text-slate-600 dark:text-slate-300">{t(descriptionKey)}</p>
      <p className="inline-block rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-600 dark:bg-slate-800 dark:text-slate-300">
        {t('placeholder.comingSoon')}
      </p>
    </section>
  );
}
