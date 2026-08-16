import Link from '@/components/link';
import { getTranslations } from '@/i18n/get-translations';
import { CheckCircle2 } from 'lucide-react';
import { TranslationEstablishmentReactivateConstants } from '../[id]/_constants/translation';

export default async function ReactivatePaymentUpdatedPage() {
  const t = await getTranslations(TranslationEstablishmentReactivateConstants.path);

  return (
    <div className="min-h-screen bg-muted flex items-center justify-center p-4">
      <div className="w-full max-w-lg">
        <div className="bg-card flex flex-col items-center rounded-lg shadow-sm p-8 text-center">
          <CheckCircle2 className="size-10 text-green-600 mb-4" />
          <h1 className="text-xl font-semibold text-card-foreground mb-2">
            {t('paymentUpdated.title')}
          </h1>
          <p className="text-sm text-muted-foreground mb-6">
            {t('paymentUpdated.description')}
          </p>
          <Link href="/establishment/login" className="text-primary text-sm">
            {t('success.loginLink')}
          </Link>
        </div>
      </div>
    </div>
  );
}
