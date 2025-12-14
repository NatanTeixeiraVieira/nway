import { StepsList } from '../_constants/steps';
import { RegisterEstablishmentFormSteps } from '../_types/register-establishment';

export const getLastStep = (stepsData: RegisterEstablishmentFormSteps) => {
  const lastStepIndex = Object.keys(stepsData).length;
  console.log('🚀 ~ getLastStep ~ lastStepIndex:', lastStepIndex);
  return StepsList[lastStepIndex];
};
