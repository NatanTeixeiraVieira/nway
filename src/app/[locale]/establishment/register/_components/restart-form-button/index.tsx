'use client';

import { Button } from '@/components/ui/button';
import { useGetTranslations } from '@/i18n/get-translations';
import { useMutation } from '@tanstack/react-query';
import { TranslationRegisterEstablishmentConstants } from '../../_constants/translation';
import { registerEstablishmentStepsService } from '../../_services/register-establishment-steps';

export default function RestartFormButton() {
  const t = useGetTranslations(
    TranslationRegisterEstablishmentConstants.commonPath,
  );

  const mutation = useMutation({
    mutationFn: registerEstablishmentStepsService.restart,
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
