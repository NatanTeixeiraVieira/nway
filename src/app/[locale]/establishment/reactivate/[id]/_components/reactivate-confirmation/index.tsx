'use client';

import Link from '@/components/link';
import { CheckCircle2, Loader2, XCircle } from 'lucide-react';
import { useReactivateConfirmation } from './reactivate-confirmation';

type Props = {
  establishmentId: string;
};

export default function ReactivateConfirmation({ establishmentId }: Props) {
  const { t, hasToken, isPending, isSuccess, isError, status } =
    useReactivateConfirmation(establishmentId);

  return (
    <div className="min-h-screen bg-muted flex items-center justify-center p-4">
      <div className="w-full max-w-lg">
        <div className="bg-card flex flex-col items-center rounded-lg shadow-sm p-8 text-center">
          {(!hasToken || isError) && (
            <>
              <XCircle className="size-10 text-destructive mb-4" />
              <h1 className="text-xl font-semibold text-card-foreground mb-2">
                {t('error.title')}
              </h1>
              <p className="text-sm text-muted-foreground">
                {t('error.description')}
              </p>
            </>
          )}

          {hasToken && (isPending || (isSuccess && status === 'payment_required')) && (
            <>
              <Loader2 className="size-10 text-primary animate-spin mb-4" />
              <h1 className="text-xl font-semibold text-card-foreground mb-2">
                {t('loading.title')}
              </h1>
              <p className="text-sm text-muted-foreground">
                {t('loading.description')}
              </p>
            </>
          )}

          {isSuccess && status === 'active' && (
            <>
              <CheckCircle2 className="size-10 text-green-600 mb-4" />
              <h1 className="text-xl font-semibold text-card-foreground mb-2">
                {t('success.title')}
              </h1>
              <p className="text-sm text-muted-foreground mb-6">
                {t('success.description')}
              </p>
              <Link href="/establishment/login" className="text-primary text-sm">
                {t('success.loginLink')}
              </Link>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
