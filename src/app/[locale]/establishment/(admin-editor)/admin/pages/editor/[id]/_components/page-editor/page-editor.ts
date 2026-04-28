import { useErrorHandling } from '@/hooks/use-error-handling';
import { ProjectData } from '@grapesjs/studio-sdk';
import { useMutation } from '@tanstack/react-query';
import { Editor } from 'grapesjs';
import { useRef } from 'react';
import { pageService } from '../../_services/page.service';

export const usePageEditor = () => {
  const editorRef = useRef<Editor>(null);

  const {
    mutate: mutateCreate,
    isPending: isCreating,
    error: createError,
  } = useMutation({
    mutationFn: pageService.create,
    onSuccess: () => {},
  });
  useErrorHandling({ error: createError });

  const handleSave = (projectData: ProjectData) => {
    console.log('🚀 ~ handleSave ~ projectData:', projectData);
    // mutateCreate({
    //   content: projectData,
    //   menuLabel: 'menuLabel',
    //   title: 'title',
    // });
  };

  return { editorRef, handleSave };
};
