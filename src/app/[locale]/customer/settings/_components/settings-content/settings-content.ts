'use client';

import { useErrorHandling } from '@/hooks/use-error-handling';
import { useGetTranslations } from '@/i18n/get-translations';
import { useQuery } from '@tanstack/react-query';
import { useState } from 'react';
import { SettingsQueryKeys } from '../../_constants/query-keys';
import { TranslationCustomerSettingsConstants } from '../../_constants/translation';
import { customerOrdersService } from '../../_services/customer-orders.service';

const ITEMS_PER_PAGE = 5;

const useOrdersTab = (isFinal: boolean) => {
  const [currentPage, setCurrentPage] = useState(1);

  const { data, isLoading, error } = useQuery({
    queryKey: SettingsQueryKeys.customerOrders({
      page: currentPage,
      limit: ITEMS_PER_PAGE,
      isFinal,
    }),
    queryFn: async () =>
      (
        await customerOrdersService.findAllPaginated({
          page: currentPage,
          limit: ITEMS_PER_PAGE,
          isFinal,
        })
      ).data,
  });

  useErrorHandling({ error });

  return {
    orders: data?.items ?? [],
    meta: data?.meta,
    currentPage,
    setCurrentPage,
    isLoading,
  };
};

export const useSettingsContent = () => {
  const t = useGetTranslations(TranslationCustomerSettingsConstants.path);

  const activeOrders = useOrdersTab(false);
  const historyOrders = useOrdersTab(true);

  return { t, activeOrders, historyOrders };
};
