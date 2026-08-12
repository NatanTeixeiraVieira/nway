import OrderConfirmationContent from './_components/order-confirmation-content';

type Params = { slug: string; orderNumber: string };
type Props = { params: Promise<Params> };

export default async function OrderConfirmationPage({ params }: Props) {
  const { slug, orderNumber } = await params;

  return <OrderConfirmationContent slug={slug} orderNumber={orderNumber} />;
}
