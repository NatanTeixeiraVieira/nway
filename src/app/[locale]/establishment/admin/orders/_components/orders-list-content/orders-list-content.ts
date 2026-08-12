'use client';

import { getEstablishmentSocket } from '@/services/socket';
import { useErrorHandling } from '@/hooks/use-error-handling';
import { useGetTranslations } from '@/i18n/get-translations';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { TranslationAdminOrdersConstants } from '../../_constants/translation';
import { OrdersQueryKeys } from '../../_constants/query-keys';
import { ordersService } from '../../_services/orders.service';
import { statusesService } from '../../_services/order-status.service';

const ITEMS_PER_PAGE = 10;
const SEARCH_DEBOUNCE_MS = 400;

export const useOrdersList = () => {
  const queryClient = useQueryClient();
  const t = useGetTranslations(TranslationAdminOrdersConstants.path);

  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('todos');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);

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
    }),
    queryFn: async () => {
      const response = await ordersService.findAllPaginated({
        page: currentPage,
        limit: ITEMS_PER_PAGE,
        search: debouncedSearch || undefined,
        statusId,
      });
      return response.data;
    },
  });

  useErrorHandling({ error: ordersError });

  const { data: statusesData } = useQuery({
    queryKey: ['order-statuses', 'filter-options'],
    queryFn: async () => {
      const response = await statusesService.findAllPaginated({
        page: 1,
        limit: 100,
      });
      return response.data;
    },
  });

  const {
    data: selectedOrder,
    isLoading: isLoadingOrderDetail,
    error: orderDetailError,
  } = useQuery({
    queryKey: OrdersQueryKeys.findOrderById(selectedOrderId),
    queryFn: async () => {
      const response = await ordersService.findById(selectedOrderId!);
      return response.data;
    },
    enabled: !!selectedOrderId,
  });

  useErrorHandling({ error: orderDetailError });

  const { mutate: changeStatus, isPending: isChangingStatus } = useMutation({
    mutationFn: ({
      orderId,
      statusId,
    }: {
      orderId: string;
      statusId: string;
    }) => ordersService.updateStatus(orderId, statusId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['orders'] });
      toast.success(t('toasts.orderStatusUpdateSuccess'));
    },
  });

  const handleChangeStatus = (orderId: string, statusId: string) => {
    changeStatus({ orderId, statusId });
  };

  useEffect(() => {
    const socket = getEstablishmentSocket();

    const handleOrderCreated = (payload: { orderNumber: number }) => {
      queryClient.invalidateQueries({ queryKey: ['orders'] });
      toast.success(
        `${t('toasts.newOrderReceivedPrefix')} #${payload.orderNumber}`,
      );
    };

    const handleOrderStatusChanged = (payload: { orderNumber: number }) => {
      queryClient.invalidateQueries({ queryKey: ['orders'] });
      toast.info(
        `${t('toasts.orderStatusChangedPrefix')} #${payload.orderNumber} ${t('toasts.orderStatusChangedSuffix')}`,
      );
    };

    socket.connect();
    socket.on('order.created', handleOrderCreated);
    socket.on('order.status-changed', handleOrderStatusChanged);

    return () => {
      socket.off('order.created', handleOrderCreated);
      socket.off('order.status-changed', handleOrderStatusChanged);
      socket.disconnect();
    };
  }, [queryClient, t]);

  const orders = ordersData?.items ?? [];
  const statuses = statusesData?.items ?? [];
  const itemsPerPage = ordersData?.meta.itemsPerPage ?? ITEMS_PER_PAGE;
  const totalItems = ordersData?.meta.totalItems ?? 0;
  const totalPages = ordersData?.meta.totalPages ?? 1;
  const startIndex = (currentPage - 1) * itemsPerPage;

  const handleViewOrder = (orderId: string) => {
    setSelectedOrderId(orderId);
    setIsViewDialogOpen(true);
  };

  const closeViewDialog = () => {
    setIsViewDialogOpen(false);
    setSelectedOrderId(null);
  };

  return {
    t,
    orders,
    statuses,
    isLoadingOrders,
    isLoadingOrderDetail,
    selectedOrder,
    isViewDialogOpen,
    setIsViewDialogOpen: (open: boolean) => {
      if (!open) closeViewDialog();
      else setIsViewDialogOpen(open);
    },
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
    handleViewOrder,
    handleChangeStatus,
    isChangingStatus,
  };
};
