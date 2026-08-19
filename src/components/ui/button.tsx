import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import * as React from 'react';

import { cn } from '@/lib/utils';

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive cursor-pointer",
  {
    variants: {
      variant: {
        default: 'bg-primary text-primary-foreground hover:bg-primary/90',
        destructive:
          'bg-destructive text-white hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60',
        outline:
          'border bg-card hover:bg-secondary hover:text-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50',
        secondary:
          'bg-secondary text-secondary-foreground hover:bg-secondary/80',
        ghost:
          'hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50',
        link: 'text-primary text-sm opacity-80 hover:opacity-100',
      },
      size: {
        default: 'h-10 px-4 py-2',
        sm: 'h-9 rounded-md gap-1.5 px-3.5',
        lg: 'h-12 rounded-lg px-6 text-[15px]',
        xs: 'h-[30px] rounded-sm gap-1.5 px-3 text-[13px]',
        icon: 'size-10',
        'icon-sm': 'size-9',
        'icon-lg': 'size-11',
        'icon-xs': 'size-7 rounded-sm',
      },
    },
    compoundVariants: [
      {
        variant: 'link',
        class: 'p-0 px-0 py-0 [&_svg]:px-0 h-fit font-normal',
      },
    ],
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
);

export type ButtonProps = React.ComponentProps<'button'> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
    animated?: boolean;
  };

function Button({
  className,
  variant,
  size,
  asChild = false,
  animated = true,
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot : 'button';

  return (
    <Comp
      data-slot="button"
      data-animated={animated}
      className={cn(
        buttonVariants({ variant, size }),
        variant === 'link' && animated && 'link-animated',
        className,
      )}
      {...props}
    />
  );
}

export { Button, buttonVariants };
