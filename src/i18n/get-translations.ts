import { Translator } from '@/types/validations';
import { useTranslations } from 'next-intl';
import { getTranslations as nextGetTranslations } from 'next-intl/server';

export const getTranslations = async (path: string): Promise<Translator> => {
  return await nextGetTranslations(path);
};

export const useGetTranslations = (path: string): Translator => {
  return useTranslations(path);
};
