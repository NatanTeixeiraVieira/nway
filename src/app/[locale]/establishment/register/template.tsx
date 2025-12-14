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
    <div className="min-h-screen bg-muted flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        <div className="flex items-center justify-between mb-8">
          <RestartFormButton />
        </div>

        <div className="bg-card flex flex-col rounded-lg shadow-sm p-8 h-168">
          <StepperInfos />
          <SetStepStore stepStore={data} />

          {children}
        </div>
      </div>
    </div>
  );
}
