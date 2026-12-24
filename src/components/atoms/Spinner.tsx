import { Loader2 } from "lucide-react";
import { cn } from "@/lib/cn";

/** Small spinning indicator. Decorative: pair it with text or aria-busy on the control. */
export function Spinner({ className }: { className?: string }) {
  return (
    <Loader2
      aria-hidden
      className={cn("size-4 animate-spin motion-reduce:animate-none", className)}
    />
  );
}
