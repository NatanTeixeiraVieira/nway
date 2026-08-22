import z from 'zod';
import { forgotPasswordSchemaInfer } from '../_validations/forgot-password-schema';

export type ForgotPasswordFormData = z.infer<typeof forgotPasswordSchemaInfer>;
