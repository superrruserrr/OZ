import { Callout } from '@oz/ui';
import { getTranslations } from 'next-intl/server';
import { locale as rootLocale } from 'next/root-params';
import { AuthHeading } from '../../../../auth/auth-heading';
import { authMetadata } from '../../../../auth/auth-metadata';
import { readChildren } from '../../../../guardian/guardian-api';
import { GuardianDashboard } from '../../../../guardian/guardian-dashboard';
import { toLogin } from '../../../../onboarding/load-draft';
import { GUARDIAN_SPACE_PATH } from '../../../../session/protected-routes';

export const generateMetadata = () => authMetadata('guardian');

/** Accueil du tuteur (lot 1.7d) : enfants rattachés relus sur l'API à chaque rendu. */
export default async function GuardianSpacePage() {
  const locale = await rootLocale();
  const t = await getTranslations({ locale, namespace: 'guardian.space' });
  const read = await readChildren();
  if (read.kind === 'unauthenticated') toLogin(GUARDIAN_SPACE_PATH, locale);
  return (
    <section className="flex flex-col gap-6" data-testid="guardian-space">
      <AuthHeading kicker={t('kicker')} title={t('title')} lead={t('lead')} />
      {read.kind === 'ok' ? (
        <GuardianDashboard items={read.children} />
      ) : (
        <Callout testId="guardian-space-unavailable">{t('unavailable')}</Callout>
      )}
    </section>
  );
}
