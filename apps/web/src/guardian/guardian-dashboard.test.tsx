import { render, screen, within } from '@testing-library/react';
import { NextIntlClientProvider } from 'next-intl';
import type { AnchorHTMLAttributes, ReactNode } from 'react';
import { describe, expect, it, vi } from 'vitest';
import fr from '../../messages/fr.json';
import type { GuardianChild } from './guardian-api';
import { GuardianDashboard, summarize } from './guardian-dashboard';

vi.mock('../i18n/navigation', () => ({
  Link: (props: AnchorHTMLAttributes<HTMLAnchorElement>) => <a {...props} />,
}));

const wrapper = ({ children }: { children: ReactNode }) => (
  <NextIntlClientProvider locale="fr" messages={fr}>
    {children}
  </NextIntlClientProvider>
);

const child = (over: Partial<GuardianChild>): GuardianChild => ({
  guardianId: '00000000-0000-4000-8000-000000000001',
  guardianVerified: false,
  linkStatus: 'awaiting_documents',
  ozId: null,
  firstName: 'Abena',
  lastName: null,
  verificationStatus: 'in_review',
  published: false,
  consents: [],
  ...over,
});

const KIDS: GuardianChild[] = [
  child({ guardianId: '00000000-0000-4000-8000-000000000001' }),
  child({ guardianId: '00000000-0000-4000-8000-000000000002', linkStatus: 'submitted' }),
  child({ guardianId: '00000000-0000-4000-8000-000000000003', linkStatus: 'rejected' }),
  child({
    guardianId: '00000000-0000-4000-8000-000000000004',
    linkStatus: 'approved',
    ozId: 'OZ-CM-26-7K4M9Q-M',
    lastName: 'Paul',
  }),
  child({
    guardianId: '00000000-0000-4000-8000-000000000005',
    linkStatus: 'approved',
    ozId: 'OZ-CM-26-8P2R4T-M',
    firstName: 'Samuel',
    lastName: 'Ndongo',
    published: true,
    consents: ['guardian_profile_publication'],
  }),
];

describe('tableau de bord du tuteur (lot 1.7d)', () => {
  it('compteurs tirés des seules données de l’API', () => {
    expect(summarize(KIDS)).toEqual({ children: 5, pending: 3, published: 1 });
    expect(summarize([])).toEqual({ children: 0, pending: 0, published: 0 });
  });

  it('une prochaine étape par enfant, liée à la bonne page', () => {
    render(<GuardianDashboard items={KIDS} />, { wrapper });
    expect(screen.getByTestId('guardian-stat-children').textContent).toContain('5');
    expect(screen.getByTestId('guardian-stat-pending').textContent).toContain('3');
    expect(screen.getByTestId('guardian-stat-published').textContent).toContain('1');
    const steps = screen.getAllByTestId('guardian-next-step');
    expect(steps.map((step) => step.getAttribute('data-step'))).toEqual([
      'deposit',
      'review',
      'redeposit',
      'consent',
      'done',
    ]);
    const at = (index: number) => {
      const step = steps[index];
      if (step === undefined) throw new Error(`étape ${String(index)} absente`);
      return step;
    };
    expect(within(at(0)).getByRole('link').getAttribute('href')).toBe(
      '/tuteur/justificatif/00000000-0000-4000-8000-000000000001',
    );
    expect(within(at(1)).queryByRole('link')).toBeNull();
    expect(within(at(3)).getByRole('link').getAttribute('href')).toBe(
      '/tuteur/accords/OZ-CM-26-7K4M9Q-M',
    );
    expect(within(at(4)).getByRole('link').getAttribute('href')).toBe(
      '/tuteur/enfants/OZ-CM-26-8P2R4T-M',
    );
    expect(document.body.textContent).toContain('Abena Paul');
    // Aucun libellé « vérifié » sur l'enfant ou le tuteur (ADR-013).
    for (const step of steps) expect(step.textContent).not.toMatch(/vérifié/i);
  });

  it('sans enfant : la marche à suivre, aucun compteur', () => {
    render(<GuardianDashboard items={[]} />, { wrapper });
    expect(screen.getByTestId('guardian-children-empty')).toBeTruthy();
    expect(screen.queryByTestId('guardian-stat-children')).toBeNull();
  });
});
