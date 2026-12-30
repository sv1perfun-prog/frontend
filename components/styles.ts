/** Tailwind classes shared by several components. Everything used once stays in the markup. */

const button =
  "inline-block min-h-12 cursor-pointer border border-accent px-8 py-3 text-center leading-[1.4] font-medium " +
  "no-underline disabled:cursor-default disabled:opacity-55";

export const primaryButton = `${button} bg-accent text-white hover:border-accent-hover hover:bg-accent-hover hover:text-white`;
export const secondaryButton = `${button} text-accent hover:bg-accent-soft`;

/** A button that looks like a link. */
export const linkButton = "cursor-pointer text-accent underline underline-offset-3";

export const container = "mx-auto max-w-page px-5 pt-9 pb-14 md:px-7 md:pt-13 md:pb-20";

export const form = "flex max-w-105 flex-col gap-4.5";

export const fieldError = "text-[0.9rem] text-danger";

export const tableHead = "border-b border-gold pr-4 pb-3 text-left text-[0.9rem] font-medium text-muted last:pr-0";

export const price = "border-t border-gold font-bold text-accent tabular-nums";
