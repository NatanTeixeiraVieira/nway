'use client';

import { Icon } from '@/components/icon';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import { ComponentProps } from 'react';

type Props = ComponentProps<typeof Input> & {
  containerClassName?: string;
};

/** Input with the leading search glyph, shared by every list screen. */
export function SearchField({
  className,
  containerClassName,
  ...props
}: Props) {
  return (
    <div className={cn('relative w-full sm:w-[300px]', containerClassName)}>
      <Icon
        name="Search"
        className="text-muted-foreground-soft pointer-events-none absolute top-1/2 left-3.5 z-10 size-[15px] -translate-y-1/2"
      />
      <Input className={cn('pl-10', className)} {...props} />
    </div>
  );
}
