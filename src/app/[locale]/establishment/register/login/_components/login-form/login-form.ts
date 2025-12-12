import { useGetTranslations } from '@/i18n/get-translations';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { StepsList } from '../../../_constants/steps';
import { TranslationRegisterEstablishmentLoginConstants } from '../../_constants/translation';
import { LoginFormData } from '../../_types/login';
import { useLoginSchema } from '../../_validations/login-schema';

export const useLoginForm = () => {
  const t = useGetTranslations(
    TranslationRegisterEstablishmentLoginConstants.path,
  );
  const router = useRouter();
  const { loginSchema } = useLoginSchema();

  const form = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
      confirmPassword: '',
    },
  });

  const handleSubmit = form.handleSubmit((data: LoginFormData) => {
    router.push(StepsList[4].path);
  });

  return {
    form,
    t,
    handleSubmit,
  };
};
