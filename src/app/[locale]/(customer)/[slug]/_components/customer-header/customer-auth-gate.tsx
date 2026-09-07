'use client';

import { CustomerAuthState } from '@/utils/customer-auth';
import { ReactNode } from 'react';
import { useCustomerAuthState } from '../../_hooks/use-customer-auth-state';

type Props = {
  authState: CustomerAuthState;
  authenticated: ReactNode;
  unauthenticated: ReactNode;
};

/**
 * Wraps the auth-dependent slice of a header (icons vs. login/register) so
 * each header keeps its own exact markup/styling — only the boolean source
 * changes, from a static server prop to one that self-corrects client-side.
 *
 * Both slots are pre-rendered elements built by the (server) caller, not a
 * render-prop function — functions can't be passed from a Server Component
 * into a Client Component's props, only serializable data and elements.
 */
export default function CustomerAuthGate({
  authState,
  authenticated,
  unauthenticated,
}: Props) {
  const isAuthenticated = useCustomerAuthState(authState);

  return <>{isAuthenticated ? authenticated : unauthenticated}</>;
}
