import { z } from 'zod';
import { roleSchemaInfer } from '../_validation/role-schema';

export type RolesFormData = z.infer<typeof roleSchemaInfer>;
