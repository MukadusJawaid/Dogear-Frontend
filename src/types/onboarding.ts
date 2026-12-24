/** A role a new user may pick (from GET /onboarding/roles). */
export type RoleChoice = { key: string; name: string };

export type OnboardingContent = {
  title: string;
  description: string;
  /** Short line under each role, keyed by the role's key. */
  roleDescriptions: Record<string, string>;
  /** Used for a role with no description of its own. */
  fallbackDescription: string;
  loading: string;
  empty: string;
  roleGroupLabel: string;
  submit: string;
  submitting: string;
  success: string;
  /** Shown when the API sent no message (unreachable). */
  failed: string;
};
