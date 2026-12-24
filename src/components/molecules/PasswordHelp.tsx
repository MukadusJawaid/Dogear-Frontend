import { Check, Circle, Sparkles } from "lucide-react";
import { cn } from "@/lib/cn";
import { passwordChecks, passwordStrength } from "@/lib/password";
import type { AuthContent } from "@/types";

type Props = {
  password: string;
  help: NonNullable<AuthContent["passwordHelp"]>;
  /** Shown next to the meter while the field is still empty. */
  emptyHint?: string;
  onSuggest: () => void;
};

const levels = ["", "weak", "fair", "good", "strong"] as const;

/**
 * Under the password field: a 4-segment strength meter with its label, a live checklist of what the
 * password still needs, and a button that fills in a strong random one.
 */
export function PasswordHelp({ password, help, emptyHint, onSuggest }: Props) {
  const strength = passwordStrength(password);
  const checks = passwordChecks(password);
  const label = strength
    ? help.strength[levels[strength] as keyof typeof help.strength]
    : emptyHint;

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-4" aria-live="polite">
        <div className="flex gap-1.5">
          {[1, 2, 3, 4].map((i) => (
            <span
              key={i}
              className={cn(
                "h-1 w-9 rounded-full transition-colors",
                i <= strength ? (strength >= 3 ? "bg-success" : "bg-amber") : "bg-line-strong",
              )}
            />
          ))}
        </div>
        <span className="text-ink-muted text-caption">{label}</span>
      </div>

      <div>
        <p className="text-ink-muted text-micro mb-1.5 font-bold">{help.title}</p>
        <ul className="grid gap-x-4 gap-y-1 sm:grid-cols-2">
          {(Object.keys(help.checks) as (keyof typeof help.checks)[]).map((key) => {
            const met = checks[key];
            const Icon = met ? Check : Circle;
            return (
              <li
                key={key}
                className={cn(
                  "text-caption flex items-center gap-2 transition-colors",
                  met ? "text-success" : "text-ink-muted",
                )}
              >
                <Icon aria-hidden className="size-3.5 shrink-0" strokeWidth={met ? 3 : 2} />
                {help.checks[key]}
                <span className="sr-only">{met ? "✓" : ""}</span>
              </li>
            );
          })}
        </ul>
      </div>

      <button
        type="button"
        onClick={onSuggest}
        className="text-amber hover:text-amber-hover text-caption inline-flex items-center gap-1.5 font-bold"
      >
        <Sparkles aria-hidden className="size-3.5" />
        {help.suggest}
      </button>
    </div>
  );
}
