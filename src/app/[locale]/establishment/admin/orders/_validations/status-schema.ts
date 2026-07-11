import { z } from 'zod';

export const statusSchema = z.object({
  name: z.string().trim().min(2, 'Informe um nome válido'),
  description: z.string().trim().min(2, 'Informe uma descrição válida'),
  color: z.string().trim().min(3, 'Informe uma cor válida'),
  allowCancellation: z.boolean(),
});

export const useStatusSchema = () => ({
  statusSchema,
});
