import { AuthHeader } from '@/components/auth-header';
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
          <AuthHeader eyebrow={eyebrow} title={title} subtitle={subtitle} />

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
