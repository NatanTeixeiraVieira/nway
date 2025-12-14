'use client';

import { Button } from '@/components/ui/button';
import { useGetTranslations } from '@/i18n/get-translations';
import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { StepsList } from '../../_constants/steps';
import { TranslationRegisterEstablishmentConstants } from '../../_constants/translation';
import { registerEstablishmentStepsService } from '../../_services/register-establishment-steps';

export default function RestartFormButton() {
  const t = useGetTranslations(
    TranslationRegisterEstablishmentConstants.commonPath,
  );

  const router = useRouter();

  const mutation = useMutation({
    mutationFn: registerEstablishmentStepsService.clearData,
    onSuccess: () => {
      router.push(StepsList[0].path);
    },
  });

  const handleRestartForm = () => {
    mutation.mutate();
  };

  return (
    <Button variant="link" onClick={handleRestartForm}>
      {t('restartButton')}
    </Button>
  );
}
