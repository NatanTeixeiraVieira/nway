import { Icon } from '@/components/icon';
import Link from '@/components/link';
import { buttonVariants } from '@/components/ui/button';
import { CookiesConstants } from '@/constants/cookies';
import { getTranslations } from '@/i18n/get-translations';
import { cn } from '@/lib/utils';
import { cookies } from 'next/headers';
import Image from 'next/image';
import { TranslationCustomerStorefrontConstants } from '../../_constants/translation';
import { EstablishmentPublic, PublishedPage } from '../../_types/customer-storefront';
import HeaderAccountMenu from './header-account-menu';
import HeaderCartIcon from './header-cart-icon';
import HeaderFavoritesIcon from './header-favorites-icon';
import HeaderSearchInput from './header-search-input';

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

  const cookieStore = await cookies();
  const customerAccessToken = cookieStore.get(
    CookiesConstants.CUSTOMER_ACCESS_TOKEN,
  )?.value;
  const customerSessionCookie = cookieStore.get(
    CookiesConstants.CUSTOMER_SESSION,
  )?.value;
  const customerSession: boolean = JSON.parse(
    customerSessionCookie ?? '{}',
  ).active;
  const isAuthenticated = !!(customerAccessToken && customerSession);

  return (
    <header className="bg-card border-b">
      <div className="mx-auto flex h-[78px] max-w-[1240px] items-center gap-6 px-8">
        <div className="flex items-center gap-3">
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
          <div className="flex flex-col gap-1">
            <span className="text-[16.5px] leading-none font-semibold tracking-[-0.02em]">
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
                  'size-1.5 rounded-full',
                  establishment.isOpenNow
                    ? 'bg-success'
                    : 'bg-muted-foreground-soft',
                )}
              />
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

        <div className="flex-1" />

        <div className="flex items-center gap-1.5">
          {isAuthenticated ? (
            <>
              <HeaderAccountMenu />
              <HeaderFavoritesIcon />
              <HeaderCartIcon />
            </>
          ) : (
            <>
              <Link
                href="/customer/login"
                animated={false}
                className={cn(buttonVariants({ variant: 'ghost', size: 'sm' }))}
              >
                {t('auth.login')}
              </Link>
              <Link
                href="/customer/register"
                animated={false}
                className={cn(buttonVariants({ variant: 'default', size: 'sm' }))}
              >
                {t('auth.register')}
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
