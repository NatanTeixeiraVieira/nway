import { QueryKeys } from '@/constants/query-keys';
import { useGetTranslations } from '@/i18n/get-translations';
import { cityService } from '@/services/city';
import { zodResolver } from '@hookform/resolvers/zod';
import { useQuery } from '@tanstack/react-query';
import { FocusEvent, useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { AddressFormProps } from '.';
import { useMutateStepsForm } from '../../../_hooks/use-mutate-steps-form';
import { useStepsFormData } from '../../../_hooks/use-steps-form-data';
import { useWizardFieldErrors } from '../../../_hooks/use-wizard-field-errors';
import { useStepsStore } from '../../../_store/steps';
import { AddressQueryKeys } from '../../_constants/query-keys';
import { TranslationRegisterEstablishmentAddressConstants } from '../../_constants/translation';
import { AddressFormData } from '../../_types/address';
import { useAddressSchema } from '../../_validations/address-schema';
import { postalCodeInfosService } from '@/services/postal-code-infos.service';

type Props = Pick<AddressFormProps, 'states'>;

export const useAddressForm = ({ states }: Props) => {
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

  const state = form.watch('state');

  const { mutation } = useMutateStepsForm({ nextStepIndex: 1 });
  const [postalCode, setPostalCode] = useState('');

  const {
    state: { stepsData },
  } = useStepsStore();

  const { data: postalCodeInfosData } = useQuery({
    queryKey: AddressQueryKeys.postalCodeInfos(postalCode),
    queryFn: () => postalCodeInfosService.findByPostalCode(postalCode),
    enabled: postalCode.length === 8,
  });

  const { data: citiesData } = useQuery({
    queryKey: QueryKeys.citiesByState(state),
    queryFn: () => cityService.findCityByState(state),
    enabled: !!state,
  });

  useEffect(() => {
    if (!citiesData?.data?.items?.[0].id) return;

    if (postalCodeInfosData) {
      const city = citiesData.data.items.find(
        ({ name }) => name === postalCodeInfosData.city,
      );

      if (city) {
        form.setValue('city', city?.id);
        return;
      }
    }

    form.setValue(
      'city',
      stepsData.address?.city ?? citiesData?.data.items[0].id,
    );
  }, [citiesData]);

  useEffect(() => {
    if (!postalCodeInfosData) return;

    const state = states.items.find(
      ({ name }) => postalCodeInfosData.state === name,
    );

    if (state) {
      form.setValue('state', state?.id);
    }

    form.setValue('neighborhood', postalCodeInfosData.neighborhood);
    form.setValue('street', postalCodeInfosData.street);
  }, [postalCodeInfosData]);

  useStepsFormData({ form, dataKey: 'address' });
  useWizardFieldErrors({ form, step: 'address' });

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
    citiesData,
    handleCepBlur,
    t,
    handleSubmit,
  };
};
