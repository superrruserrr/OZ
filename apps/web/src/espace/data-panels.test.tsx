import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { NextIntlClientProvider } from 'next-intl';
import type { ReactNode } from 'react';
import { describe, expect, it, vi } from 'vitest';
import fr from '../../messages/fr.json';
import { DeletionPanel } from './data-panels';

const pending = {
  requestedAt: '2026-12-15T10:00:00.000Z',
  scheduledFor: '2027-01-14T10:00:00.000Z',
};
const actions = vi.hoisted(() => ({
  requestDeletion: vi.fn(),
  cancelDeletion: vi.fn(),
  requestChildDeletion: vi.fn(),
  cancelChildDeletion: vi.fn(),
  requestExport: vi.fn(),
  exportDownloadUrl: vi.fn(),
}));
vi.mock('./actions', () => actions);

const wrapper = ({ children }: { children: ReactNode }) => (
  <NextIntlClientProvider locale="fr" messages={fr} timeZone="Africa/Douala">
    {children}
  </NextIntlClientProvider>
);

describe('suppression de la fiche d’un enfant (lot 1.7d)', () => {
  it('demande puis annulation sur la fiche de l’enfant, jamais sur le compte du tuteur', async () => {
    actions.requestChildDeletion.mockResolvedValueOnce({ ok: true, pending });
    actions.cancelChildDeletion.mockResolvedValueOnce({ ok: true });
    render(
      <DeletionPanel initial={null} child={{ ozId: 'OZ-CM-26-7K4M9Q-M', firstName: 'Awa' }} />,
      { wrapper },
    );
    expect(screen.getByRole('heading', { level: 2 }).textContent).toContain('Awa');
    await userEvent.click(screen.getByTestId('espace-deletion-agree'));
    await userEvent.type(screen.getByTestId('espace-deletion-password'), 'mot de passe solide');
    await userEvent.click(screen.getByTestId('espace-deletion-submit'));
    expect(actions.requestChildDeletion).toHaveBeenCalledWith('OZ-CM-26-7K4M9Q-M', {
      password: 'mot de passe solide',
    });
    const notice = await screen.findByTestId('espace-deletion-pending');
    // Les sessions du tuteur ne sont pas fermées : aucune mention de reconnexion.
    expect(notice.textContent).not.toContain('reconnectez');
    await userEvent.click(screen.getByTestId('espace-deletion-cancel'));
    expect(actions.cancelChildDeletion).toHaveBeenCalledWith('OZ-CM-26-7K4M9Q-M');
    expect(actions.requestDeletion).not.toHaveBeenCalled();
    expect(actions.cancelDeletion).not.toHaveBeenCalled();
  });
});
