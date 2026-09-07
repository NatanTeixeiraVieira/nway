'use client';

import { customerRedirectWhenNotAuthenticated } from '@/constants/redirects';
import { useErrorHandling } from '@/hooks/use-error-handling';
import { buildLoginRedirectPath } from '@/utils/auth-redirect';
import { QueryKey, useMutation, useQueryClient } from '@tanstack/react-query';
import { usePathname, useRouter } from 'next/navigation';
import { FavoriteQueryKeys } from '../_constants/query-keys';
import { favoriteService } from '../_services/favorite.service';

export const useToggleFavorite = (
  isAuthenticated: boolean,
  queryKeysToInvalidate: QueryKey[] = [],
) => {
  const queryClient = useQueryClient();
  const router = useRouter();
  const pathname = usePathname();

  const { mutate, error, isPending } = useMutation({
    mutationFn: (productId: string) => favoriteService.toggle(productId),
    onSuccess: () => {
      queryKeysToInvalidate.forEach((queryKey) => {
        queryClient.invalidateQueries({ queryKey });
      });
      queryClient.invalidateQueries({ queryKey: FavoriteQueryKeys.count });
      queryClient.invalidateQueries({ queryKey: FavoriteQueryKeys.listPrefix });
    },
  });

  useErrorHandling({ error });

  const toggleFavorite = (productId: string) => {
    if (!isAuthenticated) {
      router.push(
        buildLoginRedirectPath(customerRedirectWhenNotAuthenticated, pathname),
      );
      return;
    }

    mutate(productId);
  };

  return { toggleFavorite, isPending };
};
