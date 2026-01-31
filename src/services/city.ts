import { FindAllCitiesByStateId } from '@/types/city';
import { api, FetcherResponse } from './api';

export const cityService = {
  findCityByState: async (
    stateId: string,
  ): Promise<FetcherResponse<FindAllCitiesByStateId>> => {
    const res = await api.get<FindAllCitiesByStateId>(
      `/v1/reference/cities/state/${stateId}`,
    );
    return res;
  },
};
