export type ToggleFavoriteResponse = {
  isFavorited: boolean;
};

export type FavoriteProductItem = {
  id: string;
  name: string;
  description: string | null;
  price: number;
  finalPrice: number;
  discountPercent: number | null;
  mainImageUrl: string | null;
  canBeReviewed: boolean;
  averageRating: number | null;
  reviewCount: number;
  categories: { id: string; name: string }[];
  establishmentSlug: string;
};

export type FindFavoritesParams = {
  page: number;
  limit: number;
};
