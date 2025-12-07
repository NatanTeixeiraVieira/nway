import { commonFieldSchema } from '@/validations/common-schemas';
import { z } from 'zod';

export const addressSchema = z.object({
  zipCode: commonFieldSchema('O CEP é obrigatório.').min(8, 'CEP inválido'),
  state: commonFieldSchema('Selecione um Estado.'),
  city: commonFieldSchema('Selecione uma cidade.'),
  neighborhood: commonFieldSchema('Bairro é obrigatório.'),
  street: commonFieldSchema('Rua é obrigatória.'),
  number: commonFieldSchema('Número é obrigatório.'),
  complement: z.string().optional(),
});
