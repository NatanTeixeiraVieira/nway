import { useGetTranslations } from '@/i18n/get-translations';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { useMutateStepsForm } from '../../../_hooks/use-mutate-steps-form';
import { useStepsFormData } from '../../../_hooks/use-steps-form-data';
import { TranslationRegisterEstablishmentConstants } from '../../_constants/translation';
import { EstablishmentFormData } from '../../_types/establishment';
import { useEstablishmentSchema } from '../../_validations/establishment-schema';

export const useEstablishmentForm = () => {
  const t = useGetTranslations(TranslationRegisterEstablishmentConstants.path);
  const { establishmentSchema } = useEstablishmentSchema();

  const form = useForm<EstablishmentFormData>({
    resolver: zodResolver(establishmentSchema),
    defaultValues: {
      cnpj: '',
      companyName: '',
      establishmentName: '',
      phone: '',
      urlSlug: '',
    },
  });

  const { mutation } = useMutateStepsForm({ nextStepIndex: 3 });

  useStepsFormData({ form, dataKey: 'establishment' });

  const handleSubmit = form.handleSubmit(
    (establishment: EstablishmentFormData) => {
      mutation.mutate({ establishment });
    },
  );

  return {
    form,
    mutation,
    t,
    handleSubmit,
  };
};
