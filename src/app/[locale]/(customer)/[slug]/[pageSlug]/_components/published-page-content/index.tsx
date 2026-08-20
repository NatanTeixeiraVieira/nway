'use client';

import { Skeleton } from '@/components/ui/skeleton';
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
import { sanitizeCss } from '@/utils/sanitize-css';
import { useQuery } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import { establishmentPublicService } from '../../../_services/establishment-public.service';
import { pagePublicService } from '../../../_services/page-public.service';

type Props = {
  slug: string;
  pageSlug: string;
};

export default function PublishedPageContent({ slug, pageSlug }: Props) {
  const { data: page, isLoading } = useQuery({
    queryKey: ['published-page', slug, pageSlug],
    queryFn: async () => {
      const { data: establishment } =
        await establishmentPublicService.findBySlug(slug);
      const { data: publishedPage } =
        await pagePublicService.findPublishedPageBySlug(
          establishment.id,
          pageSlug,
        );

      return publishedPage;
    },
  });

  const [html, setHtml] = useState<{ __html: string } | null>(null);
  const [css, setCss] = useState('');

  useEffect(() => {
    if (!page?.content) return;

    let cancelled = false;

    (async () => {
      const [{ default: grapesjs }, { createStudioHeadlessEditor }, { default: DOMPurify }] =
        await Promise.all([
          import('grapesjs'),
          import('@grapesjs/studio-sdk'),
          import('dompurify'),
        ]);

      const editor = await createStudioHeadlessEditor({
        gjsScript: grapesjs,
        // Falls back to the demo key so local development keeps working;
        // a real deployment must set the env var.
        licenseKey:
          process.env.NEXT_PUBLIC_GRAPESJS_LICENSE_KEY ?? 'DEMO_LOCALHOST_KEY',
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
          youtubeAssetProvider.init({}),
        ],
        projectData: page.content,
      });

      if (cancelled) return;

      setHtml({ __html: DOMPurify.sanitize(editor.getHtml()) });
      setCss(sanitizeCss(editor.getCss() ?? ''));
    })();

    return () => {
      cancelled = true;
    };
  }, [page]);

  if (isLoading || !html) {
    return <Skeleton className="m-6 h-64 w-full" />;
  }

  return (
    <div className="published-page-content">
      <style>{css}</style>
      <div dangerouslySetInnerHTML={html} />
    </div>
  );
}
