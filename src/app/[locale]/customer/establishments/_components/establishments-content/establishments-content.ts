'use client';

import { QueryKeys } from '@/constants/query-keys';
import { useDebouncedValue } from '@/hooks/use-debounced-value';
import { useErrorHandling } from '@/hooks/use-error-handling';
import { useGetTranslations } from '@/i18n/get-translations';
import { cityService } from '@/services/city';
import { FindAllStatesReponse } from '@/types/states';
import { useQuery } from '@tanstack/react-query';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useMemo, useRef, useState } from 'react';
import { EstablishmentSearchQueryKeys } from '../../_constants/query-keys';
import { TranslationCustomerEstablishmentsConstants } from '../../_constants/translation';
import { establishmentSearchService } from '../../_services/establishment-search.service';

const ITEMS_PER_PAGE = 12;
export const ALL_OPTION_VALUE = 'all';

type Props = {
  states: FindAllStatesReponse;
};

export const useEstablishments = ({ states }: Props) => {
  const t = useGetTranslations(TranslationCustomerEstablishmentsConstants.path);
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const stateId = searchParams.get('stateId') ?? '';
  const cityId = searchParams.get('cityId') ?? '';
  const page = Number(searchParams.get('page') ?? '1') || 1;

  const [searchInput, setSearchInput] = useState(
    () => searchParams.get('search') ?? '',
  );
  const debouncedSearch = useDebouncedValue(searchInput, 400);
  const isFirstRender = useRef(true);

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

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    updateParams({ search: debouncedSearch || null, page: null });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedSearch]);

  const handleStateChange = (value: string) => {
    updateParams({
      stateId: value === ALL_OPTION_VALUE ? null : value,
      cityId: null,
      page: null,
    });
  };

  const handleCityChange = (value: string) => {
    updateParams({
      cityId: value === ALL_OPTION_VALUE ? null : value,
      page: null,
    });
  };

  const handlePageChange = (nextPage: number) => {
    updateParams({ page: nextPage > 1 ? String(nextPage) : null });
  };

  const { data: citiesData } = useQuery({
    queryKey: QueryKeys.citiesByState(stateId),
    queryFn: () => cityService.findCityByState(stateId),
    enabled: !!stateId,
  });

  const searchQueryParams = useMemo(
    () => ({
      page,
      limit: ITEMS_PER_PAGE,
      search: debouncedSearch || undefined,
      stateId: stateId || undefined,
      cityId: cityId || undefined,
    }),
    [page, debouncedSearch, stateId, cityId],
  );

  const {
    data: searchData,
    isLoading,
    isFetching,
    error,
  } = useQuery({
    queryKey: EstablishmentSearchQueryKeys.search(searchQueryParams),
    queryFn: async () => {
      const response =
        await establishmentSearchService.search(searchQueryParams);
      return response.data;
    },
  });

  useErrorHandling({ error });

  return {
    t,
    searchInput,
    setSearchInput,
    stateId,
    cityId,
    page,
    states,
    cities: citiesData?.data.items ?? [],
    establishments: searchData?.items ?? [],
    meta: searchData?.meta,
    isLoading,
    isFetching,
    handleStateChange,
    handleCityChange,
    handlePageChange,
  };
};
