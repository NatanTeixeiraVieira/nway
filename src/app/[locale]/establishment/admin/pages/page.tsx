import { Badge } from '@/components/ui/badge';
import { getTranslations } from '@/i18n/get-translations';
import { TranslationAdminPagesConstants } from './_constants/translation';
import PagesTabs from './_components/pages-tabs';

export const MAX_PAGES = 5;
export const pages = [];

export default async function PagesPage() {
  const t = await getTranslations(TranslationAdminPagesConstants.path);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">{t('page.title')}</h1>
          <p className="text-muted-foreground mt-2">
            {t('page.descriptionPrefix')} {MAX_PAGES}{' '}
            {t('page.descriptionSuffix')}
          </p>
        </div>
        <Badge variant="secondary" className="text-lg px-4 py-2">
          {pages.length}/{MAX_PAGES}
        </Badge>
      </div>
      <PagesTabs />
    </div>
  );
}
