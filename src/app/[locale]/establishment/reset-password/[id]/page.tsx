import ResetPasswordForm from './_components/reset-password-form';

type Params = {
  id: string;
};

type Props = {
  params: Promise<Params>;
};

export default async function ResetPasswordPage({ params }: Props) {
  const { id } = await params;

  return <ResetPasswordForm collaboratorId={id} />;
}
