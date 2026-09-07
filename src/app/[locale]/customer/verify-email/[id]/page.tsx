import VerifyEmailConfirmation from './_components/verify-email-confirmation';

type Params = {
  id: string;
};

type Props = {
  params: Promise<Params>;
};

export default async function VerifyEmailPage({ params }: Props) {
  const { id } = await params;

  return <VerifyEmailConfirmation customerId={id} />;
}
