import { useErrorHandling } from '@/hooks/use-error-handling';
import { useQuerySuccess } from '@/hooks/use-query-success';
import { useGetTranslations } from '@/i18n/get-translations';
import { isValidCNPJ } from '@/validations/common-schemas';
import { zodResolver } from '@hookform/resolvers/zod';
import { useQuery } from '@tanstack/react-query';
import { FocusEvent, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useMutateStepsForm } from '../../../_hooks/use-mutate-steps-form';
import { useStepsFormData } from '../../../_hooks/use-steps-form-data';
import { RegisterEstablishmentQueryKeys } from '../../_constants/query-keys';
import { TranslationRegisterEstablishmentConstants } from '../../_constants/translation';
import { cnpjInfosService } from '../../_services/cnpj-infos';
import { EstablishmentFormData } from '../../_types/establishment';
import { useEstablishmentSchema } from '../../_validations/establishment-schema';

export const useEstablishmentForm = () => {
  const t = useGetTranslations(TranslationRegisterEstablishmentConstants.path);
  const { establishmentSchema } = useEstablishmentSchema();

  const [cnpj, setCnpj] = useState('');

  const { data: cnpjData, error } = useQuery({
    queryKey: RegisterEstablishmentQueryKeys.cnpjInfos(cnpj),
    queryFn: () => cnpjInfosService.findCnpjInfos(cnpj),
    enabled: !!cnpj,
  });

  useErrorHandling({ error, onError: () => form.setValue('legalName', '') });

  useQuerySuccess({
    data: cnpjData,
    onSuccess: ({ data }) => {
      form.setValue('legalName', data.legalName);
    },
  });

  const form = useForm<EstablishmentFormData>({
    resolver: zodResolver(establishmentSchema),
    defaultValues: {
      cnpj: '',
      legalName: '',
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

  const handleCnpjBlur = (event: FocusEvent<HTMLInputElement, Element>) => {
    const { value } = event.target;

    if (value.length === 14 && isValidCNPJ(value)) {
      setCnpj(value);
      return;
    }

    setCnpj('');
    form.setValue('legalName', '');
  };

  return {
    form,
    mutation,
    handleCnpjBlur,
    t,
    handleSubmit,
  };
};
