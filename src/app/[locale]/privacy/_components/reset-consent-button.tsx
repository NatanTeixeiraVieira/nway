'use client';

import { forgetCookiesAcknowledgement } from '@/components/cookie-consent/consent-cookie';
import { Button } from '@/components/ui/button';
import { useGetTranslations } from '@/i18n/get-translations';
import { useCookieConsentStore } from '@/store/cookie-consent-store';
import { TranslationPrivacyConstants } from '../_constants/translation';

/**
 * Brings the cookie notice back. There is nothing to toggle — every cookie the
 * platform sets is strictly necessary — so "reviewing the choice" means seeing
 * the notice again, which is what this does.
 */
export default function ResetConsentButton() {
  const t = useGetTranslations(TranslationPrivacyConstants.path);
  const open = useCookieConsentStore((state) => state.open);

  const handleReset = () => {
    forgetCookiesAcknowledgement();
    open();
  };

  return (
    <Button variant="outline" size="sm" onClick={handleReset}>
      {t('yourChoices.action')}
    </Button>
  );
}
