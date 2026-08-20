/**
 * Reads the `active` flag out of a `*_session` cookie.
 *
 * The cookie is attacker-supplied like any other, and an unparseable value
 * used to throw at every call site — including inside the middleware, which
 * runs on every route, so one malformed cookie returned a 500 for the whole
 * site. Anything that is not valid JSON with `active: true` is simply treated
 * as "no session".
 */
export const isSessionActive = (rawCookie: string | undefined): boolean => {
  if (!rawCookie) return false;

  try {
    return JSON.parse(rawCookie)?.active === true;
  } catch {
    return false;
  }
};
