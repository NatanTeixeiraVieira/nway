import z from 'zod';
import { categorySchemaInfer } from '../_validations/category-schema';

export type CategoryFormData = z.infer<typeof categorySchemaInfer>;
