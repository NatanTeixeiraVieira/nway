import { FindAll, Pagination } from '@/types/pagination';
import { FindProductsPaginated } from '../../products/_types/product';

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

export type ProductItem = FindProductsPaginated['items'][number];

export type FindAllCategoryProducts = FindAll<CategoryProducts>;

export type CategoryProducts = ProductItem & { position: number };
