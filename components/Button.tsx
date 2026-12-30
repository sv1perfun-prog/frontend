import type { ComponentProps } from "react";

const base =
  "inline-block min-h-12 cursor-pointer border border-accent px-8 py-3 text-center leading-button font-medium " +
  "no-underline disabled:cursor-default disabled:opacity-55";

const variants = {
  primary: `${base} bg-accent text-white hover:border-accent-hover hover:bg-accent-hover hover:text-white`,
  secondary: `${base} text-accent hover:bg-accent-soft`,
  /** Looks like a link inside text. */
  link: "cursor-pointer text-accent underline underline-offset-3",
};

type Variant = { variant?: keyof typeof variants };

export default function Button({ variant = "primary", className = "", ...button }: ComponentProps<"button"> & Variant) {
  return <button type="button" {...button} className={`${variants[variant]} ${className}`} />;
}

/** A link that looks like a button. */
export function ButtonLink({ variant = "primary", className = "", ...link }: ComponentProps<"a"> & Variant) {
  return <a {...link} className={`${variants[variant]} ${className}`} />;
}
