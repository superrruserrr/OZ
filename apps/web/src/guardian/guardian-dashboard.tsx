import { Callout } from '@oz/ui';
import { useTranslations } from 'next-intl';
import { Link } from '../i18n/navigation';
import type { GuardianChild } from './guardian-api';

/** Compteurs de l'accueil : tirés de la seule liste de l'API, jamais estimés (lot 1.7d, T3). */
export function summarize(items: readonly GuardianChild[]) {
  return {
    children: items.length,
    pending: items.filter((child) => child.linkStatus !== 'approved').length,
    published: items.filter((child) => child.published).length,
  };
}

type Action = 'deposit' | 'redeposit' | 'consent' | 'done';
type NextStep =
  | { readonly step: Action; readonly href: string }
  | { readonly step: 'review'; readonly href: null };

function nextStep(child: GuardianChild): NextStep {
  switch (child.linkStatus) {
    case 'awaiting_documents':
      return { step: 'deposit', href: `/tuteur/justificatif/${child.guardianId}` };
    case 'rejected':
      return { step: 'redeposit', href: `/tuteur/justificatif/${child.guardianId}` };
    case 'submitted':
      return { step: 'review', href: null };
    case 'approved':
      if (child.ozId === null) return { step: 'review', href: null };
      return child.published
        ? { step: 'done', href: `/tuteur/enfants/${child.ozId}` }
        : { step: 'consent', href: `/tuteur/accords/${child.ozId}` };
  }
}

const card = 'flex min-w-0 flex-col gap-2 rounded-2xl border border-oz-border bg-oz-surface-1 p-5';

/**
 * Accueil du tuteur (lot 1.7d) : trois compteurs réels puis l'étape suivante de chaque enfant.
 * Aucune photo d'enfant ; nom de famille seulement après le lien validé par OZ (lot 1.7bb).
 */
export function GuardianDashboard({ items }: { readonly items: readonly GuardianChild[] }) {
  const t = useTranslations('guardian.dashboard');
  const space = useTranslations('guardian.space');
  if (items.length === 0) {
    return <Callout testId="guardian-children-empty">{space('empty')}</Callout>;
  }
  const counts = summarize(items);
  return (
    <>
      <ul className="grid gap-4 sm:grid-cols-3" aria-label={t('statsLabel')}>
        {(['children', 'pending', 'published'] as const).map((key) => (
          <li key={key} className={card} data-testid={`guardian-stat-${key}`}>
            <span className="font-display text-4xl text-oz-primary">{counts[key]}</span>
            <span className="text-sm text-oz-text-muted">
              {t(`stats.${key}`, { count: counts[key] })}
            </span>
          </li>
        ))}
      </ul>
      <section className="flex flex-col gap-4" aria-labelledby="guardian-next-title">
        <h2 id="guardian-next-title" className="text-lg font-medium">
          {t('nextTitle')}
        </h2>
        <ul className="flex flex-col gap-3">
          {items.map((child) => {
            const next = nextStep(child);
            const name =
              child.lastName === null ? child.firstName : `${child.firstName} ${child.lastName}`;
            return (
              <li
                key={child.guardianId}
                className={`${card} sm:flex-row sm:items-center sm:justify-between`}
                data-testid="guardian-next-step"
                data-step={next.step}
              >
                <div className="min-w-0">
                  <p className="font-medium break-words">{name}</p>
                  <p className="text-sm text-oz-text-muted">{t(`steps.${next.step}.text`)}</p>
                </div>
                {next.href === null ? null : (
                  <Link
                    href={next.href}
                    className="inline-flex min-h-11 w-fit shrink-0 items-center rounded-full border border-oz-primary/50 px-4 text-sm font-medium text-oz-primary hover:bg-oz-primary/10"
                  >
                    {t(`steps.${next.step}.action`)}
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
      </section>
    </>
  );
}
