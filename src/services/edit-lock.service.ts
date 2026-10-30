import { EDIT_SESSION_HEADER } from '@/constants/edit-lock';
import { api } from '@/services/api';

export type EditLockResource =
  | { type: 'product' | 'page' | 'role'; id: string }
  | { type: 'establishment-settings' | 'establishment-personalization' };

// Shown in listings as "Em edição por {name}".
export type EditLockEditor = {
  id: string;
  name: string;
};

export type EditLockHolder = {
  id: string;
  name: string;
  sameCollaborator: boolean;
};

export type AcquireEditLockResponse =
  | { acquired: true; acquiredAt: string; idleExpiresAt: string }
  | { acquired: false; holder: EditLockHolder | null };

export type RefreshEditLockResponse = {
  acquiredAt: string;
  idleExpiresAt: string;
};

export type FindEditLockHolderResponse = {
  holder: EditLockHolder | null;
};

const resourcePath = (resource: EditLockResource) => {
  switch (resource.type) {
    case 'establishment-settings':
      return '/v1/edit-lock/establishment/settings';
    case 'establishment-personalization':
      return '/v1/edit-lock/establishment/personalization';
    default:
      return `/v1/edit-lock/${resource.type}/${resource.id}`;
  }
};

let editSessionId: string | null = null;

// One per page load, not per mount: the server treats it as "this tab".
// Kept in module scope rather than sessionStorage, which a duplicated tab
// would inherit.
export const getEditSessionId = () => {
  editSessionId ??= crypto.randomUUID();
  return editSessionId;
};

export const editSessionHeaders = (sessionId: string) => ({
  [EDIT_SESSION_HEADER]: sessionId,
});

// Settings and personalization are two routes onto the same server lock.
const serverLockKey = (resource: EditLockResource) =>
  'id' in resource ? `${resource.type}:${resource.id}` : 'establishment';

// A release and the next acquire come from the same session, so if the
// server handled the DELETE last it would drop the lock just taken. Acquires
// wait for any release of the same lock still in flight.
const pendingReleases = new Map<string, Promise<void>>();

export const editLockService = {
  async acquire(resource: EditLockResource, sessionId: string) {
    await pendingReleases.get(serverLockKey(resource));

    const { data } = await api.post<AcquireEditLockResponse>(
      resourcePath(resource),
      undefined,
      { headers: editSessionHeaders(sessionId) },
    );
    return data;
  },

  async refresh(
    resource: EditLockResource,
    sessionId: string,
    active: boolean,
  ) {
    const { data } = await api.put<RefreshEditLockResponse>(
      resourcePath(resource),
      { active },
      { headers: editSessionHeaders(sessionId) },
    );
    return data;
  },

  // keepalive lets the request outlive the page when fired from pagehide.
  async release(resource: EditLockResource, sessionId: string) {
    const key = serverLockKey(resource);
    const request = api.delete<void>(resourcePath(resource), {
      headers: editSessionHeaders(sessionId),
      keepalive: true,
      disableRefresh: true,
    });
    const settled = request.then(
      () => {},
      () => {},
    );

    pendingReleases.set(key, settled);
    settled.then(() => {
      if (pendingReleases.get(key) === settled) pendingReleases.delete(key);
    });

    await request;
  },

  async findHolder(resource: EditLockResource, sessionId: string) {
    const { data } = await api.get<FindEditLockHolderResponse>(
      resourcePath(resource),
      { headers: editSessionHeaders(sessionId) },
    );
    return data;
  },
};
