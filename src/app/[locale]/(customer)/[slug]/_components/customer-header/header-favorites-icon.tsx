'use client';

import { Icon } from '@/components/icon';
import Link from '@/components/link';
import { Badge } from '@/components/ui/badge';
import { buttonVariants } from '@/components/ui/button';
import { useGetTranslations } from '@/i18n/get-translations';
import { cn } from '@/lib/utils';
import { useQuery } from '@tanstack/react-query';
import { FavoriteQueryKeys } from '../../_constants/query-keys';
import { TranslationCustomerStorefrontConstants } from '../../_constants/translation';
import { favoriteService } from '../../_services/favorite.service';

export default function HeaderFavoritesIcon() {
  const t = useGetTranslations(TranslationCustomerStorefrontConstants.path);

  const { data } = useQuery({
    queryKey: FavoriteQueryKeys.count,
    // See header-cart-icon.tsx: disableRefresh so this can't race and
    // override CustomerAuthGate's own verification/in-place swap.
    queryFn: async () => (await favoriteService.count({ disableRefresh: true })).data,
    retry: false,
  });

  const count = data?.count ?? 0;

  return (
    <Link
      href="/customer/favorites"
      animated={false}
      aria-label={t('icons.favorites')}
      className={cn(
        buttonVariants({ variant: 'ghost', size: 'icon-sm' }),
        'relative opacity-100',
      )}
    >
      <Icon name="Heart" className="text-muted-foreground size-[17px]" />
      {count > 0 && (
        <Badge className="absolute -top-1 -right-1 h-4 min-w-4 justify-center rounded-full px-1 text-[10px]">
          {count}
        </Badge>
      )}
    </Link>
  );
}
