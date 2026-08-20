'use client';

import Link from '@/components/link';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { useGetTranslations } from '@/i18n/get-translations';
import { useCookieConsentStore } from '@/store/cookie-consent-store';
import { usePathname } from 'next/navigation';
import { useEffect } from 'react';
import { acknowledgeCookies, hasAcknowledgedCookies } from './consent-cookie';

/** The GrapesJS editor is a full-screen canvas; a floating card fights it. */
const EDITOR_PATH_FRAGMENT = '/admin/pages/editor/';

/**
 * Informational cookie notice (LGPD art. 9). The platform sets only strictly
 * necessary cookies — session/auth, in-progress form state, UI preference and
 * locale — so there is nothing to opt out of and nothing to block: this is a
 * transparency notice with a single acknowledgement, not a consent gate.
 */
export default function CookieConsent() {
  const t = useGetTranslations('common.cookieConsent');
  const pathname = usePathname();

  const isOpen = useCookieConsentStore((state) => state.isOpen);
  const open = useCookieConsentStore((state) => state.open);
  const close = useCookieConsentStore((state) => state.close);

  useEffect(() => {
    if (!hasAcknowledgedCookies()) {
      open();
    }
  }, [open]);

  const handleAcknowledge = () => {
    acknowledgeCookies();
    close();
  };

  if (!isOpen || pathname.includes(EDITOR_PATH_FRAGMENT)) {
    return null;
  }

  return (
    <Card
      role="region"
      aria-label={t('regionLabel')}
      className="animate-in fade-in slide-in-from-bottom-4 fixed bottom-4 left-4 z-50 max-w-[420px] gap-3.5 p-5 shadow-lg duration-500 max-sm:right-4 max-sm:left-4 max-sm:max-w-none"
    >
      <div className="flex items-center gap-2.5">
        <span className="eyebrow-rule" />
        <span className="eyebrow-label">{t('eyebrow')}</span>
      </div>

      <h2 className="text-[15px] leading-none font-semibold tracking-[-0.02em]">
        {t('title')}
      </h2>

      <p className="text-muted-foreground text-sm leading-relaxed">
        {t('description')}
      </p>

      <Separator />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Link href="/privacy" className="text-primary self-start">
          {t('policyLink')}
        </Link>

        <Button
          size="sm"
          onClick={handleAcknowledge}
          className="w-full sm:w-auto"
        >
          {t('acknowledge')}
        </Button>
      </div>
    </Card>
  );
}
