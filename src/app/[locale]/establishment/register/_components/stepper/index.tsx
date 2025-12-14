'use client';

import { useGetTranslations } from '@/i18n/get-translations';
import { TranslationRegisterEstablishmentConstants } from '../../_constants/translation';
import { StepName } from '../../_types/steps';

type StepperProps = {
  steps: StepName[];
  currentStep: number;
  onStepClick: (step: StepName) => void;
};

export default function Stepper({
  steps,
  currentStep,
  onStepClick,
}: StepperProps) {
  const t = useGetTranslations(
    TranslationRegisterEstablishmentConstants.commonPath,
  );

  return (
    <div className="relative">
      <div className="flex justify-between">
        {steps.map((step, index) => {
          const stepTranslate = t(`steps.${step}.title`);

          return (
            <div
              key={stepTranslate}
              className={`relative z-20 flex flex-col items-center flex-1`}
            >
              <div
                onClick={() => onStepClick(step)}
                className="w-fit flex flex-col items-center cursor-pointer"
              >
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium
                  ${currentStep >= index + 1 ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`}
                >
                  {index + 1}
                </div>
                <div className="text-xs mt-2 text-center hidden sm:block">
                  {stepTranslate}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="absolute top-4 left-12 right-12 -translate-y-1/2 flex">
        {steps.slice(0, -1).map((step, index) => (
          <div
            key={step}
            className={`h-0.5 flex-1 ${currentStep > index + 1 ? 'bg-primary' : 'bg-gray-200'}`}
          />
        ))}
      </div>
    </div>
  );
}
