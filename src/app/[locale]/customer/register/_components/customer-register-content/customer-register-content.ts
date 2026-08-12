import { toast } from '@/components/ui/sonner';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { customerService } from '../../_services/customer-register.service';
import {
  customerRegisterSchemaInfer,
  useCustomerRegisterSchema,
} from '../../_validations/customer-register-schema';

type CustomerRegisterFormValues = z.infer<typeof customerRegisterSchemaInfer>;

type Props = {
  slug: string;
};

export const useCustomerRegisterContent = ({ slug }: Props) => {
  const router = useRouter();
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
      toast.success('Account created successfully!');
      router.push(`/${slug}/login`);
    },
    onError: () => {
      toast.error('Failed to create account.');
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
  };
};
