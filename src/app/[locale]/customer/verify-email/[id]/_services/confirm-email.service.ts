import { api, FetcherResponse } from '@/services/api';
import { ConfirmEmailRequest } from '../_types/confirm-email';

export const confirmEmailService = {
  async confirm({
    customerId,
    token,
  }: ConfirmEmailRequest): Promise<FetcherResponse<void>> {
    return await api.post<void>(
      `/v1/customer/${customerId}/confirm-email`,
      { token },
      { disableRefresh: true },
    );
  },
};
