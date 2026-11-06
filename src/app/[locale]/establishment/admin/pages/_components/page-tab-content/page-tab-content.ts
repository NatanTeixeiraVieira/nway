import { pageService } from '@/app/[locale]/establishment/(admin-editor)/admin/pages/editor/[id]/_services/page.service';
import { SimplePage } from '@/app/[locale]/establishment/(admin-editor)/admin/pages/editor/[id]/_types/page';
import { toast } from '@/components/ui/sonner';
import { EDIT_LOCK_HEARTBEAT_INTERVAL_MS } from '@/constants/edit-lock';
import { useErrorHandling } from '@/hooks/use-error-handling';
import { useGetTranslations } from '@/i18n/get-translations';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { blankPageContent } from '../../_constants/blank-page-content';
import { PagesQueryKeys } from '../../_constants/query-keys';
import { TranslationAdminPagesConstants } from '../../_constants/translation';
import { useCreatePage } from '../../_hooks/use-create-page';
import { PagesFormData } from '../../_types/pages-form-data';

export const usePageTabContent = () => {
  const t = useGetTranslations(TranslationAdminPagesConstants.path);

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [pageToDelete, setPageToDelete] = useState<SimplePage | null>(null);

  const queryClient = useQueryClient();

  const {
    createPage,
    isSubmitting: isCreating,
    createError,
  } = useCreatePage(() => setIsDialogOpen(false));

  const {
    mutate: mutateDelete,
    isPending: isDeleting,
    error: deleteError,
  } = useMutation({
    mutationFn: (id: string) => pageService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: PagesQueryKeys.findAllEstablishmentPages(),
      });
      toast.success(t('toasts.deleteSuccess'));
      setIsDeleteDialogOpen(false);
    },
  });
  useErrorHandling({ error: deleteError });

  const { mutate: mutateToggleActive, error: toggleActiveError } =
    useMutation({
      mutationFn: pageService.toggleActive,
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: PagesQueryKeys.findAllEstablishmentPages(),
        });
      },
    });
  useErrorHandling({ error: toggleActiveError });

  const {
    data: pages,
    isLoading: isLoadingPages,
    error: pagesError,
  } = useQuery({
    queryKey: PagesQueryKeys.findAllEstablishmentPages(),
    queryFn: async () => {
      const response = await pageService.findAllEstablishmentPages();
      return response.data;
    },
    // Keeps the "Em edição por" badges in step with the edit-lock heartbeat.
    refetchInterval: EDIT_LOCK_HEARTBEAT_INTERVAL_MS,
  });

  const handleCreateSubmit = (data: PagesFormData) => {
    createPage(data, blankPageContent);
  };

  const handleConfirmDelete = () => {
    if (!pageToDelete) return;

    mutateDelete(pageToDelete.id);
  };

  const handleDeleteClick = (page: SimplePage) => {
    setPageToDelete(page);
    setIsDeleteDialogOpen(true);
  };

  const handleToggleActive = (page: SimplePage) => {
    mutateToggleActive({ id: page.id, isActive: !page.isActive });
  };

  return {
    isDialogOpen,
    isCreating,
    createError,
    pagesNumber: pages?.meta.totalItems ?? 0,
    pages,
    isLoadingPages,
    isDeleteDialogOpen,
    isDeleting,
    pageToDelete,
    handleDeleteClick,
    handleConfirmDelete,
    setIsDeleteDialogOpen,
    t,
    setIsDialogOpen,
    handleCreateSubmit,
    handleToggleActive,
  };
};
