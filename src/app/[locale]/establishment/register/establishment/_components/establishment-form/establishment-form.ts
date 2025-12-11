import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslations } from 'next-intl';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { StepsList } from '../../../_constants/steps';
import { TranslationRegisterEstablishmentConstants } from '../../_constants/translation';
import { EstablishmentFormData } from '../../_types/establishment';
import { establishmentFormSchema } from '../../_validations/establishment-form-schema';

export const useEstablishmentForm = () => {
  const t = useTranslations(TranslationRegisterEstablishmentConstants.path);
  const router = useRouter();

  const form = useForm<EstablishmentFormData>({
    resolver: zodResolver(establishmentFormSchema),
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
