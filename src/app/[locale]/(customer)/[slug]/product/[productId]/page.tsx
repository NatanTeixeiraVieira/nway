import ProductDetailContent from './_components/product-detail-content';

type Params = { slug: string; productId: string };
type Props = { params: Promise<Params> };

export default async function ProductDetailPage({ params }: Props) {
  const { slug, productId } = await params;

  return <ProductDetailContent slug={slug} productId={productId} />;
}
