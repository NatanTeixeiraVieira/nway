import { PagesQueryKeys } from '@/app/[locale]/establishment/admin/pages/_constants/query-keys';
import { toast } from '@/components/ui/sonner';
import { useErrorHandling } from '@/hooks/use-error-handling';
import { ProjectData } from '@grapesjs/studio-sdk';
import { useMutation, useQuery } from '@tanstack/react-query';
import { Editor } from 'grapesjs';
import { useParams } from 'next/navigation';
import { useEffect, useRef } from 'react';
import { pageService } from '../../_services/page.service';
import { PagesEditorPageParams } from '../../page';

export const usePageEditor = () => {
  const editorRef = useRef<Editor>(null);

  const { id } = useParams<PagesEditorPageParams>();

  const {
    data: page,
    isLoading: isLoadingPage,
    error: pageError,
  } = useQuery({
    queryKey: PagesQueryKeys.findPageById(id),
    queryFn: async () => {
      const response = await pageService.findPageById(id);
      return response.data;
    },
  });

  useEffect(() => {
    if (!page) return;

    editorRef.current?.setComponents(page.content);

    if (!Object.keys(page.content).length) {
      editorRef.current?.Pages.getSelected()?.set({
        name: page.title,
        settings: {
          title: page.menuLabel,
        },
      });
    }
  }, [page]);

  const {
    mutate: mutateUpdate,
    isPending: isCreating,
    error: updateError,
  } = useMutation({
    mutationFn: pageService.update,
    onSuccess: () => {
      toast.success('Página atualizada com sucesso');
    },
  });
  useErrorHandling({ error: updateError });

  const handleSave = (projectData: ProjectData) => {
    console.log('🚀 ~ handleSave ~ projectData:', projectData);
    mutateUpdate({ id, content: projectData });
  };

  const handleEditorReady = (editor: Editor) => {
    editorRef.current = editor;

    // Carregar os dados, e se o conteúdo não tiver nada, setar nome e título com base no banco de dados

    // editor.setComponents({});
  };

  return { editorRef, page, handleSave, handleEditorReady };
};
