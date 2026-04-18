import { Pagination } from '@/types/pagination';

export type FindUser = {
  id: string;
  name: string;
  email: string;
  role: {
    id: string;
    name: string;
  };
  active: boolean;
};

export type FindUsersPaginated = Pagination<FindUser>;

export type CreateUserRequest = {
  name: string;
  email: string;
  password: string;
  active: boolean;
  roleId: string;
};

export type CreateUsersResponse = {
  id: string;
};

export type UpdateUserRequest = {
  id: string;
  name: string;
  email: string;
  password?: string;
  active: boolean;
  roleId: string;
};
