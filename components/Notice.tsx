import type { ReactNode } from "react";

const tones = {
  neutral: "border-line bg-surface",
  ok: "border-accent bg-accent-soft text-ok",
  error: "border-danger bg-danger-soft text-danger",
};

type Props = { tone?: keyof typeof tones; role?: "status" | "alert"; children: ReactNode };

export default function Notice({ tone = "neutral", role, children }: Props) {
  return <p role={role} className={`my-5 border px-4.5 py-3.5 ${tones[tone]}`}>{children}</p>;
}
