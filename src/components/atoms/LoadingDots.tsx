/** Three dots that pulse one after another ("Signing in…"). Decorative; stops for reduced motion. */
export function LoadingDots() {
  return (
    <span aria-hidden className="inline-flex gap-0.5">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="animate-pulse motion-reduce:animate-none"
          style={{ animationDelay: `${i * 0.25}s`, animationDuration: "1s" }}
        >
          .
        </span>
      ))}
    </span>
  );
}
