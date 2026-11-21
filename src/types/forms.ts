/** Values coming out of a form (every field is a string). */
export type FormValues = Record<string, string>;

/**
 * What a server action returns. `ok: false` is an honest failure the UI must show:
 * - invalid: the server rejected the values
 * - not_connected: the backend isn't wired up yet (placeholder actions)
 * - failed: something went wrong while processing
 */
export type FormResult =
  { ok: true } | { ok: false; error: "invalid" | "not_connected" | "failed" };
