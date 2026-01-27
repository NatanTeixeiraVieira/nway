import { useGetTranslations } from '@/i18n/get-translations';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { useMutateStepsForm } from '../../../_hooks/use-mutate-steps-form';
import { useStepsFormData } from '../../../_hooks/use-steps-form-data';
import { TranslationRegisterEstablishmentAddressConstants } from '../../_constants/translation';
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

  useStepsFormData({ form, dataKey: 'address' });

  const handleSubmit = form.handleSubmit((address: AddressFormData) => {
    mutation.mutate({ address });
  });

  return {
    form,
    mutation,
    t,
    handleSubmit,
  };
};
