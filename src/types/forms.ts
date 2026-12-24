/** Values coming out of a form (every field is a string). */
export type FormValues = Record<string, string>;

/**
 * What a form submit returns. `ok: false` is an honest failure the UI must show:
 * - invalid: the API rejected the values (`fieldErrors` says which fields)
 * - unauthorized / conflict: the API refused (`message` is its own wording, shown form-wide)
 * - rate_limited: too many attempts
 * - not_connected: the backend isn't wired up (contact form placeholder)
 * - failed: anything else went wrong
 */
export type FormResult =
  | { ok: true; redirectTo?: string }
  | {
      ok: false;
      error: "invalid" | "unauthorized" | "conflict" | "rate_limited" | "not_connected" | "failed";
      message?: string;
      fieldErrors?: Record<string, string>;
    };
