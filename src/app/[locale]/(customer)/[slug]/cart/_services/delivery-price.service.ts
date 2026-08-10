import { api, FetcherResponse } from '@/services/api';
import { CartDeliveryQuote } from '../_types/delivery-price';

export const cartDeliveryPriceService = {
  getQuote: async (): Promise<FetcherResponse<CartDeliveryQuote>> => {
    return api.get<CartDeliveryQuote>('/v1/customer/cart/delivery-price', {
      authContext: 'customer',
    });
  },
};
