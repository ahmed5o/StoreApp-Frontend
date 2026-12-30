import { forwardRef, useId } from "react";
import type { SelectHTMLAttributes } from "react";

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  helperText?: string;
  containerClassName?: string;
}

/**
 * Reusable native select with optional label, helper text and error message.
 * Mirrors Input styling and wires up id/aria attributes automatically.
 */
export const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select(
  {
    label,
    error,
    helperText,
    containerClassName = "",
    id,
    className = "",
    required,
    children,
    ...props
  },
  ref,
) {
  const generatedId = useId();
  const selectId = id ?? generatedId;
  const helperId = helperText ? `${selectId}-helper` : undefined;
  const errorId = error ? `${selectId}-error` : undefined;
  const describedBy =
    [helperId, errorId].filter(Boolean).join(" ") || undefined;

  return (
    <div className={`flex flex-col gap-1.5 ${containerClassName}`}>
      {label && (
        <label
          htmlFor={selectId}
          className="text-label-medium text-on-surface-variant"
        >
          {label}
          {required && <span className="text-error-600"> *</span>}
        </label>
      )}

      <select
        ref={ref}
        id={selectId}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={`w-full px-3.5 py-2.5 rounded-lg bg-surface-container-low text-on-surface transition-all duration-200 outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-1 focus:ring-offset-surface disabled:opacity-50 disabled:cursor-not-allowed ${
          error ? "ring-1 ring-error-600 focus:ring-error-600" : ""
        } ${className}`}
        {...props}
      >
        {children}
      </select>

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