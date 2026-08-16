import { getTranslations } from '@/i18n/get-translations';
import { XCircle } from 'lucide-react';
import { TranslationEstablishmentReactivateConstants } from '../[id]/_constants/translation';

export default async function ReactivatePaymentFailedPage() {
  const t = await getTranslations(TranslationEstablishmentReactivateConstants.path);

  return (
    <div className="min-h-screen bg-muted flex items-center justify-center p-4">
      <div className="w-full max-w-lg">
        <div className="bg-card flex flex-col items-center rounded-lg shadow-sm p-8 text-center">
          <XCircle className="size-10 text-destructive mb-4" />
          <h1 className="text-xl font-semibold text-card-foreground mb-2">
            {t('paymentFailed.title')}
          </h1>
          <p className="text-sm text-muted-foreground">
            {t('paymentFailed.description')}
          </p>
        </div>
      </div>
    </div>
  );
}
