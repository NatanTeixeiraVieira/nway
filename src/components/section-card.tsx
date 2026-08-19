import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { ReactNode } from 'react';

type Props = {
  title: ReactNode;
  /** Trailing slot in the header row, e.g. a "change" link. */
  action?: ReactNode;
  /** Render the title as the uppercase micro-label instead of a plain heading. */
  eyebrowTitle?: boolean;
  className?: string;
  bodyClassName?: string;
  children: ReactNode;
};

/**
 * The v4 panel: a titled header row separated from the body by a 1px rule.
 * Used by the checkout sections and the order summary.
 */
export function SectionCard({
  title,
  action,
  eyebrowTitle = false,
  className,
  bodyClassName,
  children,
}: Props) {
  return (
    <Card className={cn('gap-0 overflow-hidden py-0', className)}>
      <div className="flex items-center justify-between gap-4 border-b px-5.5 py-4.5">
        <span
          className={
            eyebrowTitle ? 'eyebrow-label' : 'text-[15px] font-semibold'
          }
        >
          {title}
        </span>
        {action}
      </div>
      <div className={cn('px-5.5 py-5', bodyClassName)}>{children}</div>
    </Card>
  );
}
