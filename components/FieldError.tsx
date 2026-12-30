import type { ComponentProps } from "react";

export default function FieldError(props: ComponentProps<"span">) {
  return <span {...props} className="text-small text-danger" />;
}
