import { resolveFieldDescription } from '@/errors/resolve-error-message';
import { useGetTranslations } from '@/i18n/get-translations';
import { useWizardFieldErrorStore } from '@/store/wizard-field-error-store';
import { useEffect } from 'react';
import { FieldPath, FieldValues, UseFormReturn } from 'react-hook-form';
import { StepName } from '../_types/steps';

type Props<T extends FieldValues> = {
  form: UseFormReturn<T>;
  step: StepName;
};

/**
 * Applies the field errors another step left for this one in
 * `useWizardFieldErrorStore` (see the wizard escape hatch in CLAUDE.md).
 */
export const useWizardFieldErrors = <T extends FieldValues>({
  form,
  step,
}: Props<T>) => {
  const t = useGetTranslations('common.errorMessages');
  const tValidation = useGetTranslations('common.validationMessages');
  const consumePendingFieldErrors = useWizardFieldErrorStore(
    (state) => state.consumePendingFieldErrors,
  );

  useEffect(() => {
    const pending = consumePendingFieldErrors(step);

    pending.forEach((fieldError, index) => {
      form.setError(
        fieldError.field as FieldPath<T>,
        { message: resolveFieldDescription(t, tValidation, fieldError) },
        { shouldFocus: index === 0 },
      );
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
};
