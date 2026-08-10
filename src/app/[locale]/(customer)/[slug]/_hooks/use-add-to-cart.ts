'use client';

import { AppError } from '@/errors/app-error';
import { useErrorHandling } from '@/hooks/use-error-handling';
import { useGetTranslations } from '@/i18n/get-translations';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { toast } from 'sonner';
import { CartQueryKeys } from '../_constants/query-keys';
import { TranslationCustomerStorefrontConstants } from '../_constants/translation';
import { cartService } from '../_services/cart.service';
import { ProductPublicItem } from '../_types/product-public';

export const useAddToCart = () => {
  const t = useGetTranslations(TranslationCustomerStorefrontConstants.path);
  const queryClient = useQueryClient();

  const [conflictProduct, setConflictProduct] =
    useState<ProductPublicItem | null>(null);

  const { mutate, error, isPending } = useMutation({
    mutationFn: (vars: { productId: string; replace?: boolean }) =>
      cartService.addItem({
        productId: vars.productId,
        quantity: 1,
        replace: vars.replace,
      }),
    onSuccess: (_data, vars) => {
      queryClient.invalidateQueries({ queryKey: CartQueryKeys.cart });
      toast.success(
        vars.replace ? t('catalog.cartReplaced') : t('catalog.addedToCart'),
      );
      setConflictProduct(null);
    },
  });

  const isConflict = error instanceof AppError && error.statusCode === 409;
  useErrorHandling({ error: isConflict ? null : error });

  const handleAddToCart = (product: ProductPublicItem) => {
    mutate(
      { productId: product.id },
      {
        onError: (mutationError) => {
          if (
            mutationError instanceof AppError &&
            mutationError.statusCode === 409
          ) {
            setConflictProduct(product);
          }
        },
      },
    );
  };

  const handleConfirmReplace = () => {
    if (!conflictProduct) return;
    mutate({ productId: conflictProduct.id, replace: true });
  };

  return {
    handleAddToCart,
    conflictProduct,
    setConflictProduct,
    handleConfirmReplace,
    isPending,
  };
};
