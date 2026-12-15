import { Link } from 'react-router';
import { useI18n } from '@/lib/i18n';

export function NotFoundPage() {
  const { t } = useI18n();

  return (
    <section className="space-y-3">
      <h1 className="text-2xl font-bold tracking-tight">{t('notFound.title')}</h1>
      <p className="text-slate-600 dark:text-slate-300">{t('notFound.description')}</p>
      <Link
        to="/"
        className="inline-flex min-h-11 items-center font-medium text-sky-700 underline dark:text-sky-300"
      >
        {t('notFound.backHome')}
      </Link>
    </section>
  );
}
