import { api, FetcherResponse } from '@/services/api';
import { CartDeliveryQuote } from '../_types/delivery-price';

export const cartDeliveryPriceService = {
  getQuote: async (
    postalCode?: string,
  ): Promise<FetcherResponse<CartDeliveryQuote>> => {
    const query = postalCode ? `?postalCode=${postalCode}` : '';

    return api.get<CartDeliveryQuote>(
      `/v1/customer/cart/delivery-price${query}`,
      { authContext: 'customer' },
    );
  },
};
