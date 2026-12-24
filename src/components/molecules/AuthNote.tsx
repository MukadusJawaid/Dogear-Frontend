import { Link2, Mail } from "lucide-react";
import type { AuthContent } from "@/types";

const icons = { link: Link2, mail: Mail };

export function AuthNote({ icon, title, text, compact }: NonNullable<AuthContent["note"]>) {
  const Icon = icons[icon];

  if (compact) {
    return (
      <p className="text-ink-muted text-caption flex items-start justify-center gap-2 text-center leading-relaxed">
        <Icon aria-hidden className="text-amber mt-0.5 size-3.5 shrink-0" />
        <span>
          <strong className="text-ink font-semibold">{title}</strong> {text}
        </span>
      </p>
    );
  }

  return (
    <div className="border-amber/30 bg-amber-deep/30 flex gap-4 rounded-xl border border-dashed p-5">
      <span className="bg-amber-deep text-amber grid size-10 shrink-0 place-items-center rounded-full">
        <Icon aria-hidden className="size-4" />
      </span>
      <div>
        <p className="text-ink text-body-sm font-bold">{title}</p>
        <p className="text-ink-muted text-caption mt-1 leading-relaxed">{text}</p>
      </div>
    </div>
  );
}
