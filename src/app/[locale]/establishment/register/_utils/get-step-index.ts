import { StepsList } from '../_constants/steps';
import { StepName } from '../_types/steps';

export const getStepIndex = (stepName: StepName): number => {
  return StepsList.findIndex(({ name }) => name === stepName);
};

export const getPreviousStepIndex = (currentName: StepName): number => {
  const index = getStepIndex(currentName);
  if (index < 0) return -1;

  return index - 1;
};
