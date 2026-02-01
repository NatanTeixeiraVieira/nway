import { StepsList } from '../_constants/steps';
import { RegisterEstablishmentFormSteps } from '../_types/register-establishment';

export const getLastStep = (stepsData: RegisterEstablishmentFormSteps) => {
  const lastStepIndex = Object.keys(stepsData).length;
  return StepsList[lastStepIndex];
};
