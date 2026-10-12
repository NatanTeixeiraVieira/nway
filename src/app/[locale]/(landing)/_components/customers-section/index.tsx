import { Icon, IconName } from '@/components/icon';
import Link from '@/components/link';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Translator } from '@/types/validations';
import { LandingSections } from '../../_constants/sections';
import SectionHeading from '../section-heading';
import CustomersPreview from './customers-preview';

type Props = {
  t: Translator;
};

const BENEFITS = [
  { key: 'search', icon: 'Search' },
  { key: 'favorites', icon: 'Heart' },
  { key: 'cart', icon: 'ShoppingCart' },
  { key: 'tracking', icon: 'Package' },
  { key: 'reviews', icon: 'Star' },
  { key: 'history', icon: 'RotateCcw' },
] as const satisfies { key: string; icon: IconName }[];

export default function CustomersSection({ t }: Props) {
  return (
    <section
      id={LandingSections.customers}
      className="mx-auto grid max-w-[1240px] scroll-mt-20 grid-cols-1 items-center gap-14 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:py-24"
    >
      <div className="flex flex-col gap-8">
        <SectionHeading
          eyebrow={t('customers.eyebrow')}
          title={t('customers.title')}
          description={t('customers.description')}
        />

        <ul className="grid grid-cols-1 gap-x-6 gap-y-3.5 sm:grid-cols-2">
          {BENEFITS.map(({ key, icon }) => (
            <li
              key={key}
              className="flex items-start gap-3 text-sm leading-snug"
            >
              <span className="bg-card text-primary flex size-8 shrink-0 items-center justify-center rounded-md border">
                <Icon name={icon} className="size-4" />
              </span>
              <span className="text-muted-foreground pt-1.5">
                {t(`customers.items.${key}`)}
              </span>
            </li>
          ))}
        </ul>

        <div className="flex flex-col gap-3 sm:flex-row">
          <Link
            href="/customer/register"
            animated={false}
            className={cn(
              buttonVariants({ size: 'lg' }),
              'font-semibold opacity-100',
            )}
          >
            {t('customers.registerCta')}
          </Link>
          <Link
            href="/customer/establishments"
            animated={false}
            className={cn(
              buttonVariants({ variant: 'outline', size: 'lg' }),
              'text-foreground opacity-100',
            )}
          >
            {t('customers.exploreCta')}
            <Icon name="ArrowRight" />
          </Link>
        </div>
      </div>

      <CustomersPreview t={t} />
    </section>
  );
}
