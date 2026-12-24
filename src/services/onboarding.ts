import { onboardingContent } from "@/data";
import { fetchContent } from "@/lib/cms";
import type { OnboardingContent } from "@/types";

export const getOnboardingContent = (): Promise<OnboardingContent> =>
  fetchContent(onboardingContent);
