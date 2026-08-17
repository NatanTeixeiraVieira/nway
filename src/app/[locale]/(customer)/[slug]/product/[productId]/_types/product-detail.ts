import { ProductPublicItem } from '../../../_types/product-public';

export type ProductDetailImage = {
  id: string;
  imageUrl: string;
  position: number;
};

export type ProductDetail = {
  id: string;
  name: string;
  description: string | null;
  price: number;
  finalPrice: number;
  discountPercent: number | null;
  showOriginalPrice: boolean;
  images: ProductDetailImage[];
  categories: { id: string; name: string }[];
  relatedProducts: ProductPublicItem[];
  canBeReviewed: boolean;
  averageRating: number | null;
  reviewCount: number;
  isFavorited: boolean;
};
