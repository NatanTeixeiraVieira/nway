import z from 'zod';
import { establishmentFormSchema } from '../_validations/establishment-schema';

export type EstablishmentFormData = z.infer<typeof establishmentFormSchema>;
