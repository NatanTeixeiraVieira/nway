'use client';

import { customerRedirectWhenNotAuthenticated } from '@/constants/redirects';
import { AppError } from '@/errors/app-error';
import { useErrorHandling } from '@/hooks/use-error-handling';
import { useGetTranslations } from '@/i18n/get-translations';
import { buildLoginRedirectPath } from '@/utils/auth-redirect';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { usePathname, useRouter } from 'next/navigation';
import { useState } from 'react';
import { toast } from 'sonner';
import { CartQueryKeys } from '../_constants/query-keys';
import { TranslationCustomerStorefrontConstants } from '../_constants/translation';
import { cartService } from '../_services/cart.service';
import { ProductPublicItem } from '../_types/product-public';

export const useAddToCart = (isAuthenticated: boolean) => {
  const t = useGetTranslations(TranslationCustomerStorefrontConstants.path);
  const queryClient = useQueryClient();
  const router = useRouter();
  const pathname = usePathname();

  const [conflictProduct, setConflictProduct] =
    useState<ProductPublicItem | null>(null);
  const [conflictQuantity, setConflictQuantity] = useState(1);

  const { mutate, error, isPending } = useMutation({
    mutationFn: (vars: {
      productId: string;
      quantity: number;
      replace?: boolean;
    }) =>
      cartService.addItem({
        productId: vars.productId,
        quantity: vars.quantity,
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

  const handleAddToCart = (product: ProductPublicItem, quantity = 1) => {
    if (!isAuthenticated) {
      router.push(
        buildLoginRedirectPath(customerRedirectWhenNotAuthenticated, pathname),
      );
      return;
    }

    mutate(
      { productId: product.id, quantity },
      {
        onError: (mutationError) => {
          if (
            mutationError instanceof AppError &&
            mutationError.statusCode === 409
          ) {
            setConflictProduct(product);
            setConflictQuantity(quantity);
          }
        },
      },
    );
  };

  const handleConfirmReplace = () => {
    if (!conflictProduct) return;
    mutate({
      productId: conflictProduct.id,
      quantity: conflictQuantity,
      replace: true,
    });
  };

  return {
    handleAddToCart,
    conflictProduct,
    setConflictProduct,
    handleConfirmReplace,
    isPending,
  };
};
