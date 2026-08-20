'use client';

import { Icon } from '@/components/icon';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { useGetTranslations } from '@/i18n/get-translations';
import { useEffect, useRef, useState } from 'react';
import { TranslationAdminPagesConstants } from '../../_constants/translation';
import { PageTemplate } from '../../_types/page-template';
import { sanitizeCss } from '@/utils/sanitize-css';

const MIN_PREVIEW_HEIGHT = 320;

type TemplatePreviewModalProps = {
  template: PageTemplate | null;
  disabled: boolean;
  onOpenChange: (open: boolean) => void;
  onUseTemplate: (template: PageTemplate) => void;
};

export default function TemplatePreviewModal({
  template,
  disabled,
  onOpenChange,
  onUseTemplate,
}: TemplatePreviewModalProps) {
  const t = useGetTranslations(TranslationAdminPagesConstants.path);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [previewHeight, setPreviewHeight] = useState(MIN_PREVIEW_HEIGHT);
  const [previewDocument, setPreviewDocument] = useState<string | null>(null);

  useEffect(() => {
    if (!template) {
      setPreviewDocument(null);
      return;
    }

    let cancelled = false;

    (async () => {
      const { default: DOMPurify } = await import('dompurify');
      const bodyInnerHtml = template.previewHtml
        .replace(/^<body[^>]*>/i, '')
        .replace(/<\/body>\s*$/i, '');
      const sanitizedBody = DOMPurify.sanitize(bodyInnerHtml);

      if (cancelled) return;
      setPreviewDocument(
        `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8" /><style>${sanitizeCss(template.previewCss)}</style></head><body>${sanitizedBody}</body></html>`,
      );
    })();

    return () => {
      cancelled = true;
    };
  }, [template]);

  useEffect(() => {
    const iframe = iframeRef.current;
    if (!iframe || !previewDocument) return;

    let resizeObserver: ResizeObserver | null = null;

    // The dialog (and therefore the iframe) can change width after the
    // content already loaded — e.g. the viewport resizes, or dev tools
    // open/close — which reflows the text inside the iframe and changes its
    // real content height. `onLoad` only fires once per document load, so a
    // ResizeObserver on the iframe's own content is what keeps `previewHeight`
    // correct afterwards; without it the outer dialog scroll goes stale and
    // part of the content becomes unreachable until the modal is reopened.
    const attachResizeObserver = () => {
      const doc = iframe.contentWindow?.document;
      if (doc?.readyState !== 'complete') return;

      resizeObserver?.disconnect();
      resizeObserver = new ResizeObserver(() => {
        const contentHeight = doc.documentElement.scrollHeight;
        if (contentHeight) {
          setPreviewHeight(Math.max(contentHeight, MIN_PREVIEW_HEIGHT));
        }
      });
      resizeObserver.observe(doc.documentElement);
    };

    attachResizeObserver();
    iframe.addEventListener('load', attachResizeObserver);

    return () => {
      iframe.removeEventListener('load', attachResizeObserver);
      resizeObserver?.disconnect();
    };
  }, [previewDocument]);

  const handleOpenChange = (open: boolean) => {
    if (!open) setPreviewHeight(MIN_PREVIEW_HEIGHT);
    onOpenChange(open);
  };

  return (
    <Dialog open={!!template} onOpenChange={handleOpenChange}>
      <DialogContent className="max-w-4xl! max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {template?.name} — {t('templates.previewModal.title')}
          </DialogTitle>
        </DialogHeader>

        {template && previewDocument && (
          <iframe
            ref={iframeRef}
            title={template.name}
            srcDoc={previewDocument}
            sandbox="allow-same-origin"
            className="w-full block rounded-md border shrink-0"
            style={{ height: previewHeight + 1 }}
          />
        )}

        <DialogFooter>
          <Button
            type="button"
            variant="outline"
            onClick={() => handleOpenChange(false)}
          >
            {t('cancel')}
          </Button>
          <Button
            type="button"
            disabled={disabled}
            onClick={() => template && onUseTemplate(template)}
          >
            <Icon name="Plus" className="w-4 h-4 mr-2" />
            {t('templates.useTemplateButton')}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
