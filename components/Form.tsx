import type { ComponentProps, ReactNode } from "react";
import Notice from "./Notice";

/** A column of fields. Validation is done by the form library, not by the browser. */
export default function Form(props: ComponentProps<"form">) {
  return <form noValidate {...props} className="flex max-w-105 flex-col gap-4.5" />;
}

/** An error of the whole form. Renders nothing without a message. Children are shown after it. */
export function FormError({ message, children }: { message?: string; children?: ReactNode }) {
  if (!message) return null;
  return <Notice tone="error" role="alert">{message}{children}</Notice>;
}
