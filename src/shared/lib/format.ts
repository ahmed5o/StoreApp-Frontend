/** Formats a number as USD currency, e.g. 12.5 -> "$12.50". */
export function formatCurrency(value: number): string {
    return `$${value.toFixed(2)}`;
}

/** Formats an ISO date string (or Date) as a locale date, e.g. "12/02/2026". */
export function formatDate(value: string | Date): string {
    return new Date(value).toLocaleDateString();
}

/** Formats an ISO date string (or Date) as a locale date + time. */
export function formatDateTime(value: string | Date): string {
    return new Date(value).toLocaleString();
}
