export interface UserDto { id: string; email: string; firstName: string; lastName: string; roles: string[]; }
export interface AccessTokenDto { token: string; expiresAt: string; }
export type RefreshTokenDto = AccessTokenDto;
export interface AuthResponseDto {
    success: boolean; message: string; accessToken?: AccessTokenDto;
    refreshToken?: RefreshTokenDto; user?: UserDto; errors?: string[];
}
export type RegisterResponseDto = AuthResponseDto;
