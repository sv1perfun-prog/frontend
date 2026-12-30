import type { ComponentProps } from "react";
import { buttonStyles, type ButtonVariant } from "./buttonStyles";

type Props = ComponentProps<"a"> & { variant?: ButtonVariant };

/** A link that looks like a button. */
export default function ButtonLink({ variant = "primary", className = "", ...link }: Props) {
  return <a {...link} className={`${buttonStyles[variant]} ${className}`} />;
}
