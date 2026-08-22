'use client';

import { AuthHeader } from '@/components/auth-header';

import { StepsStringsList } from '../../_constants/steps';
import Stepper from '../stepper';
import { useStepperInfos } from './stepper-infos';

export default function StepperInfos() {
  const { currentStepNumber, t, lastSegment, handleStepClick } =
    useStepperInfos();

  return (
    <>
      <AuthHeader
        className="mb-7"
        title={t(`steps.${lastSegment}.title`)}
        subtitle={t(`steps.${lastSegment}.subtitle`)}
      />

      <div className="mb-8">
        <Stepper
          steps={StepsStringsList}
          currentStep={currentStepNumber}
          onStepClick={handleStepClick}
        />
      </div>
    </>
  );
}
