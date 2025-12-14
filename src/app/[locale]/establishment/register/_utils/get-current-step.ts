import { headers } from 'next/headers';
import { StepName } from '../_types/steps';

export const currentStepKey = 'x-current-step';

export const getCurrentStep = async (): Promise<StepName> => {
  const headersList = await headers();
  return headersList.get(currentStepKey) as StepName;
};
