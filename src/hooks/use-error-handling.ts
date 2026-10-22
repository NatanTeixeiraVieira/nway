import { toast } from '@/components/ui/sonner';
import { AppError } from '@/errors/app-error';
import {
  resolveBusinessMessage,
  resolveFieldDescription,
} from '@/errors/resolve-error-message';
import { useGetTranslations } from '@/i18n/get-translations';
import { useEffect } from 'react';
import { FieldPath, FieldValues, UseFormReturn } from 'react-hook-form';

type FieldMap<T extends FieldValues> = Partial<Record<string, FieldPath<T>>>;

type Props<T extends FieldValues = FieldValues> = {
  error: Error | AppError | null;
  onError?: (error: Error | AppError) => void;
  form?: UseFormReturn<T>;
  fieldMap?: FieldMap<T>;
  // Stripped from every `fieldErrors[].field` before lookup, for endpoints
  // whose payload is nested under a wrapper key (e.g. multipart `dto.`).
  fieldPathPrefix?: string;
  // Titles the fallback toast with the field's label when a field error
  // can't be attached to the form, so the user still knows what's wrong.
  fieldLabels?: Partial<Record<string, string>>;
};

type ToastEntry = { title: string; description: string };

const fieldExistsOnForm = <T extends FieldValues>(
  form: UseFormReturn<T>,
  field: FieldPath<T>,
) => {
  if (form.getValues(field) !== undefined) return true;

  // A registered-but-empty leaf (e.g. `promotion.value` right after the
  // promotion is enabled) reads as undefined; its parent object doesn't.
  const parentPath = field.split('.').slice(0, -1).join('.');
  if (!parentPath) return false;

  const parent: unknown = form.getValues(parentPath as FieldPath<T>);
  return typeof parent === 'object' && parent !== null;
};

const stripPrefix = (field: string, prefix?: string) =>
  prefix && field.startsWith(prefix) ? field.slice(prefix.length) : field;

export const useErrorHandling = <T extends FieldValues = FieldValues>({
  error,
  onError,
  form,
  fieldMap,
  fieldPathPrefix,
  fieldLabels,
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
      const field = stripPrefix(fieldError.field, fieldPathPrefix);
      const targetField = (fieldMap?.[fieldError.codes[0]] ??
        field) as FieldPath<T>;
      const canSetField = Boolean(form) && fieldExistsOnForm(form!, targetField);

      if (canSetField) {
        form!.setError(targetField, {
          message: resolveFieldDescription(t, tValidation, fieldError),
        });
        return;
      }

      const title =
        fieldLabels?.[field] ??
        (fieldError.source === 'domain'
          ? resolveBusinessMessage(t, fieldError.codes[0], 'title')
          : t('GENERIC_ERROR.title'));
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
        description: unresolved
          .map((entry) =>
            unresolved.length > 1 && entry.title !== unresolved[0].title
              ? `${entry.title}: ${entry.description}`
              : entry.description,
          )
          .join(' '),
      });
    }
  }, [error]);
};
