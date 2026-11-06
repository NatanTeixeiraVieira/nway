// The order socket only authenticates collaborators, so the customer follows
// status changes by refetching on a timer.
export const CUSTOMER_ORDERS_REFETCH_INTERVAL_MS = 30_000;
