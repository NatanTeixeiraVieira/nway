import { PaginationParams } from '@/types/pagination';

export const usersQueryKeys = {
  findAllRolesPaginated: (pagination: PaginationParams) => [
    'roles',
    JSON.stringify(pagination),
  ],
  findAllFunctionalities: () => ['functionalities'],
} as const;
