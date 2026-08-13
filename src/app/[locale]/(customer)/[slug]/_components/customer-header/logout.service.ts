import { api, FetcherResponse } from '@/services/api';

export const customerLogoutService = {
  logout: async (): Promise<FetcherResponse<void>> => {
    return await api.post<void>('/v1/customer/logout', undefined, {
      authContext: 'customer',
      disableRefresh: true,
    });
  },
};
