import { SearchProductsParams } from '../_types/product-public';
import { FindProductReviewsParams } from '../product/[productId]/_types/product-review';

export const ProductPublicQueryKeys = {
  search: (establishmentId: string, params: SearchProductsParams) =>
    ['product-search', establishmentId, params] as const,
  priceRange: (establishmentId: string) =>
    ['product-price-range', establishmentId] as const,
  categories: (establishmentId: string) =>
    ['product-categories', establishmentId] as const,
  establishmentId: (slug: string) =>
    ['catalog-establishment-id', slug] as const,
  detail: (establishmentId: string, productId: string) =>
    ['product-detail', establishmentId, productId] as const,
};

export const CartQueryKeys = {
  cart: ['customer-cart'] as const,
};

export const FavoriteQueryKeys = {
  count: ['customer-favorites-count'] as const,
  listPrefix: ['customer-favorites-list'] as const,
  list: (params: { page: number; limit: number }) =>
    [...FavoriteQueryKeys.listPrefix, params] as const,
};

export const ProductReviewQueryKeys = {
  list: (productId: string, params: FindProductReviewsParams) =>
    ['product-review-list', productId, params] as const,
  myStatus: (productId: string) =>
    ['product-review-me', productId] as const,
};
