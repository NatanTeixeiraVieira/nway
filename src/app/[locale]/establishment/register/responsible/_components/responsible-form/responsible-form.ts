import { useGetTranslations } from '@/i18n/get-translations';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { useMutateStepsForm } from '../../../_hooks/use-mutate-steps-form';
import { useStepsFormData } from '../../../_hooks/use-steps-form-data';
import { useWizardFieldErrors } from '../../../_hooks/use-wizard-field-errors';
import { TranslationRegisterEstablishmentResponsibleConstants } from '../../_constants/translation';
import { ResponsibleFormData } from '../../_types/responsible';
import { useResponsibleSchema } from '../../_validations/responsible-schema';

export const useResponsibleForm = () => {
  const t = useGetTranslations(
    TranslationRegisterEstablishmentResponsibleConstants.path,
  );

  const { responsibleSchema } = useResponsibleSchema();

  const form = useForm<ResponsibleFormData>({
    resolver: zodResolver(responsibleSchema),
    defaultValues: {
      name: '',
      cpf: '',
      phoneNumber: '',
    },
  });

  const { mutation } = useMutateStepsForm({ nextStepIndex: 2 });

  useStepsFormData({ form, dataKey: 'responsible' });
  useWizardFieldErrors({ form, step: 'responsible' });

  const handleSubmit = form.handleSubmit((responsible: ResponsibleFormData) => {
    mutation.mutate({ responsible });
  });

  return {
    form,
    mutation,
    t,
    handleSubmit,
  };
};
