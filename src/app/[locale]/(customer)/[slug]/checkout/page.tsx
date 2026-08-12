import CheckoutContent from './_components/checkout-content';

type Params = { slug: string };
type Props = { params: Promise<Params> };

export default async function CheckoutPage({ params }: Props) {
  const { slug } = await params;

  return <CheckoutContent slug={slug} />;
}
