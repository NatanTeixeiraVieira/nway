import { FindAll } from '@/types/pagination';

export type CreateOpeningHourRequest = {
  /** Wall-clock time as HH:mm — see dateToTimeString. */
  startDate: string;
  endDate: string;
  weekdayId: string;
};

export type UpdateOpeningHourRequest = {
  startDate: string;
  endDate: string;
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
