"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Button, Container, Heading, Text } from "@/components/atoms";
import { useSession } from "@/hooks/useSession";
import { logout } from "@/lib/auth";
import { LOGIN_PATH } from "@/lib/api";
import { ONBOARDING_PATH } from "@/lib/routes";
import type { DashboardContent } from "@/types";

/** Placeholder signed-in page. Guarded client-side: the auth cookies live on the API's domain. */
export function DashboardTemplate({ content: c }: { content: DashboardContent }) {
  const router = useRouter();
  const { status, user } = useSession();
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (status === "anonymous") router.replace(LOGIN_PATH);
    // Signed in but never picked a role: finish onboarding first.
    if (status === "authenticated" && user?.role === null) router.replace(ONBOARDING_PATH);
  }, [status, user, router]);

  async function onLogout() {
    setFailed(false);
    if (await logout()) router.replace(LOGIN_PATH);
    else setFailed(true);
  }

  if (!user) {
    return (
      <main className="grid min-h-dvh place-items-center">
        <Text role="status">{c.loading}</Text>
      </main>
    );
  }

  return (
    <main className="py-24">
      <Container className="space-y-6">
        <Heading as="h1" size="h2">
          {c.title.replace("{name}", user.name)}
        </Heading>
        <Text>{c.description}</Text>
        <dl className="text-body-sm flex gap-8">
          <div>
            <dt className="text-ink-muted">{c.planLabel}</dt>
            <dd className="text-ink font-bold capitalize">{user.plan.toLowerCase()}</dd>
          </div>
          <div>
            <dt className="text-ink-muted">{c.limitLabel}</dt>
            <dd className="text-ink font-bold">{user.projectLimit ?? c.unlimited}</dd>
          </div>
        </dl>
        {failed && (
          <p role="alert" className="text-amber text-body-sm">
            {c.logoutErrorMessage}
          </p>
        )}
        <Button variant="secondary" onClick={onLogout}>
          {c.logoutLabel}
        </Button>
      </Container>
    </main>
  );
}
