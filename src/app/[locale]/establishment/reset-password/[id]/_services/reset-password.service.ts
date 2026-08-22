import { api, FetcherResponse } from '@/services/api';
import { ResetPasswordRequest } from '../_types/reset-password';

export const resetPasswordService = {
  reset: async ({
    id,
    token,
    password,
  }: ResetPasswordRequest): Promise<FetcherResponse<void>> => {
    return await api.post<void>(
      `/v1/collaborator/${id}/reset-password`,
      { token, password },
      { disableRefresh: true },
    );
  },
};
