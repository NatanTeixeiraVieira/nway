import { establishmentPublicService } from '../../_services/establishment-public.service';
import ProductDetailContent from './_components/product-detail-content';
import { isCustomerAuthenticated } from '@/utils/customer-auth';

type Params = { slug: string; productId: string };
type Props = { params: Promise<Params> };

export default async function ProductDetailPage({ params }: Props) {
  const { slug, productId } = await params;

  const isAuthenticated = await isCustomerAuthenticated();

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
