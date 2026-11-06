'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

type GuardCondition = boolean | (() => boolean);

/** Asks the browser to confirm before closing or reloading the tab. */
export const useBeforeUnloadGuard = (when: GuardCondition) => {
  const whenRef = useRef(when);

  useEffect(() => {
    whenRef.current = when;
  }, [when]);

  useEffect(() => {
    const handleBeforeUnload = (event: BeforeUnloadEvent) => {
      const condition = whenRef.current;
      const shouldBlock =
        typeof condition === 'function' ? condition() : condition;

      if (shouldBlock) event.preventDefault();
    };

    window.addEventListener('beforeunload', handleBeforeUnload);

    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, []);
};

const getInternalLinkHref = (event: MouseEvent): string | null => {
  const isPlainLeftClick =
    event.button === 0 &&
    !event.metaKey &&
    !event.ctrlKey &&
    !event.shiftKey &&
    !event.altKey;

  if (!isPlainLeftClick || !(event.target instanceof Element)) return null;

  const anchor = event.target.closest('a[href]');

  if (!(anchor instanceof HTMLAnchorElement)) return null;
  if (anchor.target && anchor.target !== '_self') return null;
  if (anchor.origin !== window.location.origin) return null;
  if (anchor.pathname === window.location.pathname) return null;

  return `${anchor.pathname}${anchor.search}${anchor.hash}`;
};

/**
 * Same as useBeforeUnloadGuard, plus a confirmation before following in-app
 * links. The App Router has no navigation-blocking API, so clicks are caught in
 * the capture phase, before next/link handles them. The browser's back button
 * is not covered.
 */
export const useUnsavedChangesGuard = (when: boolean) => {
  const router = useRouter();
  const [pendingHref, setPendingHref] = useState<string | null>(null);

  useBeforeUnloadGuard(when);

  useEffect(() => {
    if (!when) return;

    const handleClick = (event: MouseEvent) => {
      const href = getInternalLinkHref(event);

      if (!href) return;

      event.preventDefault();
      event.stopPropagation();
      setPendingHref(href);
    };

    document.addEventListener('click', handleClick, true);

    return () => document.removeEventListener('click', handleClick, true);
  }, [when]);

  const confirmLeave = () => {
    if (pendingHref) router.push(pendingHref);
    setPendingHref(null);
  };

  const cancelLeave = () => setPendingHref(null);

  return {
    isLeaveDialogOpen: !!pendingHref,
    confirmLeave,
    cancelLeave,
  };
};
