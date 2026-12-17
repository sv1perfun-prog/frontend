"use client";

import { useState } from "react";
import { apiFetch } from "@/lib/api";
import { services } from "@/lib/config";

/** Asks the backend to send the confirmation email again. */
export default function ResendVerification({ email }: { email: string }) {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "failed">("idle");

  const resend = async () => {
    setState("sending");
    try {
      await apiFetch(services.user, "/api/auth/resend-verification", {
        method: "POST",
        body: JSON.stringify({ email }),
      });
      setState("sent");
    } catch {
      setState("failed");
    }
  };

  if (state === "sent") return <p className="notice ok">A new confirmation email has been sent.</p>;
  return (
    <p>
      <button type="button" className="link-button" onClick={resend} disabled={state === "sending"}>
        Resend confirmation email
      </button>
      {state === "failed" && <span className="muted"> Could not send it, try again later.</span>}
    </p>
  );
}
