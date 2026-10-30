'use client';

import { Icon } from '@/components/icon';
import { Button } from '@/components/ui/button';
import { EDIT_LOCK_IDLE_WARNING_MS } from '@/constants/edit-lock';
import { EditLockStatus } from '@/hooks/use-edit-lock';
import { useGetTranslations } from '@/i18n/get-translations';
import { cn } from '@/lib/utils';
import { EditLockHolder } from '@/services/edit-lock.service';
import { ReactNode, useEffect, useState } from 'react';

type Props = {
  status: EditLockStatus;
  holder: EditLockHolder | null;
  idleExpiresAt: Date | null;
  onRetry: () => void;
  /** Extra action next to the retry button (e.g. "back to pages"). */
  secondaryAction?: ReactNode;
  className?: string;
};

const formatRemaining = (remainingMs: number) => {
  const totalSeconds = Math.max(0, Math.floor(remainingMs / 1000));
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;

  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
};

const useRemainingMs = (deadline: Date | null) => {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    if (!deadline) return;

    const interval = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(interval);
  }, [deadline]);

  return deadline ? deadline.getTime() - now : null;
};

/**
 * Inline notice for an item someone else is editing, an expired edit
 * session, or a session about to expire from inactivity. Renders nothing
 * while this tab is simply editing.
 */
export function EditLockNotice({
  status,
  holder,
  idleExpiresAt,
  onRetry,
  secondaryAction,
  className,
}: Props) {
  const t = useGetTranslations('common.editLock');
  const remainingMs = useRemainingMs(status === 'held' ? idleExpiresAt : null);

  const isIdleWarning =
    status === 'held' &&
    remainingMs !== null &&
    remainingMs <= EDIT_LOCK_IDLE_WARNING_MS;

  if (status !== 'locked' && status !== 'lost' && !isIdleWarning) return null;

  const holderName = holder?.name ?? '';

  const content =
    status === 'locked'
      ? holder?.sameCollaborator
        ? {
            title: t('locked.sameCollaboratorTitle'),
            description: t('locked.sameCollaboratorDescription'),
            action: t('locked.retry'),
          }
        : {
            title: t('locked.title').replace('{name}', holderName),
            description: t('locked.description').replace('{name}', holderName),
            action: t('locked.retry'),
          }
      : status === 'lost'
        ? {
            title: t('lost.title'),
            description: t('lost.description'),
            action: t('lost.resume'),
          }
        : {
            title: t('idle.title').replace(
              '{time}',
              formatRemaining(remainingMs ?? 0),
            ),
            description: t('idle.description'),
            action: null,
          };

  return (
    <div
      role="status"
      className={cn(
        'border-warning/40 bg-warning-muted flex items-start gap-3 rounded-md border p-3',
        className,
      )}
    >
      <Icon
        name={isIdleWarning ? 'Clock' : 'Lock'}
        className="text-warning-foreground mt-0.5 size-4 shrink-0"
      />
      <div className="flex-1 space-y-1">
        <p className="text-warning-foreground font-medium">{content.title}</p>
        <p className="text-muted-foreground text-sm">{content.description}</p>
        {(content.action || secondaryAction) && (
          <div className="flex flex-wrap gap-2 pt-2">
            {content.action && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={onRetry}
              >
                {content.action}
              </Button>
            )}
            {secondaryAction}
          </div>
        )}
      </div>
    </div>
  );
}
