'use client';

import { Button } from '@/components/ui/button';
import { ErrorBoundary } from '@/types/utils';
import { useRouter } from 'next/navigation';
import { useStepsStore } from './register/_store/steps';
import { getLastStep } from './register/_utils/get-last-step';

export default function RegisterEstablishmentError({ error }: ErrorBoundary) {
  const router = useRouter();
  const {
    state: { stepsData },
  } = useStepsStore();

  const handleBackButtonClick = () => {
    const lastStep = getLastStep(stepsData);
    console.log('🚀 ~ handleBackButtonClick ~ lastStep:', lastStep);

    router.replace(lastStep.path);

    router.refresh();
  };

  return (
    <div className="py-8 flex flex-col items-center gap-8">
      <p className="font-semibold text-lg text-center">
        {error.message ?? 'Desculpe, ocorreu um erro inesperado.'}
      </p>
      <Button type="button" onClick={handleBackButtonClick}>
        Voltar
      </Button>
    </div>
  );
}
