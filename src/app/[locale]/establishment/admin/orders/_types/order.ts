import { Pagination } from '@/types/pagination';

export type Status = {
  id: string;
  name: string;
  description: string;
  color: string;
  allowCancellation: boolean;
  isSystem: boolean;
  isFinal: boolean;
};

export type FindStatusesPaginated = Pagination<Status>;

export type CreateStatusRequest = {
  name: string;
  description: string;
  color: string;
  allowCancellation: boolean;
};

export type CreateStatusResponse = {
  id: string;
};

export type UpdateStatusRequest = {
  id: string;
  name: string;
  description: string;
  color: string;
  allowCancellation: boolean;
};

export type OrderListItem = {
  id: string;
  orderNumber: number;
  customerName: string;
  customerPhone: string | null;
  itemsCount: number;
  value: number;
  deliveryValue: number;
  finalValue: number;
  statusId: string;
  statusName: string;
  statusColor: string;
  paymentMethodName: string;
  canceledAt: string | null;
  createdAt: string;
};

export type FindOrdersPaginated = Pagination<OrderListItem>;

export type FindOrdersParams = {
  page: number;
  limit: number;
  search?: string;
  statusId?: string;
  isFinal?: boolean;
  canceled?: boolean;
};

export type OrderDetailItemCustomFieldAnswer = {
  label: string;
  value: string;
};

export type OrderDetailItem = {
  id: string;
  productName: string;
  quantity: number;
  unitPrice: number;
  totalValue: number;
  customFieldAnswers: OrderDetailItemCustomFieldAnswer[];
};

export type OrderDetailAddress = {
  postalCode: string;
  street: string;
  streetNumber: string | null;
  complement: string | null;
  neighborhood: string | null;
  cityName: string | null;
  stateUf: string | null;
};

export type OrderDetail = {
  id: string;
  orderNumber: number;
  customer: {
    name: string;
    email: string;
    phone: string | null;
  };
  deliveryAddress: OrderDetailAddress | null;
  items: OrderDetailItem[];
  status: {
    id: string;
    name: string;
    color: string;
    isFinal: boolean;
  };
  paymentMethodName: string;
  value: number;
  deliveryValue: number;
  finalValue: number;
  observation: string | null;
  cancelationReason: string | null;
  canceledAt: string | null;
  createdAt: string;
};
