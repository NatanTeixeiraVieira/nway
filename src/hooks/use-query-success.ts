import { useEffect } from 'react';

type Props<T> = {
  data: T;
  onSuccess: (data: NonNullable<T>) => void;
};

export const useQuerySuccess = <T = unknown>({ data, onSuccess }: Props<T>) => {
  useEffect(() => {
    if (!data) return;

    onSuccess(data);
  }, [data]);
};
