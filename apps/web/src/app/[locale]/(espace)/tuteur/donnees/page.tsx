import { Callout } from '@oz/ui';
import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { locale as rootLocale } from 'next/root-params';
import { AuthHeading } from '../../../../../auth/auth-heading';
import { DeletionPanel, ExportPanel } from '../../../../../espace/data-panels';
import { readDeletionStatus, readExportStatus } from '../../../../../espace/espace-api';
import { readChildren } from '../../../../../guardian/guardian-api';
import { toLogin } from '../../../../../onboarding/load-draft';
import { GUARDIAN_SPACE_PATH } from '../../../../../session/protected-routes';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations({ locale: await rootLocale(), namespace: 'guardian.data' });
  return { title: t('title'), robots: { index: false, follow: false } };
}

/**
 * Mes données du tuteur (lot 1.7d, EX-118, T5) : un seul export, qui contient aussi les fiches des
 * enfants au lien validé (`relation: 'child'`), et la suppression du compte, ré-authentifiés.
 */
export default async function GuardianDataPage() {
  const locale = await rootLocale();
  const t = await getTranslations({ locale, namespace: 'guardian.data' });
  const space = await getTranslations({ locale, namespace: 'guardian.space' });
  const read = await readChildren();
  if (read.kind === 'unauthenticated') toLogin(`${GUARDIAN_SPACE_PATH}/donnees`, locale);
  const [latest, pending] = await Promise.all([readExportStatus(), readDeletionStatus()]);
  return (
    <section className="flex flex-col gap-6" data-testid="guardian-data">
      <AuthHeading kicker={space('kicker')} title={t('title')} lead={t('lead')} />
      {latest === undefined || pending === undefined ? (
        <Callout testId="espace-data-unavailable">{t('unavailable')}</Callout>
      ) : (
        <>
          <ExportPanel initial={latest} lead={t('exportLead')} />
          <DeletionPanel initial={pending} lead={t('deletionLead')} />
        </>
      )}
    </section>
  );
}
