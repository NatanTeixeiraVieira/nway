import { Pagination } from '@/types/pagination';

export type Status = {
  id: string;
  name: string;
  description: string;
  color: string;
  allowCancellation: boolean;
  isSystem: boolean;
};

export type FindStatusesPaginated = Pagination<Status>;

export type CreateStatusRequest = {
  name: string;
  description: string;
  color: string;
  allowCancellation: boolean;
};

export type CreateStatusResponse = {
  id: string;
};

export type UpdateStatusRequest = {
  id: string;
  name: string;
  description: string;
  color: string;
  allowCancellation: boolean;
};
