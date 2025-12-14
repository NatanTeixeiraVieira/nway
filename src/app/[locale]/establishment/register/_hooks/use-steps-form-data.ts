import { useEffect } from 'react';
import { FieldValues, UseFormReturn } from 'react-hook-form';
import { useStepsStore } from '../_store/steps';
import { StepName } from '../_types/steps';

type Props<T extends FieldValues> = {
  form: UseFormReturn<T>;
  dataKey: StepName;
};

export const useStepsFormData = <T extends FieldValues>({
  form,
  dataKey,
}: Props<T>) => {
  const {
    state: { stepsData },
  } = useStepsStore();

  useEffect(() => {
    if (!stepsData[dataKey]) return;

    const id = requestAnimationFrame(() => {
      form.reset(stepsData[dataKey] as T, {
        keepDefaultValues: true,
        keepDirty: true,
      });
    });

    return () => cancelAnimationFrame(id);
  }, [stepsData[dataKey]]);
};
