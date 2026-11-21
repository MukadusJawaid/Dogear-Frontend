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
  submitLabel: string;
  successMessage: string;
  /** Shown when the form could not be submitted (server rejected it, or it is unreachable). */
  errorMessage: string;
  divider?: string;
  googleLabel?: string;
  secondary?: { label: string; href: string };
  note?: { icon: "link" | "mail"; title: string; text: string };
};
