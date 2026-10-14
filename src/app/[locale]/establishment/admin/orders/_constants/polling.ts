// Safety net for the orders panel: websocket events can be missed (reconnect
// gaps, server restarts), so lists also refetch on a timer.
export const ORDERS_REFETCH_INTERVAL_MS = 45_000;
