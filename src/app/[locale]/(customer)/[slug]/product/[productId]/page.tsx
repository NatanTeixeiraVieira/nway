import { CookiesConstants } from '@/constants/cookies';
import { cookies } from 'next/headers';
import { establishmentPublicService } from '../../_services/establishment-public.service';
import ProductDetailContent from './_components/product-detail-content';
import { isSessionActive } from '@/utils/session-cookie';

type Params = { slug: string; productId: string };
type Props = { params: Promise<Params> };

export default async function ProductDetailPage({ params }: Props) {
  const { slug, productId } = await params;

  const cookieStore = await cookies();
  const customerAccessToken = cookieStore.get(
    CookiesConstants.CUSTOMER_ACCESS_TOKEN,
  )?.value;
  const customerSession = isSessionActive(
    cookieStore.get(CookiesConstants.CUSTOMER_SESSION)?.value,
  );
  const isAuthenticated = !!(customerAccessToken || customerSession);

  const { data: establishment } =
    await establishmentPublicService.findBySlug(slug);

  return (
    <ProductDetailContent
      slug={slug}
      productId={productId}
      isAuthenticated={isAuthenticated}
      showRelatedProducts={establishment.showRelatedProducts ?? true}
    />
  );
}
