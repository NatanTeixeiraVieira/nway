import { BrandMark } from '@/components/brand-mark';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { ReactNode } from 'react';

type Props = {
  /** Uppercase micro-label above the title. */
  eyebrow?: ReactNode;
  title: ReactNode;
  subtitle?: ReactNode;
  /** Rendered under the card body, e.g. a link to the sign-up screen. */
  footer?: ReactNode;
  className?: string;
  children: ReactNode;
};

/** Centered card used by every sign-in / sign-up screen. */
export function AuthShell({
  eyebrow,
  title,
  subtitle,
  footer,
  className,
  children,
}: Props) {
  return (
    <div className="bg-surface flex min-h-screen items-center justify-center p-6">
      <div className={cn('w-full max-w-[460px]', className)}>
        <Card className="gap-7 p-8">
          <div className="flex flex-col gap-3">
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

          {children}
        </Card>

        {footer && (
          <div className="text-muted-foreground mt-5 text-center text-sm">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}
