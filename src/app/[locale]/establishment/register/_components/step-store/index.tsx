'use client';

import { useEffect } from 'react';
import { useStepsStore } from '../../_store/steps';
import { RegisterEstablishmentFormSteps } from '../../_types/register-establishment';

type SetStepStoreProps = {
  stepStore: RegisterEstablishmentFormSteps | null;
};

export default function SetStepStore({ stepStore }: SetStepStoreProps) {
  const {
    actions: { setSteps },
  } = useStepsStore();

  // const router = useRouter();

  useEffect(() => {
    setSteps(stepStore ?? {});
    // router.refresh();
  }, [setSteps, stepStore]);

  return null;
}
