import { render } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { routes } from '@/app/routes';
import { I18nProvider, type Locale } from '@/lib/i18n';

interface RenderAppOptions {
  path?: string;
  locale?: Locale;
}

/** Renders the whole app at a given path, with an in-memory router. */
export function renderApp({ path = '/', locale = 'es' }: RenderAppOptions = {}) {
  const router = createMemoryRouter(routes, { initialEntries: [path] });
  return {
    router,
    ...render(
      <I18nProvider initialLocale={locale}>
        <RouterProvider router={router} />
      </I18nProvider>,
    ),
  };
}
