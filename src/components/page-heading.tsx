import { cn } from '@/lib/utils';
import { ReactNode } from 'react';

type Props = {
  /** Uppercase micro-label rendered after the short blue rule. */
  eyebrow?: ReactNode;
  title: ReactNode;
  /** Sentence under the title, for screens that explain themselves. */
  description?: ReactNode;
  /** Trailing slot, typically the primary action of the screen. */
  action?: ReactNode;
  size?: 'default' | 'lg';
  className?: string;
};

export function PageHeading({
  eyebrow,
  title,
  description,
  action,
  size = 'default',
  className,
}: Props) {
  return (
    <div
      className={cn(
        'flex flex-wrap items-start justify-between gap-6',
        className,
      )}
    >
      <div className="flex flex-col gap-2.5">
        {eyebrow && (
          <div className="flex items-center gap-2.5">
            <span className="eyebrow-rule" />
            <span className="eyebrow-label">{eyebrow}</span>
          </div>
        )}
        <h1
          className={cn(
            'font-semibold tracking-[-0.04em] leading-none',
            size === 'lg' ? 'text-4xl' : 'text-[32px]',
          )}
        >
          {title}
        </h1>
        {description && (
          <p className="text-muted-foreground max-w-[70ch] text-sm leading-relaxed">
            {description}
          </p>
        )}
      </div>
      {action && <div className="flex items-center gap-2.5">{action}</div>}
    </div>
  );
}
