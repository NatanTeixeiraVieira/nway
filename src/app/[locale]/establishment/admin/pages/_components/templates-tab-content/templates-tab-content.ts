import { pageService } from '@/app/[locale]/establishment/(admin-editor)/admin/pages/editor/[id]/_services/page.service';
import { useGetTranslations } from '@/i18n/get-translations';
import { useQuery } from '@tanstack/react-query';
import { useState } from 'react';
import { PagesQueryKeys } from '../../_constants/query-keys';
import { PAGE_TEMPLATES } from '../../_constants/page-templates';
import { TranslationAdminPagesConstants } from '../../_constants/translation';
import { MAX_PAGES } from '../../page';
import { useCreatePage } from '../../_hooks/use-create-page';
import { PageTemplate } from '../../_types/page-template';
import { PagesFormData } from '../../_types/pages-form-data';

export const useTemplatesTabContent = () => {
  const t = useGetTranslations(TranslationAdminPagesConstants.path);

  const [previewTemplate, setPreviewTemplate] = useState<PageTemplate | null>(
    null,
  );
  const [templateToCreate, setTemplateToCreate] = useState<PageTemplate | null>(
    null,
  );

  const { data: pages, isLoading: isLoadingPages } = useQuery({
    queryKey: PagesQueryKeys.findAllEstablishmentPages(),
    queryFn: async () => {
      const response = await pageService.findAllEstablishmentPages();
      return response.data;
    },
  });

  const { createPage, isSubmitting, createError } = useCreatePage(() =>
    setTemplateToCreate(null),
  );

  const handlePreview = (template: PageTemplate) => {
    setPreviewTemplate(template);
  };

  const handleUseTemplate = (template: PageTemplate) => {
    setPreviewTemplate(null);
    setTemplateToCreate(template);
  };

  const handleCreateSubmit = (data: PagesFormData) => {
    if (!templateToCreate) return;
    createPage(data, templateToCreate.content);
  };

  const pagesNumber = pages?.meta.totalItems ?? 0;
  const isLimitReached = isLoadingPages || pagesNumber >= MAX_PAGES;

  return {
    t,
    templates: PAGE_TEMPLATES,
    isLimitReached,
    previewTemplate,
    templateToCreate,
    isFormDialogOpen: !!templateToCreate,
    isSubmitting,
    createError,
    handlePreview,
    handleUseTemplate,
    handleCreateSubmit,
    setPreviewTemplate,
    setTemplateToCreate,
  };
};
