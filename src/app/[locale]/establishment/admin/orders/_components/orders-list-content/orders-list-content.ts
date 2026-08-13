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

export const useOrdersList = () => {
  const queryClient = useQueryClient();
  const t = useGetTranslations(TranslationAdminOrdersConstants.path);

  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);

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

  const {
    mutate: finalizeOrder,
    isPending: isFinalizing,
    error: finalizeError,
  } = useMutation({
    mutationFn: (orderId: string) => ordersService.finalize(orderId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['orders'] });
      toast.success(t('toasts.orderFinalizeSuccess'));
    },
  });

  useErrorHandling({ error: finalizeError });

  const handleFinalizeOrder = (orderId: string) => {
    finalizeOrder(orderId);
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

    const handleOrderFinished = (payload: { orderNumber: number }) => {
      queryClient.invalidateQueries({ queryKey: ['orders'] });
      toast.success(
        `${t('toasts.orderFinishedPrefix')} #${payload.orderNumber}`,
      );
    };

    const handleOrderCanceled = (payload: { orderNumber: number }) => {
      queryClient.invalidateQueries({ queryKey: ['orders'] });
      toast.info(
        `${t('toasts.orderCanceledPrefix')} #${payload.orderNumber}`,
      );
    };

    socket.connect();
    socket.on('order.created', handleOrderCreated);
    socket.on('order.status-changed', handleOrderStatusChanged);
    socket.on('order.finished', handleOrderFinished);
    socket.on('order.canceled', handleOrderCanceled);

    return () => {
      socket.off('order.created', handleOrderCreated);
      socket.off('order.status-changed', handleOrderStatusChanged);
      socket.off('order.finished', handleOrderFinished);
      socket.off('order.canceled', handleOrderCanceled);
      socket.disconnect();
    };
  }, [queryClient, t]);

  const statuses = statusesData?.items ?? [];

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
    statuses,
    isLoadingOrderDetail,
    selectedOrder,
    isViewDialogOpen,
    setIsViewDialogOpen: (open: boolean) => {
      if (!open) closeViewDialog();
      else setIsViewDialogOpen(open);
    },
    handleViewOrder,
    handleChangeStatus,
    isChangingStatus,
    handleFinalizeOrder,
    isFinalizing,
  };
};
