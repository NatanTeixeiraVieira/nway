import { LayoutProps } from '@/types/utils';
import RestartFormButton from './_components/restart-form-button';
import SetStepStore from './_components/step-store';
import StepperInfos from './_components/stepper-infos';
import { registerEstablishmentStepsService } from './_services/register-establishment-steps';
import { getCurrentStep } from './_utils/get-current-step';
import { validateSteps } from './_utils/validate-steps';

export default async function RegisterEstablishmentLayout({
  children,
}: LayoutProps) {
  const [currentStep, data] = await Promise.all([
    getCurrentStep(),
    registerEstablishmentStepsService.getData(),
  ]);

  if (currentStep) {
    await validateSteps(data, currentStep);
  }

  return (
    <div className="bg-surface flex min-h-screen items-center justify-center p-6">
      <div className="flex w-full max-w-2xl flex-col gap-5">
        <div className="flex items-center justify-between">
          <RestartFormButton />
        </div>

        <div className="bg-card flex md:h-168 flex-col rounded-xl border p-8">
          <StepperInfos />
          <SetStepStore stepStore={data} />

          {children}
        </div>
      </div>
    </div>
  );
}
