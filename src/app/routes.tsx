import type { RouteObject } from 'react-router';
import { ArithmeticPage } from '@/features/arithmetic/ArithmeticPage';
import { HistoryPage } from '@/features/history/HistoryPage';
import { HomePage } from '@/features/home/HomePage';
import { SqlPage } from '@/features/sql/SqlPage';
import { AppLayout } from './AppLayout';
import { NotFoundPage } from './NotFoundPage';

/** Route table, shared by the browser router and by tests (memory router). */
export const routes: RouteObject[] = [
  {
    element: <AppLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'arithmetic', element: <ArithmeticPage /> },
      { path: 'sql', element: <SqlPage /> },
      { path: 'history', element: <HistoryPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
  {
    // Phase 1 design lab: full-screen, outside the app shell, loaded on demand.
    // Temporary: removed once a design direction is chosen.
    path: 'design-lab',
    lazy: async () => {
      const { DesignLabPage } = await import('@/features/design-lab/DesignLabPage');
      return { Component: DesignLabPage };
    },
  },
];
