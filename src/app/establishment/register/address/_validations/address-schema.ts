import z from 'zod';

export const addressSchema = z.object({
  zipCode: z.string().min(8, 'CEP inválido'),
  state: z.string().min(1, 'Selecione um estado'),
  city: z.string().min(1, 'Selecione uma cidade'),
  neighborhood: z.string().min(1, 'Bairro é obrigatório'),
  street: z.string().min(1, 'Rua é obrigatória'),
  number: z.string().min(1, 'Número é obrigatório'),
  complement: z.string().optional(),
});
