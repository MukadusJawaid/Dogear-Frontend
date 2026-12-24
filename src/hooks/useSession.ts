"use client";

import { useEffect, useState } from "react";
import { getSession } from "@/lib/auth";
import type { SessionUser } from "@/types";

type Session =
  | { status: "loading"; user: null }
  | { status: "authenticated"; user: SessionUser }
  | { status: "anonymous"; user: null };

/** Logged-in check for client components, backed by GET /auth/me. */
export function useSession(): Session {
  const [session, setSession] = useState<Session>({ status: "loading", user: null });

  useEffect(() => {
    let active = true;
    getSession().then((user) => {
      if (!active) return;
      setSession(user ? { status: "authenticated", user } : { status: "anonymous", user: null });
    });
    return () => {
      active = false;
    };
  }, []);

  return session;
}
