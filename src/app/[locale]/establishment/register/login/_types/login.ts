import z from 'zod';
import { loginFormSchema } from '../_validations/login-schema';

export type LoginFormData = z.infer<typeof loginFormSchema>;
