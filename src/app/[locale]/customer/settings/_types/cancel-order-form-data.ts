import z from 'zod';
import { cancelOrderSchemaInfer } from '../_validations/cancel-order-schema';

export type CancelOrderFormData = z.infer<typeof cancelOrderSchemaInfer>;
