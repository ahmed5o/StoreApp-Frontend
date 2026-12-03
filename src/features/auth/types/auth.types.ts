/**
 * Auth-related types (from backend DTOs)
 */
export interface RegisterRequestDto {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    confirmPassword: string;
    phoneNumber?: string;
}

export interface LoginRequestDto {
    email: string;
    password: string;
}

export interface RefreshTokenRequestDto {
    accessToken: string;
    refreshToken: string;
}

export interface UserDto {
    id: string;
    email: string;
    firstName: string;
    lastName: string;
    roles: string[];
}

export interface AccessTokenDto {
    token: string;
    expiresAt: string;
}

export type RefreshTokenDto = AccessTokenDto;

export interface AuthResponseDto {
    success: boolean;
    message: string;
    accessToken?: AccessTokenDto;
    refreshToken?: RefreshTokenDto;
    user?: UserDto;
    errors?: string[];
}

export type RegisterResponseDto = AuthResponseDto;