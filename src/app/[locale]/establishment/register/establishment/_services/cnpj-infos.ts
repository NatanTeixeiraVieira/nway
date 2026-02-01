import { api, FetcherResponse } from '@/services/api';
import { FindCnpjInfosResponse } from '../_types/cnpj-infos';

export const cnpjInfosService = {
  findCnpjInfos: async (
    cnpj: string,
  ): Promise<FetcherResponse<FindCnpjInfosResponse>> => {
    const response = await api.get<FindCnpjInfosResponse>(
      `/v1/reference/cnpj/${cnpj}`,
    );
    return response;
  },
};
