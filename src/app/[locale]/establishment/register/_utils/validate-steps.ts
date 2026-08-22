import { AppError } from '@/errors/app-error';
import { getTranslations } from '@/i18n/get-translations';
import { ZodObject } from 'zod';
import { StepsList } from '../_constants/steps';
import { TranslationRegisterEstablishmentConstants } from '../_constants/translation';
import { RegisterEstablishmentFormSteps } from '../_types/register-establishment';
import { StepName } from '../_types/steps';
import { getPreviousStepIndex } from './get-step-index';

const getPreviousGetSchema = (
  currentName: StepName,
): (() => Promise<ZodObject<Record<string, any>>>) | null => {
  const previousStep = StepsList[getPreviousStepIndex(currentName)];
  if (!previousStep?.schema) return null;

  return async () => {
    const schemaResult = await previousStep.schema();
    const schemaKey = `${previousStep.name}Schema` as keyof typeof schemaResult;
    return schemaResult[schemaKey] as ZodObject<Record<string, any>>;
  };
};

export const validateSteps = async (
  data: RegisterEstablishmentFormSteps | null,
  currentStepField: keyof RegisterEstablishmentFormSteps,
) => {
  const t = await getTranslations(
    TranslationRegisterEstablishmentConstants.commonPath,
  );

  // The login step's password is never persisted (it's sensitive and only
  // needed for the register POST), so re-validating the login step's own
  // schema here would always fail. What actually proves that step was
  // completed is that registration succeeded and produced an establishmentId.
  if (currentStepField === 'confirmation') {
    const hasCompletedLoginStep =
      !!data?.login?.email && !!data?.confirmation?.establishmentId;

    if (!hasCompletedLoginStep) {
      throw new AppError(403, 'Forbidden', t('errors.forbiddenStepError'));
    }

    return;
  }

  const previousStep = StepsList[getPreviousStepIndex(currentStepField)];
  const getSchema = getPreviousGetSchema(currentStepField);

  if (!getSchema) return;

  const prevSchema = await getSchema();
  const isResponsibleFormDataValid = prevSchema.safeParse(
    data?.[previousStep.name],
  );

  if (!isResponsibleFormDataValid.success) {
    throw new AppError(403, 'Forbidden', t('errors.forbiddenStepError'));
  }
};
