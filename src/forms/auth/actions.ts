"use server";

import { forgotSchema, loginSchema, signUpSchema } from "@/schemas";
import type { FormResult, FormValues } from "@/types";

/**
 * Placeholders until the Dogear API is deployed. They validate on the server, then report
 * `not_connected` — they never claim success for something that did not happen.
 * TODO: call POST {API_URL}/auth/login | register | forgot-password here.
 */
export async function loginAction(values: FormValues): Promise<FormResult> {
  if (!loginSchema.safeParse(values).success) return { ok: false, error: "invalid" };
  return { ok: false, error: "not_connected" };
}

export async function signUpAction(values: FormValues): Promise<FormResult> {
  if (!signUpSchema.safeParse(values).success) return { ok: false, error: "invalid" };
  return { ok: false, error: "not_connected" };
}

export async function forgotAction(values: FormValues): Promise<FormResult> {
  if (!forgotSchema.safeParse(values).success) return { ok: false, error: "invalid" };
  return { ok: false, error: "not_connected" };
}
