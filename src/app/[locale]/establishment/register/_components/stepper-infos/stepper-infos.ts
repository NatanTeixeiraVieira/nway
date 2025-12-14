import { useGetTranslations } from '@/i18n/get-translations';
import { usePathname, useRouter } from 'next/navigation';
import { StepsList, StepsStringsList } from '../../_constants/steps';
import { TranslationRegisterEstablishmentConstants } from '../../_constants/translation';
import { useStepsStore } from '../../_store/steps';
import { StepName } from '../../_types/steps';
import { getLastStep } from '../../_utils/get-last-step';
import { getStepIndex } from '../../_utils/get-step-index';

export const useStepperInfos = () => {
  const pathname = usePathname();
  const router = useRouter();

  const {
    state: { stepsData },
  } = useStepsStore();

  const segments = pathname.split('/').filter(Boolean);
  const lastSegment = segments.at(-1) as (typeof StepsStringsList)[number];
  const currentStepNumber = StepsStringsList.indexOf(lastSegment) + 1;
  const t = useGetTranslations(
    TranslationRegisterEstablishmentConstants.commonPath,
  );

  const handleStepClick = (step: StepName) => {
    if (!stepsData) return;

    const clickedStepIndex = getStepIndex(step);
    const lastStepIndex = getStepIndex(getLastStep(stepsData).name);
    const canClick = clickedStepIndex <= lastStepIndex;

    if (!canClick) return;

    router.push(StepsList[clickedStepIndex].path);
  };

  return {
    t,
    lastSegment,
    currentStepNumber,
    handleStepClick,
  };
};
