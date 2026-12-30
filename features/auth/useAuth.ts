import { useSyncExternalStore } from "react";
import { getToken, subscribeToAuth } from "@/lib/auth";

/** "loading" is the state on the server and during hydration, where the token is not known yet. */
export type AuthStatus = "loading" | "authenticated" | "anonymous";

export function useAuth(): { status: AuthStatus; token: string | null } {
  const token = useSyncExternalStore(subscribeToAuth, getToken, () => undefined);
  if (token === undefined) return { status: "loading", token: null };
  return { status: token === null ? "anonymous" : "authenticated", token };
}
