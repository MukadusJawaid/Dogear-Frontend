import { postJson } from "@/lib/api";
import { homeRouteFor } from "@/lib/routes";
import type { FormResult, FormValues, SessionUser } from "@/types";

/**
 * Auth calls run in the BROWSER (not server actions): the API sets httpOnly cookies on its own
 * domain, which only the browser can store and send back.
 */

type ApiBody = {
  message?: string;
  errors?: Record<string, string[]>;
  user?: SessionUser;
};

async function readBody(res: Response): Promise<ApiBody> {
  try {
    return (await res.json()) as ApiBody;
  } catch {
    return {};
  }
}

/** Maps an API response to a FormResult the form can show. `ok` builds the success result. */
export async function toResult(
  res: Response,
  ok: (body: ApiBody) => FormResult = () => ({ ok: true }),
): Promise<FormResult> {
  const body = await readBody(res);
  if (res.ok) return ok(body);
  switch (res.status) {
    case 400: {
      const fieldErrors = Object.fromEntries(
        Object.entries(body.errors ?? {}).flatMap(([name, msgs]) =>
          msgs[0] ? [[name, msgs[0]]] : [],
        ),
      );
      return { ok: false, error: "invalid", fieldErrors };
    }
    case 401:
      return { ok: false, error: "unauthorized", message: body.message };
    case 409:
      return { ok: false, error: "conflict", message: body.message };
    case 429:
      return { ok: false, error: "rate_limited" };
    default:
      return { ok: false, error: "failed" };
  }
}

const signedIn = (body: ApiBody): FormResult => ({
  ok: true,
  redirectTo: homeRouteFor(body.user),
});

export async function loginAction(values: FormValues): Promise<FormResult> {
  const { email, password } = values;
  return toResult(await postJson("/auth/login", { email, password }), signedIn);
}

export async function signUpAction(values: FormValues): Promise<FormResult> {
  const { name, email, password } = values;
  return toResult(await postJson("/auth/register", { name, email, password }), signedIn);
}

export async function forgotAction(values: FormValues): Promise<FormResult> {
  return toResult(await postJson("/auth/forgot-password", { email: values.email }));
}
