'use client';

import { BrandMark } from '@/components/brand-mark';

import { StepsStringsList } from '../../_constants/steps';
import Stepper from '../stepper';
import { useStepperInfos } from './stepper-infos';

export default function StepperInfos() {
  const { currentStepNumber, t, lastSegment, handleStepClick } =
    useStepperInfos();

  return (
    <>
      <div className="mb-7 flex flex-col gap-3">
        <BrandMark className="mb-1 size-11" />
        <div className="flex items-center gap-2.5">
          <span className="eyebrow-rule" />
          <span className="eyebrow-label">{t('title')}</span>
        </div>
        <h1 className="text-[26px] leading-tight font-semibold tracking-[-0.035em]">
          {t(`steps.${lastSegment}.title`)}
        </h1>
        <p className="text-muted-foreground text-sm leading-relaxed">
          {t(`steps.${lastSegment}.subtitle`)}
        </p>
      </div>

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
