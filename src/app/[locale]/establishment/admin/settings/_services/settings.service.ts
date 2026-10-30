import { FetcherResponse, api } from '@/services/api';
import {
  EstablishmentSettings,
  UpdateSettingsRequest,
} from '../_types/settings';

export const settingsService = {
  findAllEstablishmentSettings: async (): Promise<
    FetcherResponse<EstablishmentSettings>
  > => {
    const response = await api.get<EstablishmentSettings>(
      `/v1/establishment/settings`,
    );

    return response;
  },

  update: async (
    data: UpdateSettingsRequest,
    headers?: Record<string, string>,
  ): Promise<FetcherResponse<void>> => {
    const response = await api.put<void>(
      `/v1/establishment/update-settings`,
      data,
      { headers },
    );

    return response;
  },

  deactivateAccount: async (): Promise<FetcherResponse<void>> => {
    const response = await api.put<void>(`/v1/establishment/deactivate`);

    return response;
  },
};
