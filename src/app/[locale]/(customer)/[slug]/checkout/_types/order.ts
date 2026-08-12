export type CreateOrderNewAddressRequest = {
  name: string;
  postalCode: string;
  street: string;
  streetNumber: string | null;
  complement: string | null;
  neighborhood: string | null;
  cityId: string;
};

export type CreateOrderRequest = {
  establishmentPaymentMethodId: string;
  newAddress?: CreateOrderNewAddressRequest;
};

export type CreateOrderResponse = {
  id: string;
  orderNumber: number;
  newAddressId: string | null;
};
