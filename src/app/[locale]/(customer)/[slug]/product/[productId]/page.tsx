import { CookiesConstants } from '@/constants/cookies';
import { cookies } from 'next/headers';
import ProductDetailContent from './_components/product-detail-content';

type Params = { slug: string; productId: string };
type Props = { params: Promise<Params> };

export default async function ProductDetailPage({ params }: Props) {
  const { slug, productId } = await params;

  const cookieStore = await cookies();
  const customerAccessToken = cookieStore.get(
    CookiesConstants.CUSTOMER_ACCESS_TOKEN,
  )?.value;
  const customerSessionCookie = cookieStore.get(
    CookiesConstants.CUSTOMER_SESSION,
  )?.value;
  const customerSession: boolean = JSON.parse(
    customerSessionCookie ?? '{}',
  ).active;
  const isAuthenticated = !!(customerAccessToken && customerSession);

  return (
    <ProductDetailContent
      slug={slug}
      productId={productId}
      isAuthenticated={isAuthenticated}
    />
  );
}
