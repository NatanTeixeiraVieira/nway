'use client';

import { useDebouncedValue } from '@/hooks/use-debounced-value';
import { useErrorHandling } from '@/hooks/use-error-handling';
import { useGetTranslations } from '@/i18n/get-translations';
import { useQuery } from '@tanstack/react-query';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useMemo, useRef, useState } from 'react';
import { ProductPublicQueryKeys } from '../../_constants/query-keys';
import { TranslationCustomerStorefrontConstants } from '../../_constants/translation';
import { useAddToCart } from '../../_hooks/use-add-to-cart';
import { useToggleFavorite } from '../../_hooks/use-toggle-favorite';
import { categoryPublicService } from '../../_services/category-public.service';
import { establishmentPublicService } from '../../_services/establishment-public.service';
import { productPublicService } from '../../_services/product-public.service';
import { ProductPublicItem, SearchProductsParams } from '../../_types/product-public';

const ITEMS_PER_PAGE = 12;
export const ALL_OPTION_VALUE = 'all';

type Props = {
  slug: string;
  isAuthenticated: boolean;
};

export const useCatalog = ({ slug, isAuthenticated }: Props) => {
  const t = useGetTranslations(TranslationCustomerStorefrontConstants.path);
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const search = searchParams.get('search') ?? '';
  const categoryId = searchParams.get('categoryId') ?? '';
  const sortBy = (searchParams.get('sortBy') ?? '') as
    | 'price_asc'
    | 'price_desc'
    | '';
  const page = Number(searchParams.get('page') ?? '1') || 1;
  const urlMinPrice = searchParams.get('minPrice');
  const urlMaxPrice = searchParams.get('maxPrice');

  const updateParams = (updates: Record<string, string | null>) => {
    const params = new URLSearchParams(searchParams.toString());
    Object.entries(updates).forEach(([key, value]) => {
      if (value) params.set(key, value);
      else params.delete(key);
    });
    const query = params.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, {
      scroll: false,
    });
  };

  const { data: establishmentId } = useQuery({
    queryKey: ProductPublicQueryKeys.establishmentId(slug),
    queryFn: async () => {
      const { data } = await establishmentPublicService.findBySlug(slug);
      return data.id;
    },
  });

  const { data: categoriesData } = useQuery({
    queryKey: ProductPublicQueryKeys.categories(establishmentId ?? ''),
    queryFn: async () => {
      const { data } = await categoryPublicService.findByEstablishmentId(
        establishmentId!,
      );
      return data;
    },
    enabled: !!establishmentId,
  });

  const { data: priceRange } = useQuery({
    queryKey: ProductPublicQueryKeys.priceRange(establishmentId ?? ''),
    queryFn: async () => {
      const { data } = await productPublicService.priceRange(
        establishmentId!,
      );
      return data;
    },
    enabled: !!establishmentId,
  });

  const [priceDraft, setPriceDraft] = useState<[number, number] | null>(null);
  const debouncedPriceDraft = useDebouncedValue(priceDraft, 400);
  const isFirstPriceRender = useRef(true);

  useEffect(() => {
    if (!priceRange || priceDraft) return;

    setPriceDraft([
      urlMinPrice ? Number(urlMinPrice) : priceRange.min,
      urlMaxPrice ? Number(urlMaxPrice) : priceRange.max,
    ]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [priceRange]);

  useEffect(() => {
    if (isFirstPriceRender.current) {
      isFirstPriceRender.current = false;
      return;
    }
    if (!debouncedPriceDraft || !priceRange) return;

    const [min, max] = debouncedPriceDraft;

    updateParams({
      minPrice: min > priceRange.min ? String(min) : null,
      maxPrice: max < priceRange.max ? String(max) : null,
      page: null,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedPriceDraft]);

  const handleCategoryChange = (value: string) => {
    updateParams({
      categoryId: value === ALL_OPTION_VALUE ? null : value,
      page: null,
    });
  };

  const handleSortChange = (value: string) => {
    updateParams({ sortBy: value || null, page: null });
  };

  const handlePageChange = (nextPage: number) => {
    updateParams({ page: nextPage > 1 ? String(nextPage) : null });
  };

  const searchQueryParams = useMemo<SearchProductsParams>(
    () => ({
      page,
      limit: ITEMS_PER_PAGE,
      search: search || undefined,
      categoryId: categoryId || undefined,
      minPrice: urlMinPrice ? Number(urlMinPrice) : undefined,
      maxPrice: urlMaxPrice ? Number(urlMaxPrice) : undefined,
      sortBy: sortBy || undefined,
    }),
    [page, search, categoryId, urlMinPrice, urlMaxPrice, sortBy],
  );

  const {
    data: productsData,
    isLoading,
    error,
  } = useQuery({
    queryKey: ProductPublicQueryKeys.search(
      establishmentId ?? '',
      searchQueryParams,
    ),
    queryFn: async () => {
      const { data } = await productPublicService.search(
        establishmentId!,
        searchQueryParams,
      );
      return data;
    },
    enabled: !!establishmentId,
  });

  useErrorHandling({ error });

  const {
    handleAddToCart,
    conflictProduct,
    setConflictProduct,
    handleConfirmReplace,
  } = useAddToCart(isAuthenticated);

  const { toggleFavorite } = useToggleFavorite(isAuthenticated, [
    ProductPublicQueryKeys.search(establishmentId ?? '', searchQueryParams),
  ]);

  const handleToggleFavorite = (product: ProductPublicItem) => {
    toggleFavorite(product.id);
  };

  return {
    t,
    categoryId,
    sortBy,
    categories: categoriesData?.items ?? [],
    priceRange,
    priceDraft,
    setPriceDraft,
    products: productsData?.items ?? [],
    meta: productsData?.meta,
    isLoading,
    handleCategoryChange,
    handleSortChange,
    handlePageChange,
    handleAddToCart,
    conflictProduct,
    setConflictProduct,
    handleConfirmReplace,
    handleToggleFavorite,
  };
};
