import { Badge, Callout } from '@oz/ui';
import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { locale as rootLocale } from 'next/root-params';
import { AuthHeading } from '../../../../../../auth/auth-heading';
import { DeletionPanel } from '../../../../../../espace/data-panels';
import { readChildDeletionStatus } from '../../../../../../espace/espace-api';
import { readChildren } from '../../../../../../guardian/guardian-api';
import { Link } from '../../../../../../i18n/navigation';
import { messageKey } from '../../../../../../onboarding/field-message';
import { toLogin } from '../../../../../../onboarding/load-draft';
import { GUARDIAN_SPACE_PATH } from '../../../../../../session/protected-routes';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations({ locale: await rootLocale(), namespace: 'guardian.children' });
  return { title: t('title'), robots: { index: false, follow: false } };
}

const link = 'inline-flex min-h-11 items-center font-medium underline';

/**
 * Fiche d'un enfant pour son tuteur (lot 1.7d, T4) : lien validé par OZ seulement, sinon 404 (rien
 * n'est révélé d'une fiche hors de ses droits). Accords actifs, et suppression de la fiche.
 */
export default async function GuardianChildPage({
  params,
}: {
  readonly params: Promise<{ readonly ozId: string }>;
}) {
  const locale = await rootLocale();
  const { ozId } = await params;
  const t = await getTranslations({ locale, namespace: 'guardian.child' });
  const space = await getTranslations({ locale, namespace: 'guardian.space' });
  const consent = await getTranslations({ locale, namespace: 'guardian.consent' });
  const read = await readChildren();
  if (read.kind === 'unauthenticated') toLogin(`${GUARDIAN_SPACE_PATH}/enfants/${ozId}`, locale);
  if (read.kind !== 'ok') {
    return <Callout testId="guardian-space-unavailable">{space('unavailable')}</Callout>;
  }
  const child = read.children.find(
    (entry) => entry.linkStatus === 'approved' && entry.ozId !== null && entry.ozId === ozId,
  );
  if (child?.ozId == null) notFound();
  const pending = await readChildDeletionStatus(child.ozId);
  const name = child.lastName === null ? child.firstName : `${child.firstName} ${child.lastName}`;
  return (
    <section className="flex flex-col gap-6" data-testid="guardian-child-page">
      <AuthHeading kicker={t('kicker')} title={name} lead={t('lead')} />
      <div className="flex flex-col gap-3 rounded-2xl border border-oz-border bg-oz-surface-1 p-5 sm:p-6">
        <p className="font-mono text-sm" data-testid="guardian-child-ozid">
          {space('ozId', { ozId: child.ozId })}
        </p>
        <div className="flex flex-wrap gap-2">
          <Badge tone="legal" status="link-approved">
            {space('status.approved')}
          </Badge>
          <Badge tone="neutral" status={child.published ? 'published' : 'unpublished'}>
            {child.published ? space('published') : space('unpublished')}
          </Badge>
        </div>
        <h2 className="text-lg font-medium">{t('consents')}</h2>
        {child.consents.length === 0 ? (
          <p className="text-sm text-oz-text-muted">{t('noConsent')}</p>
        ) : (
          <ul className="flex flex-col gap-1 text-sm" data-testid="guardian-child-consent-list">
            {child.consents.map((type) => (
              <li key={type}>{consent(`types.${messageKey(type)}`)}</li>
            ))}
          </ul>
        )}
        <Link
          href={`/tuteur/accords/${child.ozId}`}
          data-testid="guardian-child-consent"
          className={link}
        >
          {t('manageConsents')}
        </Link>
      </div>
      {pending === undefined ? (
        <Callout testId="guardian-child-deletion-unavailable">{t('unavailable')}</Callout>
      ) : (
        <DeletionPanel initial={pending} child={{ ozId: child.ozId, firstName: child.firstName }} />
      )}
      <Link href="/tuteur/enfants" className={link}>
        {t('back')}
      </Link>
    </section>
  );
}
