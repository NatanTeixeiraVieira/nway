'use client';

import { CustomerAuthState } from '@/utils/customer-auth';
import { useQueryClient } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import { CartQueryKeys, FavoriteQueryKeys } from '../_constants/query-keys';

/**
 * Resolves the server's optimistic auth guess into a value the header can
 * safely render. 'valid'/'anonymous' are trusted outright. 'maybe-stale'
 * (access token cookie gone, longer-lived session cookie still present —
 * see customer-auth.ts) starts rendered as authenticated, but is verified
 * in the background: a plain refresh attempt, bypassing the shared `api`
 * client (whose 401 handling hard-redirects) so a failure here flips local
 * state instead of navigating away. This is what lets the header swap
 * itself to login/register in place, with no jump away from the page.
 *
 * This is also the reason the cart/favorites badge queries (header-cart-
 * icon.tsx, header-favorites-icon.tsx) are deliberately disableRefresh —
 * letting them independently retry+redirect on 401 would race this check
 * and win, undoing the in-place swap. On a successful refresh here their
 * queries are invalidated instead, so a badge that fetched with the
 * stale token gets a clean retry with the now-fresh one.
 */
export const useCustomerAuthState = (authState: CustomerAuthState): boolean => {
  const [isAuthenticated, setIsAuthenticated] = useState(
    authState !== 'anonymous',
  );
  const queryClient = useQueryClient();

  useEffect(() => {
    if (authState !== 'maybe-stale') return;

    let cancelled = false;

    (async () => {
      try {
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_BASE_URL}/v1/customer/refresh`,
          { method: 'POST', credentials: 'include' },
        );

        if (cancelled) return;

        if (res.ok) {
          queryClient.invalidateQueries({ queryKey: CartQueryKeys.cart });
          queryClient.invalidateQueries({ queryKey: FavoriteQueryKeys.count });
        } else {
          setIsAuthenticated(false);
        }
      } catch {
        // Network hiccup, not a session verdict — keep the optimistic
        // state rather than bouncing a possibly-still-logged-in customer.
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [authState, queryClient]);

  return isAuthenticated;
};
