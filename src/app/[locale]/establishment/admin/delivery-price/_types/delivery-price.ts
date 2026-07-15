import { Pagination } from '@/types/pagination';

export type DeliveryPrice = {
  id: string;
  radiusKm: number;
  price: number;
};

export type FindDeliveryPricePaginated = Pagination<DeliveryPrice>;

export type CreateDeliveryPriceRequest = {
  radiusKm: number;
  price: number;
};

export type CreateDeliveryPriceResponse = {
  id: string;
};

export type UpdateDeliveryPriceRequest = {
  id: string;
  radiusKm: number;
  price: number;
};
