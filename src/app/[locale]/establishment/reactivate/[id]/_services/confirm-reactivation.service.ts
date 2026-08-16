import { api, FetcherResponse } from '@/services/api';
import {
  ConfirmReactivationRequest,
  ConfirmReactivationResponse,
} from '../_types/confirm-reactivation';

export const confirmReactivationService = {
  async confirm({
    establishmentId,
    token,
  }: ConfirmReactivationRequest): Promise<
    FetcherResponse<ConfirmReactivationResponse>
  > {
    return await api.post<ConfirmReactivationResponse>(
      `/v1/establishment/${establishmentId}/confirm-reactivation`,
      { token },
      { disableRefresh: true },
    );
  },
};
