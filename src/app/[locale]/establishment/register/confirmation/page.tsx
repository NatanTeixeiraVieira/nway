import { getStepsData } from '../_actions/steps-action';
import ConfirmationForm from './_components/confirmation-form';

export default async function ConfirmationPage() {
  const data = await getStepsData();

  return (
    <ConfirmationForm
      email={data?.login?.email ?? ''}
      initialLastCodeSentAt={data?.confirmation?.lastCodeSentAt ?? 0}
    />
  );
}
