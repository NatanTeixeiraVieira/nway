import { toast } from '@/components/ui/sonner';
import { AppError } from '@/errors/app-error';
import { useGetTranslations } from '@/i18n/get-translations';
import { useEffect } from 'react';

type Props = {
  error: Error | AppError | null;
  onError?: (error: Error | AppError) => void;
};

export const useErrorHandling = ({ error, onError }: Props) => {
  const t = useGetTranslations(`common.errorMessages`);

  useEffect(() => {
    if (!error) return;
    onError?.(error);
    toast.error(t(`${error.message}.title`), {
      description: t(`${error.message}.description`),
    });
  }, [error]);

  return {};
};
