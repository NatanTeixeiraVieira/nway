import { PaginationParams } from '@/types/pagination';

export const PaymentMethodsQueryKeys = {
  findPaymentMethods: (params?: PaginationParams) => [
    'payment-methods',
    JSON.stringify(params),
  ],
  findPaymentMethodsDefault: () => ['payment-methods-default'],
} as const;
