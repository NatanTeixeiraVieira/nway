import { AppErrorFieldError } from '@/errors/app-error';
import { create } from 'zustand';

export type WizardFieldError = Pick<AppErrorFieldError, 'codes' | 'source'> & {
  step: string;
  field: string;
};

type WizardFieldErrorStore = {
  pendingFieldErrors: WizardFieldError[];
  setPendingFieldErrors: (fieldErrors: WizardFieldError[]) => void;
  consumePendingFieldErrors: (step: string) => WizardFieldError[];
};

/**
 * Carries backend field errors across client-side redirects between steps
 * of a multi-step wizard, for the case where the step that receives the
 * error doesn't own the fields it applies to (e.g. a later step submits data
 * collected on earlier, already-committed steps). Each step consumes only
 * its own entries, so errors for later steps survive until they're reached.
 */
export const useWizardFieldErrorStore = create<WizardFieldErrorStore>(
  (set, get) => ({
    pendingFieldErrors: [],
    setPendingFieldErrors: (fieldErrors) =>
      set({ pendingFieldErrors: fieldErrors }),
    consumePendingFieldErrors: (step) => {
      const { pendingFieldErrors } = get();
      set({
        pendingFieldErrors: pendingFieldErrors.filter(
          (fieldError) => fieldError.step !== step,
        ),
      });
      return pendingFieldErrors.filter((fieldError) => fieldError.step === step);
    },
  }),
);
