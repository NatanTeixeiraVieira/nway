import CatalogContent from './_components/catalog-content';

type Params = { slug: string };
type Props = { params: Promise<Params> };

export default async function CustomerStorefrontHomePage({ params }: Props) {
  const { slug } = await params;

  return <CatalogContent slug={slug} />;
}
