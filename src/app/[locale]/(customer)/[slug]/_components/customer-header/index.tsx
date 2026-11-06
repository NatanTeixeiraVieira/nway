import { Icon } from '@/components/icon';
import Link from '@/components/link';
import { buttonVariants } from '@/components/ui/button';
import { getTranslations } from '@/i18n/get-translations';
import { cn } from '@/lib/utils';
import Image from 'next/image';
import { TranslationCustomerStorefrontConstants } from '../../_constants/translation';
import {
  EstablishmentPublic,
  PublishedPage,
} from '../../_types/customer-storefront';
import CustomerAuthGate from './customer-auth-gate';
import HeaderAccountMenu from './header-account-menu';
import HeaderCartIcon from './header-cart-icon';
import HeaderFavoritesIcon from './header-favorites-icon';
import HeaderMobileMenu from './header-mobile-menu';
import HeaderSearchInput from './header-search-input';
import { getCustomerAuthState } from '@/utils/customer-auth';

type Props = {
  slug: string;
  establishment: EstablishmentPublic;
  pages: PublishedPage[];
};

export default async function CustomerHeader({
  slug,
  establishment,
  pages,
}: Props) {
  const t = await getTranslations(TranslationCustomerStorefrontConstants.path);
  const authState = await getCustomerAuthState();

  return (
    <header className="bg-card border-b">
      <div className="mx-auto flex min-h-[78px] max-w-[1240px] flex-wrap items-center gap-x-2 gap-y-3 px-4 py-3 sm:flex-nowrap sm:gap-x-6 sm:px-8 sm:py-0">
        <HeaderMobileMenu
          slug={slug}
          establishmentName={establishment.name}
          pages={pages}
        />

        <div className="flex min-w-0 flex-1 items-center gap-3 sm:flex-none">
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
          <div className="flex min-w-0 flex-col gap-1">
            <span className="truncate text-[16.5px] leading-none font-semibold tracking-[-0.02em]">
              {establishment.name}
            </span>
            <span
              className={cn(
                'flex min-w-0 items-center gap-1.5 text-[12.5px]',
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
              <span className="truncate">
                {establishment.isOpenNow
                  ? establishment.nextBoundaryTime
                    ? t('openingHours.openWithBoundary').replace(
                        '{time}',
                        establishment.nextBoundaryTime,
                      )
                    : t('openingHours.open')
                  : establishment.nextBoundaryTime
                    ? establishment.nextBoundaryWeekdayName
                      ? t('openingHours.closedWithBoundaryAndWeekday')
                          .replace(
                            '{weekday}',
                            establishment.nextBoundaryWeekdayName.toLowerCase(),
                          )
                          .replace('{time}', establishment.nextBoundaryTime)
                      : t('openingHours.closedWithBoundary').replace(
                          '{time}',
                          establishment.nextBoundaryTime,
                        )
                    : t('openingHours.closed')}
              </span>
            </span>
          </div>
        </div>

        <HeaderSearchInput slug={slug} />

        <nav className="hidden items-center gap-5 text-sm lg:flex">
          <Link
            href={`/${slug}`}
            animated={false}
            className="text-foreground font-medium opacity-100"
          >
            {t('catalog.title')}
          </Link>
          {pages.map((page) => (
            <Link
              key={page.slug}
              href={`/${slug}/${page.slug}`}
              animated={false}
              className="text-muted-foreground hover:text-foreground text-sm opacity-100"
            >
              {page.menuLabel}
            </Link>
          ))}
        </nav>

        <div className="hidden flex-1 sm:block" />

        <div className="flex items-center gap-1.5">
          <CustomerAuthGate
            authState={authState}
            authenticated={
              <>
                <HeaderAccountMenu />
                <HeaderFavoritesIcon />
                <HeaderCartIcon />
              </>
            }
            unauthenticated={
              <>
                <Link
                  href="/customer/login"
                  animated={false}
                  className={cn(
                    buttonVariants({ variant: 'ghost', size: 'sm' }),
                  )}
                >
                  {t('auth.login')}
                </Link>
                <Link
                  href="/customer/register"
                  animated={false}
                  className={cn(
                    buttonVariants({ variant: 'default', size: 'sm' }),
                    'hidden sm:inline-flex',
                  )}
                >
                  {t('auth.register')}
                </Link>
              </>
            }
          />
        </div>
      </div>
    </header>
  );
}
