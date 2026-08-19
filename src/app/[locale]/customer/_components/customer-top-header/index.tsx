import HeaderAccountMenu from '@/app/[locale]/(customer)/[slug]/_components/customer-header/header-account-menu';
import HeaderCartIcon from '@/app/[locale]/(customer)/[slug]/_components/customer-header/header-cart-icon';
import HeaderFavoritesIcon from '@/app/[locale]/(customer)/[slug]/_components/customer-header/header-favorites-icon';
import { TranslationCustomerStorefrontConstants } from '@/app/[locale]/(customer)/[slug]/_constants/translation';
import { BrandMark } from '@/components/brand-mark';
import Link from '@/components/link';
import { buttonVariants } from '@/components/ui/button';
import { CookiesConstants } from '@/constants/cookies';
import { getTranslations } from '@/i18n/get-translations';
import { cn } from '@/lib/utils';
import { cookies } from 'next/headers';

export default async function CustomerTopHeader() {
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
        <Link
          href="/customer/establishments"
          animated={false}
          className="flex items-center gap-2.5 opacity-100"
        >
          <BrandMark className="size-[38px]" />
          <span className="text-brand text-lg font-bold tracking-[-0.03em]">
            NWay
          </span>
        </Link>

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
                className={cn(
                  buttonVariants({ variant: 'ghost', size: 'sm' }),
                  'opacity-100',
                )}
              >
                {t('auth.login')}
              </Link>
              <Link
                href="/customer/register"
                animated={false}
                className={cn(
                  buttonVariants({ size: 'sm' }),
                  'h-[42px] rounded-lg px-4 font-semibold opacity-100',
                )}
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
