import { Translator } from '@/types/validations';
import { z } from 'zod';

export const requiredCommonFieldSchema = (requiredMessage: string) =>
  z.string({ error: requiredMessage }).trim().min(1, requiredMessage);

export const defaultSchemaTranslator: Translator = () => '';
