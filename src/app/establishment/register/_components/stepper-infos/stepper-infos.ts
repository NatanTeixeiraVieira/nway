import { usePathname, useRouter } from 'next/navigation';

const stepsKeys = [
  'address',
  'responsible',
  'establishment',
  'login',
  'confirmation',
] as const;

export const stepsInfos: Record<
  (typeof stepsKeys)[number],
  Record<'title' | 'subtitle' | 'path', string>
> = {
  address: {
    title: 'Endereço',
    path: 'address',
    subtitle: 'Adicione as informações do endereço do seu comércio.',
  },
  responsible: {
    title: 'Responsável',
    path: 'responsible',
    subtitle: 'Adicione as informações do responsável do seu comércio.',
  },
  establishment: {
    title: 'Estabelecimento',
    path: 'establishment',
    subtitle: 'Adicione as informações do seu comércio.',
  },
  login: {
    title: 'Login',
    path: 'login',
    subtitle: 'Adicione as informações de acesso ao seu comércio.',
  },
  confirmation: {
    title: 'Confirmação',
    path: 'confirmation',
    subtitle: 'Adicione o código de confirmação do email informado.',
  },
};

export const useStepperInfos = () => {
  const pathname = usePathname();
  const router = useRouter();
  const segments = pathname.split('/').filter(Boolean);
  const lastSegment = segments.at(-1) as (typeof stepsKeys)[number];
  const currentStepNumber = stepsKeys.indexOf(lastSegment) + 1;

  const handleStepClick = (step: string) => {
    let clickedStepNumber = null;
    const stepRoute = Object.values(stepsInfos).find(({ title }, index) => {
      if (title === step) {
        clickedStepNumber = index + 1;
        return true;
      }

      return false;
    });

    if (
      !stepRoute ||
      !clickedStepNumber ||
      clickedStepNumber > currentStepNumber
    )
      return;

    router.push(`/establishment/register/${stepRoute.path}`);
  };

  return {
    lastSegment,
    currentStepNumber,
    handleStepClick,
  };
};
