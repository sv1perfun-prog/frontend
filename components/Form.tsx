import type { ComponentProps } from "react";

/** A column of fields. Validation is done by the form library, not by the browser. */
export default function Form(props: ComponentProps<"form">) {
  return <form noValidate {...props} className="flex max-w-105 flex-col gap-4.5" />;
}
