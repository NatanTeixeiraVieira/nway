import { Icon } from '@/components/icon';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { Translator } from '@/types/validations';

type Props = {
  t: Translator;
};

const STORES = [
  { key: 'first', isOpenNow: true },
  { key: 'second', isOpenNow: true },
  { key: 'third', isOpenNow: false },
] as const;

/** Mirrors the establishment search card; decorative only. */
export default function CustomersPreview({ t }: Props) {
  return (
    <div
      aria-hidden
      className="relative isolate mx-auto w-full max-w-[480px] select-none"
    >
      <div className="bg-accent absolute -inset-x-2 -inset-y-4 -z-10 rotate-2 rounded-2xl sm:-inset-6" />

      <Card className="gap-4 p-5 shadow-xl shadow-black/5">
        <div className="bg-card text-muted-foreground-soft flex h-10 items-center gap-2.5 rounded-md border px-3.5 text-sm">
          <Icon name="Search" className="size-[15px]" />
          {t('customers.preview.searchPlaceholder')}
        </div>

        <ul className="flex flex-col gap-2.5">
          {STORES.map(({ key, isOpenNow }) => (
            <li
              key={key}
              className="flex items-center gap-3.5 rounded-lg border p-3.5"
            >
              <span className="bg-muted flex size-[42px] shrink-0 items-center justify-center rounded-lg border">
                <Icon name="Store" className="text-muted-foreground size-4" />
              </span>

              <div className="flex min-w-0 flex-1 flex-col gap-1">
                <span className="truncate text-[15px] leading-tight font-medium tracking-[-0.012em]">
                  {t(`customers.preview.stores.${key}.name`)}
                </span>
                <span className="text-muted-foreground-soft truncate text-xs">
                  {t(`customers.preview.stores.${key}.location`)}
                </span>
              </div>

              <span
                className={cn(
                  'inline-flex shrink-0 items-center gap-1.5 text-[12.5px]',
                  isOpenNow
                    ? 'text-success-foreground'
                    : 'text-muted-foreground-soft',
                )}
              >
                <span
                  className={cn(
                    'size-1.5 rounded-full',
                    isOpenNow ? 'bg-success' : 'bg-muted-foreground-soft',
                  )}
                />
                {isOpenNow
                  ? t('customers.preview.open')
                  : t('customers.preview.closed')}
              </span>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}
