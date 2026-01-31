import { FindAll } from './pagination';

type StatesResponse = {
  id: string;
  name: string;
  uf: string;
};

export type FindAllStatesReponse = FindAll<StatesResponse>;
