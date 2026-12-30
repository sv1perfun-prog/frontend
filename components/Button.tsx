import type { ComponentProps } from "react";
import { buttonStyles, type ButtonVariant } from "./buttonStyles";

type Props = ComponentProps<"button"> & { variant?: ButtonVariant };

export default function Button({ variant = "primary", className = "", ...button }: Props) {
  return <button type="button" {...button} className={`${buttonStyles[variant]} ${className}`} />;
}
