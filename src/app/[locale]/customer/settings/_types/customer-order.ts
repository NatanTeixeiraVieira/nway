import { Pagination } from '@/types/pagination';

export type CustomerOrderItemCustomFieldAnswer = {
  label: string;
  value: string;
};

export type CustomerOrderItem = {
  id: string;
  productName: string;
  quantity: number;
  unitPrice: number;
  totalValue: number;
  customFieldAnswers: CustomerOrderItemCustomFieldAnswer[];
};

export type CustomerOrderDeliveryAddress = {
  postalCode: string;
  street: string;
  streetNumber: string | null;
  complement: string | null;
  neighborhood: string | null;
};

export type CustomerOrderListItem = {
  id: string;
  orderNumber: number;
  establishmentId: string;
  establishmentName: string;
  createdAt: string;
  status: {
    name: string;
    color: string;
    allowCancellation: boolean;
  };
  canceledAt: string | null;
  items: CustomerOrderItem[];
  deliveryAddress: CustomerOrderDeliveryAddress;
  paymentMethodName: string;
  value: number;
  deliveryValue: number;
  finalValue: number;
};

export type FindCustomerOrdersPaginated = Pagination<CustomerOrderListItem>;

export type FindCustomerOrdersParams = {
  page: number;
  limit: number;
  isFinal: boolean;
};
