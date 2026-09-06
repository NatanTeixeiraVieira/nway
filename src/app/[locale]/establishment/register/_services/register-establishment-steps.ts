import {
  getStepsData,
  resetFormDataCookies,
  restartRegistration,
  setStepsData,
} from '../_actions/steps-action';
import { RegisterEstablishmentFormSteps } from '../_types/register-establishment';

export type SetRegisterEstablishmentFormSteps = RegisterEstablishmentFormSteps;

export const registerEstablishmentStepsService = {
  getData: async (): Promise<RegisterEstablishmentFormSteps | null> => {
    return await getStepsData();
  },

  saveData: async (data: SetRegisterEstablishmentFormSteps): Promise<void> => {
    return await setStepsData(data);
  },

  clearData: async (): Promise<void> => {
    return await resetFormDataCookies();
  },

  restart: async (): Promise<void> => {
    return await restartRegistration();
  },
};
