import z from 'zod';
import { establishmentSchemaInfer } from '../_validations/establishment-schema';

export type EstablishmentFormData = z.infer<typeof establishmentSchemaInfer>;
