import { getTranslations } from '@/i18n/get-translations';
import EstablishmentsContent from './_components/establishments-content';
import { TranslationSuperAdminEstablishmentsConstants } from './_constants/translation';

export default async function SuperAdminEstablishmentsPage() {
  const t = await getTranslations(
    TranslationSuperAdminEstablishmentsConstants.path,
  );

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">{t('page.title')}</h1>
      <EstablishmentsContent />
    </div>
  );
}
