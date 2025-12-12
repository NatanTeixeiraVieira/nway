import z from 'zod';
import { responsibleSchemaInfer } from '../_validations/responsible-schema';

export type ResponsibleFormData = z.infer<typeof responsibleSchemaInfer>;
