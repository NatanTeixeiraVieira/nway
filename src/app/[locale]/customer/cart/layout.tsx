import { cartService } from '@/app/[locale]/(customer)/[slug]/_services/cart.service';
import { establishmentPublicService } from '@/app/[locale]/(customer)/[slug]/_services/establishment-public.service';
import StorefrontTheme from '@/app/[locale]/(customer)/[slug]/_components/storefront-theme';
import { EstablishmentTheme } from '@/app/[locale]/(customer)/[slug]/_types/customer-storefront';
import { LayoutProps } from '@/types/utils';
import { cookies } from 'next/headers';
import CustomerTopHeader from '../_components/customer-top-header';

/**
 * A cart only ever holds items from a single establishment, so the page can
 * wear that store's colors. Returns null while the cart is empty — there is no
 * store to borrow a theme from yet.
 */
async function fetchCartEstablishmentTheme(): Promise<EstablishmentTheme | null> {
  try {
    const cookieStore = await cookies();
    const { data: cart } = await cartService.getCart({
      disableRefresh: true,
      headers: { Cookie: cookieStore.toString() },
    });

    if (!cart.establishment) return null;

    const { data: establishment } = await establishmentPublicService.findBySlug(
      cart.establishment.slug,
    );

    return establishment.theme;
  } catch {
    // An unreachable API or an expired session must not keep the cart from
    // rendering — it just falls back to the app's own palette.
    return null;
  }
}

export default async function CustomerCartLayout({ children }: LayoutProps) {
  const theme = await fetchCartEstablishmentTheme();

  return (
    <StorefrontTheme theme={theme} className="min-h-screen">
      <CustomerTopHeader />
      <main>{children}</main>
    </StorefrontTheme>
  );
}
