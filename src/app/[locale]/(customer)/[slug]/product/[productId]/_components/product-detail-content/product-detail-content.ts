'use client';

import { AppError } from '@/errors/app-error';
import { useErrorHandling } from '@/hooks/use-error-handling';
import { useGetTranslations } from '@/i18n/get-translations';
import { useQuery } from '@tanstack/react-query';
import { notFound, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { ProductPublicQueryKeys } from '../../../../_constants/query-keys';
import { TranslationCustomerStorefrontConstants } from '../../../../_constants/translation';
import { useAddToCart } from '../../../../_hooks/use-add-to-cart';
import { useToggleFavorite } from '../../../../_hooks/use-toggle-favorite';
import { establishmentPublicService } from '../../../../_services/establishment-public.service';
import { productPublicService } from '../../../../_services/product-public.service';
import { ProductPublicItem } from '../../../../_types/product-public';

type Props = {
  slug: string;
  productId: string;
  isAuthenticated: boolean;
};

export const useProductDetail = ({ slug, productId, isAuthenticated }: Props) => {
  const t = useGetTranslations(TranslationCustomerStorefrontConstants.path);
  const router = useRouter();

  const { data: establishmentId } = useQuery({
    queryKey: ProductPublicQueryKeys.establishmentId(slug),
    queryFn: async () => {
      const { data } = await establishmentPublicService.findBySlug(slug);
      return data.id;
    },
  });

  const {
    data: product,
    isLoading,
    error,
  } = useQuery({
    queryKey: ProductPublicQueryKeys.detail(establishmentId ?? '', productId),
    queryFn: async () => {
      const { data } = await productPublicService.findById(
        establishmentId!,
        productId,
      );
      return data;
    },
    enabled: !!establishmentId,
    retry: (failureCount, queryError) =>
      !(queryError instanceof AppError && queryError.statusCode === 404) &&
      failureCount < 3,
  });

  useEffect(() => {
    if (error instanceof AppError && error.statusCode === 404) {
      notFound();
    }
  }, [error]);

  useErrorHandling({
    error: error instanceof AppError && error.statusCode === 404 ? null : error,
  });

  const [quantity, setQuantity] = useState(1);

  const {
    handleAddToCart,
    conflictProduct,
    setConflictProduct,
    handleConfirmReplace,
  } = useAddToCart(isAuthenticated);

  const handleRelatedProductClick = (relatedProductId: string) => {
    router.push(`/${slug}/product/${relatedProductId}`);
  };

  const { toggleFavorite } = useToggleFavorite(isAuthenticated, [
    ProductPublicQueryKeys.detail(establishmentId ?? '', productId),
  ]);

  const handleToggleFavorite = (toggledProduct: ProductPublicItem) => {
    toggleFavorite(toggledProduct.id);
  };

  return {
    t,
    product,
    isLoading,
    quantity,
    setQuantity,
    handleAddToCart,
    conflictProduct,
    setConflictProduct,
    handleConfirmReplace,
    handleRelatedProductClick,
    handleToggleFavorite,
  };
};
