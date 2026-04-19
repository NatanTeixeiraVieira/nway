'use client';

import { useGetTranslations } from '@/i18n/get-translations';
import { TranslationRegisterSuccessConstants } from './_constants/translation';

export default function SuccessPage() {
  const t = useGetTranslations(TranslationRegisterSuccessConstants.path);

  return <>{t('success.title')}</>;
}
