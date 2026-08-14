'use client';

import { FavoriteQueryKeys } from '@/app/[locale]/(customer)/[slug]/_constants/query-keys';
import { useAddToCart } from '@/app/[locale]/(customer)/[slug]/_hooks/use-add-to-cart';
import { favoriteService } from '@/app/[locale]/(customer)/[slug]/_services/favorite.service';
import { useErrorHandling } from '@/hooks/use-error-handling';
import { useGetTranslations } from '@/i18n/get-translations';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { TranslationCustomerFavoritesConstants } from '../../_constants/translation';

const ITEMS_PER_PAGE = 12;

export const useFavoritesContent = () => {
  const t = useGetTranslations(TranslationCustomerFavoritesConstants.path);
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const queryClient = useQueryClient();

  const page = Number(searchParams.get('page') ?? '1') || 1;
  const params = { page, limit: ITEMS_PER_PAGE };

  const {
    data: favorites,
    isLoading,
    error,
  } = useQuery({
    queryKey: FavoriteQueryKeys.list(params),
    queryFn: async () => (await favoriteService.findAll(params)).data,
  });
  useErrorHandling({ error });

  const { mutate: mutateRemove, error: removeError } = useMutation({
    mutationFn: (productId: string) => favoriteService.toggle(productId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: FavoriteQueryKeys.list(params) });
      queryClient.invalidateQueries({ queryKey: FavoriteQueryKeys.count });
    },
  });
  useErrorHandling({ error: removeError });

  const handlePageChange = (nextPage: number) => {
    const nextParams = new URLSearchParams(searchParams.toString());
    if (nextPage > 1) nextParams.set('page', String(nextPage));
    else nextParams.delete('page');
    const query = nextParams.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, {
      scroll: false,
    });
  };

  const handleRemove = (productId: string) => {
    mutateRemove(productId);
  };

  const handleProductClick = (establishmentSlug: string, productId: string) => {
    router.push(`/${establishmentSlug}/product/${productId}`);
  };

  const {
    handleAddToCart,
    conflictProduct,
    setConflictProduct,
    handleConfirmReplace,
  } = useAddToCart();

  return {
    t,
    items: favorites?.items ?? [],
    meta: favorites?.meta,
    isLoading,
    handlePageChange,
    handleRemove,
    handleProductClick,
    handleAddToCart,
    conflictProduct,
    setConflictProduct,
    handleConfirmReplace,
  };
};
