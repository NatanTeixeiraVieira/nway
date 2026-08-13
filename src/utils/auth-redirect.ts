export const buildLoginRedirectPath = (
  loginPath: string,
  currentPath: string,
) => {
  if (!currentPath || currentPath === loginPath) return loginPath;

  return `${loginPath}?redirectTo=${encodeURIComponent(currentPath)}`;
};
