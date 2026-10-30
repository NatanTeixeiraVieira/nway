'use client';

import { Badge } from '@/components/ui/badge';
import { useGetTranslations } from '@/i18n/get-translations';
import { cn } from '@/lib/utils';

type Props = {
  holderName: string;
  className?: string;
};

export function EditLockBadge({ holderName, className }: Props) {
  const t = useGetTranslations('common.editLock');

  return (
    <Badge variant="warning" className={cn('gap-2', className)}>
      <span className="bg-warning size-1.5 shrink-0 animate-pulse rounded-full" />
      {t('badge').replace('{name}', holderName)}
    </Badge>
  );
}
