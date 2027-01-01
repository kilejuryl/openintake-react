import type { InputHTMLAttributes, ReactNode } from "react";
export interface FormFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "id"> {
  name: string; label: string; error?: string; hint?: string; id?: string; children?: ReactNode;
}
export function FormField({ name, label, error, hint, id = name, children, ...inputProps }: FormFieldProps) {
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined;
  return <div className="openintake-field">
    <label htmlFor={id}>{label}</label>
    {children ?? <input {...inputProps} id={id} name={name} aria-invalid={Boolean(error)} aria-describedby={describedBy} />}
    {hint && <p id={hintId}>{hint}</p>}
    {error && <p id={errorId} role="alert">{error}</p>}
  </div>;
}