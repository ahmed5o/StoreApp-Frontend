import type { HTMLAttributes, ReactNode } from 'react';

export type CardVariant = 'elevated' | 'outlined' | 'filled' | 'flat';

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
    children: ReactNode;
    variant?: CardVariant;
    /** @deprecated use `variant` instead. */
    elevated?: boolean;
}

const variantClasses: Record<CardVariant, string> = {
    elevated: 'bg-surface shadow-sm hover:shadow-md ring-1 ring-outline-variant/40',
    outlined: 'bg-surface ring-1 ring-outline-variant',
    filled: 'bg-surface-container',
    flat: 'bg-surface',
};

export function Card({ children, variant, elevated = true, className = '', ...props }: CardProps) {
    const resolvedVariant: CardVariant = variant ?? (elevated ? 'elevated' : 'flat');

    return (
        <div
            className={`rounded-xl transition-all duration-200 ease-out text-on-surface ${variantClasses[resolvedVariant]} ${className}`}
            {...props}
        >
            {children}
        </div>
    );
}
