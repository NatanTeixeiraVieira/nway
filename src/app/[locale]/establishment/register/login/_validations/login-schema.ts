import { requiredCommonFieldSchema } from '@/validations/common-schemas';
import z from 'zod';

export const loginFormSchema = z
  .object({
    email: z.email('Email inválido.'),
    password: requiredCommonFieldSchema('A senha é obrigatória.').min(
      6,
      'A senha deve ter no mínimo 6 caracteres.',
    ),
    confirmPassword: requiredCommonFieldSchema(
      'A confirmação de senha é obrigatória.',
    ),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'As senhas não conferem',
    path: ['confirmPassword'],
  });
