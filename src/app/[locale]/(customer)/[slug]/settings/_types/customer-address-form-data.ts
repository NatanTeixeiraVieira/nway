import z from 'zod';
import { customerAddressSchemaInfer } from '../_validations/customer-address-schema';

export type CustomerAddressFormData = z.infer<
  typeof customerAddressSchemaInfer
>;
