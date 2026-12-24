"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { OnboardingTemplate } from "@/components/templates";
import { useSession } from "@/hooks/useSession";
import { LOGIN_PATH } from "@/lib/api";
import { chooseRole, getRoleChoices } from "@/lib/auth";
import { DASHBOARD_PATH } from "@/lib/routes";
import type { OnboardingContent, RoleChoice } from "@/types";

/**
 * Glue for /onboarding: sends signed-out visitors to login and people who already have a role to
 * the dashboard, loads the roles from the API, and saves the choice. Failures are toasts, using the
 * API's own message when it sent one.
 */
export function OnboardingContainer({ content }: { content: OnboardingContent }) {
  const router = useRouter();
  const { status, user } = useSession();
  const [roles, setRoles] = useState<RoleChoice[] | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (status === "anonymous") router.replace(LOGIN_PATH);
    if (status === "authenticated" && user?.role) router.replace(DASHBOARD_PATH);
  }, [status, user, router]);

  useEffect(() => {
    if (status !== "authenticated" || user?.role) return;
    let active = true;
    getRoleChoices().then(
      (list) => active && setRoles(list),
      (error: Error) => {
        if (!active) return;
        setRoles([]);
        toast.error(error.message || content.failed);
      },
    );
    return () => {
      active = false;
    };
  }, [status, user, content.failed]);

  async function submit() {
    if (!selected) return;
    setSubmitting(true);
    const message = await chooseRole(selected);
    setSubmitting(false);
    if (message === null) {
      toast.success(content.success);
      router.push(DASHBOARD_PATH);
    } else {
      toast.error(message || content.failed);
    }
  }

  return (
    <OnboardingTemplate
      content={content}
      roles={status === "loading" ? null : roles}
      selected={selected}
      onSelect={setSelected}
      onSubmit={submit}
      submitting={submitting}
    />
  );
}
