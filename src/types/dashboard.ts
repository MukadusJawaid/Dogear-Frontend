export type DashboardContent = {
  loading: string;
  /** `{name}` is replaced with the signed-in user's name. */
  title: string;
  description: string;
  planLabel: string;
  limitLabel: string;
  /** Shown instead of a number when the plan has no project limit (Pro). */
  unlimited: string;
  logoutLabel: string;
  logoutErrorMessage: string;
};
