import { getTranslations } from '@/i18n/get-translations';
import { Metadata } from 'next';
import CtaSection from './_components/cta-section';
import CustomersSection from './_components/customers-section';
import FeaturesSection from './_components/features-section';
import HeroSection from './_components/hero-section';
import HowItWorksSection from './_components/how-it-works-section';
import LandingFooter from './_components/landing-footer';
import LandingHeader from './_components/landing-header';
import { TranslationLandingConstants } from './_constants/translation';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations(TranslationLandingConstants.path);

  return { title: t('metaTitle') };
}

export default async function LandingPage() {
  const t = await getTranslations(TranslationLandingConstants.path);

  return (
    <div className="flex min-h-screen flex-col">
      <LandingHeader t={t} />
      <main className="flex-1">
        <HeroSection t={t} />
        <FeaturesSection t={t} />
        <HowItWorksSection t={t} />
        <CustomersSection t={t} />
        <CtaSection t={t} />
      </main>
      <LandingFooter t={t} />
    </div>
  );
}
