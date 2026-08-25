import { Pagination } from '@/types/pagination';

export type FindRole = {
  id: string;
  name: string;
  description: string;
  collaboratorsCount: number;
  functionalities: {
    id: string;
    name: string;
  }[];
};

export type FindRolesPaginated = Pagination<FindRole>;

export type CreateRoleRequest = {
  name: string;
  description?: string;
  functionalities: string[];
};

export type CreateRolesResponse = {
  id: string;
};

export type UpdateRoleRequest = {
  id: string;
  name: string;
  description?: string;
  functionalities: string[];
};
