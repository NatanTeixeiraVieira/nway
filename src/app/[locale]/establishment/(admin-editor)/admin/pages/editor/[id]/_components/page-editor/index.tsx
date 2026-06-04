'use client';

import {
  accordionComponent,
  canvasEmptyState,
  canvasFullSize,
  canvasGridMode,
  flexComponent,
  fsLightboxComponent,
  iconifyComponent,
  layoutSidebarButtons,
  lightGalleryComponent,
  listPagesComponent,
  rteTinyMce,
  swiperComponent,
  tableComponent,
  youtubeAssetProvider,
} from '@grapesjs/studio-sdk-plugins';
import StudioEditor from '@grapesjs/studio-sdk/react';
import '@grapesjs/studio-sdk/style';
import { usePageEditor } from './page-editor';
import { ptBR } from './pt-br';

export default function PageEditor() {
  const { editorRef, handleSave } = usePageEditor();

  return (
    <>
      <StudioEditor
        onReady={(editor) => {
          editorRef.current = editor;
          const page = editor.Pages.getSelected();

          // Carregar os dados, e se o conteúdo não tiver nada, setar nome e título com base no banco de dados
          page?.set({
            name: 'Nome',
            settings: {
              title: 'Titulo',
            },
          });

          // editor.setComponents({});
        }}
        options={{
          pages: {
            add: false,
            duplicate: false,
            remove: false,
            showHomeIcon: false,
          },
          i18n: {
            locales: {
              // Sobrescreve o locale 'en' diretamente com as traduções em pt-BR.
              // Isso funciona porque o GrapesJS usa 'en' como locale padrão e
              // o split('-')[0] de 'pt-BR' é 'pt' — não 'en' — então a forma
              // mais simples e garantida de traduzir é substituir o próprio 'en'.
              en: ptBR,
            },
          },
          plugins: [
            tableComponent.init({}),
            listPagesComponent.init({}),
            fsLightboxComponent.init({}),
            lightGalleryComponent.init({}),
            swiperComponent.init({}),
            iconifyComponent.init({}),
            accordionComponent.init({}),
            flexComponent.init({}),
            rteTinyMce.init({}),
            canvasEmptyState.init({}),
            canvasFullSize.init({}),
            canvasGridMode.init({}),
            layoutSidebarButtons.init({}),
            // As strings do youtubeAssetProvider já estão no ptBR
            // e serão aplicadas ao locale 'en' via messagesAdd
            youtubeAssetProvider.init({}),
          ],
          licenseKey: 'DEMO_LOCALHOST_KEY',
          theme: 'light',
          customTheme: {
            default: {
              colors: {
                global: {
                  background1: 'rgba(245, 248, 250, 1)',
                  background2: 'rgba(230, 240, 250, 1)',
                  background3: 'rgba(255, 255, 255, 1)',
                  backgroundHover: 'rgba(225, 235, 245, 1)',
                  text: 'rgba(30, 42, 53, 1)',
                  border: 'rgba(200, 220, 240, 1)',
                  focus: 'rgba(100, 160, 255, 0.8)',
                  placeholder: 'rgba(140, 160, 180, 1)',
                },
                primary: {
                  background1: '#529bf0',
                  background3: '#82b8f5',
                  backgroundHover: '#3182e3',
                  text: 'rgba(255, 255, 255, 1)',
                },
                component: {
                  background1: 'rgba(180, 220, 250, 1)',
                  background2: 'rgba(140, 190, 240, 1)',
                  background3: 'rgba(100, 160, 230, 1)',
                  text: 'rgba(30, 42, 53, 1)',
                },
                selector: {
                  background1: 'rgba(90, 150, 230, 1)',
                  background2: 'rgba(160, 200, 250, 1)',
                  text: 'rgba(255, 255, 255, 1)',
                },
                symbol: {
                  background1: '#529bf0',
                  background2: '#4a8de6',
                  background3: '#407fdb',
                  text: 'rgba(255, 255, 255, 1)',
                },
              },
            },
          },
          project: {
            type: 'web',
            default: {},
          },
          assets: {
            storageType: 'self',
            onUpload: async ({ files }) => {
              const body = new FormData();
              for (const file of files) body.append('files', file);
              const response = await fetch('ASSETS_UPLOAD_URL', {
                method: 'POST',
                body,
              });
              return await response.json();
            },
            onDelete: async ({ assets }) => {
              await fetch('ASSETS_DELETE_URL', {
                method: 'DELETE',
                body: JSON.stringify(assets),
              });
            },
          },
          storage: {
            type: 'self',
            onSave: async ({ project }) => {
              handleSave(project);
            },
            onLoad: async () => {
              throw new Error();
              return {
                project: JSON.parse(localStorage.getItem('projectData') ?? ''),
              };
            },
            autosaveChanges: 100,
            autosaveIntervalMs: 10000,
          },
        }}
      />
    </>
  );
}
