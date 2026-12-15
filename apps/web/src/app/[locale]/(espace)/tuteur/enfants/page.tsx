import { Callout } from '@oz/ui';
import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { locale as rootLocale } from 'next/root-params';
import { AuthHeading } from '../../../../../auth/auth-heading';
import { ChildrenList } from '../../../../../guardian/children-list';
import { readChildren } from '../../../../../guardian/guardian-api';
import { toLogin } from '../../../../../onboarding/load-draft';
import { GUARDIAN_SPACE_PATH } from '../../../../../session/protected-routes';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations({ locale: await rootLocale(), namespace: 'guardian.children' });
  return { title: t('title'), robots: { index: false, follow: false } };
}

/** Mes enfants (lot 1.7d, EX-108 n° 4) : état du lien, publication et accords de chacun. */
export default async function GuardianChildrenPage() {
  const locale = await rootLocale();
  const t = await getTranslations({ locale, namespace: 'guardian.children' });
  const space = await getTranslations({ locale, namespace: 'guardian.space' });
  const read = await readChildren();
  if (read.kind === 'unauthenticated') toLogin(`${GUARDIAN_SPACE_PATH}/enfants`, locale);
  return (
    <section className="flex flex-col gap-6" data-testid="guardian-children-page">
      <AuthHeading kicker={space('kicker')} title={t('title')} lead={t('lead')} />
      {read.kind === 'ok' ? (
        <ChildrenList locale={locale} items={read.children} />
      ) : (
        <Callout testId="guardian-space-unavailable">{space('unavailable')}</Callout>
      )}
    </section>
  );
}
