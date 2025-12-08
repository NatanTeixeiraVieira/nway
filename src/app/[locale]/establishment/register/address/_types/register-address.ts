import z from 'zod';
import { addressSchema } from '../_validations/address-schema';

export type AddressFormData = z.infer<typeof addressSchema>;
