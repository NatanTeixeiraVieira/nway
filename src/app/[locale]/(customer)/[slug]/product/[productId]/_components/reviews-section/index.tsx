'use client';

import { Translator } from '@/types/validations';
import MyReviewCard from './my-review-card';
import ReviewForm from './review-form';
import ReviewList from './review-list';
import ReviewSortSelect from './review-sort-select';
import { useReviewsSection } from './reviews-section';

type Props = {
  t: Translator;
  productId: string;
  canBeReviewed: boolean;
  isAuthenticated: boolean;
};

export default function ReviewsSection({
  t,
  productId,
  canBeReviewed,
  isAuthenticated,
}: Props) {
  const {
    myStatus,
    list,
    isListLoading,
    currentPage,
    setCurrentPage,
    sortBy,
    handleSortChange,
    editing,
    setEditing,
    createMutation,
    updateMutation,
    deleteMutation,
  } = useReviewsSection({ productId, isAuthenticated, canBeReviewed });

  if (!canBeReviewed) return null;

  const myReview = myStatus?.review ?? null;

  return (
    <div className="mx-auto max-w-7xl space-y-4 p-6">
      <h2 className="text-2xl font-bold">
        {t('productDetail.reviews.title')}
      </h2>

      {isAuthenticated && myReview && !editing && (
        <MyReviewCard
          t={t}
          rating={myReview.rating}
          isDeleting={deleteMutation.isPending}
          onEdit={() => setEditing(true)}
          onRemove={() => deleteMutation.mutate(myReview.id)}
        />
      )}

      {isAuthenticated && myReview && editing && (
        <ReviewForm
          t={t}
          initialRating={myReview.rating}
          isSubmitting={updateMutation.isPending}
          onSubmit={(rating) =>
            updateMutation.mutate({ id: myReview.id, rating })
          }
          onCancel={() => setEditing(false)}
        />
      )}

      {isAuthenticated && !myReview && myStatus?.eligible && (
        <ReviewForm
          t={t}
          isSubmitting={createMutation.isPending}
          onSubmit={(rating) => createMutation.mutate(rating)}
        />
      )}

      <div className="flex items-center justify-between">
        <h3 className="font-semibold">
          {t('productDetail.reviews.listTitle')}
        </h3>
        <ReviewSortSelect t={t} value={sortBy} onChange={handleSortChange} />
      </div>

      <ReviewList
        t={t}
        items={list?.items ?? []}
        meta={list?.meta}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        isLoading={isListLoading}
      />
    </div>
  );
}
