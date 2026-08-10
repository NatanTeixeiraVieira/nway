import z from 'zod';
import { personalDataSchemaInfer } from '../_validations/personal-data-schema';

export type PersonalDataFormData = z.infer<typeof personalDataSchemaInfer>;
