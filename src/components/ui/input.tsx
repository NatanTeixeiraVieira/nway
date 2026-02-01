import { cn } from '@/lib/utils';
import { Options, withMask } from 'use-mask-input';

type InputProps = React.ComponentProps<'input'> & {
  mask?: string | string[];
  maskOptions?: Options;
};

function Input({
  className,
  mask,
  maskOptions,
  placeholder,
  type,
  ...props
}: InputProps) {
  const maskProps = mask
    ? {
        ref: withMask(mask, {
          placeholder: '',
          showMaskOnFocus: false,
          showMaskOnHover: false,
          autoUnmask: true,
          jitMasking: true,
          ...maskOptions,
        }),
      }
    : {};

  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        'border-input h-9 w-full min-w-0 rounded-md border bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none',
        'placeholder:text-muted-foreground',
        'selection:bg-primary selection:text-primary-foreground',
        'dark:aria-invalid:ring-destructive/40 dark:bg-input/30',
        'file:text-foreground file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium',
        'focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]',
        'aria-invalid:ring-destructive/20  aria-invalid:border-destructive',
        'disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm',
        'read-only:pointer-events-none read-only:cursor-not-allowed read-only:focus-visible:ring-0 read-only:focus-visible:border-input',
        className,
      )}
      placeholder={placeholder}
      {...props}
      {...maskProps}
    />
  );
}

export { Input };
