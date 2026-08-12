import { PaginationParams } from '@/types/pagination';
import { FindOrdersParams } from '../_types/order';

export const OrderStatusesQueryKeys = {
  findOrderStatuses: (params?: PaginationParams) => [
    'order-statuses',
    JSON.stringify(params),
  ],
} as const;

export const OrdersQueryKeys = {
  findOrders: (params: FindOrdersParams) => [
    'orders',
    JSON.stringify(params),
  ],
  findOrderById: (id: string | null) => ['orders', id],
} as const;
