import ReactivateConfirmation from './_components/reactivate-confirmation';

type Params = {
  id: string;
};

type Props = {
  params: Promise<Params>;
};

export default async function ReactivatePage({ params }: Props) {
  const { id } = await params;

  return <ReactivateConfirmation establishmentId={id} />;
}
