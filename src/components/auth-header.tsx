import { BrandMark } from '@/components/brand-mark';
import { cn } from '@/lib/utils';
import { ReactNode } from 'react';

type Props = {
  /** Uppercase micro-label above the title. */
  eyebrow?: ReactNode;
  title: ReactNode;
  subtitle?: ReactNode;
  className?: string;
};

/** Logo + eyebrow + title + subtitle — header used by every auth screen. */
export function AuthHeader({ eyebrow, title, subtitle, className }: Props) {
  return (
    <div className={cn('flex flex-col items-center gap-3 text-center', className)}>
      <BrandMark className="mb-1 size-11" />

      {eyebrow && (
        <div className="flex items-center gap-2.5">
          <span className="eyebrow-rule" />
          <span className="eyebrow-label">{eyebrow}</span>
        </div>
      )}

      <h1 className="text-[26px] leading-tight font-semibold tracking-[-0.035em]">
        {title}
      </h1>

      {subtitle && (
        <p className="text-muted-foreground text-sm leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
