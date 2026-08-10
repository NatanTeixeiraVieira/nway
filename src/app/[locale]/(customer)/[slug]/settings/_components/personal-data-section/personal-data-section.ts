import { useErrorHandling } from '@/hooks/use-error-handling';
import { useGetTranslations } from '@/i18n/get-translations';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { SettingsQueryKeys } from '../../_constants/query-keys';
import { TranslationCustomerSettingsConstants } from '../../_constants/translation';
import { customerProfileService } from '../../_services/customer-profile.service';
import { PersonalDataFormData } from '../../_types/personal-data-form-data';
import { usePersonalDataSchema } from '../../_validations/personal-data-schema';

export const usePersonalDataSection = () => {
  const t = useGetTranslations(TranslationCustomerSettingsConstants.path);
  const { personalDataSchema } = usePersonalDataSchema();
  const queryClient = useQueryClient();

  const form = useForm<PersonalDataFormData>({
    resolver: zodResolver(personalDataSchema),
    defaultValues: { name: '', email: '', cpf: '', phoneNumber: '' },
  });

  const {
    data: profile,
    isLoading,
    error: profileError,
  } = useQuery({
    queryKey: SettingsQueryKeys.customerProfile,
    queryFn: async () => (await customerProfileService.findMe()).data,
  });
  useErrorHandling({ error: profileError });

  useEffect(() => {
    if (!profile) return;

    form.reset({
      name: profile.name,
      email: profile.email,
      cpf: profile.cpf ?? '',
      phoneNumber: profile.phoneNumber?.startsWith('55')
        ? profile.phoneNumber?.slice(2)
        : (profile.phoneNumber ?? ''),
    });
  }, [profile]);

  const {
    mutate,
    isPending,
    error: updateError,
  } = useMutation({
    mutationFn: (data: PersonalDataFormData) =>
      customerProfileService.updateMe({
        name: data.name,
        email: data.email,
        phoneNumber: data.phoneNumber ? `55${data.phoneNumber}` : null,
        cpf: !profile?.cpf && data.cpf ? data.cpf : undefined,
      }),
    onSuccess: (response) => {
      queryClient.setQueryData(
        SettingsQueryKeys.customerProfile,
        response.data,
      );
      toast.success(t('toasts.profileUpdateSuccess'));
    },
  });
  useErrorHandling({ error: updateError });

  const handleSubmit = form.handleSubmit((data) => {
    mutate(data);
  });

  return {
    form,
    handleSubmit,
    isLoading,
    isSubmitting: isPending,
    isCpfEditable: !profile?.cpf,
    t,
  };
};
