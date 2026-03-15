import { Pagination } from '@/types/pagination';

export type PromotionType = 'percent' | 'value';

type CreateProductRequestDto = {
  name: string;
  price: number;
  description: string | null;
  active: boolean;
  canBeReviewed: boolean;
  categories: string[];
  promotion: {
    type: PromotionType;
    value: number;
    showOriginal: boolean;
    startAt: Date;
    endAt: Date;
    active: boolean;
  } | null;
};

export type CreateProductRequest = {
  dto: CreateProductRequestDto;
  images: File[];
};

export type CreateProductResponse = {
  id: string;
};

type UpdateProductRequestDto = {
  name: string;
  price: number;
  description: string | null;
  active: boolean;
  canBeReviewed: boolean;
  categories: string[];
  promotion: {
    type: PromotionType;
    value: number;
    showOriginal: boolean;
    startAt: Date;
    endAt: Date;
    active: boolean;
  } | null;
};

export type UpdateProductRequest = {
  id: string;
  dto: UpdateProductRequestDto;
  images: File[];
};

export type Promotion = {
  type: PromotionType;
  value: number;
  showOriginal: boolean;
  active: boolean;
};

export type FindProductsPaginated = Pagination<{
  id: string;
  name: string;
  description: string;
  price: number;
  imagesQuantity: number;
  promotion: Promotion | null;
  mainImageUrl: string;
  active: boolean;
  categories: {
    id: 'bf64f4bd-9854-4fe4-9dbb-919b07e1806b';
    name: 'teste';
  }[];
}>;
