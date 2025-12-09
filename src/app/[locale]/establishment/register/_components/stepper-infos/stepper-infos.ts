import { useGetTranslations } from '@/i18n/get-translations';
import { usePathname, useRouter } from 'next/navigation';
import { StepsInfos, StepsStringsList } from '../../_constants/steps';
import { TranslationRegisterEstablishmentConstants } from '../../_constants/translation';

export const useStepperInfos = () => {
  const pathname = usePathname();
  const router = useRouter();
  const segments = pathname.split('/').filter(Boolean);
  const lastSegment = segments.at(-1) as (typeof StepsStringsList)[number];
  const currentStepNumber = StepsStringsList.indexOf(lastSegment) + 1;
  const t = useGetTranslations(
    TranslationRegisterEstablishmentConstants.commonPath,
  );

  const handleStepClick = (step: string) => {
    let clickedStepNumber = null;
    const stepRoute = Object.values(StepsInfos).find(({ name }, index) => {
      if (name === step) {
        clickedStepNumber = index + 1;
        return true;
      }

      return false;
    });

    if (
      !stepRoute ||
      !clickedStepNumber ||
      clickedStepNumber > currentStepNumber
    ) {
      return;
    }

    router.push(`/establishment/register/${stepRoute.path}`);
  };

  return {
    t,
    lastSegment,
    currentStepNumber,
    handleStepClick,
  };
};
