import z from 'zod';
import { customerLoginSchemaInfer } from '../_validations/customer-login-schema';

export type CustomerLoginFormData = z.infer<typeof customerLoginSchemaInfer>;
