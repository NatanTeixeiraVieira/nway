import { pageService } from '@/app/[locale]/establishment/(admin-editor)/admin/pages/editor/[id]/_services/page.service';
import { useErrorHandling } from '@/hooks/use-error-handling';
import { ProjectData } from '@grapesjs/studio-sdk';
import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { applyPageMetadata } from '../_utils/apply-page-metadata';
import { PagesFormData } from '../_types/pages-form-data';

export const useCreatePage = () => {
  const router = useRouter();

  const {
    mutate: mutateSetContent,
    isPending: isSettingContent,
    error: setContentError,
  } = useMutation({
    mutationFn: pageService.update,
    onSuccess: (_data, variables) => {
      router.push(`pages/editor/${variables.id}`);
    },
  });
  useErrorHandling({ error: setContentError });

  const {
    mutate: mutateCreate,
    isPending: isCreating,
    error: createError,
  } = useMutation({
    mutationFn: pageService.create,
  });

  const createPage = (data: PagesFormData, baseContent: ProjectData) => {
    mutateCreate(
      { title: data.title, menuLabel: data.menuLabel },
      {
        onSuccess: (response) => {
          const content = applyPageMetadata(baseContent, {
            name: data.title,
            title: data.menuLabel,
          });
          mutateSetContent({ id: response.data.id, content });
        },
      },
    );
  };

  return {
    createPage,
    isSubmitting: isCreating || isSettingContent,
    createError,
  };
};
