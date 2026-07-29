import { Translator } from '@/types/validations';
import { z } from 'zod';

export const requiredCommonFieldSchema = (requiredMessage: string) =>
  z.string({ error: requiredMessage }).trim().min(1, requiredMessage);

export const defaultSchemaTranslator: Translator = () => '';

export const isValidCPF = (cpf: string) => {
  const cleaned = cpf.replace(/\D/g, '');

  if (cleaned.length !== 11) return false;

  if (/^(\d)\1+$/.test(cleaned)) return false;

  const calcCheckDigit = (base: string, factor: number) => {
    let total = 0;

    for (let i = 0; i < base.length; i++) {
      total += Number(base[i]) * (factor - i);
    }

    const remainder = total % 11;
    return remainder < 2 ? 0 : 11 - remainder;
  };

  const digit1 = calcCheckDigit(cleaned.slice(0, 9), 10);
  const digit2 = calcCheckDigit(cleaned.slice(0, 10), 11);

  return digit1 === Number(cleaned[9]) && digit2 === Number(cleaned[10]);
};

export const isValidCNPJ = (cnpj: string) => {
  const cleaned = cnpj.replace(/\D/g, '');

  if (cleaned.length !== 14) return false;

  if (/^(\d)\1+$/.test(cleaned)) return false;

  const calcCheckDigit = (base: string) => {
    const weights =
      base.length === 12
        ? [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]
        : [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];

    let total = 0;

    for (let i = 0; i < base.length; i++) {
      total += Number(base[i]) * weights[i];
    }

    const remainder = total % 11;
    return remainder < 2 ? 0 : 11 - remainder;
  };

  const digit1 = calcCheckDigit(cleaned.slice(0, 12));
  const digit2 = calcCheckDigit(cleaned.slice(0, 13));

  return digit1 === Number(cleaned[12]) && digit2 === Number(cleaned[13]);
};
