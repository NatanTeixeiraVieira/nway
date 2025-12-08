import Link from '@/components/link';
import { getTranslations } from '@/i18n/get-translations';
import { LayoutProps } from '@/types/utils';
import StepperInfos from './_components/stepper-infos';
import { TranslationRegisterEstablishmentConstants } from './_constants/translation';

export default async function RegisterEstablishmentLayout({
  children,
}: LayoutProps) {
  const t = await getTranslations(
    TranslationRegisterEstablishmentConstants.CommonPath,
  );

  return (
    <div className="min-h-screen bg-muted flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        <div className="flex items-center justify-between mb-8">
          <Link href="/" className="text-primary">
            {t('restartButton')}
          </Link>
        </div>

        <div className="bg-card rounded-lg shadow-sm p-8">
          <StepperInfos />

          {children}
        </div>
      </div>
    </div>
  );
}
