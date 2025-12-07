import { z } from 'zod';

export const commonFieldSchema = (requiredMessage: string) =>
  z.string({ error: requiredMessage }).trim().min(1, requiredMessage);
