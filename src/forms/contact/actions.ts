"use server";

import { contactSchema } from "@/schemas";
import type { FormResult, FormValues } from "@/types";

/**
 * Placeholder until there is somewhere to send messages (email or the API).
 * Validates on the server, then reports `not_connected` instead of pretending it was sent.
 */
export async function submitContact(values: FormValues): Promise<FormResult> {
  if (!contactSchema.safeParse(values).success) return { ok: false, error: "invalid" };
  return { ok: false, error: "not_connected" };
}
