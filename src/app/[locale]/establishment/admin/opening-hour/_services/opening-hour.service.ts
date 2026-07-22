import { FetcherResponse, api } from '@/services/api';
import {
  CreateOpeningHourRequest,
  CreateOpeningHourResponse,
  FindAllOpeningHour,
  FindAllWeekdays,
  UpdateOpeningHourRequest,
} from '../_types/opening-hour';

export const openingHourService = {
  findAllPaginated: async (): Promise<FetcherResponse<FindAllOpeningHour>> => {
    const response = await api.get<FindAllOpeningHour>(
      '/v1/establishment/opening-hour',
    );

    return response;
  },

  findAllWeekdays: async (): Promise<FetcherResponse<FindAllWeekdays>> => {
    const response = await api.get<FindAllWeekdays>(
      '/v1/establishment/weekday',
    );

    return response;
  },

  create: async (
    data: CreateOpeningHourRequest,
  ): Promise<FetcherResponse<CreateOpeningHourResponse>> => {
    const response = await api.post<CreateOpeningHourResponse>(
      '/v1/establishment/opening-hour',
      data,
    );

    return response;
  },

  update: async ({
    openingHourId,
    ...data
  }: UpdateOpeningHourRequest): Promise<FetcherResponse<void>> => {
    const response = await api.put<void>(
      `/v1/establishment/opening-hour/${openingHourId}`,
      data,
    );

    return response;
  },

  delete: async (id: string): Promise<FetcherResponse<void>> => {
    const response = await api.delete<void>(
      `/v1/establishment/opening-hour/${id}`,
    );

    return response;
  },
};
