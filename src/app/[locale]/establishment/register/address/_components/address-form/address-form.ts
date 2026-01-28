import { useGetTranslations } from '@/i18n/get-translations';
import { zodResolver } from '@hookform/resolvers/zod';
import { useQuery } from '@tanstack/react-query';
import { FocusEvent, useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useMutateStepsForm } from '../../../_hooks/use-mutate-steps-form';
import { useStepsFormData } from '../../../_hooks/use-steps-form-data';
import { QueryKeys } from '../../_constants/query-keys';
import { TranslationRegisterEstablishmentAddressConstants } from '../../_constants/translation';
import { postalCodeInfosService } from '../../_services/postal-code-infos';
import { AddressFormData } from '../../_types/address';
import { useAddressSchema } from '../../_validations/address-schema';

export const useAddressForm = () => {
  const t = useGetTranslations(
    TranslationRegisterEstablishmentAddressConstants.path,
  );

  const { addressSchema } = useAddressSchema();

  const form = useForm<AddressFormData>({
    resolver: zodResolver(addressSchema),
    defaultValues: {
      postalCode: '',
      state: '',
      city: '',
      neighborhood: '',
      street: '',
      streetNumber: '',
      complement: '',
    },
  });

  const { mutation } = useMutateStepsForm({ nextStepIndex: 1 });
  const [postalCode, setPostalCode] = useState('');

  const { data: postalCodeInfosData } = useQuery({
    queryKey: QueryKeys.postalCodeInfos(postalCode),
    queryFn: () => postalCodeInfosService.findByPostalCode(postalCode),
  });

  useEffect(() => {
    if (!postalCodeInfosData) return;

    form.setValue('state', postalCodeInfosData.state);
    form.setValue('city', postalCodeInfosData.city);
    form.setValue('neighborhood', postalCodeInfosData.neighborhood);
    form.setValue('street', postalCodeInfosData.street);
  }, [postalCodeInfosData]);

  useStepsFormData({ form, dataKey: 'address' });

  const handleSubmit = form.handleSubmit((address: AddressFormData) => {
    mutation.mutate({ address });
  });

  const handleCepBlur = (event: FocusEvent<HTMLInputElement, Element>) => {
    const { value } = event.target;

    if (value.length === 8) {
      setPostalCode(value);
    }
  };

  return {
    form,
    mutation,
    handleCepBlur,
    t,
    handleSubmit,
  };
};
