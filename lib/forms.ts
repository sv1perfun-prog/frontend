import type { FieldValues, Path, UseFormSetError } from "react-hook-form";
import { ApiError } from "./api";

/**
 * Shows a failed request in the form: validation messages next to their fields, everything else
 * as the form-level error.
 */
export function showServerError<T extends FieldValues>(
  error: unknown,
  setError: UseFormSetError<T>,
  fieldNames: readonly Path<T>[],
): void {
  const fields = error instanceof ApiError ? error.fields : {};
  const known = fieldNames.filter((name) => fields[name]);
  known.forEach((name, index) =>
    setError(name, { type: "server", message: fields[name] }, { shouldFocus: index === 0 }),
  );
  // A message about a field that the form does not have would otherwise be lost.
  if (known.length === 0 || known.length < Object.keys(fields).length) {
    setError("root.server", { type: "server", message: error instanceof Error ? error.message : "Request failed." });
  }
}
