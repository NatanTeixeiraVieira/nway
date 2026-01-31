import { FindAllStatesReponse } from '@/types/states';
import { api, FetcherResponse } from './api';

export const statesService = {
  findAllStates: async (): Promise<FetcherResponse<FindAllStatesReponse>> => {
    const res = await api.get<FindAllStatesReponse>('/v1/reference/states', {
      cache: 'force-cache',
    });
    return res;
  },
};
