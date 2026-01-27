import { api } from '@/services/api';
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
    return response.data;
  },
};
