import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { StepsList } from '../_constants/steps';
import { registerEstablishmentStepsService } from '../_services/register-establishment-steps';

type Props = {
  nextStepIndex: number;
};

export const useMutateStepsForm = ({ nextStepIndex }: Props) => {
  const router = useRouter();

  const mutation = useMutation({
    mutationFn: registerEstablishmentStepsService.saveData,
    onSuccess: () => {
      router.push(StepsList[nextStepIndex].path);
    },
  });

  return {
    mutation,
  };
};
