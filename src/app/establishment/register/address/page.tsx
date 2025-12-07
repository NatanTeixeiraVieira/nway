import Link from '@/components/link';
import { ArrowLeft, Store } from 'lucide-react';
import Stepper from '../_components/stepper';
import AddressForm from './_components/address-form';

const steps = [
  'Endereço',
  'Responsável',
  'Estabelecimento',
  'Login',
  'Confirmação',
];

export default function RegisterEstablishmentAddress() {
  return (
    <div className="min-h-screen bg-muted flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        <div className="flex items-center justify-between mb-8">
          <Link href="/" className="flex items-center gap-2">
            <ArrowLeft className="size-4" />
            Voltar ao início
          </Link>
          <Link href="/" className="text-primary">
            Reiniciar
          </Link>
        </div>

        <div className="bg-card rounded-lg shadow-sm p-8">
          <div className="flex flex-col items-center mb-6">
            <div className="bg-primary rounded-lg p-3 mb-4">
              <Store className="size-7 text-primary-foreground" />
            </div>
            <h1 className="text-xl font-semibold text-card-foreground mb-2">
              Cadastro de Estabelecimento - Endereço
            </h1>
            <p className="text-sm text-muted-foreground text-center">
              Crie sua conta e comece a vender online hoje mesmo
            </p>
          </div>

          <div className="mb-8">
            <Stepper steps={steps} currentStep={1} />
          </div>

          <AddressForm />

          <div className="text-center mt-6">
            <span className="text-sm text-muted-foreground">
              Já tem uma conta?{' '}
            </span>
            <Link href="/login" className="text-primary">
              Faça login
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
