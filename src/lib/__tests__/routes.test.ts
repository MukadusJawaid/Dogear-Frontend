import { describe, expect, it } from "vitest";
import { homeRouteFor } from "../routes";

describe("homeRouteFor", () => {
  it("sends a user who has not picked a role to onboarding", () => {
    expect(homeRouteFor({ role: null })).toBe("/onboarding");
  });
  it("sends a user with a role to the dashboard", () => {
    expect(homeRouteFor({ role: { key: "developer", name: "Developer" } })).toBe("/dashboard");
  });
  it("falls back to the dashboard when the user is unknown", () => {
    expect(homeRouteFor(undefined)).toBe("/dashboard");
  });
});
