import { create } from 'zustand';
import { RegisterEstablishmentFormSteps } from '../../_types/register-establishment';

type StepsStoreProps = {
  state: {
    stepsData: RegisterEstablishmentFormSteps;
  };
  actions: {
    setSteps: (stepsData: RegisterEstablishmentFormSteps) => void;
  };
};

export const useStepsStore = create<StepsStoreProps>((set) => {
  return {
    state: {
      stepsData: {},
    },
    actions: {
      setSteps: (stepsData) => {
        set((state) => ({ ...state, state: { ...state.state, stepsData } }));
      },
    },
  };
});
