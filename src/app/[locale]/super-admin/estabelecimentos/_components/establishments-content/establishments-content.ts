import { useErrorHandling } from '@/hooks/use-error-handling';
import { useDebouncedValue } from '@/hooks/use-debounced-value';
import { useGetTranslations } from '@/i18n/get-translations';
import { queryClient } from '@/lib/query-client';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQuery } from '@tanstack/react-query';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { establishmentsQueryKeys } from '../../_constants/query-keys';
import { TranslationSuperAdminEstablishmentsConstants } from '../../_constants/translation';
import { establishmentsService } from '../../_services/establishments.service';
import { EstablishmentListItem } from '../../_types/establishment';
import { useRemoveSuspensionSchema } from '../../_validations/remove-suspension-schema';
import { useSuspendEstablishmentSchema } from '../../_validations/suspend-establishment-schema';

const LIST_PAGINATION = { page: 1, limit: 20 };

export const useEstablishmentsContent = () => {
  const t = useGetTranslations(TranslationSuperAdminEstablishmentsConstants.path);
  const { suspendEstablishmentSchema } = useSuspendEstablishmentSchema();
  const { removeSuspensionSchema } = useRemoveSuspensionSchema();

  const [search, setSearch] = useState('');
  const debouncedSearch = useDebouncedValue(search);

  const [detailEstablishment, setDetailEstablishment] =
    useState<EstablishmentListItem | null>(null);
  const [suspendEstablishment, setSuspendEstablishment] =
    useState<EstablishmentListItem | null>(null);
  const [isSuspendConfirmOpen, setIsSuspendConfirmOpen] = useState(false);
  const [removeSuspensionEstablishment, setRemoveSuspensionEstablishment] =
    useState<EstablishmentListItem | null>(null);
  const [isRemoveSuspensionConfirmOpen, setIsRemoveSuspensionConfirmOpen] =
    useState(false);

  const listParams = { ...LIST_PAGINATION, search: debouncedSearch || undefined };

  const {
    data: establishments,
    isLoading: isLoadingEstablishments,
    error: listError,
  } = useQuery({
    queryKey: establishmentsQueryKeys.findAllPaginated(listParams),
    queryFn: async () => {
      const response = await establishmentsService.findAllPaginated(listParams);
      return response.data;
    },
  });
  useErrorHandling({ error: listError });

  const {
    data: detail,
    isLoading: isLoadingDetail,
    error: detailError,
  } = useQuery({
    queryKey: establishmentsQueryKeys.findDetail(detailEstablishment?.id ?? ''),
    queryFn: async () => {
      const response = await establishmentsService.findDetail(
        detailEstablishment!.id,
      );
      return response.data;
    },
    enabled: !!detailEstablishment,
  });
  useErrorHandling({ error: detailError });

  const suspendForm = useForm({
    resolver: zodResolver(suspendEstablishmentSchema),
    defaultValues: { durationInDays: 7, reason: '' },
  });

  const removeSuspensionForm = useForm({
    resolver: zodResolver(removeSuspensionSchema),
    defaultValues: { reason: '' },
  });

  const invalidateList = () => {
    queryClient.invalidateQueries({
      queryKey: establishmentsQueryKeys.findAllPaginated(listParams),
    });
  };

  const {
    mutate: mutateSuspend,
    isPending: isSuspending,
    error: suspendError,
  } = useMutation({
    mutationFn: establishmentsService.suspend,
    onSuccess: () => {
      invalidateList();
      toast.success(t('suspendDialog.toasts.success'));
      handleCloseSuspendDialog();
    },
  });
  useErrorHandling({ error: suspendError });

  const {
    mutate: mutateRemoveSuspension,
    isPending: isRemovingSuspension,
    error: removeSuspensionError,
  } = useMutation({
    mutationFn: establishmentsService.removeSuspension,
    onSuccess: () => {
      invalidateList();
      toast.success(t('removeSuspensionDialog.toasts.success'));
      handleCloseRemoveSuspensionDialog();
    },
  });
  useErrorHandling({ error: removeSuspensionError });

  const handleOpenDetailDialog = (establishment: EstablishmentListItem) => {
    setDetailEstablishment(establishment);
  };

  const handleCloseDetailDialog = () => {
    setDetailEstablishment(null);
  };

  const handleOpenSuspendDialog = (establishment: EstablishmentListItem) => {
    suspendForm.reset({ durationInDays: 7, reason: '' });
    setIsSuspendConfirmOpen(false);
    setSuspendEstablishment(establishment);
  };

  const handleCloseSuspendDialog = () => {
    setSuspendEstablishment(null);
    setIsSuspendConfirmOpen(false);
    suspendForm.reset();
  };

  const handleRequestSuspendConfirm = suspendForm.handleSubmit(() => {
    setIsSuspendConfirmOpen(true);
  });

  const handleConfirmSuspend = () => {
    if (!suspendEstablishment) return;
    const { durationInDays, reason } = suspendForm.getValues();
    mutateSuspend({ id: suspendEstablishment.id, durationInDays, reason });
  };

  const handleOpenRemoveSuspensionDialog = (
    establishment: EstablishmentListItem,
  ) => {
    removeSuspensionForm.reset({ reason: '' });
    setIsRemoveSuspensionConfirmOpen(false);
    setRemoveSuspensionEstablishment(establishment);
  };

  const handleCloseRemoveSuspensionDialog = () => {
    setRemoveSuspensionEstablishment(null);
    setIsRemoveSuspensionConfirmOpen(false);
    removeSuspensionForm.reset();
  };

  const handleRequestRemoveSuspensionConfirm = removeSuspensionForm.handleSubmit(
    () => {
      setIsRemoveSuspensionConfirmOpen(true);
    },
  );

  const handleConfirmRemoveSuspension = () => {
    if (!removeSuspensionEstablishment) return;
    const { reason } = removeSuspensionForm.getValues();
    mutateRemoveSuspension({ id: removeSuspensionEstablishment.id, reason });
  };

  return {
    t,
    search,
    setSearch,
    establishments,
    isLoadingEstablishments,
    detail,
    detailEstablishment,
    isLoadingDetail,
    handleOpenDetailDialog,
    handleCloseDetailDialog,
    suspendForm,
    suspendEstablishment,
    isSuspendConfirmOpen,
    setIsSuspendConfirmOpen,
    isSuspending,
    handleOpenSuspendDialog,
    handleCloseSuspendDialog,
    handleRequestSuspendConfirm,
    handleConfirmSuspend,
    removeSuspensionForm,
    removeSuspensionEstablishment,
    isRemoveSuspensionConfirmOpen,
    setIsRemoveSuspensionConfirmOpen,
    isRemovingSuspension,
    handleOpenRemoveSuspensionDialog,
    handleCloseRemoveSuspensionDialog,
    handleRequestRemoveSuspensionConfirm,
    handleConfirmRemoveSuspension,
  };
};
