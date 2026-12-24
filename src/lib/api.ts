/**
 * Browser-side client for the Dogear API.
 * - Tokens are httpOnly cookies set by the API: we never read or store them, we only make sure
 *   the browser sends them (`credentials: "include"`).
 * - A 401 triggers one POST /auth/refresh, then the request is retried once. If refresh fails too,
 *   the user is treated as logged out and sent to /login.
 * - There is no timeout on purpose: free hosting can take ~50s to wake up.
 */
export const LOGIN_PATH = "/login";

const base = () => (process.env.NEXT_PUBLIC_API_URL ?? "").replace(/\/$/, "");

type Options = { redirectToLogin?: boolean };

// Only /auth/me is retried; login/register/etc. return their own 401/409 straight to the form.
const canRefresh = (path: string) => !path.startsWith("/auth/") || path === "/auth/me";

let refreshing: Promise<boolean> | null = null;

/** Single in-flight refresh so parallel 401s share one call. */
function refreshSession(): Promise<boolean> {
  refreshing ??= fetch(`${base()}/auth/refresh`, { method: "POST", credentials: "include" })
    .then((res) => res.ok)
    .catch(() => false)
    .finally(() => {
      refreshing = null;
    });
  return refreshing;
}

export async function apiFetch(
  path: string,
  init: RequestInit = {},
  { redirectToLogin = true }: Options = {},
): Promise<Response> {
  const send = () =>
    fetch(`${base()}${path}`, {
      ...init,
      credentials: "include",
      headers: init.body ? { "Content-Type": "application/json", ...init.headers } : init.headers,
    });

  const res = await send();
  if (res.status !== 401 || !canRefresh(path)) return res;

  if (await refreshSession()) return send();
  if (redirectToLogin && typeof window !== "undefined") {
    // Hard navigation on purpose: outside React, and it drops any stale client state.
    // eslint-disable-next-line @next/next/no-location-assign-relative-destination
    window.location.assign(LOGIN_PATH);
  }
  return res;
}

export const postJson = (path: string, body?: unknown, options?: Options) =>
  apiFetch(
    path,
    { method: "POST", body: body === undefined ? undefined : JSON.stringify(body) },
    options,
  );
