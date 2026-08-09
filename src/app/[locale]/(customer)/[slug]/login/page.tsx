import CustomerLoginForm from './_components/customer-login-form';

type Params = {
  params: Promise<{ slug: string }>;
};

export default async function CustomerLoginPage({ params }: Params) {
  const { slug } = await params;

  return <CustomerLoginForm slug={slug} />;
}
