import CartContent from './_components/cart-content';

type Params = { slug: string };
type Props = { params: Promise<Params> };

export default async function CustomerCartPage({ params }: Props) {
  const { slug } = await params;

  return <CartContent slug={slug} />;
}
