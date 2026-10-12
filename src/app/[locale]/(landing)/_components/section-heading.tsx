import { cn } from '@/lib/utils';
import { ReactNode } from 'react';

type Props = {
  eyebrow: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  align?: 'start' | 'center';
  className?: string;
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'start',
  className,
}: Props) {
  return (
    <div
      className={cn(
        'flex flex-col gap-3',
        align === 'center' && 'mx-auto items-center text-center',
        className,
      )}
    >
      <span className="eyebrow-label text-primary">{eyebrow}</span>
      <h2 className="max-w-[24ch] text-3xl leading-tight font-semibold tracking-[-0.04em] text-balance sm:text-[38px]">
        {title}
      </h2>
      {description && (
        <p className="text-muted-foreground max-w-[60ch] text-[15px] leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
