import type { OnboardingContent } from "@/types";

export const onboardingContent: OnboardingContent = {
  title: "Who are you at Dogear?",
  description:
    "Pick the role that fits you best. It sets what you can do, and an admin can change it later.",
  roleDescriptions: {
    developer:
      "You build and ship the work. Upload versions, resolve client pins, keep projects moving.",
    technical_manager:
      "You lead the build. Everything a developer does, plus inviting people to projects.",
    pm: "You run the project. Collect client feedback, manage pins and keep everyone in step.",
  },
  fallbackDescription: "Choose this if it describes how you work.",
  loading: "Loading roles…",
  empty: "No roles are available right now.",
  roleGroupLabel: "Your role",
  submit: "Continue",
  submitting: "Saving your role",
  success: "You're all set. Welcome to Dogear!",
  failed: "We could not save your role. Please try again.",
};
