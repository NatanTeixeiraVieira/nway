import { requiredCommonFieldSchema } from '@/validations/common-schemas';
import z from 'zod';

export const responsibleSchema = z.object({
  name: requiredCommonFieldSchema('O nome é obrigatório.').min(
    3,
    'O nome deve conter pelo menos 3 caracteres.',
  ),
  cpf: z.string().min(11, 'CPF inválido.').max(11, 'CPF inválido.'),
  phone: requiredCommonFieldSchema('O telefone é obrigatório.')
    .min(10, 'Telefone inválido.')
    .max(11, 'Telefone inválido.'),
});
