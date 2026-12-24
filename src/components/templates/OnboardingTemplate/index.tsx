"use client";

import { Check } from "lucide-react";
import { Button, Heading, Text } from "@/components/atoms";
import { cn } from "@/lib/cn";
import type { OnboardingContent, RoleChoice } from "@/types";

type Props = {
  content: OnboardingContent;
  /** null while the roles are loading. */
  roles: RoleChoice[] | null;
  selected: string | null;
  onSelect: (key: string) => void;
  onSubmit: () => void;
  submitting: boolean;
};

/** Role picker shown once, right after sign-up. Presentational: the container fetches and saves. */
export function OnboardingTemplate({
  content: c,
  roles,
  selected,
  onSelect,
  onSubmit,
  submitting,
}: Props) {
  return (
    <div className="mx-auto flex w-full max-w-[680px] flex-1 flex-col justify-center gap-6">
      <div className="space-y-2">
        <Heading as="h1" size="h2">
          {c.title}
        </Heading>
        <Text>{c.description}</Text>
      </div>

      {roles === null && <Text role="status">{c.loading}</Text>}
      {roles?.length === 0 && <Text role="status">{c.empty}</Text>}

      {roles && roles.length > 0 && (
        <div role="radiogroup" aria-label={c.roleGroupLabel} className="grid gap-3">
          {roles.map((role) => {
            const active = role.key === selected;
            return (
              <button
                key={role.key}
                type="button"
                role="radio"
                aria-checked={active}
                disabled={submitting}
                onClick={() => onSelect(role.key)}
                className={cn(
                  "flex items-start gap-4 rounded-2xl border p-5 text-left transition-colors",
                  active
                    ? "border-amber bg-amber-wash"
                    : "border-line-strong hover:border-amber/60 bg-surface",
                )}
              >
                <span
                  aria-hidden
                  className={cn(
                    "mt-0.5 grid size-6 shrink-0 place-items-center rounded-full border",
                    active ? "border-amber bg-amber text-amber-ink" : "border-line-strong",
                  )}
                >
                  {active && <Check className="size-3.5" strokeWidth={3} />}
                </span>
                <span className="min-w-0">
                  <span className="font-display text-body-lg block font-bold">{role.name}</span>
                  <span className="text-ink-muted text-body-sm mt-1 block">
                    {c.roleDescriptions[role.key] ?? c.fallbackDescription}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      )}

      <Button
        size="lg"
        className="h-[50px] w-full"
        loading={submitting}
        loadingText={c.submitting}
        disabled={!selected || !roles?.length}
        onClick={onSubmit}
      >
        {c.submit}
      </Button>
    </div>
  );
}
