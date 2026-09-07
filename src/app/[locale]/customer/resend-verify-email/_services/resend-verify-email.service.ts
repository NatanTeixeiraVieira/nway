import { api, FetcherResponse } from '@/services/api';
import { ResendVerifyEmailRequest } from '../_types/resend-verify-email';

export const resendVerifyEmailService = {
  resend: async ({
    email,
  }: ResendVerifyEmailRequest): Promise<FetcherResponse<void>> => {
    return await api.post<void>(
      '/v1/customer/resend-verify-email',
      { email },
      { disableRefresh: true },
    );
  },
};
