import type { SessionUser } from "@/types";

export const ONBOARDING_PATH = "/onboarding";
export const DASHBOARD_PATH = "/dashboard";

/**
 * Where a user lands after logging in. A user who has not picked a role yet goes to onboarding
 * first; everyone else goes to the dashboard. The one place to add more role-based routing.
 */
export const homeRouteFor = (user: Pick<SessionUser, "role"> | undefined): string =>
  user && user.role === null ? ONBOARDING_PATH : DASHBOARD_PATH;
