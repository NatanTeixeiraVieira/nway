import CatalogContent from './_components/catalog-content';
import { isCustomerAuthenticated } from '@/utils/customer-auth';

type Params = { slug: string };
type Props = { params: Promise<Params> };

export default async function CustomerStorefrontHomePage({ params }: Props) {
  const { slug } = await params;
  const isAuthenticated = await isCustomerAuthenticated();

  return <CatalogContent slug={slug} isAuthenticated={isAuthenticated} />;
}
