import HeaderAccountMenu from '@/app/[locale]/(customer)/[slug]/_components/customer-header/header-account-menu';
import HeaderCartIcon from '@/app/[locale]/(customer)/[slug]/_components/customer-header/header-cart-icon';
import { TranslationCustomerStorefrontConstants } from '@/app/[locale]/(customer)/[slug]/_constants/translation';
import Link from '@/components/link';
import { Button } from '@/components/ui/button';
import { getTranslations } from '@/i18n/get-translations';
import { Heart, Store } from 'lucide-react';

export default async function CustomerTopHeader() {
  const t = await getTranslations(TranslationCustomerStorefrontConstants.path);

  return (
    <header className="border-b bg-background">
      <div className="mx-auto flex h-16 items-center gap-4 max-w-7xl px-6">
        <Link
          href="/customer/establishments"
          animated={false}
          className="flex items-center gap-2"
        >
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-primary">
            <Store className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="text-xl font-bold text-primary">NWay</span>
        </Link>

        <div className="flex-1" />

        <div className="flex items-center gap-1">
          <HeaderAccountMenu />
          <Button variant="ghost" size="icon" aria-label={t('icons.favorites')}>
            <Heart className="h-4 w-4" />
          </Button>
          <HeaderCartIcon />
        </div>
      </div>
    </header>
  );
}
