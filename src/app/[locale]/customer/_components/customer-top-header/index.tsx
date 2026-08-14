import HeaderAccountMenu from '@/app/[locale]/(customer)/[slug]/_components/customer-header/header-account-menu';
import HeaderCartIcon from '@/app/[locale]/(customer)/[slug]/_components/customer-header/header-cart-icon';
import HeaderFavoritesIcon from '@/app/[locale]/(customer)/[slug]/_components/customer-header/header-favorites-icon';
import Link from '@/components/link';
import { Store } from 'lucide-react';

export default function CustomerTopHeader() {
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
          <HeaderFavoritesIcon />
          <HeaderCartIcon />
        </div>
      </div>
    </header>
  );
}
