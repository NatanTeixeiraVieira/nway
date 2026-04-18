import { PaginationParams } from '@/types/pagination';

export const usersQueryKeys = {
  findAllRolesPaginated: (pagination: PaginationParams) => [
    'roles',
    JSON.stringify(pagination),
  ],
  findAllUsersPaginated: (pagination: PaginationParams) => [
    'users',
    JSON.stringify(pagination),
  ],
  findAllFunctionalities: () => ['functionalities'],
} as const;
