import { UpdatePageRequest } from '@/app/[locale]/establishment/(admin-editor)/admin/pages/editor/[id]/_types/page';
import {
  editLockService,
  editSessionHeaders,
  getEditSessionId,
} from '@/services/edit-lock.service';
import { pageService } from '@/app/[locale]/establishment/(admin-editor)/admin/pages/editor/[id]/_services/page.service';
import { AppError } from '@/errors/app-error';
import { useErrorHandling } from '@/hooks/use-error-handling';
import { ProjectData } from '@grapesjs/studio-sdk';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { PagesQueryKeys } from '../_constants/query-keys';
import { applyPageMetadata } from '../_utils/apply-page-metadata';
import { PagesFormData } from '../_types/pages-form-data';

export const useCreatePage = (onCreated?: () => void) => {
  const queryClient = useQueryClient();

  const {
    mutate: mutateSetContent,
    isPending: isSettingContent,
    error: setContentError,
  } = useMutation({
    // Saving content needs the page's edit lock. Nobody else can be editing
    // a page created a moment ago, so it's taken just for this save and given
    // back before the editor tab (a session of its own) opens.
    mutationFn: async (data: UpdatePageRequest) => {
      const sessionId = getEditSessionId();
      const resource = { type: 'page', id: data.id } as const;

      const lock = await editLockService.acquire(resource, sessionId);
      if (!lock.acquired) {
        throw new AppError(409, 'Conflict', 'EDIT_LOCK_NOT_HELD');
      }

      try {
        return await pageService.update(data, editSessionHeaders(sessionId));
      } finally {
        await editLockService.release(resource, sessionId).catch(() => {});
      }
    },
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({
        queryKey: PagesQueryKeys.findAllEstablishmentPages(),
      });
      onCreated?.();
      window.open(`pages/editor/${variables.id}`, '_blank');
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
