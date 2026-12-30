import { forwardRef, useId } from "react";
import type { InputHTMLAttributes } from "react";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  containerClassName?: string;
}

/**
 * Reusable text input with optional label, helper text and error message.
 * Wires up id/htmlFor and aria-describedby/aria-invalid automatically while
 * forwarding every native input attribute.
 */
export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  {
    label,
    error,
    helperText,
    containerClassName = "",
    id,
    className = "",
    required,
    ...props
  },
  ref,
) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const helperId = helperText ? `${inputId}-helper` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;
  const describedBy =
    [helperId, errorId].filter(Boolean).join(" ") || undefined;

  return (
    <div className={`flex flex-col gap-1.5 ${containerClassName}`}>
      {label && (
        <label
          htmlFor={inputId}
          className="text-label-medium text-on-surface-variant"
        >
          {label}
          {required && <span className="text-error-600"> *</span>}
        </label>
      )}

      <input
        ref={ref}
        id={inputId}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={`w-full px-3.5 py-2.5 rounded-lg bg-surface-container-low text-on-surface placeholder:text-outline-variant transition-all duration-200 outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-1 focus:ring-offset-surface disabled:opacity-50 disabled:cursor-not-allowed ${
          error ? "ring-1 ring-error-600 focus:ring-error-600" : ""
        } ${className}`}
        {...props}
      />

      {helperText && !error && (
        <p id={helperId} className="text-body-small text-outline-variant">
          {helperText}
        </p>
      )}
      {error && (
        <p id={errorId} className="text-body-small text-error-600">
          {error}
        </p>
      )}
    </div>
  );
});