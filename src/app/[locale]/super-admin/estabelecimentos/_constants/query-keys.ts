import { PaginationParams } from '@/types/pagination';

export const establishmentsQueryKeys = {
  findAllPaginated: (params: PaginationParams & { search?: string }) => [
    'super-admin-establishments',
    JSON.stringify(params),
  ],
  findDetail: (id: string) => ['super-admin-establishment-detail', id],
} as const;
