'use client';

import { Icon } from '@/components/icon';
import Link from '@/components/link';
import { buttonVariants } from '@/components/ui/button';
import { useGetTranslations } from '@/i18n/get-translations';
import { cn } from '@/lib/utils';
import { useQuery } from '@tanstack/react-query';
import { CartQueryKeys } from '../../_constants/query-keys';
import { TranslationCustomerStorefrontConstants } from '../../_constants/translation';
import { cartService } from '../../_services/cart.service';

export default function HeaderCartIcon() {
  const t = useGetTranslations(TranslationCustomerStorefrontConstants.path);

  const { data: cart } = useQuery({
    queryKey: CartQueryKeys.cart,
    // disableRefresh: this icon only ever renders once CustomerAuthGate has
    // decided the customer is authenticated. Letting a 401 here trigger its
    // own refresh+hard-redirect (the default `api` behavior) would race
    // that gate's own verification and hard-navigate away even when the
    // gate is about to correctly swap to login/register in place instead.
    // See use-customer-auth-state.ts.
    queryFn: async () => (await cartService.getCart({ disableRefresh: true })).data,
    retry: false,
  });

  const itemCount = cart?.itemCount ?? 0;

  return (
    <Link
      href="/customer/cart"
      animated={false}
      aria-label={t('icons.cart')}
      className={cn(
        buttonVariants({ variant: 'default' }),
        'h-[42px] gap-2.5 rounded-lg px-4 text-sm font-semibold opacity-100',
      )}
    >
      <Icon name="ShoppingCart" className="size-4" />
      {itemCount > 0 && <span>{itemCount}</span>}
    </Link>
  );
}
