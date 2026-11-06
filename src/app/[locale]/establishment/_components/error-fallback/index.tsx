'use client';

import { Button } from '@/components/ui/button';
import { establishmentRedirectWhenAuthenticated } from '@/constants/redirects';
import { useGetTranslations } from '@/i18n/get-translations';
import { useRouter } from '@/i18n/navigation';
import { ErrorBoundary } from '@/types/utils';
import { startTransition } from 'react';

type Props = Pick<ErrorBoundary, 'reset'>;

export default function ErrorFallback({ reset }: Props) {
  const t = useGetTranslations('establishment.error');
  const router = useRouter();

  // refresh() re-runs the server components too, so a retry also recovers from
  // an error thrown while rendering on the server.
  const handleRetry = () => {
    startTransition(() => {
      router.refresh();
      reset();
    });
  };

  const handleBackToPanel = () => {
    startTransition(() => {
      router.replace(establishmentRedirectWhenAuthenticated);
      router.refresh();
      reset();
    });
  };

  return (
    <div className="flex flex-col items-center gap-6 py-16 text-center">
      <div className="flex flex-col gap-2">
        <h1 className="text-lg font-semibold">{t('title')}</h1>
        <p className="text-muted-foreground text-sm">{t('description')}</p>
      </div>
      <div className="flex flex-wrap justify-center gap-3">
        <Button type="button" onClick={handleRetry}>
          {t('retry')}
        </Button>
        <Button type="button" variant="outline" onClick={handleBackToPanel}>
          {t('backToPanel')}
        </Button>
      </div>
    </div>
  );
}
