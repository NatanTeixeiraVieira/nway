import { toast } from '@/components/ui/sonner';
import { customerRedirectWhenNotAuthenticated } from '@/constants/redirects';
import { useErrorHandling } from '@/hooks/use-error-handling';
import { useGetTranslations } from '@/i18n/get-translations';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { TranslationCustomerRegisterConstants } from '../../_constants/translation';
import { customerService } from '../../_services/customer-register.service';
import {
  customerRegisterSchemaInfer,
  useCustomerRegisterSchema,
} from '../../_validations/customer-register-schema';

type CustomerRegisterFormValues = z.infer<typeof customerRegisterSchemaInfer>;

export const useCustomerRegisterContent = () => {
  const router = useRouter();
  const t = useGetTranslations(TranslationCustomerRegisterConstants.path);
  const { customerRegisterSchema } = useCustomerRegisterSchema();

  const form = useForm<CustomerRegisterFormValues>({
    resolver: zodResolver(customerRegisterSchema),
    defaultValues: {
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
      acceptTerms: false,
    },
  });

  const createMutation = useMutation({
    mutationFn: customerService.create,
    onSuccess: () => {
      toast.success(t('toasts.createSuccess'));
      router.push(customerRedirectWhenNotAuthenticated);
    },
  });

  useErrorHandling({
    error: createMutation.error,
    form,
    fieldMap: {
      EMAIL_ALREADY_IN_USE: 'email',
      CUSTOMER_ALREADY_EXISTS: 'email',
    },
  });

  const handleSubmit = form.handleSubmit((values) => {
    createMutation.mutate({
      name: values.name,
      email: values.email,
      password: values.password,
    });
  });

  return {
    form,
    isSubmitting: createMutation.isPending,
    handleSubmit,
    t,
  };
};
