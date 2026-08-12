import CustomerRegisterContent from './_components/customer-register-content';

type Params = {
  params: Promise<{ slug: string }>;
};

export default async function CustomerRegisterPage({ params }: Params) {
  const { slug } = await params;

  return <CustomerRegisterContent slug={slug} />;
}
