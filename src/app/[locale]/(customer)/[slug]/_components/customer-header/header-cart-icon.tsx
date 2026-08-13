'use client';

import Link from '@/components/link';
import { Badge } from '@/components/ui/badge';
import { Button, buttonVariants } from '@/components/ui/button';
import { useGetTranslations } from '@/i18n/get-translations';
import { cn } from '@/lib/utils';
import { useQuery } from '@tanstack/react-query';
import { ShoppingCart } from 'lucide-react';
import { CartQueryKeys } from '../../_constants/query-keys';
import { TranslationCustomerStorefrontConstants } from '../../_constants/translation';
import { cartService } from '../../_services/cart.service';

export default function HeaderCartIcon() {
  const t = useGetTranslations(TranslationCustomerStorefrontConstants.path);

  const { data: cart, isPending } = useQuery({
    queryKey: CartQueryKeys.cart,
    queryFn: async () =>
      (await cartService.getCart({ disableRefresh: true })).data,
    retry: false,
  });

  // While the cart hasn't loaded yet, `cart` is indistinguishable from a
  // truly empty cart — rendering a link here would race and could send the
  // user to /customer/establishments even when they have an active cart.
  if (isPending) {
    return (
      <Button
        variant="ghost"
        size="icon"
        aria-label={t('icons.cart')}
        disabled
        className="relative"
      >
        <ShoppingCart className="h-4 w-4" />
      </Button>
    );
  }

  const itemCount = cart?.itemCount ?? 0;
  const href = cart?.establishment
    ? `/${cart.establishment.slug}/cart`
    : '/customer/establishments';

  return (
    <Link
      href={href}
      animated={false}
      aria-label={t('icons.cart')}
      className={cn(
        buttonVariants({ variant: 'ghost', size: 'icon' }),
        'relative',
      )}
    >
      <ShoppingCart className="h-4 w-4" />
      {itemCount > 0 && (
        <Badge className="absolute -top-1 -right-1 h-4 min-w-4 justify-center rounded-full px-1 text-[10px]">
          {itemCount}
        </Badge>
      )}
    </Link>
  );
}
