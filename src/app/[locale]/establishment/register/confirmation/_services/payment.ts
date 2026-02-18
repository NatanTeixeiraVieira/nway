import { AppError } from '@/errors/app-error';
import { api, FetcherResponse } from '@/services/api';
import { getStepsData } from '../../_actions/steps-action';
import { InitEstablishmentCheckoutResponse } from '../_types/payment';

export const paymentService = {
  initCheckout: async (): Promise<
    FetcherResponse<InitEstablishmentCheckoutResponse>
  > => {
    const stepsData = await getStepsData();

    if (!stepsData?.confirmation?.establishmentId) {
      throw new AppError(500, 'NotFoundError', '');
    }

    const response = await api.post<InitEstablishmentCheckoutResponse>(
      '/v1/billing/init-establishment-checkout',
      {
        establishmentId: stepsData.confirmation.establishmentId,
      },
    );

    return response;
  },
};
