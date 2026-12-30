import type { ReactNode } from 'react';

export type StateVariant = 'error' | 'success' | 'info' | 'empty';

interface StateMessageProps {
    variant?: StateVariant;
    title?: string;
    children?: ReactNode;
    className?: string;
}

const variantClasses: Record<StateVariant, string> = {
    error: 'bg-error-container text-on-error-container ring-error-600/20',
    success: 'bg-primary-container text-on-primary-container ring-primary-600/20',
    info: 'bg-secondary-container text-on-secondary-container ring-secondary-600/20',
    empty: 'bg-surface-container text-on-surface-variant ring-outline-variant/40',
};

/**
 * Consistent message box for error, success, empty and informational states so
 * pages stop hand-rolling the same coloured <div> blocks.
 */
export function StateMessage({
    variant = 'info',
    title,
    children,
    className = '',
}: StateMessageProps) {
    return (
        <div
            role={variant === 'error' ? 'alert' : undefined}
            className={`p-4 rounded-xl text-body-medium ring-1 ${variantClasses[variant]} ${className}`}
        >
            {title && <p className="font-medium mb-1">{title}</p>}
            {children}
        </div>
    );
}