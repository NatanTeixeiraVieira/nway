import { api, FetcherResponse } from '@/services/api';
import { ForgotPasswordRequest } from '../_types/forgot-password';

export const forgotPasswordService = {
  requestReset: async ({
    email,
  }: ForgotPasswordRequest): Promise<FetcherResponse<void>> => {
    return await api.post<void>(
      '/v1/collaborator/forgot-password',
      { email },
      { disableRefresh: true },
    );
  },
};
