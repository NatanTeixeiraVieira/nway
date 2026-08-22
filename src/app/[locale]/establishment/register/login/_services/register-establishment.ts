import { api } from '@/services/api';
import { setStepsData } from '../../_actions/steps-action';
import {
  RegisterEstablishmentRequest,
  RegisterEstablishmentResponse,
} from '../../_types/register-establishment';

export const registerEstablishmnentService = {
  register: async (
    steps: RegisterEstablishmentRequest,
  ): Promise<RegisterEstablishmentResponse> => {
    const response = await api.post<RegisterEstablishmentResponse>(
      '/v1/establishment/register',
      steps,
    );

    await setStepsData({
      login: { email: steps.email },
      confirmation: {
        establishmentId: response.data.id,
        lastCodeSentAt: Date.now(),
      },
    });

    return response.data;
  },
};
