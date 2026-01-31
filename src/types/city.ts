import { FindAll } from './pagination';

type CityResponse = {
  id: string;
  name: string;
};

export type FindAllCitiesByStateId = FindAll<CityResponse>;
