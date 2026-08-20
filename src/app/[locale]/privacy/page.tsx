import { PageHeading } from '@/components/page-heading';
import { SectionCard } from '@/components/section-card';
import { getTranslations } from '@/i18n/get-translations';
import { Metadata } from 'next';
import CookieTable from './_components/cookie-table';
import ResetConsentButton from './_components/reset-consent-button';
import { TranslationPrivacyConstants } from './_constants/translation';

const RIGHTS = [
  'access',
  'correction',
  'deletion',
  'portability',
  'sharing',
  'revocation',
] as const;

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations(TranslationPrivacyConstants.path);

  return { title: t('metaTitle') };
}

export default async function PrivacyPage() {
  const t = await getTranslations(TranslationPrivacyConstants.path);

  return (
    <div className="bg-surface min-h-screen">
      <div className="mx-auto flex max-w-[820px] flex-col gap-8 px-8 py-16">
        <PageHeading
          eyebrow={t('eyebrow')}
          title={t('title')}
          description={t('updatedAt')}
          size="lg"
        />

        <SectionCard title={t('controller.title')}>
          <p className="text-muted-foreground text-sm leading-relaxed">
            {t('controller.description')}
          </p>
        </SectionCard>

        <SectionCard title={t('whatAreCookies.title')}>
          <p className="text-muted-foreground text-sm leading-relaxed">
            {t('whatAreCookies.description')}
          </p>
        </SectionCard>

        <SectionCard
          title={t('cookiesWeUse.title')}
          bodyClassName="flex flex-col gap-5 px-0 pb-5"
        >
          <p className="text-muted-foreground px-5.5 text-sm leading-relaxed">
            {t('cookiesWeUse.description')}
          </p>

          <CookieTable />

          <p className="text-muted-foreground-soft px-5.5 text-[12.5px] leading-relaxed">
            {t('cookiesWeUse.securityNote')}
          </p>
        </SectionCard>

        <SectionCard title={t('noTracking.title')}>
          <p className="text-muted-foreground text-sm leading-relaxed">
            {t('noTracking.description')}
          </p>
        </SectionCard>

        <SectionCard
          title={t('thirdParties.title')}
          bodyClassName="flex flex-col gap-4"
        >
          <p className="text-muted-foreground text-sm leading-relaxed">
            {t('thirdParties.fonts')}
          </p>
          <p className="text-muted-foreground text-sm leading-relaxed">
            {t('thirdParties.payments')}
          </p>
        </SectionCard>

        <SectionCard title={t('legalBasis.title')}>
          <p className="text-muted-foreground text-sm leading-relaxed">
            {t('legalBasis.description')}
          </p>
        </SectionCard>

        <SectionCard
          title={t('rights.title')}
          bodyClassName="flex flex-col gap-4"
        >
          <p className="text-muted-foreground text-sm leading-relaxed">
            {t('rights.description')}
          </p>

          <ul className="flex flex-col gap-2">
            {RIGHTS.map((right) => (
              <li
                key={right}
                className="text-muted-foreground flex gap-2.5 text-sm leading-relaxed"
              >
                <span className="bg-primary mt-[9px] size-1.5 shrink-0 rounded-full" />
                {t(`rights.items.${right}`)}
              </li>
            ))}
          </ul>

          <p className="text-muted-foreground text-sm leading-relaxed">
            {t('rights.contact')}
          </p>
        </SectionCard>

        <SectionCard title={t('browserControl.title')}>
          <p className="text-muted-foreground text-sm leading-relaxed">
            {t('browserControl.description')}
          </p>
        </SectionCard>

        <SectionCard
          title={t('yourChoices.title')}
          bodyClassName="flex flex-col items-start gap-4"
        >
          <p className="text-muted-foreground text-sm leading-relaxed">
            {t('yourChoices.description')}
          </p>

          <ResetConsentButton />
        </SectionCard>
      </div>
    </div>
  );
}
