import z from 'zod';
import { responsibleSchema } from '../_validations/responsible-schema';

export type ResponsibleFormData = z.infer<typeof responsibleSchema>;
