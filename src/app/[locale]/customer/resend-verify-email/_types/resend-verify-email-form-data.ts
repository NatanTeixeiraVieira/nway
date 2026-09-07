import z from 'zod';
import { resendVerifyEmailSchemaInfer } from '../_validations/resend-verify-email-schema';

export type ResendVerifyEmailFormData = z.infer<
  typeof resendVerifyEmailSchemaInfer
>;
