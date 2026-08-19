import { PageHeading } from '@/components/page-heading';
import { Badge } from '@/components/ui/badge';
import { getTranslations } from '@/i18n/get-translations';
import { TranslationAdminPagesConstants } from './_constants/translation';
import PagesTabs from './_components/pages-tabs';

export const MAX_PAGES = 5;
export const pages = [];

export default async function PagesPage() {
  const t = await getTranslations(TranslationAdminPagesConstants.path);

  return (
    <div className="flex flex-col gap-8">
      <PageHeading
        size="lg"
        title={t('page.title')}
        description={`${t('page.descriptionPrefix')} ${MAX_PAGES} ${t('page.descriptionSuffix')}`}
        action={
          <Badge variant="neutral" className="h-9 px-3.5 text-sm">
            {pages.length}/{MAX_PAGES}
          </Badge>
        }
      />
      <PagesTabs />
    </div>
  );
}
