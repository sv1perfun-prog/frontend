"use client";

import { useMutation } from "@tanstack/react-query";
import { resendVerification } from "../api";

/** Asks the backend to send the confirmation email again. */
export default function ResendVerification({ email }: { email: string }) {
  const resend = useMutation({ mutationFn: () => resendVerification(email) });

  if (resend.isSuccess) return <p className="notice ok">A new confirmation email has been sent.</p>;
  return (
    <p>
      <button type="button" className="link-button" onClick={() => resend.mutate()} disabled={resend.isPending}>
        Resend confirmation email
      </button>
      {resend.isError && <span className="muted"> Could not send it, try again later.</span>}
    </p>
  );
}
