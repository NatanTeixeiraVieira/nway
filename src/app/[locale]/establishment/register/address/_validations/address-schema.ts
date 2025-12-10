import { requiredCommonFieldSchema } from '@/validations/common-schemas';
import { z } from 'zod';

export const addressSchema = z.object({
  zipCode: requiredCommonFieldSchema('O CEP é obrigatório.').min(
    8,
    'CEP inválido',
  ),
  state: requiredCommonFieldSchema('Selecione um Estado.'),
  city: requiredCommonFieldSchema('Selecione uma cidade.'),
  neighborhood: requiredCommonFieldSchema('Bairro é obrigatório.'),
  street: requiredCommonFieldSchema('Rua é obrigatória.'),
  number: requiredCommonFieldSchema('Número é obrigatório.'),
  complement: z.string().optional(),
});
