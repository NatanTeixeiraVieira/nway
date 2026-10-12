import { cn } from '@/lib/utils';
import Image from 'next/image';

type Props = {
  className?: string;
  /** Render in white for use on top of a brand-colored surface. */
  inverted?: boolean;
};

export default function Logo({ className, inverted = false }: Props) {
  return (
    <Image
      src="/nway-logo.svg"
      alt="NWay Logo"
      width={106}
      height={35}
      className={cn(inverted && 'brightness-0 invert', className)}
    />
  );
}
