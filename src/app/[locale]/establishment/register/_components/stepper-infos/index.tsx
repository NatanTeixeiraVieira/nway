'use client';

import { Store } from 'lucide-react';

import Stepper from '../stepper';
import { useStepperInfos } from './stepper-infos';

const steps = [
  'address',
  'responsible',
  'establishment',
  'login',
  'confirmation',
];

export default function StepperInfos() {
  const { currentStepNumber, t, lastSegment, handleStepClick } =
    useStepperInfos();

  return (
    <>
      <div className="flex flex-col items-center mb-6">
        <div className="bg-primary rounded-lg p-3 mb-4">
          <Store className="size-7 text-primary-foreground" />
        </div>
        <h1 className="text-xl font-semibold text-card-foreground mb-2">
          {t('title')} - {t(`steps.${lastSegment}.title`)}{' '}
        </h1>
        <p className="text-sm text-muted-foreground text-center">
          {t(`steps.${lastSegment}.subtitle`)}
        </p>
      </div>

      <div className="mb-8">
        <Stepper
          steps={steps}
          currentStep={currentStepNumber}
          onStepClick={handleStepClick}
        />
      </div>
    </>
  );
}
