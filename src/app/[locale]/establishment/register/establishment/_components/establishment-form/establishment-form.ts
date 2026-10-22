import { useErrorHandling } from '@/hooks/use-error-handling';
import { useQuerySuccess } from '@/hooks/use-query-success';
import { useGetTranslations } from '@/i18n/get-translations';
import { isValidCNPJ } from '@/validations/common-schemas';
import { zodResolver } from '@hookform/resolvers/zod';
import { useQuery } from '@tanstack/react-query';
import { ChangeEvent, FocusEvent, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useMutateStepsForm } from '../../../_hooks/use-mutate-steps-form';
import { useStepsFormData } from '../../../_hooks/use-steps-form-data';
import { useWizardFieldErrors } from '../../../_hooks/use-wizard-field-errors';
import { RegisterEstablishmentQueryKeys } from '../../_constants/query-keys';
import { TranslationRegisterEstablishmentConstants } from '../../_constants/translation';
import { cnpjInfosService } from '../../_services/cnpj-infos';
import { EstablishmentFormData } from '../../_types/establishment';
import { useEstablishmentSchema } from '../../_validations/establishment-schema';

// Keeps the input within what the API's slug format accepts while the user
// types. A trailing hyphen is left alone so "minha-" can become "minha-loja";
// the schema rejects it if it's still there on submit.
const normalizeSlugInput = (value: string) =>
  value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[\s_]+/g, '-')
    .replace(/[^a-z0-9-]/g, '')
    .replace(/-{2,}/g, '-')
    .replace(/^-+/, '');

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

  useWizardFieldErrors({ form, step: 'establishment' });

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

  const handleUrlSlugChange = (
    event: ChangeEvent<HTMLInputElement>,
    onChange: (value: string) => void,
  ) => {
    onChange(normalizeSlugInput(event.target.value));
  };

  return {
    form,
    mutation,
    handleCnpjBlur,
    handleUrlSlugChange,
    t,
    handleSubmit,
  };
};
