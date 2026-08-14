export type ReviewSortBy = 'rating_desc' | 'rating_asc' | 'recent' | 'oldest';

export type ProductReviewListItem = {
  id: string;
  customerName: string;
  rating: number;
  createdAt: string;
};

export type MyReviewStatus = {
  review: { id: string; rating: number } | null;
  eligible: boolean;
};

export type FindProductReviewsParams = {
  page: number;
  limit: number;
  sortBy: ReviewSortBy;
};

export type ProductReviewMutationResult = {
  id: string;
  rating: number;
};
