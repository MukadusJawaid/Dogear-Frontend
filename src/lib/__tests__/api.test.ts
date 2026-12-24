import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const res = (status: number, body: unknown = {}) => new Response(JSON.stringify(body), { status });

describe("apiFetch", () => {
  const fetchMock = vi.fn();

  beforeEach(() => {
    vi.resetModules();
    fetchMock.mockReset();
    vi.stubGlobal("fetch", fetchMock);
    vi.stubEnv("NEXT_PUBLIC_API_URL", "http://api.test/v1/");
  });
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
  });

  it("always sends credentials and joins the base URL", async () => {
    fetchMock.mockResolvedValue(res(200));
    const { postJson } = await import("../api");
    await postJson("/auth/login", { email: "a@b.co" });
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe("http://api.test/v1/auth/login");
    expect(init.credentials).toBe("include");
    expect(init.headers["Content-Type"]).toBe("application/json");
  });

  it("refreshes once on 401 and retries the request", async () => {
    fetchMock
      .mockResolvedValueOnce(res(401)) // /auth/me
      .mockResolvedValueOnce(res(200)) // /auth/refresh
      .mockResolvedValueOnce(res(200, { id: "1" })); // retry
    const { apiFetch } = await import("../api");
    const out = await apiFetch("/auth/me");
    expect(out.status).toBe(200);
    expect(fetchMock.mock.calls.map((c) => c[0])).toEqual([
      "http://api.test/v1/auth/me",
      "http://api.test/v1/auth/refresh",
      "http://api.test/v1/auth/me",
    ]);
  });

  it("returns the 401 without redirecting when asked, if refresh fails", async () => {
    fetchMock.mockResolvedValue(res(401));
    const { apiFetch } = await import("../api");
    const out = await apiFetch("/auth/me", {}, { redirectToLogin: false });
    expect(out.status).toBe(401);
    expect(fetchMock).toHaveBeenCalledTimes(2); // original + one refresh, no retry
  });

  it("does not refresh for login: its 401 belongs to the form", async () => {
    fetchMock.mockResolvedValue(res(401, { message: "Invalid email or password" }));
    const { postJson } = await import("../api");
    const out = await postJson("/auth/login", {});
    expect(out.status).toBe(401);
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });
});
