import { FindCustomerOrdersParams } from '../_types/customer-order';

export const SettingsQueryKeys = {
  customerProfile: ['customerProfile'],
  customerAddresses: ['customerAddresses'],
  customerOrders: (params: FindCustomerOrdersParams) => [
    'customerOrders',
    JSON.stringify(params),
  ],
} as const;
