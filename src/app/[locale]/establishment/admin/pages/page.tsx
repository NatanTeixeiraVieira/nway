import { PageHeading } from '@/components/page-heading';
import { getTranslations } from '@/i18n/get-translations';
import { TranslationAdminPagesConstants } from './_constants/translation';
import PagesCountBadge from './_components/pages-count-badge';
import PagesTabs from './_components/pages-tabs';

export const MAX_PAGES = 5;

export default async function PagesPage() {
  const t = await getTranslations(TranslationAdminPagesConstants.path);

  return (
    <div className="flex flex-col gap-8">
      <PageHeading
        size="lg"
        title={t('page.title')}
        description={`${t('page.descriptionPrefix')} ${MAX_PAGES} ${t('page.descriptionSuffix')}`}
        action={<PagesCountBadge />}
      />
      <PagesTabs />
    </div>
  );
}
