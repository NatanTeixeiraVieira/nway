'use client';

import { useErrorHandling } from '@/hooks/use-error-handling';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { ProductReviewQueryKeys } from '../../../../_constants/query-keys';
import { productReviewService } from '../../_services/product-review.service';
import { ReviewSortBy } from '../../_types/product-review';

const ITEMS_PER_PAGE = 5;

type Props = {
  productId: string;
  isAuthenticated: boolean;
  canBeReviewed: boolean;
};

export const useReviewsSection = ({
  productId,
  isAuthenticated,
  canBeReviewed,
}: Props) => {
  const queryClient = useQueryClient();
  const [currentPage, setCurrentPage] = useState(1);
  const [sortBy, setSortBy] = useState<ReviewSortBy>('recent');
  const [editing, setEditing] = useState(false);

  const handleSortChange = (value: ReviewSortBy) => {
    setSortBy(value);
    setCurrentPage(1);
  };

  const { data: myStatus, error: myStatusError } = useQuery({
    queryKey: ProductReviewQueryKeys.myStatus(productId),
    queryFn: async () => (await productReviewService.myStatus(productId)).data,
    enabled: isAuthenticated && canBeReviewed,
  });

  useErrorHandling({ error: myStatusError });

  const {
    data: list,
    isLoading: isListLoading,
    error: listError,
  } = useQuery({
    queryKey: ProductReviewQueryKeys.list(productId, {
      page: currentPage,
      limit: ITEMS_PER_PAGE,
      sortBy,
    }),
    queryFn: async () =>
      (
        await productReviewService.list(productId, {
          page: currentPage,
          limit: ITEMS_PER_PAGE,
          sortBy,
        })
      ).data,
    enabled: canBeReviewed,
  });

  useErrorHandling({ error: listError });

  const invalidateAll = () => {
    queryClient.invalidateQueries({
      predicate: (query) =>
        query.queryKey[0] === 'product-review-list' ||
        query.queryKey[0] === 'product-review-me',
    });
    queryClient.invalidateQueries({
      predicate: (query) => query.queryKey[0] === 'product-detail',
    });
  };

  const createMutation = useMutation({
    mutationFn: (rating: number) =>
      productReviewService.create(productId, rating),
    onSuccess: () => {
      setEditing(false);
      invalidateAll();
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, rating }: { id: string; rating: number }) =>
      productReviewService.update(id, rating),
    onSuccess: () => {
      setEditing(false);
      invalidateAll();
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => productReviewService.remove(id),
    onSuccess: invalidateAll,
  });

  useErrorHandling({ error: createMutation.error });
  useErrorHandling({ error: updateMutation.error });
  useErrorHandling({ error: deleteMutation.error });

  return {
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
  };
};
