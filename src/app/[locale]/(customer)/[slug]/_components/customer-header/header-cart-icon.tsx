'use client';

import Link from '@/components/link';
import { Badge } from '@/components/ui/badge';
import { buttonVariants } from '@/components/ui/button';
import { useGetTranslations } from '@/i18n/get-translations';
import { cn } from '@/lib/utils';
import { useQuery } from '@tanstack/react-query';
import { ShoppingCart } from 'lucide-react';
import { CartQueryKeys } from '../../_constants/query-keys';
import { TranslationCustomerStorefrontConstants } from '../../_constants/translation';
import { cartService } from '../../_services/cart.service';

type Props = {
  slug: string;
};

export default function HeaderCartIcon({ slug }: Props) {
  const t = useGetTranslations(TranslationCustomerStorefrontConstants.path);

  const { data: cart } = useQuery({
    queryKey: CartQueryKeys.cart,
    queryFn: async () =>
      (await cartService.getCart({ disableRefresh: true })).data,
    retry: false,
  });

  const itemCount = cart?.itemCount ?? 0;

  return (
    <Link
      href={`/${slug}/cart`}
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
