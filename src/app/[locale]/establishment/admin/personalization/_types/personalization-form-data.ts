import { z } from 'zod';
import { personalizationSchemaInfer } from '../_validation/personalization-schema';

export type PersonalizationFormData = z.infer<
  typeof personalizationSchemaInfer
>;
