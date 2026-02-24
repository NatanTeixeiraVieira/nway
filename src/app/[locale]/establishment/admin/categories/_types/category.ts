import { Pagination } from '@/types/pagination';

export type Category = {
  id: string;
  name: string;
  position: number;
};

export type FindCategoriesPaginated = Pagination<Category>;

export type CreateCategoryRequest = {
  name: string;
};

export type UpdateCategoryRequest = {
  id: string;
  name: string;
};

export type UpdateCategoryOrderRequest = {
  categories: Array<{
    id: string;
    position: number;
  }>;
};
