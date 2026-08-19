import { api, FetcherResponse } from '@/services/api';

export const establishmentLogoutService = {
  logout: async (): Promise<FetcherResponse<void>> => {
    return await api.post<void>('/v1/collaborator/logout', undefined, {
      authContext: 'establishment',
      disableRefresh: true,
    });
  },
};
