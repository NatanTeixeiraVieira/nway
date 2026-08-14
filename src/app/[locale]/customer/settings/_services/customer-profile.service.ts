import { api, FetcherResponse } from '@/services/api';
import {
  CustomerProfile,
  UpdateCustomerProfileRequest,
} from '../_types/customer-profile';

export const customerProfileService = {
  findMe: async (): Promise<FetcherResponse<CustomerProfile>> => {
    return api.get<CustomerProfile>('/v1/customer/me', {
      authContext: 'customer',
    });
  },

  updateMe: async (
    data: UpdateCustomerProfileRequest,
  ): Promise<FetcherResponse<CustomerProfile>> => {
    return api.put<CustomerProfile>('/v1/customer/me', data, {
      authContext: 'customer',
    });
  },

  deactivateAccount: async (): Promise<FetcherResponse<void>> => {
    return api.put<void>('/v1/customer/deactivate', undefined, {
      authContext: 'customer',
    });
  },
};
