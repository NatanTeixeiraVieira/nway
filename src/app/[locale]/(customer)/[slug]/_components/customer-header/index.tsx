import Link from '@/components/link';
import { Badge } from '@/components/ui/badge';
import { Button, buttonVariants } from '@/components/ui/button';
import { CookiesConstants } from '@/constants/cookies';
import { getTranslations } from '@/i18n/get-translations';
import { cn } from '@/lib/utils';
import { Heart, Store } from 'lucide-react';
import { cookies } from 'next/headers';
import Image from 'next/image';
import { TranslationCustomerStorefrontConstants } from '../../_constants/translation';
import { EstablishmentPublic, PublishedPage } from '../../_types/customer-storefront';
import HeaderAccountMenu from './header-account-menu';
import HeaderCartIcon from './header-cart-icon';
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
    <header className="border-b bg-background">
      <div className="mx-auto flex h-16 items-center gap-4 max-w-7xl px-6">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-md border bg-muted">
            {establishment.logoImagePath ? (
              <Image
                src={establishment.logoImagePath}
                alt={establishment.name}
                width={36}
                height={36}
                className="h-full w-full object-cover"
              />
            ) : (
              <Store className="h-4 w-4 text-muted-foreground" />
            )}
          </div>
          <div className="flex flex-col">
            <span className="font-semibold leading-tight">
              {establishment.name}
            </span>
            <Badge
              variant={establishment.isOpenNow ? 'default' : 'secondary'}
              className={cn(
                'w-fit px-1.5 py-0 text-[10px] leading-tight',
                establishment.isOpenNow && 'bg-green-600 text-white',
              )}
            >
              {establishment.isOpenNow
                ? establishment.nextBoundaryTime
                  ? t('openingHours.openWithBoundary').replace(
                      '{time}',
                      establishment.nextBoundaryTime,
                    )
                  : t('openingHours.open')
                : establishment.nextBoundaryTime
                  ? t('openingHours.closedWithBoundary').replace(
                      '{time}',
                      establishment.nextBoundaryTime,
                    )
                  : t('openingHours.closed')}
            </Badge>
          </div>
        </div>

        <nav className="flex items-center gap-1">
          <Link
            href={`/${slug}`}
            animated={false}
            className={cn(buttonVariants({ variant: 'ghost', size: 'sm' }))}
          >
            Produtos
          </Link>
          {pages.map((page) => (
            <Link
              key={page.slug}
              href={`/${slug}/${page.slug}`}
              animated={false}
              className={cn(buttonVariants({ variant: 'ghost', size: 'sm' }))}
            >
              {page.menuLabel}
            </Link>
          ))}
        </nav>

        <HeaderSearchInput slug={slug} />

        <div className="flex items-center gap-1">
          {isAuthenticated ? (
            <>
              <HeaderAccountMenu />
              <Button
                variant="ghost"
                size="icon"
                aria-label={t('icons.favorites')}
              >
                <Heart className="h-4 w-4" />
              </Button>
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
