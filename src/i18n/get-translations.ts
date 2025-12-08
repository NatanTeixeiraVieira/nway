import { useTranslations } from 'next-intl';
import { getTranslations as nextGetTranslations } from 'next-intl/server';

export const getTranslations = async (path: string) => {
  return await nextGetTranslations(path);
};

export const useGetTranslations = (path: string) => {
  return useTranslations(path);
};
