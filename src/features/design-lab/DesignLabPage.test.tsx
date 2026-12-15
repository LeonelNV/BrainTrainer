import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { renderApp } from '@/test/renderApp';
import { OPTION_IDS, SCREEN_IDS, type ScreenId } from './labConfig';

/** Text every option must show on each screen (shared mock data). */
const EXPECTED_TEXT: Record<ScreenId, RegExp> = {
  home: /récord/,
  arithmetic: /47 × 8/,
  code: /Clientes con más de 3 pedidos/,
};

describe('DesignLabPage', () => {
  it.each(
    OPTION_IDS.flatMap((option) => SCREEN_IDS.map((screenId) => [option, screenId] as const)),
  )('renders option %s, screen %s', async (option, screenId) => {
    renderApp({ path: `/design-lab?option=${option}&screen=${screenId}` });

    const preview = await screen.findByRole('region', { name: /Vista previa/ });
    expect(within(preview).getAllByText(EXPECTED_TEXT[screenId]).length).toBeGreaterThan(0);
  });

  it('switches option and screen from the toolbar and keeps them in the URL', async () => {
    const user = userEvent.setup();
    const { router } = renderApp({ path: '/design-lab' });

    await user.click(await screen.findByRole('button', { name: 'C · Consola' }));
    await user.click(screen.getByRole('button', { name: 'Reto de código' }));

    expect(
      screen.getByRole('region', { name: 'Vista previa: C · Consola · Reto de código' }),
    ).toBeInTheDocument();
    const params = new URLSearchParams(router.state.location.search);
    expect(Object.fromEntries(params)).toEqual({
      option: 'c',
      screen: 'code',
      theme: 'dark',
      frame: 'mobile',
    });
  });

  it('lets you answer with the on-screen number pad', async () => {
    const user = userEvent.setup();
    renderApp({ path: '/design-lab?option=a&screen=arithmetic' });

    const preview = await screen.findByRole('region', { name: /Vista previa/ });
    for (const digit of ['3', '7', '6']) {
      await user.click(within(preview).getByRole('button', { name: digit }));
    }
    await user.click(within(preview).getByRole('button', { name: 'Comprobar' }));

    expect(within(preview).getByRole('status')).toHaveTextContent('Correcto');
  });

  it('renders only the screen in bare mode', async () => {
    renderApp({ path: '/design-lab?option=d&screen=home&bare=1' });

    expect(
      await screen.findByRole('heading', { name: /Design lab: D · Aula · Inicio/ }),
    ).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'A · Enfoque' })).not.toBeInTheDocument();
  });
});
