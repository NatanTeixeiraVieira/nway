import { z } from 'zod';

export const paymentMethodSchema = z.object({
  name: z.string().trim().min(2, 'Informe um nome válido'),
});

export const usePaymentMethodSchema = () => ({
  paymentMethodSchema,
});
