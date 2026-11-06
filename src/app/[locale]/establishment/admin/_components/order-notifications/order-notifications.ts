'use client';

import { useGetTranslations } from '@/i18n/get-translations';
import { usePathname, useRouter } from '@/i18n/navigation';
import { refreshEstablishmentSession } from '@/services/api';
import { getEstablishmentSocket } from '@/services/socket';
import { useQueryClient } from '@tanstack/react-query';
import { useEffect, useRef } from 'react';
import { Socket } from 'socket.io-client';
import { toast } from 'sonner';
import { TranslationAdminOrdersConstants } from '../../orders/_constants/translation';

const ORDERS_PATH = '/establishment/admin/orders';

const MAX_SOCKET_RECONNECT_ATTEMPTS = 5;
const SOCKET_RECONNECT_BASE_DELAY_MS = 1_000;
const SOCKET_RECONNECT_MAX_DELAY_MS = 30_000;
const SOCKET_STABLE_CONNECTION_MS = 10_000;

export const useOrderNotifications = () => {
  const queryClient = useQueryClient();
  const router = useRouter();
  const pathname = usePathname();
  const t = useGetTranslations(TranslationAdminOrdersConstants.path);

  // The socket lives as long as the panel layout. Reading these through a ref
  // keeps a screen change from tearing the connection down.
  const latest = useRef({ pathname, t, router });

  useEffect(() => {
    latest.current = { pathname, t, router };
  }, [pathname, t, router]);

  useEffect(() => {
    const socket = getEstablishmentSocket();

    const isOnOrdersPage = () => latest.current.pathname === ORDERS_PATH;

    const viewOrdersAction = () =>
      isOnOrdersPage()
        ? undefined
        : {
            label: latest.current.t('toasts.viewOrders'),
            onClick: () => latest.current.router.push(ORDERS_PATH),
          };

    const handleOrderCreated = (payload: { orderNumber: number }) => {
      queryClient.invalidateQueries({ queryKey: ['orders'] });
      toast.success(
        `${latest.current.t('toasts.newOrderReceivedPrefix')} #${payload.orderNumber}`,
        { action: viewOrdersAction() },
      );
    };

    const handleOrderCanceled = (payload: { orderNumber: number }) => {
      queryClient.invalidateQueries({ queryKey: ['orders'] });
      toast.info(
        `${latest.current.t('toasts.orderCanceledPrefix')} #${payload.orderNumber}`,
        { action: viewOrdersAction() },
      );
    };

    const handleOrderStatusChanged = (payload: { orderNumber: number }) => {
      queryClient.invalidateQueries({ queryKey: ['orders'] });

      if (!isOnOrdersPage()) return;

      toast.info(
        `${latest.current.t('toasts.orderStatusChangedPrefix')} #${payload.orderNumber} ${latest.current.t('toasts.orderStatusChangedSuffix')}`,
      );
    };

    const handleOrderFinished = (payload: { orderNumber: number }) => {
      queryClient.invalidateQueries({ queryKey: ['orders'] });

      if (!isOnOrdersPage()) return;

      toast.success(
        `${latest.current.t('toasts.orderFinishedPrefix')} #${payload.orderNumber}`,
      );
    };

    let cancelled = false;
    let isRefreshing = false;
    let isAccessDenied = false;
    let attempts = 0;
    let retryTimer: ReturnType<typeof setTimeout> | undefined;
    let stableTimer: ReturnType<typeof setTimeout> | undefined;

    // The server authenticates only at handshake time and rejects with
    // `client.disconnect()`; socket.io does not retry a server-initiated
    // disconnect, and the access token cookie expires after minutes. So the
    // token has to be renewed and the socket reconnected by hand. The server
    // also disconnects disabled collaborators, hence the capped backoff
    // instead of retrying forever.
    const reconnectWithFreshToken = () => {
      if (
        cancelled ||
        isAccessDenied ||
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

    // This listener runs on every panel screen, including for collaborators
    // whose role has no access to orders: a new token would not change that.
    const handleAccessDenied = () => {
      isAccessDenied = true;
    };

    socket.connect();
    socket.on('connect', handleConnect);
    socket.on('disconnect', handleDisconnect);
    socket.on('connect_error', handleConnectError);
    socket.on('orders.access-denied', handleAccessDenied);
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
      socket.off('orders.access-denied', handleAccessDenied);
      socket.off('order.created', handleOrderCreated);
      socket.off('order.status-changed', handleOrderStatusChanged);
      socket.off('order.finished', handleOrderFinished);
      socket.off('order.canceled', handleOrderCanceled);
      socket.disconnect();
    };
  }, [queryClient]);
};
