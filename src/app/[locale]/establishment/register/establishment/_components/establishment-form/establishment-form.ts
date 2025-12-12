import { useGetTranslations } from '@/i18n/get-translations';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { StepsList } from '../../../_constants/steps';
import { TranslationRegisterEstablishmentConstants } from '../../_constants/translation';
import { EstablishmentFormData } from '../../_types/establishment';
import { useEstablishmentSchema } from '../../_validations/establishment-schema';

export const useEstablishmentForm = () => {
  const t = useGetTranslations(TranslationRegisterEstablishmentConstants.path);
  const router = useRouter();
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

  const handleSubmit = form.handleSubmit((data: EstablishmentFormData) => {
    router.push(StepsList[3].path);
  });

  return {
    form,
    t,
    handleSubmit,
  };
};
