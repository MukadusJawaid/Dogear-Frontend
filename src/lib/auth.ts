import { apiFetch, postJson } from "@/lib/api";
import type { RoleChoice, SessionUser } from "@/types";

/** Current user from GET /auth/me, or null when logged out / unreachable. Never redirects. */
export async function getSession(): Promise<SessionUser | null> {
  try {
    const res = await apiFetch("/auth/me", {}, { redirectToLogin: false });
    return res.ok ? ((await res.json()) as SessionUser) : null;
  } catch {
    return null;
  }
}

/** Clears the cookies on the API side. Returns whether the API confirmed it. */
export async function logout(): Promise<boolean> {
  try {
    return (await postJson("/auth/logout", undefined, { redirectToLogin: false })).ok;
  } catch {
    return false;
  }
}

/** Roles a new user may pick. Throws if the request fails (the caller shows the message). */
export async function getRoleChoices(): Promise<RoleChoice[]> {
  const res = await apiFetch("/onboarding/roles", {}, { redirectToLogin: false });
  if (!res.ok) throw new Error(await messageFrom(res));
  const roles = (await res.json()) as RoleChoice[];
  return Array.isArray(roles) ? roles : [];
}

/** One-time role choice. Returns null on success, or the API's own message on failure. */
export async function chooseRole(role: string): Promise<string | null> {
  try {
    const res = await postJson("/onboarding/role", { role }, { redirectToLogin: false });
    return res.ok ? null : await messageFrom(res);
  } catch {
    return "";
  }
}

async function messageFrom(res: Response): Promise<string> {
  try {
    const body = (await res.json()) as { message?: string | string[] };
    return Array.isArray(body.message) ? body.message[0] : (body.message ?? "");
  } catch {
    return "";
  }
}
