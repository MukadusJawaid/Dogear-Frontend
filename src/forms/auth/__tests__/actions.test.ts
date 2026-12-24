import { describe, expect, it, vi } from "vitest";
import { loginAction, toResult } from "../actions";

const res = (status: number, body: unknown = {}) => new Response(JSON.stringify(body), { status });

describe("toResult", () => {
  it("logs in via the API and redirects to the dashboard", async () => {
    const fetchMock = vi.fn().mockResolvedValue(res(200, { user: { id: "1" } }));
    vi.stubGlobal("fetch", fetchMock);
    const out = await loginAction({ email: "a@b.co", password: "secret123" });
    expect(out).toEqual({ ok: true, redirectTo: "/dashboard" });
    expect(fetchMock.mock.calls[0][1].credentials).toBe("include");
    vi.unstubAllGlobals();
  });

  it("maps 400 to the first message per field", async () => {
    const out = await toResult(
      res(400, {
        message: "Validation failed",
        errors: { email: ["Enter a valid email", "x"], password: [] },
      }),
    );
    expect(out).toEqual({
      ok: false,
      error: "invalid",
      fieldErrors: { email: "Enter a valid email" },
    });
  });

  it("passes through the API message for 401 and 409", async () => {
    expect(await toResult(res(401, { message: "Invalid email or password" }))).toEqual({
      ok: false,
      error: "unauthorized",
      message: "Invalid email or password",
    });
    expect(
      await toResult(res(409, { message: "Unable to create an account with those details" })),
    ).toMatchObject({
      error: "conflict",
    });
  });

  it("maps 429 and unexpected errors, even with a non-JSON body", async () => {
    expect(await toResult(res(429))).toEqual({ ok: false, error: "rate_limited" });
    expect(await toResult(new Response("<html>", { status: 502 }))).toEqual({
      ok: false,
      error: "failed",
    });
  });
});
