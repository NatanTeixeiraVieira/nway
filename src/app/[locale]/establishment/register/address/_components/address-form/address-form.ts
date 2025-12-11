import { useGetTranslations } from '@/i18n/get-translations';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { StepsList } from '../../../_constants/steps';
import { TranslationRegisterEstablishmentAddressConstants } from '../../_constants/translation';
import { AddressFormData } from '../../_types/address';
import { useAddressSchema } from '../../_validations/address-schema';

export const useAddressForm = () => {
  const t = useGetTranslations(
    TranslationRegisterEstablishmentAddressConstants.path,
  );

  const router = useRouter();
  const { addressSchema } = useAddressSchema();

  const form = useForm<AddressFormData>({
    resolver: zodResolver(addressSchema),
    defaultValues: {
      zipCode: '',
      state: '',
      city: '',
      neighborhood: '',
      street: '',
      number: '',
      complement: '',
    },
  });

  const mutation = useMutation({
    mutationFn: async (data: AddressFormData) => {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      console.log('Form data submitted:', data);
      return data;
    },
    onSuccess: () => {
      console.log('Registration successful!');
      router.push(StepsList[1].path);
    },
  });

  const handleSubmit = form.handleSubmit((data: AddressFormData) => {
    mutation.mutate(data);
  });

  return {
    form,
    mutation,
    t,
    handleSubmit,
  };
};
