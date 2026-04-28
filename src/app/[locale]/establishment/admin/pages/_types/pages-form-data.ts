import { z } from 'zod';
import { pageSchemaInfer } from '../_validation/page-schema';

export type PagesFormData = z.infer<typeof pageSchemaInfer>;
