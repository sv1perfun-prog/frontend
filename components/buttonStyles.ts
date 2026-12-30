const base =
  "inline-block min-h-12 cursor-pointer border border-accent px-8 py-3 text-center leading-button font-medium " +
  "no-underline disabled:cursor-default disabled:opacity-55";

export const buttonStyles = {
  primary: `${base} bg-accent text-white hover:border-accent-hover hover:bg-accent-hover hover:text-white`,
  secondary: `${base} text-accent hover:bg-accent-soft`,
  /** Looks like a link inside text. */
  link: "cursor-pointer text-accent underline underline-offset-3",
};

export type ButtonVariant = keyof typeof buttonStyles;
