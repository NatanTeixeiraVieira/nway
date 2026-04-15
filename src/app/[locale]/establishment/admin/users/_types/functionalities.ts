import { FindAll } from '@/types/pagination';

export type FindFunctionality = {
  id: string;
  name: string;
  description: string;
};

export type FindAllFunctionalities = FindAll<FindFunctionality>;
