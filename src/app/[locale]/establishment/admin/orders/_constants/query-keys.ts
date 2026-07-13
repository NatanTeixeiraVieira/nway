import { PaginationParams } from '@/types/pagination';

export const OrderStatusesQueryKeys = {
  findOrderStatuses: (params?: PaginationParams) => [
    'order-statuses',
    JSON.stringify(params),
  ],
} as const;
