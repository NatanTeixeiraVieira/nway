'use client';

import { Button } from '@/components/ui/button';
import { useGetTranslations } from '@/i18n/get-translations';
import { ErrorBoundary } from '@/types/utils';
import { useRouter } from 'next/navigation';
import { TranslationRegisterEstablishmentConstants } from './register/_constants/translation';
import { useStepsStore } from './register/_store/steps';
import { getLastStep } from './register/_utils/get-last-step';

export default function RegisterEstablishmentError({ error }: ErrorBoundary) {
  const router = useRouter();
  const t = useGetTranslations(TranslationRegisterEstablishmentConstants.commonPath);
  const {
    state: { stepsData },
  } = useStepsStore();

  const handleBackButtonClick = () => {
    const lastStep = getLastStep(stepsData);

    router.replace(lastStep.path);

    router.refresh();
  };

  return (
    <div className="py-8 flex flex-col items-center gap-8">
      <p className="font-semibold text-lg text-center">
        {error.message ?? t('errors.genericError')}
      </p>
      <Button type="button" onClick={handleBackButtonClick}>
        {t('backButton')}
      </Button>
    </div>
  );
}
