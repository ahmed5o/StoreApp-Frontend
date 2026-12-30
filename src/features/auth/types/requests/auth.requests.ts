export interface LoginRequestDto { email: string; password: string; }
export interface RegisterRequestDto {
    firstName: string; lastName: string; email: string; password: string;
    confirmPassword: string; phoneNumber?: string;
}
export interface RefreshTokenRequestDto { accessToken: string; refreshToken: string; }
