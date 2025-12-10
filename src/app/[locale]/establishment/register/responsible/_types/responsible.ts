import z from 'zod';
import { responsibleSchema } from '../_validations/responsible';

export type ResponsibleFormData = z.infer<typeof responsibleSchema>;
