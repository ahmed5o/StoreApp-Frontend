/**
 * Standardized API response format from backend
 */
export interface ApiResponseDto<T> {
    success: boolean;
    message: string;
    data?: T;
    errors?: string[];
}