import { pageService } from '@/app/[locale]/establishment/(admin-editor)/admin/pages/editor/[id]/_services/page.service';
import { SimplePage } from '@/app/[locale]/establishment/(admin-editor)/admin/pages/editor/[id]/_types/page';
import { toast } from '@/components/ui/sonner';
import { useErrorHandling } from '@/hooks/use-error-handling';
import { useGetTranslations } from '@/i18n/get-translations';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { PagesQueryKeys } from '../../_constants/query-keys';
import { TranslationAdminPagesConstants } from '../../_constants/translation';
import { PagesFormData } from '../../_types/pages-form-data';
import { usePageSchema } from '../../_validation/page-schema';

export const usePageTabContent = () => {
  const t = useGetTranslations(TranslationAdminPagesConstants.path);

  const { pageSchema } = usePageSchema();

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [pageToDelete, setPageToDelete] = useState<SimplePage | null>(null);

  const router = useRouter();
  const queryClient = useQueryClient();

  const form = useForm<PagesFormData>({
    resolver: zodResolver(pageSchema),
    defaultValues: { menuLabel: '', title: '' },
  });

  const {
    mutate: mutateCreate,
    isPending: isCreating,
    error: createError,
  } = useMutation({
    mutationFn: pageService.create,
    onSuccess: (response) => {
      router.push(`pages/editor/${response.data.id}`);
    },
  });
  useErrorHandling({
    error: createError,
    form,
    fieldMap: {
      PAGE_ALREADY_EXISTS: 'menuLabel',
      PAGE_NAME_ALREADY_EXISTS: 'menuLabel',
    },
  });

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
  });

  const handleSubmit = form.handleSubmit((data) => {
    mutateCreate({
      menuLabel: data.menuLabel,
      title: data.title,
    });
  });

  const handleResetDialog = () => {
    form.reset();
    setIsDialogOpen(false);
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
    form,
    isDialogOpen,
    isCreating,
    pagesNumber: pages?.meta.totalItems ?? 0,
    pages,
    isLoadingPages,
    isDeleteDialogOpen,
    isDeleting,
    pageToDelete,
    handleDeleteClick,
    handleConfirmDelete,
    setIsDeleteDialogOpen,
    handleResetDialog,
    t,
    setIsDialogOpen,
    handleSubmit,
    handleToggleActive,
  };
};
