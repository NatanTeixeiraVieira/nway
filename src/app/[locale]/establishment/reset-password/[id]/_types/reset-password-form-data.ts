import z from 'zod';
import { resetPasswordSchemaInfer } from '../_validations/reset-password-schema';

export type ResetPasswordFormData = z.infer<typeof resetPasswordSchemaInfer>;
