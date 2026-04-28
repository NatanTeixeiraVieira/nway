import { cn } from '@/lib/utils';
import NextLink, { LinkProps as NextLinkProps } from 'next/link';
import { ComponentProps } from 'react';

type LinkProps = NextLinkProps &
  ComponentProps<'a'> & {
    animated?: boolean;
  };

export default function Link({
  className,
  animated = true,
  ...rest
}: LinkProps) {
  return (
    <NextLink
      className={cn(
        'text-sm text-muted-foreground opacity-80 hover:opacity-100',
        { 'link-animated': animated },
        className,
      )}
      {...rest}
    />
  );
}
