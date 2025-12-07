'use client';

import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';

type FormActionButtonsProps = {
  isPending: boolean;
  hiddeBack?: boolean;
};

export default function FormActionButtons({
  hiddeBack = false,
  isPending,
}: FormActionButtonsProps) {
  const router = useRouter();

  const handleBack = () => {
    router.back();
  };

  return (
    <div className="flex justify-between">
      {hiddeBack && <div />}
      {!hiddeBack && (
        <Button
          variant="secondary"
          type="submit"
          className="px-8"
          disabled={isPending}
          onClick={handleBack}
        >
          Voltar
        </Button>
      )}
      <Button type="submit" className="px-8" disabled={isPending}>
        {isPending ? 'Enviando...' : 'Próximo'}
      </Button>
    </div>
  );
}
