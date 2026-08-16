import z from 'zod';
import { loginSchemaInfer } from '../_validations/login-schema';

export type LoginFormData = z.infer<typeof loginSchemaInfer>;
