import { api, FetcherResponse } from '@/services/api';
import { FindActivePaymentMethods } from '../_types/payment-method';

export const paymentMethodService = {
  findActive: async (): Promise<FetcherResponse<FindActivePaymentMethods>> => {
    return api.get<FindActivePaymentMethods>('/v1/customer/payment-methods', {
      authContext: 'customer',
    });
  },
};
