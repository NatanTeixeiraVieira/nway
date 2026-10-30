import { EDIT_LOCK_HEARTBEAT_INTERVAL_MS } from '@/constants/edit-lock';
import { AppError } from '@/errors/app-error';
import {
  EditLockHolder,
  EditLockResource,
  editLockService,
  editSessionHeaders,
  getEditSessionId,
} from '@/services/edit-lock.service';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

export type EditLockStatus = 'idle' | 'acquiring' | 'held' | 'locked' | 'lost';

type Props = {
  resource: EditLockResource | null;
  /**
   * `mount`: take the lock as soon as the screen opens (dialogs, the page
   * editor). `demand`: only watch who is editing until `acquire()` is
   * called, for screens where opening isn't the same as editing (settings).
   */
  mode?: 'mount' | 'demand';
  /** Someone else's lock ended and this tab took over: reload the data. */
  onTakenOver?: (previousHolder: EditLockHolder | null) => void;
  /**
   * The lock was lost and taken back. `changed` is true when someone else
   * held it in the meantime (and so may have saved), meaning the data on
   * screen is stale.
   */
  onResumed?: (changed: boolean) => void;
};

const ACTIVITY_EVENTS = ['keydown', 'pointerdown', 'wheel', 'input'] as const;

const resourceKey = (resource: EditLockResource | null) =>
  resource ? `${resource.type}:${'id' in resource ? resource.id : ''}` : null;

export const useEditLock = ({
  resource,
  mode = 'mount',
  onTakenOver,
  onResumed,
}: Props) => {
  const [status, setStatus] = useState<EditLockStatus>('idle');
  const [holder, setHolder] = useState<EditLockHolder | null>(null);
  const [idleExpiresAt, setIdleExpiresAtState] = useState<Date | null>(null);
  const idleExpiresAtRef = useRef<Date | null>(null);
  const setIdleExpiresAt = useCallback((next: Date | null) => {
    idleExpiresAtRef.current = next;
    setIdleExpiresAtState(next);
  }, []);

  const key = resourceKey(resource);
  const resourceRef = useRef(resource);

  // Read synchronously by timers and right after awaits, so it's updated
  // together with the state instead of waiting for a re-render.
  const statusRef = useRef<EditLockStatus>('idle');
  const updateStatus = useCallback((next: EditLockStatus) => {
    statusRef.current = next;
    setStatus(next);
  }, []);

  const holderRef = useRef<EditLockHolder | null>(null);
  const updateHolder = useCallback((next: EditLockHolder | null) => {
    holderRef.current = next;
    setHolder(next);
  }, []);

  const acquiredAtRef = useRef<string | null>(null);
  // Which item the screen is currently showing; an acquire that resolves
  // after the screen moved on must give the lock straight back.
  const mountedKeyRef = useRef<string | null>(null);
  const activeRef = useRef(false);
  const callbacksRef = useRef({ onTakenOver, onResumed });

  // Declared before every other effect so they always see the latest
  // resource and callbacks (effects run in declaration order).
  useEffect(() => {
    resourceRef.current = resource;
    callbacksRef.current = { onTakenOver, onResumed };
  });

  const sessionHeaders = useMemo(
    () =>
      typeof window === 'undefined'
        ? {}
        : editSessionHeaders(getEditSessionId()),
    [],
  );

  const tryAcquire = useCallback(async () => {
    const current = resourceRef.current;
    if (!current) return;

    const previousStatus = statusRef.current;
    const requestedKey = resourceKey(current);

    try {
      const result = await editLockService.acquire(
        current,
        getEditSessionId(),
      );

      if (mountedKeyRef.current !== requestedKey) {
        if (result.acquired) {
          editLockService.release(current, getEditSessionId()).catch(() => {});
        }
        return;
      }

      if (!result.acquired) {
        updateHolder(result.holder);
        updateStatus('locked');
        return;
      }

      const hadLock = acquiredAtRef.current !== null;
      const continued = acquiredAtRef.current === result.acquiredAt;

      acquiredAtRef.current = result.acquiredAt;
      setIdleExpiresAt(new Date(result.idleExpiresAt));
      updateStatus('held');

      if (previousStatus === 'lost' && hadLock) {
        callbacksRef.current.onResumed?.(!continued);
      } else if (previousStatus === 'locked') {
        callbacksRef.current.onTakenOver?.(holderRef.current);
      }

      updateHolder(null);
    } catch {
      // Network/server failures keep the screen as it was; the timer retries.
      if (previousStatus === 'acquiring') updateStatus('idle');
    }
  }, [setIdleExpiresAt, updateHolder, updateStatus]);

  const heartbeat = useCallback(async () => {
    const current = resourceRef.current;
    if (!current) return;

    const requestedKey = resourceKey(current);
    const active = activeRef.current;
    activeRef.current = false;

    // A reply for an item the screen moved away from, or for a lock released
    // while the beat was in flight, says nothing about the current state.
    const isStale = () =>
      mountedKeyRef.current !== requestedKey || statusRef.current !== 'held';

    try {
      const result = await editLockService.refresh(
        current,
        getEditSessionId(),
        active,
      );
      if (isStale()) return;
      setIdleExpiresAt(new Date(result.idleExpiresAt));
    } catch (error) {
      if (isStale()) return;
      if (error instanceof AppError && error.statusCode === 409) {
        updateStatus('lost');
        setIdleExpiresAt(null);
      }
    }
  }, [setIdleExpiresAt, updateStatus]);

  const releaseResource = useCallback(
    (target: EditLockResource | null) => {
      if (!target || statusRef.current !== 'held') return;

      updateStatus('idle');
      setIdleExpiresAt(null);
      acquiredAtRef.current = null;
      editLockService.release(target, getEditSessionId()).catch(() => {});
    },
    [setIdleExpiresAt, updateStatus],
  );

  const release = useCallback(
    () => releaseResource(resourceRef.current),
    [releaseResource],
  );

  const watchHolder = useCallback(async () => {
    const current = resourceRef.current;
    if (!current) return;

    try {
      const result = await editLockService.findHolder(
        current,
        getEditSessionId(),
      );

      if (result.holder) {
        updateHolder(result.holder);
        if (statusRef.current !== 'held') updateStatus('locked');
        return;
      }

      if (statusRef.current === 'locked') {
        callbacksRef.current.onTakenOver?.(holderRef.current);
        updateHolder(null);
        updateStatus('idle');
      }
    } catch {
      // A failed lookup just waits for the next tick.
    }
  }, [updateHolder, updateStatus]);

  const acquire = useCallback(async () => {
    if (statusRef.current === 'held') return true;
    if (statusRef.current === 'acquiring') return false;

    // "lost"/"locked" are kept so tryAcquire can tell a resume or a
    // takeover (which reload the data) from a first acquire.
    if (statusRef.current === 'idle') updateStatus('acquiring');

    await tryAcquire();
    // tryAcquire changed the ref; TS still narrows it from the checks above.
    return (statusRef.current as EditLockStatus) === 'held';
  }, [tryAcquire, updateStatus]);

  // Initial acquire (mount) or holder lookup (demand), and release when
  // leaving the screen or switching to another item. The resource is
  // captured here because by cleanup time the ref already points to the
  // next one.
  useEffect(() => {
    if (!key) return;

    const lockedResource = resourceRef.current;
    mountedKeyRef.current = key;

    if (mode === 'mount') {
      tryAcquire();
    } else {
      watchHolder();
    }

    const handlePageHide = () => releaseResource(lockedResource);
    window.addEventListener('pagehide', handlePageHide);

    return () => {
      mountedKeyRef.current = null;
      window.removeEventListener('pagehide', handlePageHide);
      releaseResource(lockedResource);

      // The next item starts from a clean slate.
      acquiredAtRef.current = null;
      updateHolder(null);
      setIdleExpiresAt(null);
      updateStatus('idle');
    };
  }, [
    key,
    mode,
    tryAcquire,
    watchHolder,
    releaseResource,
    setIdleExpiresAt,
    updateHolder,
    updateStatus,
  ]);

  // One timer drives every state: heartbeat while holding, retry while
  // someone else holds it (mount), holder lookup while waiting (demand).
  useEffect(() => {
    if (!key) return;

    const interval = setInterval(() => {
      const current = statusRef.current;

      if (current === 'held') {
        heartbeat();
        return;
      }

      if (mode === 'mount' && (current === 'locked' || current === 'idle')) {
        tryAcquire();
        return;
      }

      if (mode === 'demand' && (current === 'locked' || current === 'idle')) {
        watchHolder();
      }
    }, EDIT_LOCK_HEARTBEAT_INTERVAL_MS);

    return () => clearInterval(interval);
  }, [key, mode, heartbeat, tryAcquire, watchHolder]);

  // Activity is what keeps the lock past the idle timeout. Near the end of
  // that window an interaction is reported right away, since waiting for
  // the next heartbeat could land after the deadline.
  const markActive = useCallback(() => {
    if (statusRef.current !== 'held') return;

    activeRef.current = true;

    const deadline = idleExpiresAtRef.current;
    const remaining = deadline ? deadline.getTime() - Date.now() : Infinity;

    if (remaining < EDIT_LOCK_HEARTBEAT_INTERVAL_MS * 2) heartbeat();
  }, [heartbeat]);

  useEffect(() => {
    if (status !== 'held') return;

    ACTIVITY_EVENTS.forEach((event) =>
      window.addEventListener(event, markActive, { passive: true }),
    );

    return () =>
      ACTIVITY_EVENTS.forEach((event) =>
        window.removeEventListener(event, markActive),
      );
  }, [status, markActive]);

  return {
    status,
    holder,
    idleExpiresAt,
    isEditable: status === 'held',
    // Demand mode stays editable until someone else is known to hold it.
    isReadOnly:
      mode === 'demand'
        ? status === 'locked' || status === 'lost'
        : status !== 'held',
    sessionHeaders,
    acquire,
    release,
    retry: acquire,
    // Re-checks the lock now (e.g. after a save was refused with
    // EDIT_LOCK_NOT_HELD) instead of waiting for the next heartbeat.
    verify: heartbeat,
    // For activity the window listeners can't see, like inside an iframe.
    markActive,
  };
};
