import { useGetTranslations } from '@/i18n/get-translations';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { TranslationRegisterEstablishmentResponsibleConstants } from '../../_constants/translation';
import { ResponsibleFormData } from '../../_types/responsible';
import { responsibleSchema } from '../../_validations/responsible';

export const useResponsibleForm = () => {
  const t = useGetTranslations(
    TranslationRegisterEstablishmentResponsibleConstants.path,
  );

  const form = useForm<ResponsibleFormData>({
    resolver: zodResolver(responsibleSchema),
    defaultValues: {
      name: '',
      cpf: '',
      phone: '',
    },
  });

  const handleSubmit = form.handleSubmit((data: ResponsibleFormData) => {
    console.log('🚀 ~ ResponsiblePage ~ data:', data);
  });

  return {
    form,
    t,
    handleSubmit,
  };
};
