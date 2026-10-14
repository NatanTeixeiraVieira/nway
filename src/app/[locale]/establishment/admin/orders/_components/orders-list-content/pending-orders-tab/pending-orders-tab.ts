'use client';

import { useErrorHandling } from '@/hooks/use-error-handling';
import { useQuery } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import { ORDERS_REFETCH_INTERVAL_MS } from '../../../_constants/polling';
import { OrdersQueryKeys } from '../../../_constants/query-keys';
import { ordersService } from '../../../_services/orders.service';

const ITEMS_PER_PAGE = 10;
const SEARCH_DEBOUNCE_MS = 400;

export const usePendingOrdersTab = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('todos');
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setDebouncedSearch(searchTerm);
    }, SEARCH_DEBOUNCE_MS);

    return () => clearTimeout(timeout);
  }, [searchTerm]);

  const [appliedFilters, setAppliedFilters] = useState({
    debouncedSearch,
    statusFilter,
  });

  if (
    appliedFilters.debouncedSearch !== debouncedSearch ||
    appliedFilters.statusFilter !== statusFilter
  ) {
    setAppliedFilters({ debouncedSearch, statusFilter });
    setCurrentPage(1);
  }

  const statusId = statusFilter === 'todos' ? undefined : statusFilter;

  const {
    data: ordersData,
    isLoading: isLoadingOrders,
    error: ordersError,
  } = useQuery({
    queryKey: OrdersQueryKeys.findOrders({
      page: currentPage,
      limit: ITEMS_PER_PAGE,
      search: debouncedSearch || undefined,
      statusId,
      isFinal: false,
    }),
    queryFn: async () => {
      const response = await ordersService.findAllPaginated({
        page: currentPage,
        limit: ITEMS_PER_PAGE,
        search: debouncedSearch || undefined,
        statusId,
        isFinal: false,
      });
      return response.data;
    },
    refetchInterval: ORDERS_REFETCH_INTERVAL_MS,
    refetchIntervalInBackground: true,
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
    searchTerm,
    setSearchTerm,
    statusFilter,
    setStatusFilter,
    currentPage,
    setCurrentPage,
    totalPages,
    totalItems,
    itemsPerPage,
    startIndex,
  };
};
