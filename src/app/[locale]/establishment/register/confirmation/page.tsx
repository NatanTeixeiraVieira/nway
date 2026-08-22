import { getStepsData } from '../_actions/steps-action';
import ConfirmationForm from './_components/confirmation-form';

export default async function ConfirmationPage() {
  const data = await getStepsData();

  return (
    <ConfirmationForm
      initialLastCodeSentAt={data?.confirmation?.lastCodeSentAt ?? 0}
    />
  );
}
