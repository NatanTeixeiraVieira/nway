import { toast } from '@/components/ui/sonner';
import { AppError, AppErrorFieldError } from '@/errors/app-error';
import {
  KNOWN_ERROR_CODES,
  KNOWN_VALIDATION_CODES,
} from '@/errors/known-error-codes';
import { useGetTranslations } from '@/i18n/get-translations';
import { Translator } from '@/types/validations';
import { useEffect } from 'react';
import { FieldPath, FieldValues, UseFormReturn } from 'react-hook-form';

type FieldMap<T extends FieldValues> = Partial<Record<string, FieldPath<T>>>;

type Props<T extends FieldValues = FieldValues> = {
  error: Error | AppError | null;
  onError?: (error: Error | AppError) => void;
  form?: UseFormReturn<T>;
  fieldMap?: FieldMap<T>;
};

type ToastEntry = { title: string; description: string };

const resolveBusinessMessage = (
  t: Translator,
  code: string,
  part: 'title' | 'description',
) => {
  const key = KNOWN_ERROR_CODES.has(code) ? code : 'GENERIC_ERROR';
  return t(`${key}.${part}`);
};

const resolveFieldDescription = (
  t: Translator,
  tValidation: Translator,
  fieldError: AppErrorFieldError,
) =>
  fieldError.codes
    .map((code) =>
      fieldError.source === 'validation'
        ? KNOWN_VALIDATION_CODES.has(code)
          ? tValidation(code)
          : t('GENERIC_ERROR.description')
        : resolveBusinessMessage(t, code, 'description'),
    )
    .join(' ');

const fieldExistsOnForm = <T extends FieldValues>(
  form: UseFormReturn<T>,
  field: FieldPath<T>,
) => form.getValues(field) !== undefined;

export const useErrorHandling = <T extends FieldValues = FieldValues>({
  error,
  onError,
  form,
  fieldMap,
}: Props<T>) => {
  const t = useGetTranslations('common.errorMessages');
  const tValidation = useGetTranslations('common.validationMessages');

  useEffect(() => {
    if (!error) return;
    onError?.(error);

    if (!(error instanceof AppError)) {
      toast.error(t('GENERIC_ERROR.title'), {
        description: t('GENERIC_ERROR.description'),
      });
      return;
    }

    const unresolved: ToastEntry[] = [];
    const fieldCoveredCodes = new Set(
      error.fieldErrors.flatMap((fieldError) => fieldError.codes),
    );
    const hasValidationSourceField = error.fieldErrors.some(
      (fieldError) => fieldError.source === 'validation',
    );

    error.fieldErrors.forEach((fieldError) => {
      const targetField = (fieldMap?.[fieldError.codes[0]] ??
        fieldError.field) as FieldPath<T>;
      const canSetField = Boolean(form) && fieldExistsOnForm(form!, targetField);

      if (canSetField) {
        form!.setError(targetField, {
          message: resolveFieldDescription(t, tValidation, fieldError),
        });
        return;
      }

      const title =
        fieldError.source === 'domain'
          ? resolveBusinessMessage(t, fieldError.codes[0], 'title')
          : t('GENERIC_ERROR.title');
      unresolved.push({
        title,
        description: resolveFieldDescription(t, tValidation, fieldError),
      });
    });

    // Non-field (whole-response) codes: skipped when the fieldErrors came from
    // class-validator, since its `message` is a free-text duplicate of what
    // `fieldErrors` already carries — never a source of extra information.
    if (!hasValidationSourceField) {
      error.codes.forEach((code) => {
        if (fieldCoveredCodes.has(code)) return;

        const targetField = fieldMap?.[code];
        if (targetField && form) {
          form.setError(targetField, {
            message: resolveBusinessMessage(t, code, 'description'),
          });
          return;
        }

        unresolved.push({
          title: resolveBusinessMessage(t, code, 'title'),
          description: resolveBusinessMessage(t, code, 'description'),
        });
      });
    }

    if (unresolved.length > 0) {
      toast.error(unresolved[0].title, {
        description: unresolved.map((entry) => entry.description).join(' '),
      });
    }
  }, [error]);
};
