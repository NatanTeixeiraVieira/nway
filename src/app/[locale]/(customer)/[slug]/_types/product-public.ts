export type ProductPublicItem = {
  id: string;
  name: string;
  description: string | null;
  price: number;
  finalPrice: number;
  discountPercent: number | null;
  showOriginalPrice: boolean;
  mainImageUrl: string | null;
  canBeReviewed: boolean;
  averageRating: number | null;
  reviewCount: number;
  categories: { id: string; name: string }[];
  isFavorited: boolean;
};

export type SearchProductsParams = {
  page: number;
  limit: number;
  search?: string;
  categoryId?: string;
  minPrice?: number;
  maxPrice?: number;
  sortBy?: 'price_asc' | 'price_desc';
};

export type PriceRange = {
  min: number;
  max: number;
} | null;
