import { FindAll } from '@/types/pagination';

export type CreateOpeningHourRequest = {
  startDate: Date;
  endDate: Date;
  weekdayId: string;
};

export type UpdateOpeningHourRequest = {
  startDate: Date;
  endDate: Date;
  weekdayId: string;
  openingHourId: string;
};

export type DeleteOpeningHourRequest = {
  openingHourId: string;
};

export type CreateOpeningHourResponse = {
  id: string;
};

export type Weekday = {
  id: string;
  name: string;
  shortName: string;
};

export type OpeningHour = {
  id: string;
  startDate: string;
  endDate: string;
};

export type FindAllOpeningHour = FindAll<{
  weekdayName: string;
  weekdayId: string;
  openingHours: OpeningHour[];
}>;

export type FindAllWeekdays = FindAll<Weekday>;
