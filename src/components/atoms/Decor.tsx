"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/cn";
import { viewport } from "@/lib/motion";

type Kind = "ring" | "disc" | "dots" | "paper" | "card" | "pill";
type Props = { kind: Kind; className?: string; float?: boolean };

const fade = {
  initial: { opacity: 0 },
  whileInView: { opacity: 1 },
  viewport,
  transition: { duration: 0.9 },
};

/**
 * Purely decorative background shape. Fades in with its section (framer-motion, runs once per
 * scroll-in) and drifts gently via CSS keyframes — endless loops run on the compositor, not in JS,
 * and stop for users who prefer reduced motion. Hidden below lg: on tablet/phone the content fills
 * the width and shapes would overlap text. Position/size it with className.
 */
export function Decor({ kind, className, float = true }: Props) {
  const loop = (name: string) => (float ? `${name} motion-reduce:animate-none` : "");

  if (kind === "card" || kind === "paper") {
    return (
      <motion.span
        aria-hidden
        {...fade}
        className={cn("pointer-events-none absolute hidden lg:block", className)}
      >
        {kind === "card" ? (
          <span
            className={cn(
              "bg-mock-cream relative block h-24 w-36 -rotate-[8deg] rounded-2xl p-4 shadow-[0_6px_0_#dba865]",
              loop("animate-decor-card"),
            )}
          >
            <span className="bg-mock-ink block h-2 w-16 rounded-full" />
            <span className="bg-mock-ink/30 mt-2 block h-2 w-10 rounded-full" />
            <span className="bg-canvas absolute right-5 bottom-5 size-5 rotate-45 rounded-full rounded-br-none" />
          </span>
        ) : (
          <span className={cn("relative block h-28 w-24 -rotate-6", loop("animate-decor-paper"))}>
            <span className="absolute inset-0 bg-current [clip-path:polygon(0_0,72%_0,100%_26%,100%_100%,0_100%)]" />
            <span className="absolute top-0 right-0 h-[26%] w-[28%] bg-[#dba865] [clip-path:polygon(0_0,100%_100%,0_100%)]" />
          </span>
        )}
      </motion.span>
    );
  }

  // ring / disc / dots / pill: a single element so colour + size classes from the caller apply directly.
  const look = {
    pill: "h-3.5 w-24 rounded-full bg-surface-4",
    ring: "rounded-full border border-amber/60",
    disc: "rounded-full bg-amber",
    dots: "h-24 w-24 bg-[radial-gradient(circle,rgb(255_180_84/0.7)_1.5px,transparent_2px)] bg-[size:16px_16px]",
  }[kind];

  return (
    <motion.span
      aria-hidden
      {...fade}
      className={cn(
        "pointer-events-none absolute hidden lg:block",
        look,
        loop("animate-decor-drift"),
        className,
      )}
    />
  );
}
