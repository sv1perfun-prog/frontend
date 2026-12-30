import { useId, type ComponentProps } from "react";
import { fieldError } from "./styles";

type Props = ComponentProps<"input"> & { label: string; error?: string };

/** A labelled input with its validation message. Pass the result of register() as props. */
export default function FormField({ label, error, ...input }: Props) {
  const id = useId();
  const errorId = `${id}-error`;
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-[0.95rem] font-medium" htmlFor={id}>{label}</label>
      <input
        {...input}
        id={id}
        className="min-h-12 w-full border border-control bg-surface px-3.5 py-2.5 focus:border-accent aria-invalid:border-danger"
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
      />
      {error && <span id={errorId} className={fieldError} role="alert">{error}</span>}
    </div>
  );
}
