import { api, FetcherResponse } from '@/services/api';
import {
  ConfigurePersonalizationRequest,
  FindAllFonts,
} from '../_types/personalization';

export const personalizationService = {
  async findAllFonts(): Promise<FetcherResponse<FindAllFonts>> {
    const response = await api.get<FindAllFonts>(`/v1/establishment/fonts`);

    return response;
  },

  async configurePersonalization({
    dto,
    faviconImage,
    logoImage,
  }: ConfigurePersonalizationRequest): Promise<void> {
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
    );
  },
};
