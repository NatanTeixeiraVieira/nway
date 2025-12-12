import z from 'zod';
import { confirmationSchemaInfer } from '../_validations/confirmation-schema';

export type ConfirmationFormData = z.infer<typeof confirmationSchemaInfer>;
