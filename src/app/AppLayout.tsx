import { Link, NavLink, Outlet } from 'react-router';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';
import { useI18n } from '@/lib/i18n';
import { NAV_ITEMS } from './navItems';

/**
 * App shell. A single <nav> is rendered: on mobile it is fixed to the bottom of
 * the screen (thumb-friendly), from `md` up it sits inline in the header.
 * Note: the header must not use transforms or backdrop filters, or the fixed
 * nav would be positioned relative to the header instead of the viewport.
 */
export function AppLayout() {
  const { t } = useI18n();

  return (
    <div className="min-h-dvh bg-white text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:bg-white focus:px-3 focus:py-2 dark:focus:bg-slate-900"
      >
        {t('a11y.skipToContent')}
      </a>

      <header className="sticky top-0 z-10 border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-4 px-4">
          <Link to="/" className="flex min-h-11 items-center text-lg font-bold tracking-tight">
            {t('app.name')}
          </Link>

          <nav
            aria-label={t('nav.label')}
            className="fixed inset-x-0 bottom-0 z-10 border-t border-slate-200 bg-white pb-[env(safe-area-inset-bottom)] md:static md:border-0 md:bg-transparent md:pb-0 dark:border-slate-800 dark:bg-slate-950 md:dark:bg-transparent"
          >
            <ul className="grid grid-cols-4 md:flex md:gap-1">
              {NAV_ITEMS.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                      `flex min-h-14 items-center justify-center px-3 text-sm font-medium md:min-h-11 md:rounded-md ${
                        isActive
                          ? 'text-sky-700 md:bg-sky-50 dark:text-sky-300 md:dark:bg-sky-950'
                          : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                      }`
                    }
                  >
                    {t(item.labelKey)}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <LanguageSwitcher />
        </div>
      </header>

      <main id="main" className="mx-auto max-w-5xl px-4 pt-6 pb-24 md:pb-6">
        <Outlet />
      </main>
    </div>
  );
}
