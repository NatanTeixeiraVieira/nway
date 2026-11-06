'use client';

import { useErrorHandling } from '@/hooks/use-error-handling';
import { useGetTranslations } from '@/i18n/get-translations';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useEffect, useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { TranslationAdminPaymentMethodsConstants } from '../../_constants/translation';
import { PaymentMethodsQueryKeys } from '../../_constants/query-keys';
import { paymentMethodsService } from '../../_services/payment-method.service';
import {
  ChangePaymentMethodActivationRequest,
  PaymentMethod,
  PaymentMethodFormData,
} from '../../_types/payment-methods';
import { usePaymentMethodSchema } from '../../_validations/payment-method-schema';

const ITEMS_PER_PAGE = 10;

type DefaultPaymentMethodState = Record<
  string,
  { active: boolean; establishmentPaymentMethodId?: string }
>;

// const buildInitialDefaultPaymentMethodsState = (): DefaultPaymentMethodState =>
//   DEFAULT_PAYMENT_METHODS.reduce<DefaultPaymentMethodState>((acc, method) => {
//     acc[method.code] = { active: false };
//     return acc;
//   }, {});

export const usePaymentMethodsContent = () => {
  const queryClient = useQueryClient();
  const t = useGetTranslations(TranslationAdminPaymentMethodsConstants.path);
  const { paymentMethodSchema } = usePaymentMethodSchema();

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingPaymentMethod, setEditingPaymentMethod] =
    useState<PaymentMethod | null>(null);
  const [paymentMethodToDelete, setPaymentMethodToDelete] =
    useState<PaymentMethod | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [defaultPaymentMethods, setDefaultPaymentMethods] =
    useState<DefaultPaymentMethodState>({});

  const form = useForm<PaymentMethodFormData>({
    resolver: zodResolver(paymentMethodSchema),
    defaultValues: { name: '' },
  });

  const paymentMethodFieldMap = {
    PAYMENT_METHOD_ALREADY_EXISTS: 'name',
    PAYMENT_METHOD_NAME_ALREADY_EXISTS: 'name',
  } as const;

  const {
    data: paymentMethodsDefaultData,
    isLoading: isLoadingPaymentMethodsDefault,
    error: paymentMethodsDefaultError,
  } = useQuery({
    queryKey: PaymentMethodsQueryKeys.findPaymentMethodsDefault(),
    queryFn: async () => {
      const response = await paymentMethodsService.findAllDefault();
      return response.data;
    },
  });

  useEffect(() => {
    if (!paymentMethodsDefaultData) return;
    setDefaultPaymentMethods(
      paymentMethodsDefaultData.items.reduce<DefaultPaymentMethodState>(
        (acc, method) => {
          acc[method.code] = {
            active: !!method.active,
            establishmentPaymentMethodId:
              method.establishmentPaymentMethodId ?? undefined,
          };
          return acc;
        },
        {},
      ),
    );
  }, [paymentMethodsDefaultData]);

  const {
    data: paymentMethodsData,
    isLoading: isLoadingPaymentMethods,
    error: paymentMethodsError,
  } = useQuery({
    queryKey: PaymentMethodsQueryKeys.findPaymentMethods({
      page: currentPage,
      limit: ITEMS_PER_PAGE,
    }),
    queryFn: async () => {
      const response = await paymentMethodsService.findAllPaginated({
        page: currentPage,
        limit: ITEMS_PER_PAGE,
      });
      return response.data;
    },
  });

  useErrorHandling({ error: paymentMethodsError });

  const paymentMethods = paymentMethodsData?.items ?? [];
  const itemsPerPage = paymentMethodsData?.meta.itemsPerPage ?? ITEMS_PER_PAGE;
  const totalPages = paymentMethodsData?.meta.totalPages ?? 1;
  const startIndex = (currentPage - 1) * itemsPerPage;

  const filteredPaymentMethods = useMemo(() => {
    if (!searchTerm.trim()) return paymentMethods;

    const term = searchTerm.toLowerCase();

    return paymentMethods.filter((method) =>
      method.name.toLowerCase().includes(term),
    );
  }, [paymentMethods, searchTerm]);

  const invalidatePaymentMethods = () => {
    queryClient.invalidateQueries({
      queryKey: PaymentMethodsQueryKeys.findPaymentMethodsDefault(),
    });
    queryClient.invalidateQueries({
      queryKey: PaymentMethodsQueryKeys.findPaymentMethods({
        page: currentPage,
        limit: ITEMS_PER_PAGE,
      }),
    });
  };

  const resetDialog = () => {
    form.reset({ name: '' });
    setEditingPaymentMethod(null);
    setIsDialogOpen(false);
  };

  const handleOpenCreateDialog = () => {
    form.reset({ name: '' });
    setEditingPaymentMethod(null);
    setIsDialogOpen(true);
  };

  const handleEdit = (paymentMethod: PaymentMethod) => {
    setEditingPaymentMethod(paymentMethod);
    form.reset({ name: paymentMethod.name });
    setIsDialogOpen(true);
  };

  const {
    mutate: createPaymentMethod,
    isPending: isCreating,
    error: createError,
  } = useMutation({
    mutationFn: (data: PaymentMethodFormData) =>
      paymentMethodsService.create(data),
    onSuccess: () => {
      invalidatePaymentMethods();
      toast.success(t('toasts.createSuccess'));
      resetDialog();
    },
  });
  useErrorHandling({
    error: createError,
    form,
    fieldMap: paymentMethodFieldMap,
  });

  const {
    mutate: updatePaymentMethod,
    isPending: isUpdating,
    error: updateError,
  } = useMutation({
    mutationFn: (data: PaymentMethodFormData & { id: string }) =>
      paymentMethodsService.update({ id: data.id, name: data.name }),
    onSuccess: () => {
      invalidatePaymentMethods();
      toast.success(t('toasts.updateSuccess'));
      resetDialog();
    },
  });
  useErrorHandling({
    error: updateError,
    form,
    fieldMap: paymentMethodFieldMap,
  });

  const {
    mutate: deletePaymentMethod,
    isPending: isDeleting,
    error: deleteError,
  } = useMutation({
    mutationFn: (id: string) => paymentMethodsService.delete(id),
    onSuccess: () => {
      invalidatePaymentMethods();
      toast.success(t('toasts.deleteSuccess'));
      setPaymentMethodToDelete(null);
    },
  });
  useErrorHandling({ error: deleteError });

  const handleConfirmDelete = () => {
    if (!paymentMethodToDelete) return;
    deletePaymentMethod(paymentMethodToDelete.id);
  };

  const {
    mutate: changeActivation,
    isPending: isChangingActivation,
    variables: changingActivationVariables,
    error: changeActivationError,
  } = useMutation({
    mutationFn: (data: ChangePaymentMethodActivationRequest) =>
      paymentMethodsService.changeActivation(data),
    onSuccess: () => {
      invalidatePaymentMethods();
      toast.success(t('toasts.toggleSuccess'));
    },
  });
  useErrorHandling({ error: changeActivationError });

  const handleSubmit = form.handleSubmit((data) => {
    if (editingPaymentMethod) {
      updatePaymentMethod({ id: editingPaymentMethod.id, ...data });
      return;
    }

    createPaymentMethod(data);
  });

  const handleToggleCustomPaymentMethod = (
    paymentMethod: PaymentMethod,
    active: boolean,
  ) => {
    changeActivation({ id: paymentMethod.id, active });
  };

  const handleToggleDefaultPaymentMethod = (
    code: string,
    active: boolean,
    paymentMethodDefaultId?: string,
  ) => {
    if (!defaultPaymentMethods) return;

    const currentState = defaultPaymentMethods[code];

    setDefaultPaymentMethods((prev) => ({
      ...prev,
      [code]: {
        ...prev[code],
        active,
      },
    }));

    if (!paymentMethodDefaultId) return;

    if (!currentState?.establishmentPaymentMethodId) {
      changeActivation({ paymentMethodDefaultId, active: true });
      return;
    }

    changeActivation({
      id: currentState.establishmentPaymentMethodId,
      active,
    });
  };

  const isCustomMethodChangingActivation = (id: string) =>
    isChangingActivation && changingActivationVariables?.id === id;

  const defaultPaymentMethodsActiveState = useMemo(
    () =>
      Object.entries(defaultPaymentMethods).reduce<Record<string, boolean>>(
        (acc, [code, state]) => {
          acc[code] = state.active;
          return acc;
        },
        {},
      ),
    [defaultPaymentMethods],
  );

  return {
    t,
    form,
    handleSubmit,
    isDialogOpen,
    setIsDialogOpen,
    editingPaymentMethod,
    isCreating,
    isUpdating,
    isDeleting,
    isLoadingPaymentMethods,
    filteredPaymentMethods,
    searchTerm,
    setSearchTerm,
    currentPage,
    setCurrentPage,
    totalPages,
    startIndex,
    itemsPerPage,
    handleOpenCreateDialog,
    handleEdit,
    paymentMethodToDelete,
    setPaymentMethodToDelete,
    handleConfirmDelete,
    resetDialog,
    handleToggleCustomPaymentMethod,
    handleToggleDefaultPaymentMethod,
    isCustomMethodChangingActivation,
    defaultPaymentMethods: defaultPaymentMethodsActiveState,
    defaultPaymentMethodsConfig: paymentMethodsDefaultData?.items ?? [],
  };
};
