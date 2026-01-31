export type FindAll<T> = {
  items: T[];
  meta: {
    totalItems: number;
  };
};
