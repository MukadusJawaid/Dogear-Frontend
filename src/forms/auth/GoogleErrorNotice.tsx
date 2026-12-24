"use client";

import { useSyncExternalStore } from "react";

const subscribe = (onChange: () => void) => {
  window.addEventListener("popstate", onChange);
  return () => window.removeEventListener("popstate", onChange);
};

/**
 * Shows a message when the API sent the user back with ?error=google.
 * Reads the URL with useSyncExternalStore (server snapshot = no error), so it never suspends and
 * never causes a hydration mismatch — no <Suspense> needed.
 */
export function GoogleErrorNotice({ message }: { message?: string }) {
  const search = useSyncExternalStore(
    subscribe,
    () => window.location.search,
    () => "",
  );
  if (!message || new URLSearchParams(search).get("error") !== "google") return null;
  return (
    <p role="alert" className="text-amber text-body-sm">
      {message}
    </p>
  );
}
