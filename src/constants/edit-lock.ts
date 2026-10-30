// Must stay in sync with the backend's edit-lock-limits.ts: the server drops
// a lock after 90s without a heartbeat, so a beat every 30s survives two
// misses (and the ~1/min timer throttling of background tabs).
export const EDIT_LOCK_HEARTBEAT_INTERVAL_MS = 30_000;
export const EDIT_LOCK_IDLE_TIMEOUT_MINUTES = 15;

// The idle countdown only shows up close to the end.
export const EDIT_LOCK_IDLE_WARNING_MS = 2 * 60_000;

export const EDIT_SESSION_HEADER = 'X-Edit-Session-Id';
