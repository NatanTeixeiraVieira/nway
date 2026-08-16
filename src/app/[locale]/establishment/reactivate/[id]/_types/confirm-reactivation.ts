export type ConfirmReactivationRequest = {
  establishmentId: string;
  token: string;
};

export type ConfirmReactivationResponse =
  | { status: 'active' }
  | { status: 'payment_required'; paymentUpdateUrl: string };
