import { AppError } from '@/errors/app-error';
import { useErrorHandling } from '@/hooks/use-error-handling';
import { useGetTranslations } from '@/i18n/get-translations';
import { useWizardFieldErrorStore } from '@/store/wizard-field-error-store';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { useEffect, useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { StepsList } from '../../../_constants/steps';
import { useWizardFieldErrors } from '../../../_hooks/use-wizard-field-errors';
import { registerEstablishmentStepsService } from '../../../_services/register-establishment-steps';
import { splitRegisterError } from '../../../_utils/split-register-error';
import { TranslationRegisterEstablishmentLoginConstants } from '../../_constants/translation';
import { registerEstablishmnentService } from '../../_services/register-establishment';
import { LoginFormData } from '../../_types/login';
import { useLoginSchema } from '../../_validations/login-schema';

export const useLoginForm = () => {
  const t = useGetTranslations(
    TranslationRegisterEstablishmentLoginConstants.path,
  );
  const router = useRouter();
  const { loginSchema } = useLoginSchema();

  const { mutate, isPending, error } = useMutation({
    mutationFn: async (loginData: LoginFormData) => {
      const steps = await registerEstablishmentStepsService.getData();
      if (
        !steps ||
        !steps.address ||
        !steps.establishment ||
        !steps.responsible
      ) {
        throw new AppError(
          400,
          'Steps data missing',
          'Cannot proceed with registration without previous steps data.',
        );
      }

      return await registerEstablishmnentService.register({
        postalCode: steps.address.postalCode,
        neighborhood: steps.address.neighborhood,
        street: steps.address.street,
        streetNumber: steps.address.streetNumber,
        complement: steps.address.complement,

        responsibleName: steps.responsible.name,
        responsibleCpf: steps.responsible.cpf,
        responsiblePhoneNumber: `55${steps.responsible.phoneNumber}`,

        cnpj: steps.establishment.cnpj,

        establishmentName: steps.establishment.establishmentName,
        establishmentPhoneNumber: `55${steps.establishment.phone}`,
        slug: steps.establishment.urlSlug,
        email: loginData.email,
        password: loginData.password,
      });
    },
    onSuccess: () => {
      router.push(StepsList[4].path);
    },
  });

  const form = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
      confirmPassword: '',
    },
  });

  const setPendingFieldErrors = useWizardFieldErrorStore(
    (state) => state.setPendingFieldErrors,
  );

  useWizardFieldErrors({ form, step: 'login' });

  // Most of the register payload was collected on earlier steps, so a field
  // error usually belongs to a form that isn't mounted here. See the wizard
  // field-error escape hatch documented in the frontend CLAUDE.md.
  const crossStepError = useMemo(() => {
    if (!(error instanceof AppError)) return null;

    const { fieldErrors, leftover } = splitRegisterError(error);
    const firstStep = StepsList.find(({ name }) =>
      fieldErrors.some(({ step }) => step === name && step !== 'login'),
    );

    return firstStep ? { fieldErrors, leftover, firstStep } : null;
  }, [error]);

  useEffect(() => {
    if (!crossStepError) return;

    setPendingFieldErrors(crossStepError.fieldErrors);
    router.push(crossStepError.firstStep.path);
  }, [crossStepError]);

  useErrorHandling({
    error: crossStepError ? crossStepError.leftover : error,
    form,
    fieldMap: { EMAIL_ALREADY_IN_USE: 'email' },
  });

  const handleSubmit = form.handleSubmit((data: LoginFormData) => {
    mutate(data);
  });

  return {
    form,
    isPending,
    t,
    handleSubmit,
  };
};
