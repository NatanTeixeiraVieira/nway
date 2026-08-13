'use client';

import { useErrorHandling } from '@/hooks/use-error-handling';
import { useQuery } from '@tanstack/react-query';
import { useState } from 'react';
import { OrdersQueryKeys } from '../../../_constants/query-keys';
import { ordersService } from '../../../_services/orders.service';

const ITEMS_PER_PAGE = 10;

export const useDeliveredOrdersTab = () => {
  const [currentPage, setCurrentPage] = useState(1);

  const {
    data: ordersData,
    isLoading: isLoadingOrders,
    error: ordersError,
  } = useQuery({
    queryKey: OrdersQueryKeys.findOrders({
      page: currentPage,
      limit: ITEMS_PER_PAGE,
      isFinal: true,
    }),
    queryFn: async () => {
      const response = await ordersService.findAllPaginated({
        page: currentPage,
        limit: ITEMS_PER_PAGE,
        isFinal: true,
      });
      return response.data;
    },
  });

  useErrorHandling({ error: ordersError });

  const orders = ordersData?.items ?? [];
  const itemsPerPage = ordersData?.meta.itemsPerPage ?? ITEMS_PER_PAGE;
  const totalItems = ordersData?.meta.totalItems ?? 0;
  const totalPages = ordersData?.meta.totalPages ?? 1;
  const startIndex = (currentPage - 1) * itemsPerPage;

  return {
    orders,
    isLoadingOrders,
    currentPage,
    setCurrentPage,
    totalPages,
    totalItems,
    itemsPerPage,
    startIndex,
  };
};
