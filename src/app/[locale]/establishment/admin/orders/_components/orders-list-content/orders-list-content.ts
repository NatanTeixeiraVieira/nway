'use client';

import { refreshEstablishmentSession } from '@/services/api';
import { getEstablishmentSocket } from '@/services/socket';
import { useErrorHandling } from '@/hooks/use-error-handling';
import { useGetTranslations } from '@/i18n/get-translations';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import { Socket } from 'socket.io-client';
import { toast } from 'sonner';
import { TranslationAdminOrdersConstants } from '../../_constants/translation';
import { OrdersQueryKeys } from '../../_constants/query-keys';
import { ordersService } from '../../_services/orders.service';
import { statusesService } from '../../_services/order-status.service';

const MAX_SOCKET_RECONNECT_ATTEMPTS = 5;
const SOCKET_RECONNECT_BASE_DELAY_MS = 1_000;
const SOCKET_RECONNECT_MAX_DELAY_MS = 30_000;
const SOCKET_STABLE_CONNECTION_MS = 10_000;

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

  const {
    mutate: changeStatus,
    isPending: isChangingStatus,
    error: changeStatusError,
  } = useMutation({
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
    // A conflict means the order was canceled or moved on meanwhile; refetch
    // so the panel shows its real state.
    onError: () => {
      queryClient.invalidateQueries({ queryKey: ['orders'] });
    },
  });

  useErrorHandling({ error: changeStatusError });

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
    onError: () => {
      queryClient.invalidateQueries({ queryKey: ['orders'] });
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

    let cancelled = false;
    let isRefreshing = false;
    let attempts = 0;
    let retryTimer: ReturnType<typeof setTimeout> | undefined;
    let stableTimer: ReturnType<typeof setTimeout> | undefined;

    // The server authenticates only at handshake time and rejects with
    // `client.disconnect()`; socket.io does not retry a server-initiated
    // disconnect, and the access token cookie expires after minutes. So the
    // token has to be renewed and the socket reconnected by hand. The server
    // also disconnects collaborators who were disabled or lost the orders
    // permission, hence the capped backoff instead of retrying forever.
    const reconnectWithFreshToken = () => {
      if (
        cancelled ||
        isRefreshing ||
        retryTimer ||
        attempts >= MAX_SOCKET_RECONNECT_ATTEMPTS
      ) {
        return;
      }

      const delay = Math.min(
        SOCKET_RECONNECT_BASE_DELAY_MS * 2 ** attempts,
        SOCKET_RECONNECT_MAX_DELAY_MS,
      );
      attempts += 1;

      retryTimer = setTimeout(async () => {
        retryTimer = undefined;
        isRefreshing = true;

        try {
          const refreshed = await refreshEstablishmentSession();
          if (refreshed && !cancelled) socket.connect();
        } finally {
          isRefreshing = false;
        }
      }, delay);
    };

    // Events emitted while the socket was down are gone for good, so every
    // (re)connection re-syncs the lists.
    const handleConnect = () => {
      queryClient.invalidateQueries({ queryKey: ['orders'] });

      // A rejected handshake still fires `connect` before the server drops
      // the socket, so only a connection that lasts resets the retry budget.
      stableTimer = setTimeout(() => {
        attempts = 0;
      }, SOCKET_STABLE_CONNECTION_MS);
    };

    const handleDisconnect = (reason: Socket.DisconnectReason) => {
      clearTimeout(stableTimer);

      if (reason === 'io server disconnect') reconnectWithFreshToken();
    };

    const handleConnectError = () => {
      // While `active` socket.io keeps retrying on its own (network errors).
      if (!socket.active) reconnectWithFreshToken();
    };

    socket.connect();
    socket.on('connect', handleConnect);
    socket.on('disconnect', handleDisconnect);
    socket.on('connect_error', handleConnectError);
    socket.on('order.created', handleOrderCreated);
    socket.on('order.status-changed', handleOrderStatusChanged);
    socket.on('order.finished', handleOrderFinished);
    socket.on('order.canceled', handleOrderCanceled);

    return () => {
      cancelled = true;
      clearTimeout(retryTimer);
      clearTimeout(stableTimer);
      socket.off('connect', handleConnect);
      socket.off('disconnect', handleDisconnect);
      socket.off('connect_error', handleConnectError);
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
