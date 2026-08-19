import { cn } from '@/lib/utils';

type Props = {
  className?: string;
  /** Flip the fill for use on top of a brand-colored surface. */
  inverted?: boolean;
};

/** The v4 NWay mark: a rotated square inside a rounded tile. */
export function BrandMark({ className, inverted = false }: Props) {
  return (
    <div
      className={cn(
        'flex size-10 shrink-0 items-center justify-center rounded-lg',
        inverted ? 'bg-white' : 'bg-brand',
        className,
      )}
    >
      <span
        className={cn(
          'size-[30%] rotate-45 rounded-[3px]',
          inverted ? 'bg-brand' : 'bg-white',
        )}
      />
    </div>
  );
}
