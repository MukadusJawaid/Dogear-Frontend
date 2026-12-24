import type { Metadata } from "next";
import { OnboardingContainer } from "@/forms/onboarding/OnboardingContainer";
import { getOnboardingContent } from "@/services";

export const metadata: Metadata = { title: "Choose your role" };

export default async function OnboardingPage() {
  const content = await getOnboardingContent();
  return <OnboardingContainer content={content} />;
}
