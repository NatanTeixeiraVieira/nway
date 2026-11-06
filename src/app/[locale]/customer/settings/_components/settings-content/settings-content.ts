'use client';

import { useErrorHandling } from '@/hooks/use-error-handling';
import { useGetTranslations } from '@/i18n/get-translations';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { CUSTOMER_ORDERS_REFETCH_INTERVAL_MS } from '../../_constants/polling';
import { TranslationCustomerSettingsConstants } from '../../_constants/translation';
import { SettingsQueryKeys } from '../../_constants/query-keys';
import { customerOrdersService } from '../../_services/customer-orders.service';
import { CancelOrderFormData } from '../../_types/cancel-order-form-data';
import { CustomerOrderListItem } from '../../_types/customer-order';
import { useCancelOrderSchema } from '../../_validations/cancel-order-schema';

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
    refetchInterval: CUSTOMER_ORDERS_REFETCH_INTERVAL_MS,
    // 'always' because the global staleTime is Infinity, so `true` would never
    // refetch here.
    refetchOnMount: 'always',
    refetchOnWindowFocus: 'always',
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
  const queryClient = useQueryClient();
  const { cancelOrderSchema } = useCancelOrderSchema();

  const activeOrders = useOrdersTab(false);
  const historyOrders = useOrdersTab(true);

  const [cancelDialogOrder, setCancelDialogOrder] =
    useState<CustomerOrderListItem | null>(null);

  const cancelForm = useForm<CancelOrderFormData>({
    resolver: zodResolver(cancelOrderSchema),
    defaultValues: { reason: '' },
  });

  const {
    mutate: mutateCancel,
    isPending: isCanceling,
    error: cancelError,
  } = useMutation({
    mutationFn: ({ orderId, reason }: { orderId: string; reason: string }) =>
      customerOrdersService.cancel(orderId, reason),
    onSuccess: () => {
      queryClient.invalidateQueries({
        predicate: (query) => query.queryKey[0] === 'customerOrders',
      });
      toast.success(t('toasts.orderCancelSuccess'));
      resetCancelDialog();
    },
    // A conflict means the store moved the order on meanwhile; refetch so the
    // list stops offering a cancel that is no longer possible.
    onError: () => {
      queryClient.invalidateQueries({
        predicate: (query) => query.queryKey[0] === 'customerOrders',
      });
    },
  });
  useErrorHandling({ error: cancelError });

  const handleOpenCancelDialog = (order: CustomerOrderListItem) => {
    cancelForm.reset({ reason: '' });
    setCancelDialogOrder(order);
  };

  const resetCancelDialog = () => {
    setCancelDialogOrder(null);
    cancelForm.reset({ reason: '' });
  };

  const handleConfirmCancel = cancelForm.handleSubmit((data) => {
    if (!cancelDialogOrder) return;
    mutateCancel({ orderId: cancelDialogOrder.id, reason: data.reason });
  });

  return {
    t,
    activeOrders,
    historyOrders,
    cancelDialogOrder,
    cancelForm,
    handleOpenCancelDialog,
    handleConfirmCancel,
    resetCancelDialog,
    isCanceling,
  };
};
