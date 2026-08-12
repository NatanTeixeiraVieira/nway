export type ActivePaymentMethod = {
  id: string;
  name: string;
  code: string | null;
};

export type FindActivePaymentMethods = {
  items: ActivePaymentMethod[];
};
