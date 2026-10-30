import { api, FetcherResponse } from '@/services/api';
import {
  ConfigurePersonalizationRequest,
  FindAllFonts,
  FindPersonalizationSettingsResponse,
} from '../_types/personalization';

type FindAllFontsOptions = {
  Cookie: string;
};

export const personalizationService = {
  async findAllFonts(
    options?: FindAllFontsOptions,
  ): Promise<FetcherResponse<FindAllFonts>> {
    const response = await api.get<FindAllFonts>(`/v1/establishment/fonts`, {
      credentials: 'include',
      headers: options
        ? {
            Cookie: options?.Cookie,
          }
        : undefined,
    });

    return response;
  },

  async configurePersonalization(
    { dto, faviconImage, logoImage }: ConfigurePersonalizationRequest,
    headers?: Record<string, string>,
  ): Promise<void> {
    const formData = new FormData();
    formData.append('dto', JSON.stringify(dto));

    if (logoImage) {
      formData.append('logoImage', logoImage);
    }

    if (faviconImage) {
      formData.append('faviconImage', faviconImage);
    }

    await api.put<void>(
      `/v1/establishment/configure-personalization`,
      formData,
      { headers },
    );
  },

  async findPersonalizationSettings(): Promise<
    FetcherResponse<FindPersonalizationSettingsResponse>
  > {
    const response = await api.get<FindPersonalizationSettingsResponse>(
      `/v1/establishment/personalization-settings`,
    );

    return response;
  },
};
