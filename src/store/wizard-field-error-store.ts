import { create } from 'zustand';

type WizardFieldError = { field: string; code: string };

type WizardFieldErrorStore = {
  pendingFieldError: WizardFieldError | null;
  setPendingFieldError: (fieldError: WizardFieldError) => void;
  consumePendingFieldError: () => WizardFieldError | null;
};

/**
 * Carries a single backend field error across a client-side redirect between
 * steps of a multi-step wizard, for the rare case where the step that throws
 * the error doesn't own the field it applies to (e.g. a later step submits
 * data collected on an earlier, already-committed step).
 */
export const useWizardFieldErrorStore = create<WizardFieldErrorStore>(
  (set, get) => ({
    pendingFieldError: null,
    setPendingFieldError: (fieldError) => set({ pendingFieldError: fieldError }),
    consumePendingFieldError: () => {
      const current = get().pendingFieldError;
      set({ pendingFieldError: null });
      return current;
    },
  }),
);
