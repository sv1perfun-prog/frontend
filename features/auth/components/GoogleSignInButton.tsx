"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { saveToken } from "@/lib/auth";
import { googleClientId } from "@/lib/config";
import { loginWithGoogle } from "../api";

const GSI_SRC = "https://accounts.google.com/gsi/client";

type GoogleId = {
  initialize: (config: { client_id: string; callback: (response: { credential: string }) => void }) => void;
  renderButton: (parent: HTMLElement, options: Record<string, string | number>) => void;
};

declare global {
  interface Window {
    google?: { accounts: { id: GoogleId } };
  }
}

type Props = { redirectTo?: string; onError: (message: string) => void };

/** Renders the Google button and exchanges the returned ID token for an access token. */
export default function GoogleSignInButton({ redirectTo = "/", onError }: Props) {
  const router = useRouter();
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!googleClientId) return;

    const render = () => {
      const id = window.google?.accounts.id;
      if (!id || !container.current) return;
      id.initialize({
        client_id: googleClientId,
        callback: async ({ credential }) => {
          try {
            const result = await loginWithGoogle(credential);
            saveToken(result.accessToken, result.expiresAt);
            router.push(redirectTo);
          } catch (e) {
            onError((e as Error).message);
          }
        },
      });
      id.renderButton(container.current, { theme: "outline", size: "large", text: "continue_with" });
    };

    if (window.google) {
      render();
      return;
    }
    let script = document.querySelector<HTMLScriptElement>(`script[src="${GSI_SRC}"]`);
    if (!script) {
      script = document.createElement("script");
      script.src = GSI_SRC;
      script.async = true;
      document.head.appendChild(script);
    }
    script.addEventListener("load", render);
    return () => script.removeEventListener("load", render);
  }, [router, redirectTo, onError]);

  if (!googleClientId) return null;
  return <div ref={container} className="mt-4.5 max-w-105" />;
}
