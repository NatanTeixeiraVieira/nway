import { pageService } from '@/app/[locale]/establishment/(admin-editor)/admin/pages/editor/[id]/_services/page.service';
import { useErrorHandling } from '@/hooks/use-error-handling';
import { useGetTranslations } from '@/i18n/get-translations';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQuery } from '@tanstack/react-query';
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

  const router = useRouter();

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
  useErrorHandling({ error: createError });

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

  const form = useForm<PagesFormData>({
    resolver: zodResolver(pageSchema),
    defaultValues: { menuLabel: '', title: '' },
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

  return {
    form,
    isDialogOpen,
    isCreating,
    pagesNumber: pages?.meta.totalItems ?? 0,
    pages,
    isLoadingPages,
    handleResetDialog,
    t,
    setIsDialogOpen,
    handleSubmit,
  };
};
