import { Icon } from '@/components/icon';
import Link from '@/components/link';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { Translator } from '@/types/validations';
import Image from 'next/image';
import { EstablishmentSearchItem } from '../../_types/establishment-search';

type Props = {
  establishment: EstablishmentSearchItem;
  t: Translator;
};

export default function EstablishmentCard({ establishment, t }: Props) {
  return (
    <Link
      href={`/${establishment.slug}`}
      animated={false}
      className="opacity-100"
    >
      <Card className="hover:border-primary/40 h-full gap-0 overflow-hidden py-0 transition-colors">
        <div className="flex items-start gap-3.5 p-4.5">
          <div className="bg-muted flex size-[42px] shrink-0 items-center justify-center overflow-hidden rounded-lg border">
            {establishment.logoImagePath ? (
              <Image
                src={establishment.logoImagePath}
                alt={establishment.name}
                width={42}
                height={42}
                className="h-full w-full object-cover"
              />
            ) : (
              <Icon name="Store" className="text-muted-foreground size-4" />
            )}
          </div>

          <div className="flex min-w-0 flex-1 flex-col gap-1">
            <span className="truncate text-[15.5px] leading-tight font-medium tracking-[-0.012em]">
              {establishment.name}
            </span>
            <span
              className={cn(
                'inline-flex items-center gap-1.5 text-[12.5px]',
                establishment.isOpenNow
                  ? 'text-success-foreground'
                  : 'text-muted-foreground-soft',
              )}
            >
              <span
                className={cn(
                  'size-1.5 shrink-0 rounded-full',
                  establishment.isOpenNow
                    ? 'bg-success'
                    : 'bg-muted-foreground-soft',
                )}
              />
              {establishment.isOpenNow ? t('badge.open') : t('badge.closed')}
            </span>
          </div>
        </div>

        <div className="mt-auto flex flex-col gap-2 border-t px-4.5 py-3.5">
          {establishment.description && (
            <p className="text-muted-foreground line-clamp-2 text-[13.5px] leading-relaxed">
              {establishment.description}
            </p>
          )}
          <span className="text-muted-foreground-soft text-xs">
            {establishment.city.name} · {establishment.state.uf}
          </span>
        </div>
      </Card>
    </Link>
  );
}
