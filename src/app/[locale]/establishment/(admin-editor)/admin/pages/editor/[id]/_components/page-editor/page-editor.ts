import { PagesQueryKeys } from '@/app/[locale]/establishment/admin/pages/_constants/query-keys';
import { toast } from '@/components/ui/sonner';
import { AppError } from '@/errors/app-error';
import { useEditLock } from '@/hooks/use-edit-lock';
import { useBeforeUnloadGuard } from '@/hooks/use-unsaved-changes-guard';
import { useErrorHandling } from '@/hooks/use-error-handling';
import { useGetTranslations } from '@/i18n/get-translations';
import { ProjectData } from '@grapesjs/studio-sdk';
import { useMutation, useQuery } from '@tanstack/react-query';
import { Editor } from 'grapesjs';
import { useParams } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { pageService } from '../../_services/page.service';
import { PagesEditorPageParams } from '../../page';

// Edits inside the canvas iframe never reach the window listeners that
// track activity, so the editor reports them itself.
const EDITOR_ACTIVITY_EVENTS = ['update', 'component:toggled'];
const LOAD_SETTLE_DELAY_MS = 500;

export const usePageEditor = () => {
  const [editor, setEditor] = useState<Editor | null>(null);
  const [reloadToken, setReloadToken] = useState(0);
  // The editor clears its dirty count as soon as onSave returns, before the
  // request finishes, so a failed save has to be remembered separately.
  const hasFailedSaveRef = useRef(false);
  const tEditLock = useGetTranslations('common.editLock');

  const { id } = useParams<PagesEditorPageParams>();
  const {
    data: page,
    isLoading: isLoadingPage,
    error: pageError,
    refetch: refetchPage,
  } = useQuery({
    queryKey: PagesQueryKeys.findPageById(id),
    queryFn: async () => {
      const response = await pageService.findPageById(id);
      return response.data;
    },
  });
  useErrorHandling({ error: pageError });

  // Loads the freshest content into the editor even when the refetched data
  // is identical (react-query would keep the same reference).
  const reloadPage = async () => {
    await refetchPage();
    setReloadToken((token) => token + 1);
  };

  const editLock = useEditLock({
    resource: { type: 'page', id },
    onTakenOver: (previousHolder) => {
      reloadPage();
      toast.success(
        previousHolder
          ? tEditLock('toasts.released').replace('{name}', previousHolder.name)
          : tEditLock('toasts.releasedGeneric'),
      );
    },
    onResumed: (changed) => {
      if (!changed) return;
      reloadPage();
      toast.info(tEditLock('toasts.reloaded'));
    },
  });

  useEffect(() => {
    if (!page || !editor) return;

    editor?.loadProjectData(page.content);
    hasFailedSaveRef.current = false;

    // GrapesJS counts changes on a debounce, so loading only bumps the dirty
    // count after this effect ends. Clearing right away would still leave the
    // page looking edited.
    const clearTimer = setTimeout(
      () => editor?.clearDirtyCount(),
      LOAD_SETTLE_DELAY_MS,
    );

    return () => clearTimeout(clearTimer);
  }, [page, editor, reloadToken]);

  useBeforeUnloadGuard(
    () => hasFailedSaveRef.current || (editor?.getDirtyCount() ?? 0) > 0,
  );

  useEffect(() => {
    if (!editor) return;

    EDITOR_ACTIVITY_EVENTS.forEach((event) =>
      editor.on(event, editLock.markActive),
    );

    return () =>
      EDITOR_ACTIVITY_EVENTS.forEach((event) =>
        editor.off(event, editLock.markActive),
      );
  }, [editor, editLock.markActive]);

  const {
    mutate: mutateUpdate,
    isPending: isCreating,
    error: updateError,
  } = useMutation({
    mutationFn: (content: ProjectData) =>
      pageService.update({ id, content }, editLock.sessionHeaders),
    onSuccess: () => {
      hasFailedSaveRef.current = false;
      toast.success('Página atualizada com sucesso');
    },
    onError: () => {
      hasFailedSaveRef.current = true;
    },
  });
  useErrorHandling({ error: updateError });

  useEffect(() => {
    if (
      updateError instanceof AppError &&
      updateError.codes.includes('EDIT_LOCK_NOT_HELD')
    ) {
      editLock.verify();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [updateError]);

  const handleSave = (projectData: ProjectData) => {
    mutateUpdate(projectData);
  };

  const handleEditorReady = (editor: Editor) => {
    setEditor(editor);
  };

  return {
    page,
    isLoadingPage,
    editLock,
    isEditorReady: !!editor,
    handleSave,
    handleEditorReady,
  };
};
