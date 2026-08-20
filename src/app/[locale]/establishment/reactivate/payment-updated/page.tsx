import { Icon } from '@/components/icon';
import Link from '@/components/link';
import { getTranslations } from '@/i18n/get-translations';
import { TranslationEstablishmentReactivateConstants } from '../[id]/_constants/translation';

export default async function ReactivatePaymentUpdatedPage() {
  const t = await getTranslations(TranslationEstablishmentReactivateConstants.path);

  return (
    <div className="bg-surface flex min-h-screen items-center justify-center p-6">
      <div className="w-full max-w-[460px]">
        <div className="bg-card flex flex-col items-center gap-3 rounded-xl border p-8 text-center">
          <div className="bg-success-muted mb-1 flex size-12 items-center justify-center rounded-xl">
            <Icon name="CheckCircle2" className="text-success-foreground size-6" />
          </div>
          <h1 className="text-[22px] leading-tight font-semibold tracking-[-0.03em]">
            {t('paymentUpdated.title')}
          </h1>
          <p className="text-muted-foreground text-sm leading-relaxed">
            {t('paymentUpdated.description')}
          </p>
          <Link
            href="/establishment/login"
            className="text-primary mt-2 text-sm"
          >
            {t('success.loginLink')}
          </Link>
        </div>
      </div>
    </div>
  );
}
