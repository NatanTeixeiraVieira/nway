import { useGetTranslations } from '@/i18n/get-translations';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { StepsList } from '../../../_constants/steps';
import { TranslationRegisterEstablishmentResponsibleConstants } from '../../_constants/translation';
import { ResponsibleFormData } from '../../_types/responsible';
import { useResponsibleSchema } from '../../_validations/responsible-schema';

export const useResponsibleForm = () => {
  const t = useGetTranslations(
    TranslationRegisterEstablishmentResponsibleConstants.path,
  );

  const router = useRouter();
  const { responsibleSchema } = useResponsibleSchema();

  const form = useForm<ResponsibleFormData>({
    resolver: zodResolver(responsibleSchema),
    defaultValues: {
      name: '',
      cpf: '',
      phone: '',
    },
  });

  const handleSubmit = form.handleSubmit((data: ResponsibleFormData) => {
    router.push(StepsList[2].path);
  });

  return {
    form,
    t,
    handleSubmit,
  };
};
