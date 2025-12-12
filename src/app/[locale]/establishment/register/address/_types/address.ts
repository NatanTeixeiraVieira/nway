import z from 'zod';
import { addressSchemaInfer } from '../_validations/address-schema';

export type AddressFormData = z.infer<typeof addressSchemaInfer>;
