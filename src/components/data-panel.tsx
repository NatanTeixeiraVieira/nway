import { cn } from '@/lib/utils';
import { ReactNode } from 'react';

/**
 * The v4 list surface: one white panel holding a filter bar, a continuous
 * table and a footer. Replaces the Card + CardHeader + CardTitle stack, which
 * the design drops in favor of the page heading above the panel.
 */
export function DataPanel({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={cn('bg-card overflow-hidden rounded-xl border', className)}>
      {children}
    </div>
  );
}

export function DataPanelFilters({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={cn(
        'flex flex-wrap items-center gap-2.5 border-b px-6 py-4',
        className,
      )}
    >
      {children}
    </div>
  );
}

export function DataPanelBody({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return <div className={cn('px-6', className)}>{children}</div>;
}

export function DataPanelFooter({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={cn(
        'flex flex-wrap items-center justify-between gap-4 px-6 py-5',
        className,
      )}
    >
      {children}
    </div>
  );
}
