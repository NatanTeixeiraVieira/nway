import { Pagination } from '@/types/pagination';

export type EstablishmentListItem = {
  id: string;
  name: string;
  email: string | null;
  cnpj: string;
  createdAt: string;
  active: boolean;
  suspended: boolean;
  suspensionExpiresAt: string | null;
  deactivated: boolean;
  reactivationPending: boolean;
};

export type FindEstablishmentsPaginated = Pagination<EstablishmentListItem>;

export type EstablishmentDetail = EstablishmentListItem & {
  productsCount: number;
  ordersCount: number;
};

export type SuspendEstablishmentRequest = {
  id: string;
  durationInDays: number;
  reason: string;
};

export type RemoveEstablishmentSuspensionRequest = {
  id: string;
  reason: string;
};

export type DeactivateEstablishmentRequest = {
  id: string;
  reason: string;
};

export type RemoveEstablishmentDeactivationRequest = {
  id: string;
  reason: string;
};
