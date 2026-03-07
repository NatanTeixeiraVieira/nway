export interface Product {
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
}

export interface FindProductsPaginated {
  items: Product[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export interface CreateProductRequest {
  name: string;
  description: string;
  price: number;
  active: boolean;
  categories: string[];
  images: string[];
  promotion?: {
    active: boolean;
    type: 'percentage' | 'value';
    discount: number;
    showOldPrice: boolean;
    startDate?: Date;
    endDate?: Date;
  };
}

export interface UpdateProductRequest extends Partial<CreateProductRequest> {
  id: string;
}

export interface UpdateProductOrderRequest {
  id: string;
  order: number;
}
