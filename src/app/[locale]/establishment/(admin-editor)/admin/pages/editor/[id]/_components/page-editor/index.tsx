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
import grapesjs from 'grapesjs';
import { Loader2 } from 'lucide-react';
import { usePageEditor } from './page-editor';
import { ptBR } from './pt-br';

export default function PageEditor() {
  const { page, isLoadingPage, handleSave, handleEditorReady } =
    usePageEditor();

  if (isLoadingPage || !page) {
    return (
      <div className="flex h-screen w-full items-center justify-center">
        <Loader2 className="size-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  return (
    <>
      <StudioEditor
        onReady={handleEditorReady}
        options={{
          // Avoids loading grapesjs itself from the SDK's default jsdelivr
          // CDN, which the app's CSP (next.config.ts) blocks by design.
          gjsScript: grapesjs,
          gjsStyle: '/grapesjs/grapes.min.css',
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
          // Falls back to the demo key so local development keeps working;
          // a real deployment must set the env var.
          licenseKey:
            process.env.NEXT_PUBLIC_GRAPESJS_LICENSE_KEY ??
            'DEMO_LOCALHOST_KEY',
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
            default: page.content,
          },
          storage: {
            type: 'self',
            onSave: async ({ project }) => {
              handleSave(project);
            },
            onLoad: async () => {
              return { project: page.content };
            },
            autosaveChanges: Number.MAX_SAFE_INTEGER,
          },
        }}
      />
    </>
  );
}
