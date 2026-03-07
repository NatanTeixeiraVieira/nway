import { z } from 'zod';
import { productSchemaInfer } from '../_validations/product-schema';

export type ProductFormData = z.infer<typeof productSchemaInfer>;
