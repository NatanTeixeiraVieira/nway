import { FetcherResponse, api } from '@/services/api';
import { FindAllFunctionalities } from '../_types/functionalities';

export const functionalitiesService = {
  async findAll(): Promise<FetcherResponse<FindAllFunctionalities>> {
    const response = await api.get<FindAllFunctionalities>('/v1/functionality');

    return response;
  },
};
