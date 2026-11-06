export const CheckoutQueryKeys = {
  addresses: ['checkout-customer-addresses'] as const,
  deliveryQuote: (postalCode: string) =>
    ['checkout-delivery-quote', postalCode] as const,
  paymentMethods: ['checkout-payment-methods'] as const,
  establishment: ['checkout-establishment'] as const,
};
