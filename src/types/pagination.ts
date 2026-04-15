export type FindAll<T> = {
  items: T[];
  meta: {
    totalItems: number;
  };
};

export type Pagination<T> = {
  items: T[];
  meta: {
    itemCount: number;
    totalItems: number;
    itemsPerPage: number;
    totalPages: number;
    currentPage: number;
  };
};

export type PaginationParams = {
  page: number;
  limit: number;
  orderBy?: string;
  orderDirection?: 'ASC ' | 'DESC';
};
