import { FindAll, Pagination } from '@/types/pagination';

export type PaymentMethod = {
  id: string;
  name: string;
  active: boolean;
};

export type PaymentMethodDefault = {
  id: string;
  name: string;
  code: string;
  active?: boolean;
  establishmentPaymentMethodId: string | null;
};

export type FindAllPaymentMethodDefault = FindAll<PaymentMethodDefault>;

export type FindPaymentMethodsPaginated = Pagination<PaymentMethod>;

export type CreatePaymentMethodRequest = {
  name: string;
};

export type CreatePaymentMethodResponse = {
  id: string;
};

export type UpdatePaymentMethodRequest = {
  id: string;
  name: string;
};

export type ChangePaymentMethodActivationRequest = {
  id?: string;
  paymentMethodDefaultId?: string;
  active: boolean;
};

export type PaymentMethodFormData = {
  name: string;
};
