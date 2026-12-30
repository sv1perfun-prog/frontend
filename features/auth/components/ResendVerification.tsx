"use client";

import { useMutation } from "@tanstack/react-query";
import Notice from "@/components/Notice";
import { linkButton } from "@/components/styles";
import { resendVerification } from "../api";

/** Asks the backend to send the confirmation email again. */
export default function ResendVerification({ email }: { email: string }) {
  const resend = useMutation({ mutationFn: () => resendVerification(email) });

  if (resend.isSuccess) return <Notice tone="ok">A new confirmation email has been sent.</Notice>;
  return (
    <p className="mt-4">
      <button type="button" className={linkButton} onClick={() => resend.mutate()} disabled={resend.isPending}>
        Resend confirmation email
      </button>
      {resend.isError && <span className="text-muted"> Could not send it, try again later.</span>}
    </p>
  );
}
