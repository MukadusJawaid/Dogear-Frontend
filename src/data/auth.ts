import type { AuthContent, AuthPanelContent } from "@/types";

export const authPanelContent: AuthPanelContent = {
  brand: { name: "Dogear", href: "/" },
  title: "Feedback that stays where you put it.",
  description: "Pins, threads and approvals, all saved with the time.",
};

export const signUpContent: AuthContent = {
  title: "Create your free account",
  description: "Two projects free. No card needed.",
  tabs: [
    { label: "Sign up", href: "/sign-up", active: true },
    { label: "Log in", href: "/login" },
  ],
  fields: [
    {
      name: "name",
      label: "Your name",
      type: "text",
      placeholder: "Ayla Rahman",
      icon: "user",
      autoComplete: "name",
    },
    {
      name: "email",
      label: "Email",
      type: "email",
      placeholder: "ayla@rahmanstudio.example",
      icon: "mail",
      autoComplete: "email",
    },
    {
      name: "password",
      label: "Password",
      type: "password",
      placeholder: "At least 8 characters",
      icon: "lock",
      autoComplete: "new-password",
      toggle: { show: "Show", hide: "Hide" },
    },
  ],
  strengthHint: "Use 8 or more characters",
  passwordHelp: {
    title: "Your password needs",
    checks: {
      length: "8 or more characters",
      lower: "A lowercase letter",
      upper: "An uppercase letter",
      number: "A number",
      symbol: "A symbol, like ! or ?",
    },
    strength: { weak: "Weak", fair: "Fair", good: "Good", strong: "Strong" },
    suggest: "Suggest a strong password",
    suggested: "We filled in a strong password. Save it somewhere safe before you continue.",
  },
  submitLabel: "Create account",
  submittingLabel: "Creating your account",
  successMessage: "Account created. Welcome to Dogear!",
  errorMessage: "We could not create your account. Please try again.",
  rateLimitedMessage: "Too many attempts, try again in a minute.",
  wakingMessage: "Waking up the server, this can take up to a minute the first time…",
  divider: "or",
  googleLabel: "Continue with Google",
  googleErrorMessage: "Google sign-in did not work. Please try again or use your email.",
};

export const loginContent: AuthContent = {
  title: "Welcome back",
  description: "Log in to see what clients said.",
  tabs: [
    { label: "Sign up", href: "/sign-up" },
    { label: "Log in", href: "/login", active: true },
  ],
  fields: [
    {
      name: "email",
      label: "Email",
      type: "email",
      placeholder: "ayla@rahmanstudio.example",
      icon: "mail",
      autoComplete: "username",
    },
    {
      name: "password",
      label: "Password",
      type: "password",
      placeholder: "At least 8 characters",
      icon: "lock",
      autoComplete: "current-password",
      labelLink: { label: "Forgot password?", href: "/forgot-password" },
      toggle: { show: "Show", hide: "Hide" },
    },
  ],
  submitLabel: "Log in",
  submittingLabel: "Logging you in",
  successMessage: "Welcome back!",
  errorMessage: "We could not log you in. Check your details and try again.",
  rateLimitedMessage: "Too many attempts, try again in a minute.",
  wakingMessage: "Waking up the server, this can take up to a minute the first time…",
  divider: "or",
  googleLabel: "Continue with Google",
  googleErrorMessage: "Google sign-in did not work. Please try again or use your email.",
  note: {
    icon: "link",
    title: "Are you a client?",
    text: "Log in with the account from your invite.",
    compact: true,
  },
};

export const forgotContent: AuthContent = {
  title: "Reset your password",
  description: "Enter your email and we will send you a link.",
  fields: [
    {
      name: "email",
      label: "Email",
      type: "email",
      placeholder: "ayla@rahmanstudio.example",
      icon: "mail",
      autoComplete: "email",
    },
  ],
  submitLabel: "Send reset link",
  submittingLabel: "Sending the link",
  successMessage: "Check your inbox for the reset link.",
  errorMessage: "We could not send the reset link. Please try again.",
  rateLimitedMessage: "Too many attempts, try again in a minute.",
  wakingMessage: "Waking up the server, this can take up to a minute the first time…",
  secondary: { label: "Back to log in", href: "/login" },
  note: {
    icon: "mail",
    title: "Check your inbox",
    text: "The link works once and expires in 1 hour. Clients and designers use the same reset.",
  },
};
