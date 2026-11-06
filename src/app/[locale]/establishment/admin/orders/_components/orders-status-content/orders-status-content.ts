'use client';

import { useErrorHandling } from '@/hooks/use-error-handling';
import { useGetTranslations } from '@/i18n/get-translations';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { TranslationAdminOrdersConstants } from '../../_constants/translation';
import { OrderStatusesQueryKeys } from '../../_constants/query-keys';
import { statusesService } from '../../_services/order-status.service';
import {
  CreateStatusRequest,
  Status,
  UpdateStatusRequest,
} from '../../_types/order';
import { useStatusSchema } from '../../_validations/status-schema';

const ITEMS_PER_PAGE = 5;

export const useOrdersStatus = () => {
  const queryClient = useQueryClient();
  const t = useGetTranslations(TranslationAdminOrdersConstants.path);
  const { statusSchema } = useStatusSchema();

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingStatus, setEditingStatus] = useState<Status | null>(null);
  const [statusToDelete, setStatusToDelete] = useState<Status | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  const form = useForm<CreateStatusRequest>({
    resolver: zodResolver(statusSchema),
    defaultValues: {
      name: '',
      description: '',
      color: '#3b82f6',
      allowCancellation: true,
    },
  });

  const {
    data: statusesData,
    isLoading: isLoadingStatuses,
    error: statusesError,
  } = useQuery({
    queryKey: OrderStatusesQueryKeys.findOrderStatuses({
      page: currentPage,
      limit: ITEMS_PER_PAGE,
    }),
    queryFn: async () => {
      const response = await statusesService.findAllPaginated({
        page: currentPage,
        limit: ITEMS_PER_PAGE,
      });
      return response.data;
    },
  });

  useErrorHandling({ error: statusesError });

  const statuses = statusesData?.items ?? [];
  const itemsPerPage = statusesData?.meta.itemsPerPage ?? ITEMS_PER_PAGE;
  const totalPages = statusesData?.meta.totalPages ?? 1;
  const startIndex = (currentPage - 1) * itemsPerPage;

  const filteredStatuses = useMemo(() => {
    if (!searchTerm.trim()) return statuses;

    const term = searchTerm.toLowerCase();

    return statuses.filter((status) => {
      return (
        status.name.toLowerCase().includes(term) ||
        status.description.toLowerCase().includes(term)
      );
    });
  }, [searchTerm, statuses]);

  const resetDialog = () => {
    form.reset({
      name: '',
      description: '',
      color: '#3b82f6',
      allowCancellation: true,
    });
    setEditingStatus(null);
    setIsDialogOpen(false);
  };

  const handleOpenCreateDialog = () => {
    form.reset({
      name: '',
      description: '',
      color: '#3b82f6',
      allowCancellation: true,
    });
    setEditingStatus(null);
    setIsDialogOpen(true);
  };

  const handleEdit = (status: Status) => {
    setEditingStatus(status);
    form.reset({
      name: status.name,
      description: status.description,
      color: status.color,
      allowCancellation: status.allowCancellation,
    });
    setIsDialogOpen(true);
  };

  const statusFieldMap = {
    STATUS_ALREADY_EXISTS: 'name',
    STATUS_NAME_ALREADY_EXISTS: 'name',
  } as const;

  const {
    mutate: createStatus,
    isPending: isCreating,
    error: createError,
  } = useMutation({
    mutationFn: (data: CreateStatusRequest) => statusesService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['order-statuses'] });
      toast.success(t('toasts.statusCreateSuccess'));
      resetDialog();
    },
  });
  useErrorHandling({ error: createError, form, fieldMap: statusFieldMap });

  const {
    mutate: updateStatus,
    isPending: isUpdating,
    error: updateError,
  } = useMutation({
    mutationFn: (data: UpdateStatusRequest) => statusesService.update(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['order-statuses'] });
      toast.success(t('toasts.statusUpdateSuccess'));
      resetDialog();
    },
  });
  useErrorHandling({ error: updateError, form, fieldMap: statusFieldMap });

  const {
    mutate: deleteStatus,
    isPending: isDeleting,
    error: deleteError,
  } = useMutation({
    mutationFn: (id: string) => statusesService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['order-statuses'] });
      toast.success(t('toasts.statusDeleteSuccess'));
      setStatusToDelete(null);
      resetDialog();
    },
  });
  useErrorHandling({ error: deleteError });

  const handleConfirmDelete = () => {
    if (!statusToDelete) return;
    deleteStatus(statusToDelete.id);
  };

  const isNameLocked = !!editingStatus?.isSystem || !!editingStatus?.isFinal;
  const isCancellationLocked = !!editingStatus?.isFinal;

  const handleSubmit = form.handleSubmit((data) => {
    if (editingStatus) {
      updateStatus({ id: editingStatus.id, ...data });
      return;
    }

    createStatus(data);
  });

  return {
    t,
    form,
    handleSubmit,
    isDialogOpen,
    setIsDialogOpen,
    editingStatus,
    isNameLocked,
    isCancellationLocked,
    isCreating,
    isUpdating,
    isDeleting,
    isLoadingStatuses,
    filteredStatuses,
    searchTerm,
    setSearchTerm,
    currentPage,
    setCurrentPage,
    totalPages,
    startIndex,
    itemsPerPage,
    handleOpenCreateDialog,
    handleEdit,
    statusToDelete,
    setStatusToDelete,
    handleConfirmDelete,
    resetDialog,
  };
};
