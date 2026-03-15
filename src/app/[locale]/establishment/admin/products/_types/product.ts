type PromotionType = 'percent' | 'value';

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

export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  images: string[];
  active: boolean;
  categories: string[];
  order: number;
  promotion?: {
    active: boolean;
    type: 'percentage' | 'value';
    discount: number;
    promotionalPrice?: number;
    showOldPrice: boolean;
    startDate?: Date;
    endDate?: Date;
  };
  createdAt: Date;
};
