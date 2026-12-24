import { describe, expect, it } from "vitest";
import { contactSchema, forgotSchema, loginSchema, signUpSchema } from "@/schemas";

describe("loginSchema", () => {
  it("accepts a valid email and a password", () => {
    expect(loginSchema.safeParse({ email: "ayla@example.com", password: "x" }).success).toBe(true);
  });
  it("rejects a bad email and an empty password", () => {
    const r = loginSchema.safeParse({ email: "nope", password: "" });
    expect(r.success).toBe(false);
  });
});

describe("signUpSchema", () => {
  const ok = { name: "Ayla", email: "ayla@example.com", password: "Longenough1!" };
  it("accepts valid values", () => {
    expect(signUpSchema.safeParse(ok).success).toBe(true);
  });
  it("rejects a password shorter than 8 characters (edge: exactly 7)", () => {
    expect(signUpSchema.safeParse({ ...ok, password: "1234567" }).success).toBe(false);
  });

  it("rejects a long password that mixes fewer than three character kinds", () => {
    const weak = signUpSchema.safeParse({ ...ok, password: "alllowercaseletters" });
    expect(weak.success).toBe(false);
    expect(weak.error?.issues[0].message).toMatch(/upper and lower case/i);
    expect(signUpSchema.safeParse({ ...ok, password: "12345678901234" }).success).toBe(false);
  });

  it("accepts three kinds (lower, upper, number) without a symbol", () => {
    expect(signUpSchema.safeParse({ ...ok, password: "Longenough1" }).success).toBe(true);
  });
  it("rejects a blank or whitespace-only name", () => {
    expect(signUpSchema.safeParse({ ...ok, name: "   " }).success).toBe(false);
  });
  it("trims the email before validating", () => {
    const r = signUpSchema.safeParse({ ...ok, email: "  ayla@example.com  " });
    expect(r.success && r.data.email).toBe("ayla@example.com");
  });
});

describe("forgotSchema", () => {
  it("requires a valid email", () => {
    expect(forgotSchema.safeParse({ email: "ayla@example.com" }).success).toBe(true);
    expect(forgotSchema.safeParse({ email: "" }).success).toBe(false);
  });
});

describe("contactSchema", () => {
  const ok = {
    name: "Ayla",
    email: "a@b.co",
    topic: "Report a bug",
    message: "Something is broken.",
  };
  it("accepts a complete message", () => {
    expect(contactSchema.safeParse(ok).success).toBe(true);
  });
  it("rejects a message shorter than 10 characters", () => {
    expect(contactSchema.safeParse({ ...ok, message: "too short" }).success).toBe(false);
  });
});
