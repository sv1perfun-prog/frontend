"use client";

import { useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { clearToken, getExpiresAt, SESSION_EXPIRED_EVENT, subscribeToAuth } from "@/lib/auth";
import { PRIVATE_SCOPE } from "@/lib/queryClient";
import { loginUrl } from "../redirect";
import { useAuth } from "../useAuth";

// Longer delays overflow setTimeout and would fire at once.
const MAX_TIMEOUT_MS = 2 ** 31 - 1;
// Timers may fire slightly early, so wait a little past the expiry.
const EXPIRY_MARGIN_MS = 100;

/** Reacts to the end of a session anywhere in the app. Renders nothing. */
export default function SessionWatcher() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { token } = useAuth();

  // Cached data of one user must never be shown to the next one.
  useEffect(
    () => subscribeToAuth(() => queryClient.removeQueries({ queryKey: [PRIVATE_SCOPE] })),
    [queryClient],
  );

  // A request was rejected: the user was doing something, so ask them to log in and bring them back.
  useEffect(() => {
    const onExpired = () => router.push(loginUrl(window.location.pathname + window.location.search, true));
    window.addEventListener(SESSION_EXPIRED_EVENT, onExpired);
    return () => window.removeEventListener(SESSION_EXPIRED_EVENT, onExpired);
  }, [router]);

  // The token ran out while the page was idle: update the header, but do not interrupt the user.
  useEffect(() => {
    const expiresAt = getExpiresAt();
    if (token === null || expiresAt === null) return;
    const delay = Math.min(Math.max(expiresAt - Date.now(), 0) + EXPIRY_MARGIN_MS, MAX_TIMEOUT_MS);
    const timer = window.setTimeout(() => {
      if (expiresAt <= Date.now()) clearToken();
    }, delay);
    return () => window.clearTimeout(timer);
  }, [token]);

  return null;
}
