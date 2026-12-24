/** Left illustration panel shared by every auth page. */
export type AuthPanelContent = {
  brand: { name: string; href: string };
  title: string;
  description: string;
};

export type AuthFieldContent = {
  name: string;
  label: string;
  type: "text" | "email" | "password";
  placeholder: string;
  icon: "user" | "mail" | "lock";
  /** HTML autocomplete token, e.g. "new-password" on sign-up, "current-password" on log in. */
  autoComplete: "name" | "email" | "username" | "new-password" | "current-password";
  /** Small link on the label row, e.g. "Forgot password?". */
  labelLink?: { label: string; href: string };
  /** Labels for the show/hide password toggle. */
  toggle?: { show: string; hide: string };
};

export type AuthContent = {
  title: string;
  description: string;
  /** Sign up / Log in switcher. */
  tabs?: { label: string; href: string; active?: boolean }[];
  fields: AuthFieldContent[];
  /** Shows a 4-segment strength meter under the password field. */
  strengthHint?: string;
  /** Live password checklist + "suggest a strong password" (sign-up only). */
  passwordHelp?: {
    title: string;
    checks: { length: string; lower: string; upper: string; number: string; symbol: string };
    strength: { weak: string; fair: string; good: string; strong: string };
    suggest: string;
    /** Toast after a suggestion was filled in. */
    suggested: string;
  };
  submitLabel: string;
  /** Button text (before the animated dots) while the request runs. */
  submittingLabel: string;
  successMessage: string;
  /** Shown when the form could not be submitted (server rejected it, or it is unreachable). */
  errorMessage: string;
  /** Shown when the API says there were too many attempts (HTTP 429). */
  rateLimitedMessage: string;
  /** Shown under the button when a request is slow (free hosting wakes from sleep). */
  wakingMessage: string;
  divider?: string;
  googleLabel?: string;
  /** Shown when Google sign-in sends the user back with ?error=google. */
  googleErrorMessage?: string;
  secondary?: { label: string; href: string };
  note?: {
    icon: "link" | "mail";
    title: string;
    text: string;
    /** One quiet centred line instead of a boxed card. */ compact?: boolean;
  };
};

/** The signed-in user as returned by the API. */
export type SessionUser = {
  id: string;
  name: string;
  email: string;
  plan: string;
  /** null = unlimited (Pro). */
  projectLimit: number | null;
  /** null until the user has picked a role at onboarding. */
  role: { key: string; name: string } | null;
  permissions: string[];
};
