import type { ReactNode } from "react";
import Notice from "./Notice";

/** An error of the whole form. Renders nothing without a message. Children are shown after it. */
export default function FormError({ message, children }: { message?: string; children?: ReactNode }) {
  if (!message) return null;
  return <Notice tone="error" role="alert">{message}{children}</Notice>;
}
