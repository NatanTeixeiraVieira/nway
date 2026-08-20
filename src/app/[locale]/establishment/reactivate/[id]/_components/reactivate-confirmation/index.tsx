'use client';

import { Icon } from '@/components/icon';
import Link from '@/components/link';
import { useReactivateConfirmation } from './reactivate-confirmation';

type Props = {
  establishmentId: string;
};

export default function ReactivateConfirmation({ establishmentId }: Props) {
  const { t, hasToken, isPending, isSuccess, isError, status } =
    useReactivateConfirmation(establishmentId);

  return (
    <div className="bg-surface flex min-h-screen items-center justify-center p-6">
      <div className="w-full max-w-[460px]">
        <div className="bg-card flex flex-col items-center gap-3 rounded-xl border p-8 text-center">
          {(!hasToken || isError) && (
            <>
              <div className="bg-destructive-muted mb-1 flex size-12 items-center justify-center rounded-xl">
                <Icon name="XCircle" className="text-destructive-strong size-6" />
              </div>
              <h1 className="text-[22px] leading-tight font-semibold tracking-[-0.03em]">
                {t('error.title')}
              </h1>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {t('error.description')}
              </p>
            </>
          )}

          {hasToken && (isPending || (isSuccess && status === 'payment_required')) && (
            <>
              <div className="bg-accent mb-1 flex size-12 items-center justify-center rounded-xl">
                <Icon name="Loader2" className="text-primary size-6 animate-spin" />
              </div>
              <h1 className="text-[22px] leading-tight font-semibold tracking-[-0.03em]">
                {t('loading.title')}
              </h1>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {t('loading.description')}
              </p>
            </>
          )}

          {isSuccess && status === 'active' && (
            <>
              <div className="bg-success-muted mb-1 flex size-12 items-center justify-center rounded-xl">
                <Icon name="CheckCircle2" className="text-success-foreground size-6" />
              </div>
              <h1 className="text-[22px] leading-tight font-semibold tracking-[-0.03em]">
                {t('success.title')}
              </h1>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {t('success.description')}
              </p>
              <Link
                href="/establishment/login"
                className="text-primary mt-2 text-sm"
              >
                {t('success.loginLink')}
              </Link>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
