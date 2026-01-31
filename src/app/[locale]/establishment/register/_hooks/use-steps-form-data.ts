import { useEffect } from 'react';
import { FieldValues, UseFormReturn } from 'react-hook-form';
import { useStepsStore } from '../_store/steps';

type Props<T extends FieldValues> = {
  form: UseFormReturn<T>;
  dataKey: 'address' | 'responsible' | 'establishment';
};

export const useStepsFormData = <T extends FieldValues>({
  form,
  dataKey,
}: Props<T>) => {
  const {
    state: { stepsData },
  } = useStepsStore();
  console.log('🚀 ~ useStepsFormData ~ stepsData:', stepsData);

  useEffect(() => {
    if (!stepsData[dataKey]) return;

    const id = requestAnimationFrame(() => {
      form.reset(stepsData[dataKey] as unknown as T, {
        keepDefaultValues: true,
        keepDirty: true,
      });
    });

    return () => cancelAnimationFrame(id);
  }, [stepsData[dataKey]]);
};
