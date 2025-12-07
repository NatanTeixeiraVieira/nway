'use client';

import { Store } from 'lucide-react';

import { usePathname } from 'next/navigation';
import Stepper from '../stepper';

const steps = [
  'Endereço',
  'Responsável',
  'Estabelecimento',
  'Login',
  'Confirmação',
];

const stepsKeys = [
  'address',
  'responsible',
  'establishment',
  'login',
  'confirmation',
] as const;

const stepsInfos: Record<
  (typeof stepsKeys)[number],
  Record<'title' | 'subtitle', string>
> = {
  address: {
    title: 'Endereço',
    subtitle: 'Adicione as informações do endereço do seu comércio.',
  },
  responsible: {
    title: 'Responsável',
    subtitle: 'Adicione as informações do responsável do seu comércio.',
  },
  establishment: {
    title: 'Estabelecimento',
    subtitle: 'Adicione as informações do seu comércio.',
  },
  login: {
    title: 'Login',
    subtitle: 'Adicione as informações de acesso ao seu comércio.',
  },
  confirmation: {
    title: 'Confirmação',
    subtitle: 'Adicione o código de confirmação do email informado.',
  },
};

export default function StepperInfos() {
  const pathname = usePathname();
  const segments = pathname.split('/').filter(Boolean);
  const lastSegment = segments.at(-1) as (typeof stepsKeys)[number];

  return (
    <>
      <div className="flex flex-col items-center mb-6">
        <div className="bg-primary rounded-lg p-3 mb-4">
          <Store className="size-7 text-primary-foreground" />
        </div>
        <h1 className="text-xl font-semibold text-card-foreground mb-2">
          Cadastro de Estabelecimento - {stepsInfos[lastSegment].title}
        </h1>
        <p className="text-sm text-muted-foreground text-center">
          {stepsInfos[lastSegment].subtitle}
        </p>
      </div>

      <div className="mb-8">
        <Stepper steps={steps} currentStep={stepsKeys.indexOf(lastSegment)} />
      </div>
    </>
  );
}
