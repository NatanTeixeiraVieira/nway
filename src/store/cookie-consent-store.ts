import { create } from 'zustand';

type CookieConsentStore = {
  isOpen: boolean;
  open: () => void;
  close: () => void;
};

/**
 * Visibility of the cookie notice. The notice itself decides whether to open on
 * mount by reading the consent cookie; the store exists so the "review notice"
 * button on the privacy page can bring it back without a full page reload.
 */
export const useCookieConsentStore = create<CookieConsentStore>((set) => ({
  isOpen: false,
  open: () => set({ isOpen: true }),
  close: () => set({ isOpen: false }),
}));
