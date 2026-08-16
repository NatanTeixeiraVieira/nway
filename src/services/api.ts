import {
  customerRedirectWhenNotAuthenticated,
  establishmentRedirectWhenNotAuthenticated,
  superAdminRedirectWhenNotAuthenticated,
} from '@/constants/redirects';
import { AppError } from '@/errors/app-error';
import { buildLoginRedirectPath } from '@/utils/auth-redirect';
import { redirect } from 'next/navigation';

let baseUrl = `${process.env.NEXT_PUBLIC_API_BASE_URL}`;

export type FetcherResponse<R = unknown> = {
  data: R;
  response: Response;
};

type Body = Record<string, unknown> | object;

type AuthContext = 'establishment' | 'customer' | 'super-admin';

type Options = Omit<RequestInit, 'method'> & {
  disableRefresh?: boolean;
  baseUrl?: string;
  authContext?: AuthContext;
};

type UpsertOptions = Omit<Options, 'body'>;

export type Api = {
  get: <Res>(url: string, options?: Options) => Promise<FetcherResponse<Res>>;
  post: <Res>(
    url: string,
    body?: Body,
    options?: UpsertOptions,
  ) => Promise<FetcherResponse<Res>>;
  put: <Res>(
    url: string,
    body?: Body,
    options?: UpsertOptions,
  ) => Promise<FetcherResponse<Res>>;
  patch: <Res>(
    url: string,
    body?: Body,
    options?: UpsertOptions,
  ) => Promise<FetcherResponse<Res>>;
  delete: <Res>(
    url: string,
    options?: Options,
  ) => Promise<FetcherResponse<Res>>;
};

export const api: Api = {
  get: async <Res>(
    url: string,
    options?: Options,
  ): Promise<FetcherResponse<Res>> => {
    applyInitialConfigs({ url: options?.baseUrl });

    const init = initHandling(options);
    let res = await fetch(`${baseUrl}${url}`, init);

    if (!options?.disableRefresh) {
      res = await handleAuthError(
        res,
        () => fetch(`${baseUrl}${url}`, init),
        options?.authContext,
      );
    }

    return await responseHandling(res);
  },

  post: async <Res>(
    url: string,
    body?: Body,
    options?: UpsertOptions,
  ): Promise<FetcherResponse<Res>> => {
    const init = upsertInitHandling(body, options);
    let res = await fetch(`${baseUrl}${url}`, {
      ...init,
      method: 'POST',
    });

    if (!options?.disableRefresh) {
      res = await handleAuthError(
        res,
        () =>
          fetch(`${baseUrl}${url}`, {
            ...init,
            method: 'POST',
          }),
        options?.authContext,
      );
    }

    return await responseHandling(res);
  },

  put: async <Res>(
    url: string,
    body?: Body,
    options?: UpsertOptions,
  ): Promise<FetcherResponse<Res>> => {
    applyInitialConfigs({ url: options?.baseUrl });

    const init = upsertInitHandling(body, options);
    let res = await fetch(`${baseUrl}${url}`, {
      ...init,
      method: 'PUT',
    });

    if (!options?.disableRefresh) {
      res = await handleAuthError(
        res,
        () =>
          fetch(`${baseUrl}${url}`, {
            ...init,
            method: 'PUT',
          }),
        options?.authContext,
      );
    }

    return await responseHandling(res);
  },

  patch: async <Res>(
    url: string,
    body?: Body,
    options?: UpsertOptions,
  ): Promise<FetcherResponse<Res>> => {
    applyInitialConfigs({ url: options?.baseUrl });

    const init = upsertInitHandling(body, options);
    let res = await fetch(`${baseUrl}${url}`, {
      ...init,
      method: 'PATCH',
    });

    if (!options?.disableRefresh) {
      res = await handleAuthError(
        res,
        () =>
          fetch(`${baseUrl}${url}`, {
            ...init,
            method: 'PATCH',
          }),
        options?.authContext,
      );
    }

    return await responseHandling(res);
  },

  delete: async <Res>(
    url: string,
    options?: Options,
  ): Promise<FetcherResponse<Res>> => {
    applyInitialConfigs({ url: options?.baseUrl });

    const deleteOptions: Options = {
      ...options,
    };

    if (options?.body) {
      const defaultHeaders: HeadersInit = {
        'Content-Type': 'application/json',
      };

      const headers: HeadersInit = {
        ...defaultHeaders,
        ...options?.headers,
      };
      deleteOptions.headers = headers;
    }

    const init = initHandling(deleteOptions);
    let res = await fetch(`${baseUrl}${url}`, {
      ...init,
      method: 'DELETE',
    });

    if (!options?.disableRefresh) {
      res = await handleAuthError(
        res,
        () =>
          fetch(`${baseUrl}${url}`, {
            ...init,
            method: 'DELETE',
          }),
        options?.authContext,
      );
    }

    return await responseHandling(res);
  },
};

const initHandling = (options?: Options): RequestInit => {
  const init: RequestInit = {
    ...options,
    // TODO Add test to the credentials override if it is provided
    credentials: options?.credentials ?? 'include',
  };

  if (Object.keys(init.headers ?? {}).length === 0) {
    delete init.headers;
  }

  return init;
};

const upsertInitHandling = (body?: Body, upsertOptions?: UpsertOptions) => {
  let defaultHeaders: HeadersInit = {
    'Content-Type': 'application/json',
  };

  if (body instanceof FormData) {
    delete defaultHeaders['Content-Type'];
  }

  if (!body) {
    defaultHeaders = {};
  }

  const headers: HeadersInit = {
    ...defaultHeaders,
    ...upsertOptions?.headers,
  };

  const init: RequestInit = {
    ...upsertOptions,
    body: body instanceof FormData ? body : JSON.stringify(body),
    headers,
    credentials: 'include',
  };

  return init;
};

const throwAppError = async (res: Response): Promise<never> => {
  try {
    const errorData = await res.json();
    throw new AppError(
      errorData.statusCode,
      errorData.error,
      errorData.message,
      errorData.fields,
    );
  } catch (err) {
    if (err instanceof AppError) throw err;
    throw new AppError(res.status, 'Unknown Error', 'INTERNAL_SERVER_ERROR');
  }
};

const responseHandling = async <Res = unknown>(
  res: Response,
): Promise<FetcherResponse<Res>> => {
  if (!res.ok) {
    await throwAppError(res);
  }

  const contentType = res.headers.get('content-type');

  const response =
    contentType && contentType.includes('application/json')
      ? await res.json()
      : null;

  return {
    response: res,
    data: response,
  };
};

const AUTH_CONTEXT_CONFIG: Record<
  AuthContext,
  { refreshUrl: string; loginPath: string }
> = {
  establishment: {
    refreshUrl: '/v1/collaborator/refresh',
    loginPath: establishmentRedirectWhenNotAuthenticated,
  },
  customer: {
    refreshUrl: '/v1/customer/refresh',
    loginPath: customerRedirectWhenNotAuthenticated,
  },
  'super-admin': {
    refreshUrl: '/v1/super-admin/refresh',
    loginPath: superAdminRedirectWhenNotAuthenticated,
  },
};

const handleAuthError = async (
  res: Response,
  request: () => Promise<Response>,
  authContext: AuthContext = 'establishment',
) => {
  if (res.status !== 401) return res;

  const { refreshUrl, loginPath } = AUTH_CONTEXT_CONFIG[authContext];

  const refreshResponse = await fetch(`${baseUrl}${refreshUrl}`, {
    method: 'POST',
    credentials: 'include',
  });

  if (!refreshResponse.ok) {
    if (typeof window === 'undefined') {
      redirect(loginPath);
    } else {
      const currentPath = `${window.location.pathname}${window.location.search}`;
      window.location.href = buildLoginRedirectPath(loginPath, currentPath);
    }
  }

  const mainRequestResponse = await request();

  if (!mainRequestResponse.ok) {
    await throwAppError(mainRequestResponse);
  }

  return mainRequestResponse;
};

const applyInitialConfigs = ({ url }: { url?: string }) => {
  if (!url) return;

  baseUrl = url;
};
