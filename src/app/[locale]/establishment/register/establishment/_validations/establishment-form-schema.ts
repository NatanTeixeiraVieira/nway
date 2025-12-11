import { requiredCommonFieldSchema } from '@/validations/common-schemas';
import z from 'zod';

export const establishmentFormSchema = z.object({
  cnpj: requiredCommonFieldSchema('O CNPJ é obrigatório.')
    .min(14, 'CNPJ inválido.')
    .max(14, 'CNPJ inválido.'),
  companyName: requiredCommonFieldSchema('A razão social é obrigatória.'),
  establishmentName: requiredCommonFieldSchema(
    'Nome do estabelecimento é obrigatório.',
  ),
  phone: requiredCommonFieldSchema('Telefone é obrigatório.'),
  urlSlug: requiredCommonFieldSchema('URL é obrigatória.'),
});
