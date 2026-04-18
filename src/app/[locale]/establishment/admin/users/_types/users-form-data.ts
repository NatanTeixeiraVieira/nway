import { z } from 'zod';
import { usersSchemaInfer } from '../_validation/users-schema';

export type UsersFormData = z.infer<typeof usersSchemaInfer>;
