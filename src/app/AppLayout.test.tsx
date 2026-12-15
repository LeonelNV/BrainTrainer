import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { renderApp } from '@/test/renderApp';

describe('AppLayout', () => {
  it('renders the main navigation with every module', () => {
    renderApp();

    const nav = screen.getByRole('navigation', { name: 'Navegación principal' });
    const links = Array.from(nav.querySelectorAll('a')).map((a) => a.textContent);
    expect(links).toEqual(['Inicio', 'Aritmética', 'SQL', 'Historial']);
  });

  it('marks the current page and navigates between modules', async () => {
    const user = userEvent.setup();
    renderApp();

    expect(screen.getByRole('link', { name: 'Inicio' })).toHaveAttribute('aria-current', 'page');

    await user.click(screen.getByRole('link', { name: 'Aritmética' }));

    expect(
      screen.getByRole('heading', { level: 1, name: 'Aritmética mental' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Aritmética' })).toHaveAttribute(
      'aria-current',
      'page',
    );
    expect(screen.getByRole('link', { name: 'Inicio' })).not.toHaveAttribute('aria-current');
  });

  it('switches the interface language and remembers it', async () => {
    const user = userEvent.setup();
    renderApp();

    await user.click(screen.getByRole('button', { name: 'en' }));

    expect(screen.getByRole('link', { name: 'Home' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'en' })).toHaveAttribute('aria-pressed', 'true');
    expect(document.documentElement.lang).toBe('en');
    expect(localStorage.getItem('bt.locale')).toBe('en');
  });

  it('shows a not-found page for unknown routes', () => {
    renderApp({ path: '/does-not-exist', locale: 'en' });

    expect(screen.getByRole('heading', { name: 'Page not found' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Back to home' })).toHaveAttribute('href', '/');
  });
});
