import z from 'zod';
import { confirmationSchema } from '../_validations/confirmation-schema';

export type ConfirmationFormData = z.infer<typeof confirmationSchema>;
