import { AppErrorFieldError } from '@/errors/app-error';
import {
  KNOWN_ERROR_CODES,
  KNOWN_VALIDATION_CODES,
} from '@/errors/known-error-codes';
import { Translator } from '@/types/validations';

export const resolveBusinessMessage = (
  t: Translator,
  code: string,
  part: 'title' | 'description',
) => {
  const key = KNOWN_ERROR_CODES.has(code) ? code : 'GENERIC_ERROR';
  return t(`${key}.${part}`);
};

export const resolveFieldDescription = (
  t: Translator,
  tValidation: Translator,
  fieldError: Pick<AppErrorFieldError, 'codes' | 'source'>,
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
