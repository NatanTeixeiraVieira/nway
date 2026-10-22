import { AppError } from '@/errors/app-error';
import { WizardFieldError } from '@/store/wizard-field-error-store';
import {
  REGISTER_CODE_TARGETS,
  REGISTER_FIELD_TARGETS,
} from '../_constants/register-field-targets';

/**
 * Splits a register error into entries that belong to a known step field
 * and whatever is left (no natural field), which stays a toast.
 */
export const splitRegisterError = (error: AppError) => {
  const fieldErrors: WizardFieldError[] = [];
  const leftoverFieldErrors: AppError['fieldErrors'] = [];

  error.fieldErrors.forEach((fieldError) => {
    const target =
      REGISTER_CODE_TARGETS[fieldError.codes[0]] ??
      REGISTER_FIELD_TARGETS[fieldError.field];

    if (target) {
      fieldErrors.push({ ...target, ...fieldError, field: target.field });
      return;
    }

    leftoverFieldErrors.push(fieldError);
  });

  // class-validator's `message` only repeats what `fields` already carries.
  const hasValidationSourceField = error.fieldErrors.some(
    (fieldError) => fieldError.source === 'validation',
  );
  const fieldCoveredCodes = new Set(
    error.fieldErrors.flatMap((fieldError) => fieldError.codes),
  );
  const leftoverCodes: string[] = [];

  if (!hasValidationSourceField) {
    error.codes.forEach((code) => {
      if (fieldCoveredCodes.has(code)) return;

      const target = REGISTER_CODE_TARGETS[code];
      if (target) {
        fieldErrors.push({ ...target, codes: [code], source: 'domain' });
        return;
      }

      leftoverCodes.push(code);
    });
  }

  const leftover =
    leftoverCodes.length > 0 || leftoverFieldErrors.length > 0
      ? new AppError(
          error.statusCode,
          error.error,
          leftoverCodes,
          leftoverFieldErrors,
        )
      : null;

  return { fieldErrors, leftover };
};
